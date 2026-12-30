import { describe, expect, it } from "vitest";
import { KavsakArayuzu } from "./KavsakArayuzu";

describe("Facade", () => {
  it("duraklatınca simülasyon ilerlemez, devam edince ilerler", () => {
    const kavsak = new KavsakArayuzu();
    kavsak.duraklatVeyaDevamEt();
    for (let i = 0; i < 50; i++) kavsak.adim(0.1);
    expect(kavsak.anlik().olaylar).toHaveLength(0);
    kavsak.duraklatVeyaDevamEt();
    for (let i = 0; i < 50; i++) kavsak.adim(0.1);
    expect(kavsak.anlik().olaylar.length).toBeGreaterThan(0);
  });

  it("4x hızda ışık dört kat erken değişir", () => {
    const kavsak = new KavsakArayuzu();
    kavsak.hizAyarla(4);
    for (let i = 0; i < 6; i++) kavsak.adim(0.1);
    expect(kavsak.anlik().renkler.kuzey).toBe("yesil");
  });

  it("farklı işlemler tek metotla geri alınır", () => {
    const kavsak = new KavsakArayuzu();
    kavsak.aracEkle("dogu");
    kavsak.hizAyarla(4);
    kavsak.geriAl();
    kavsak.geriAl();
    const an = kavsak.anlik();
    expect([an.hiz, an.kuyruklar.dogu, an.geriAlinabilir]).toEqual([1, 0, false]);
  });
});
