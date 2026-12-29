import { describe, expect, it } from "vitest";
import { TrafikIsigi } from "../../domain/TrafikIsigi";
import { SabitZamanlama } from "../strategy/SabitZamanlama";

describe("State", () => {
  it("kırmızı, izin yoksa yeşile geçmez", () => {
    const isik = new TrafikIsigi("kuzey", new SabitZamanlama());
    isik.guncelle(60, 60);
    expect(isik.renk).toBe("kirmizi");
  });

  it("kırmızı → yeşil → sarı → kırmızı, her durum kendi süresini belirler", () => {
    const isik = new TrafikIsigi("kuzey", new SabitZamanlama());
    isik.yesileIzin = true;
    isik.guncelle(1, 1);
    expect([isik.renk, isik.zamanlayici]).toEqual(["yesil", 7]);
    isik.guncelle(7, 8);
    expect([isik.renk, isik.zamanlayici]).toEqual(["sari", 2]);
    isik.guncelle(2, 10);
    expect([isik.renk, isik.zamanlayici]).toEqual(["kirmizi", 1]);
  });

  it("izin kalkınca yeşil hemen sarıya geçer", () => {
    const isik = new TrafikIsigi("kuzey", new SabitZamanlama());
    isik.yesileIzin = true;
    isik.guncelle(1, 1);
    isik.yesileIzin = false;
    isik.guncelle(0.1, 1.1);
    expect(isik.renk).toBe("sari");
  });
});
