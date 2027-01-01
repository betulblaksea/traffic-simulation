import { describe, expect, it } from "vitest";
import { KavsakArayuzu } from "../patterns/facade/KavsakArayuzu";
import { durumMetni, istatistikMetni } from "./panelMetni";

describe("panelMetni", () => {
  it("fazı, hızı ve kuyrukları yazar", () => {
    const kavsak = new KavsakArayuzu();
    kavsak.aracEkle("dogu");
    kavsak.hizAyarla(4);
    kavsak.duraklatVeyaDevamEt();
    const metin = durumMetni(kavsak.anlik());
    expect(metin).toContain("Faz: Kuzey – Güney");
    expect(metin).toContain("Hız: 4x · duraklatıldı");
    expect(metin).toContain("Doğu: kırmızı · kuyruk 1");
  });

  it("acil durumu ve ambulans önceliğini gösterir", () => {
    const an = new KavsakArayuzu().anlik();
    expect(durumMetni({ ...an, ambulansOnceligi: true })).toContain("ambulans bekliyor");
    expect(durumMetni({ ...an, acilDurum: true })).toContain("Faz: acil durum");
  });

  it("geri alınamayan işlemi belirtir", () => {
    const an = new KavsakArayuzu().anlik();
    const metin = durumMetni({ ...an, sonGeriAlma: { ad: "Doğu yönüne araç ekle", basarili: false } });
    expect(metin).toContain("alınamadı, araç geçti");
  });

  it("istatistik kapalıyken boştur", () => {
    const kavsak = new KavsakArayuzu();
    expect(istatistikMetni(kavsak.anlik())).toBe("");
    kavsak.istatistikAcKapat();
    expect(istatistikMetni(kavsak.anlik())).toContain("Kuzey: 0");
  });
});
