
import { describe, it, expect, afterEach } from "vitest";
import { POST } from "../../src/app/api/intake/route";
describe("AI Intake API", () => {
  const originalApiKey = process.env.GEMINI_API_KEY;

  afterEach(() => {
    if (originalApiKey === undefined) {
      delete process.env.GEMINI_API_KEY;
    } else {
      process.env.GEMINI_API_KEY = originalApiKey;
    }
  });

  it("returns 503 when the Gemini API key is missing", async () => {
    delete process.env.GEMINI_API_KEY;

    const request = new Request("http://localhost/api/intake", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description: "Customer support chatbot" }),
    });

    const response = await POST(request);

    expect(response.status).toBe(503);
  });

  it("returns 400 for invalid JSON", async () => {
    process.env.GEMINI_API_KEY = "test-key";

    const request = new Request("http://localhost/api/intake", {
      method: "POST",
      body: "{invalid json",
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
  });

  it("returns 400 when description is missing", async () => {
    process.env.GEMINI_API_KEY = "test-key";

    const request = new Request("http://localhost/api/intake", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
  });

  it("returns 400 when description is too short", async () => {
    process.env.GEMINI_API_KEY = "test-key";

    const request = new Request("http://localhost/api/intake", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description: "Hi" }),
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
  });

  it("returns 400 when description exceeds 4000 characters", async () => {
    process.env.GEMINI_API_KEY = "test-key";

    const request = new Request("http://localhost/api/intake", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description: "a".repeat(4001) }),
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
  });

  it("returns 413 when request body is too large", async () => {
    process.env.GEMINI_API_KEY = "test-key";

    const request = new Request("http://localhost/api/intake", {
      method: "POST",
      body: "x".repeat(20001),
    });

    const response = await POST(request);

    expect(response.status).toBe(413);
  });
});
