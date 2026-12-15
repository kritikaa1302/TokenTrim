
import { describe, it, expect } from "vitest";
import { GET } from "../src/app/api/health/route";

describe("Health API", () => {
  it("returns HTTP 200", () => {
    const response = GET();

    expect(response.status).toBe(200);
  });

  it("returns status ok", async () => {
    const response = GET();
    const data = await response.json();

    expect(data.status).toBe("ok");
  });

  it("returns the correct service name", async () => {
    const response = GET();
    const data = await response.json();

    expect(data.service).toBe("tokentrim");
  });
});
