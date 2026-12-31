import { describe, expect, it } from "vitest";
import { KavsakSimulasyonu } from "../../domain/KavsakSimulasyonu";
import { AcilDurumKomutu } from "./AcilDurumKomutu";
import { KomutGecmisi } from "./KomutGecmisi";

const ilerlet = (sim: KavsakSimulasyonu, sn: number) => {
  for (let i = 0; i < sn * 10; i++) sim.adim(0.1);
};
const renkler = (sim: KavsakSimulasyonu) => Object.values(sim.anlik().renkler);

describe("Acil durum", () => {
  it("bütün ışıklar kırmızı olur ve kırmızı kalır", () => {
    const sim = new KavsakSimulasyonu();
    ilerlet(sim, 3);
    expect(renkler(sim)).toContain("yesil");
    new AcilDurumKomutu(sim, true).calistir();
    expect(new Set(renkler(sim))).toEqual(new Set(["kirmizi"]));
    ilerlet(sim, 30);
    expect(new Set(renkler(sim))).toEqual(new Set(["kirmizi"]));
  });

  it("bekleyen araç acil durumda geçmez, geri alınınca geçer", () => {
    const sim = new KavsakSimulasyonu();
    const gecmis = new KomutGecmisi();
    gecmis.calistir(new AcilDurumKomutu(sim, true));
    sim.aracEkle("kuzey");
    ilerlet(sim, 30);
    expect(sim.anlik().gecen).toBe(0);
    gecmis.geriAl();
    expect(sim.anlik().acilDurum).toBe(false);
    ilerlet(sim, 6);
    expect(sim.anlik().gecen).toBe(1);
  });
});
