import { describe, expect, it } from "vitest";
import { aracKonumu } from "./aracKonumu";

describe("aracKonumu", () => {
  it("bekleyen araçlar sıraya göre arka arkaya dizilir", () => {
    const arac = { yon: "dogu", bekliyor: true, ilerleme: 0 } as const;
    expect(aracKonumu(arac, 0).x).toBe(7.5);
    expect(aracKonumu(arac, 2).x).toBe(13.5);
  });

  it("geçen araç durma çizgisinden kavşağın karşısına ilerler", () => {
    const konum = (ilerleme: number) => aracKonumu({ yon: "guney", bekliyor: false, ilerleme }, 0).z;
    expect(konum(0)).toBe(7.5);
    expect(konum(2)).toBe(-2.5);
  });
});
