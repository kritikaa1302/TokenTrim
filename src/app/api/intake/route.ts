
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { models } from "@/lib/data/models";
import { workloadListSchema } from "@/lib/schemas/workload";
import { reserveAiBudget } from "@/lib/security/ai-budget";
export const runtime = "nodejs";
export const maxDuration = 30;

// Validate the structure returned by Gemini.
const intakeResponseSchema = z.object({
  workloads: z.array(
    z.object({
      id: z.string().min(1),
      provider: z.string().min(1),
      model: z.string().min(1),
      requestsPerMonth: z.number().finite().min(0),
      inputTokens: z.number().finite().min(0),
      outputTokens: z.number().finite().min(0),
      taskType: z.string(),
      quality: z.string(),
      repeatedPrefixShare: z.number().finite().min(0).max(100),
      batchEligibleShare: z.number().finite().min(0).max(100),
      inferredFields: z.array(z.string()),
    })
  ).min(1),
});

export async function POST(request: Request) {
  // 1. Check configuration before creating the Gemini client.
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "AI intake is not configured. Please use the manual form." },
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
      { error: "Description must be between 10 and 4000 characters." },
      { status: 400 }
    );
  }
// Reserve daily AI budget before calling Gemini.
try {
  const budgetAvailable = await reserveAiBudget();

  if (!budgetAvailable) {
    return NextResponse.json(
      {
        error:
          "Daily AI usage budget of $5 has been reached. Please use the manual workload form or try again tomorrow.",
      },
      { status: 429 }
    );
  }
} catch {
  return NextResponse.json(
    { error: "AI budget service is unavailable. Please use the manual form." },
    { status: 503 }
  );
}
  // 3. Prepare the model catalogue and extraction prompt.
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

  try {
    // 4. Create the client and call Gemini.
    const ai = new GoogleGenAI({ apiKey });

let result;
let lastError: unknown;

for (let attempt = 1; attempt <= 2; attempt++) {
  try {
    result = await Promise.race([
      ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          maxOutputTokens: 2048,
        },
      }),
      new Promise<never>((_, reject) =>
        setTimeout(
          () => reject(new Error("Gemini request timed out")),
          10_000
        )
      ),
    ]);

    break;
  } catch (error) {
    lastError = error;

    const status =
      typeof error === "object" && error !== null && "status" in error
        ? Number(error.status)
        : undefined;

    const retryable = [429, 503, 504].includes(status ?? 0);

    if (!retryable || attempt === 2) {
      throw error;
    }

    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
}

if (!result) {
  throw lastError ?? new Error("Gemini request failed.");
}

    const responseText = result.text;

    if (!responseText) {
      return NextResponse.json(
        { error: "AI returned an empty response. Please try again." },
        { status: 502 }
      );
    }

    // 5. Parse Gemini's JSON separately.
    let responseData: unknown;

    try {
      responseData = JSON.parse(responseText);
    } catch {
      return NextResponse.json(
        { error: "AI returned unreadable data. Please use the manual form." },
        { status: 422 }
      );
    }

    // 6. Validate the response structure.
    const parsed = intakeResponseSchema.safeParse(responseData);

    if (!parsed.success) {
      console.error("Invalid AI response structure:", parsed.error.flatten());

      return NextResponse.json(
        { error: "AI returned an invalid response. Please use the manual form." },
        { status: 422 }
      );
    }

    // 7. Validate actual workload values against our application schema.
    const validation = workloadListSchema.safeParse(
      parsed.data.workloads
    );

    if (!validation.success) {
      console.error("Workload validation failed:", validation.error.flatten());

      return NextResponse.json(
        {
          error:
            "Extracted workload values failed validation. Please use the manual form.",
        },
        { status: 422 }
      );
    }

    // Preserve inferredFields for the frontend.
    return NextResponse.json({
      workloads: parsed.data.workloads,
    });
  } catch (error) {
    console.error("AI intake error:", error);

    // 8. Handle temporary Gemini service errors.
    const status =
      typeof error === "object" && error !== null && "status" in error
        ? Number(error.status)
        : undefined;

    if (status === 429 || status === 503 || status === 504) {
      return NextResponse.json(
        {
          error:
            "AI is temporarily busy. Please try again shortly or use the manual form.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        error:
          "AI intake is temporarily unavailable. You can continue with the manual form.",
      },
      { status: 502 }
    );
  }
}
