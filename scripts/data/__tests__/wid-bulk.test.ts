import { describe, expect, it } from "vitest";
import { indexWid } from "../fetch/common";
import { bulkKey, seriesForCountry } from "../fetch/wid-bulk";

const DATA = [
  "country;variable;percentile;year;value;age;pop",
  "DE;aptinc992j;p0p100;2024;50000;992;j",
  "DE;aptinc992j;p0p100;2025;54575.3;992;j",
  "DE;aptinc992j;p50p100;2025;39871.6;992;j",
  "DE;sptinc992j;p90p100;2025;0.35;992;j",
].join("\n");
const META = [
  "country;variable;percentile;age;pop;data_quality;unit",
  "DE;aptinc992j;p0p100;992;j;4;lcu",
  "DE;sptinc992j;p90p100;992;j;0;share",
].join("\n");

describe("wid bulk fallback", () => {
  it("maps API variable names to bulk keys", () => {
    expect(bulkKey("aptinc_p0p100_992_j")).toEqual({ variable: "aptinc992j", percentile: "p0p100" });
    expect(() => bulkKey("broken")).toThrow();
  });

  it("builds the API-shaped response, keeping only requested variables and quality scores", () => {
    const vars = ["aptinc_p0p100_992_j", "sptinc_p90p100_992_j"];
    const s = seriesForCountry(DATA, META, vars);
    expect(s.get("aptinc_p0p100_992_j")?.values).toHaveLength(2);
    expect(s.get("aptinc_p0p100_992_j")?.meta.data_quality_score).toBe(4);
    expect(s.get("sptinc_p90p100_992_j")?.meta.data_quality_score).toBe(0);
    expect(s.has("tptinc_p50p100_992_j")).toBe(false);
    const idx = indexWid({ "aptinc_p0p100_992_j": [{ DE: s.get("aptinc_p0p100_992_j")! }] });
    expect(idx.get("aptinc_p0p100_992_j")?.get("DE")?.values.at(-1)?.v).toBe(54575.3);
  });

  it("fails loudly without a quality column", () => {
    expect(() => seriesForCountry(DATA, "country;variable;percentile\nDE;aptinc992j;p0p100", ["aptinc_p0p100_992_j"])).toThrow(/quality/);
  });
});
