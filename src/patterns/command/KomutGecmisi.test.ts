import { describe, expect, it } from "vitest";
import { KavsakSimulasyonu } from "../../domain/KavsakSimulasyonu";
import { SimulasyonSaati } from "../../domain/SimulasyonSaati";
import { AracEkleKomutu } from "./AracEkleKomutu";
import { DuraklatKomutu } from "./DuraklatKomutu";
import { HizDegistirKomutu } from "./HizDegistirKomutu";
import { KomutGecmisi } from "./KomutGecmisi";

describe("Command", () => {
  it("araç ekleme geri alınır", () => {
    const sim = new KavsakSimulasyonu();
    const gecmis = new KomutGecmisi();
    gecmis.calistir(new AracEkleKomutu(sim, "kuzey"));
    gecmis.calistir(new AracEkleKomutu(sim, "kuzey"));
    expect(gecmis.geriAl()?.basarili).toBe(true);
    expect(sim.anlik().kuyruklar.kuzey).toBe(1);
  });

  it("kavşaktan geçen araç geri alınamaz", () => {
    const sim = new KavsakSimulasyonu();
    const gecmis = new KomutGecmisi();
    gecmis.calistir(new AracEkleKomutu(sim, "kuzey"));
    for (let i = 0; i < 60; i++) sim.adim(0.1);
    expect(sim.anlik().gecen).toBe(1);
    expect(gecmis.geriAl()).toEqual({ ad: "Kuzey yönüne araç ekle", basarili: false });
  });

  it("etkisiz komut geçmişe yazılmaz", () => {
    const sim = new KavsakSimulasyonu();
    for (let i = 0; i < 6; i++) sim.aracEkle("kuzey");
    const gecmis = new KomutGecmisi();
    gecmis.calistir(new AracEkleKomutu(sim, "kuzey"));
    gecmis.calistir(new HizDegistirKomutu(new SimulasyonSaati(), 1));
    expect(gecmis.bos).toBe(true);
    expect(gecmis.geriAl()).toBeNull();
  });

  it("komutlar ters sırayla geri alınır", () => {
    const saat = new SimulasyonSaati();
    const gecmis = new KomutGecmisi();
    gecmis.calistir(new HizDegistirKomutu(saat, 4));
    gecmis.calistir(new DuraklatKomutu(saat, true));
    gecmis.geriAl();
    expect([saat.duraklatildi, saat.hiz]).toEqual([false, 4]);
    gecmis.geriAl();
    expect(saat.hiz).toBe(1);
  });
});
