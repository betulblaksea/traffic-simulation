import { describe, expect, it } from "vitest";
import { TrafikIsigi } from "../../domain/TrafikIsigi";
import type { IsikBag, IsikDurumu } from "../state/IsikDurumu";
import { KirmiziDurum } from "../state/KirmiziDurum";
import { SabitZamanlama } from "../strategy/SabitZamanlama";
import { IsikDurumuSablonu } from "./IsikDurumuSablonu";

class DenemeDurumu extends IsikDurumuSablonu {
  readonly renk = "sari";
  bekle = false;
  bitir = false;

  protected sure(): number {
    return 5;
  }
  protected sonraki(): IsikDurumu {
    return new KirmiziDurum();
  }
  protected override beklemede(_isik: IsikBag): boolean {
    return this.bekle;
  }
  protected override erkenBiter(_isik: IsikBag): boolean {
    return this.bitir;
  }
}

function kur() {
  const isik = new TrafikIsigi("kuzey", new SabitZamanlama());
  const durum = new DenemeDurumu();
  isik.durumDegistir(durum);
  return { isik, durum };
}

describe("Template Method", () => {
  it("süreyi alt sınıftan alır, dolunca sonraki duruma geçer", () => {
    const { isik } = kur();
    isik.guncelle(4, 4);
    expect([isik.renk, isik.zamanlayici]).toEqual(["sari", 1]);
    isik.guncelle(1, 5);
    expect(isik.renk).toBe("kirmizi");
  });

  it("beklemedeyken süre işlemez", () => {
    const { isik, durum } = kur();
    durum.bekle = true;
    isik.guncelle(60, 60);
    expect([isik.renk, isik.zamanlayici]).toEqual(["sari", 5]);
  });

  it("erken biterse sürenin dolması beklenmez", () => {
    const { isik, durum } = kur();
    durum.bitir = true;
    isik.guncelle(0.1, 0.1);
    expect(isik.renk).toBe("kirmizi");
  });
});
