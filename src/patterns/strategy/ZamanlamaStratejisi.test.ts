import { describe, expect, it } from "vitest";
import { SabitZamanlama } from "./SabitZamanlama";
import { UyarlanabilirZamanlama } from "./UyarlanabilirZamanlama";
import type { ZamanlamaStratejisi } from "./ZamanlamaStratejisi";

describe("Strategy", () => {
  it("sabit zamanlama kuyruktan etkilenmez", () => {
    const s: ZamanlamaStratejisi = new SabitZamanlama();
    expect(s.yesilSuresi(0)).toBe(s.yesilSuresi(6));
  });

  it("uyarlanabilir zamanlama kuyrukla uzar, 12 saniyeyi geçmez", () => {
    const s = new UyarlanabilirZamanlama();
    expect(s.yesilSuresi(3)).toBe(8);
    expect(s.yesilSuresi(100)).toBe(12);
  });
});
