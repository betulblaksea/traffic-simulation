import { describe, expect, it } from "vitest";
import { KavsakArayuzu } from "../facade/KavsakArayuzu";
import { AracEkleKomutu } from "./AracEkleKomutu";
import { DuraklatKomutu } from "./DuraklatKomutu";
import { HizDegistirKomutu } from "./HizDegistirKomutu";
import { KomutGecmisi } from "./KomutGecmisi";

describe("Command", () => {
  it("araç ekleme geri alınır", () => {
    const kavsak = new KavsakArayuzu();
    const gecmis = new KomutGecmisi();
    gecmis.calistir(new AracEkleKomutu(kavsak, "kuzey"));
    gecmis.calistir(new AracEkleKomutu(kavsak, "kuzey"));
    expect(kavsak.anlik().kuyruklar.kuzey).toBe(2);
    gecmis.geriAl();
    expect(kavsak.anlik().kuyruklar.kuzey).toBe(1);
  });

  it("duraklatınca simülasyon ilerlemez, geri alınca devam eder", () => {
    const kavsak = new KavsakArayuzu();
    const gecmis = new KomutGecmisi();
    gecmis.calistir(new DuraklatKomutu(kavsak));
    const once = kavsak.anlik().olaylar.length;
    for (let i = 0; i < 50; i++) kavsak.adim(0.2);
    expect(kavsak.anlik().olaylar.length).toBe(once);
    gecmis.geriAl();
    expect(kavsak.duraklatildi).toBe(false);
  });

  it("hız değişir ve geri alınır", () => {
    const kavsak = new KavsakArayuzu();
    const gecmis = new KomutGecmisi();
    gecmis.calistir(new HizDegistirKomutu(kavsak, 4));
    expect(kavsak.hiz).toBe(4);
    gecmis.geriAl();
    expect(kavsak.hiz).toBe(1);
  });

  it("boş geçmişte geri al bir şey yapmaz", () => {
    expect(new KomutGecmisi().geriAl()).toBeUndefined();
  });
});
