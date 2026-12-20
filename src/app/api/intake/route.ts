
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { models } from "@/lib/data/models";
import {
  reserveAiBudget,
  finalizeAiBudget,
} from "@/lib/security/ai-budget";
import { validateAiIntakeResponse } from "@/lib/schemas/ai-intake";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(request: Request) {
  // 1. Check API configuration.
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "AI intake is not configured. Please use the manual form.",
      },
      { status: 503 }
    );
  }

  // 2. Read and validate the incoming request.
  let body: unknown;

  try {
    const rawBody = await request.text();

    if (rawBody.length > 20_000) {
      return NextResponse.json(
        { error: "Request is too large." },
        { status: 413 }
      );
    }

    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { error: "Invalid request body. Please try again." },
      { status: 400 }
    );
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("description" in body) ||
    typeof body.description !== "string"
  ) {
    return NextResponse.json(
      { error: "Please provide a valid workload description." },
      { status: 400 }
    );
  }

  const description = body.description.trim();

  if (description.length < 10 || description.length > 4000) {
    return NextResponse.json(
      {
        error:
          "Description must be between 10 and 4000 characters.",
      },
      { status: 400 }
    );
  }

  // 3. Prepare the model catalogue and prompt.
  const availableModels = models.map((item) => ({
    provider: item.provider,
    id: item.id,
    name: item.name,
  }));

  const prompt = `
You are a workload extraction assistant for TokenTrim.

Convert the user's description into structured LLM workload entries.

Available models (use only these exact provider and model IDs):
${JSON.stringify(availableModels)}

Return JSON with this exact structure:
{
  "workloads": [
    {
      "id": "unique-string",
      "provider": "provider name",
      "model": "exact model ID",
      "requestsPerMonth": 0,
      "inputTokens": 0,
      "outputTokens": 0,
      "taskType": "Chat",
      "quality": "Good enough is fine",
      "repeatedPrefixShare": 0,
      "batchEligibleShare": 0,
      "inferredFields": []
    }
  ]
}

Rules:
- Extract separate workload lines when the user describes different workloads.
- Task type must be one of: Chat, Classification / Extraction,
  Summarisation, Code generation, RAG / Q&A, Agentic / Multi-step.
- Quality must be one of: Must stay frontier, Good enough is fine,
  Cheapest that works.
- Percentages must be between 0 and 100.
- Use only model IDs from the available model list.
- Never invent a provider or model ID.
- If a value is not stated, use a reasonable estimate only when
  possible and add its field name to inferredFields.
- If the current model is not stated, choose a listed model only
  as a provisional estimate and mark both provider and model inferred.
- If token counts are not stated, estimate them and mark them inferred.
- Do not include explanations outside the JSON.

User description:
${description}
`;

  // Create the client before reserving budget.
  const ai = new GoogleGenAI({ apiKey });

  // 4. Reserve a unique budget allocation.
  let reservationId: string | null;

  try {
    reservationId = await reserveAiBudget();
  } catch (error) {
    console.error("AI budget reservation error:", error);

    return NextResponse.json(
      {
        error:
          "AI budget service is unavailable. Please use the manual form.",
      },
      { status: 503 }
    );
  }

  if (!reservationId) {
    return NextResponse.json(
      {
        error:
          "Daily AI usage budget has been reached. Please use the manual form or try again tomorrow.",
      },
      { status: 429 }
    );
  }

  // 5. Call Gemini once.
  // Do not automatically retry: each provider attempt can be billable.
  let result;

  try {
    result = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        maxOutputTokens: 2048,
      },
    });
  } catch (error) {
    console.error("Gemini generation failed:", error);

    // Keep the reservation pending because a network error or timeout
    // does not prove that Google did not process or bill the request.
    return NextResponse.json(
      {
        error:
          "AI intake is temporarily unavailable. Please use the manual form or try again later.",
      },
      { status: 502 }
    );
  }

  // 6. Reconcile actual usage reported by Gemini.
  try {
    const usage = result.usageMetadata;

    await finalizeAiBudget(reservationId, {
      promptTokenCount: usage?.promptTokenCount,
      candidatesTokenCount: usage?.candidatesTokenCount,
    });
  } catch (error) {
    console.error("AI budget finalization failed:", error);

    // Do not return unaccounted AI output to the user.
    // The pending reservation remains in the database for investigation.
    return NextResponse.json(
      {
        error:
          "AI usage accounting could not be completed. Please use the manual form.",
      },
      { status: 503 }
    );
  }

  // 7. Check for an empty model response.
  const responseText = result.text;

  if (!responseText) {
    return NextResponse.json(
      {
        error:
          "AI returned an empty response. Please use the manual form.",
      },
      { status: 502 }
    );
  }

  // 8. Validate the generated JSON and workload fields.
  const validation = validateAiIntakeResponse(responseText);

  if (!validation.success) {
    console.error(
      "AI response validation failed:",
      validation.reason
    );

    return NextResponse.json(
      {
        error:
          validation.reason === "invalid_json"
            ? "AI returned unreadable data. Please use the manual form."
            : "AI returned invalid workload data. Please use the manual form.",
      },
      { status: 422 }
    );
  }

  // 9. Return validated workloads.
  return NextResponse.json(validation.data);
}
