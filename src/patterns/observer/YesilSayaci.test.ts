import { describe, expect, it } from "vitest";
import { KavsakArayuzu } from "../facade/KavsakArayuzu";
import { YesilSayaci } from "./YesilSayaci";

const ilerlet = (kavsak: KavsakArayuzu, sn: number) => {
  for (let i = 0; i < sn * 10; i++) kavsak.adim(0.1);
};

describe("Yeşil sayacı", () => {
  it("sadece yeşile geçişleri sayar", () => {
    const sayac = new YesilSayaci();
    sayac.isikDegisti("dogu", "kirmizi", "yesil");
    sayac.isikDegisti("dogu", "yesil", "sari");
    expect(sayac.sayilar).toEqual({ kuzey: 0, guney: 0, dogu: 1, bati: 0 });
  });

  it("panel açıkken sayar, kapanınca gözlemci çıkarılır", () => {
    const kavsak = new KavsakArayuzu();
    expect(kavsak.anlik().yesilSayilari).toBeNull();

    kavsak.istatistikAcKapat();
    ilerlet(kavsak, 5);
    const sayilar = kavsak.anlik().yesilSayilari!;
    expect(sayilar.kuzey).toBe(1);

    kavsak.istatistikAcKapat();
    ilerlet(kavsak, 60);
    expect(sayilar.kuzey).toBe(1);
    expect(kavsak.anlik().yesilSayilari).toBeNull();
  });
});
