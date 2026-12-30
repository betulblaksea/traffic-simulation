import { describe, expect, it } from "vitest";
import { TrafikIsigi } from "../../domain/TrafikIsigi";
import { SabitZamanlama } from "../strategy/SabitZamanlama";

describe("State", () => {
  it("kırmızı, izin yoksa yeşile geçmez", () => {
    const isik = new TrafikIsigi("kuzey", new SabitZamanlama());
    isik.guncelle(60, 60);
    expect(isik.renk).toBe("kirmizi");
  });

  it("kırmızı → kırmızı-sarı → yeşil → sarı → kırmızı, her durum kendi süresini belirler", () => {
    const isik = new TrafikIsigi("kuzey", new SabitZamanlama());
    isik.yesileIzin = true;
    isik.guncelle(1, 1);
    expect([isik.renk, isik.zamanlayici]).toEqual(["kirmiziSari", 1]);
    isik.guncelle(1, 2);
    expect([isik.renk, isik.zamanlayici]).toEqual(["yesil", 7]);
    isik.guncelle(7, 9);
    expect([isik.renk, isik.zamanlayici]).toEqual(["sari", 2]);
    isik.guncelle(2, 11);
    expect([isik.renk, isik.zamanlayici]).toEqual(["kirmizi", 1]);
  });

  it("izin kalkınca yeşil hemen sarıya geçer", () => {
    const isik = new TrafikIsigi("kuzey", new SabitZamanlama());
    isik.yesileIzin = true;
    isik.guncelle(1, 1);
    isik.guncelle(1, 2);
    isik.yesileIzin = false;
    isik.guncelle(0.1, 2.1);
    expect(isik.renk).toBe("sari");
  });
});
