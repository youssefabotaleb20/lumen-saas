import { describe, expect, it } from "vitest";
import { SAMPLE_MONITORS, uptimePercent } from "@/lib/sample-data";

describe("sample data", () => {
  it("works out uptime from the minutes of downtime", () => {
    expect(uptimePercent(Array(30).fill(0))).toBe(100);
    expect(uptimePercent([...Array(29).fill(0), 432])).toBe(99);
  });

  it("only claims 100% for monitors with no downtime", () => {
    for (const m of SAMPLE_MONITORS) {
      expect(m.uptime === 100).toBe(m.downMinutes.every((down) => down === 0));
    }
  });
});
