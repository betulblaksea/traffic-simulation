import { describe, expect, it } from "vitest";
import { TrafikKarisimi } from "./TrafikKarisimi";

describe("TrafikKarisimi", () => {
  it.each([
    [0, "araba"],
    [0.64, "araba"],
    [0.66, "otobus"],
    [0.84, "otobus"],
    [0.86, "ambulans"],
    [0.999999, "ambulans"],
  ])("%f için %s seçer", (sayi, tur) => {
    const karisim = new TrafikKarisimi(undefined, () => sayi);
    expect(karisim.fabrikaSec().olustur("kuzey").tur).toBe(tur);
  });
});
