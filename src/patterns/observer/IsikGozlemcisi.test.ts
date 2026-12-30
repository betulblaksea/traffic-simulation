import { describe, expect, it, vi } from "vitest";
import { TrafikIsigi } from "../../domain/TrafikIsigi";
import { SabitZamanlama } from "../strategy/SabitZamanlama";
import { OlayGunlugu } from "./OlayGunlugu";

describe("Observer", () => {
  it("ışık değişince gözlemciye haber verir, çıkarılınca vermez", () => {
    const isik = new TrafikIsigi("dogu", new SabitZamanlama());
    const gozlemci = { isikDegisti: vi.fn() };
    isik.ekle(gozlemci);
    isik.yesileIzin = true;
    isik.guncelle(1, 1);
    expect(gozlemci.isikDegisti).toHaveBeenCalledWith("dogu", "kirmizi", "kirmiziSari", 1);

    isik.cikar(gozlemci);
    isik.guncelle(1, 2);
    expect(isik.renk).toBe("yesil");
    expect(gozlemci.isikDegisti).toHaveBeenCalledTimes(1);
  });

  it("olay günlüğü en yeni olayı başa yazar", () => {
    const gunluk = new OlayGunlugu();
    gunluk.isikDegisti("dogu", "kirmizi", "yesil", 1);
    gunluk.isikDegisti("dogu", "yesil", "sari", 8);
    expect(gunluk.olaylar[0]!.mesaj).toBe("Doğu: yeşil → sarı");
  });
});
