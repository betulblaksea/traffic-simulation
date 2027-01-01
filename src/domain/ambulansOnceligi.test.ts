import { describe, expect, it } from "vitest";
import { AmbulansFabrikasi } from "../patterns/factory/AmbulansFabrikasi";
import { KavsakSimulasyonu } from "./KavsakSimulasyonu";
import { tekTur } from "./TrafikKarisimi";

const kur = () => new KavsakSimulasyonu(tekTur(new AmbulansFabrikasi()));

function dogununYesili(sim: KavsakSimulasyonu): number {
  for (let sn = 0; sn < 60; sn += 0.1) {
    if (sim.anlik().renkler.dogu === "yesil") return sn;
    sim.adim(0.1);
  }
  return Infinity;
}

describe("Ambulans önceliği", () => {
  it("kırmızıda bekleyen ambulans sırayı öne çeker", () => {
    const normal = kur();
    const oncelikli = kur();
    for (const sim of [normal, oncelikli]) for (let i = 0; i < 30; i++) sim.adim(0.1);
    oncelikli.aracEkle("dogu");
    expect(dogununYesili(oncelikli)).toBeLessThan(dogununYesili(normal) - 3);
  });

  it("yeşil doğrudan kırmızıya dönmez, önce sarı yanar", () => {
    const sim = kur();
    for (let i = 0; i < 30; i++) sim.adim(0.1);
    expect(sim.anlik().renkler.kuzey).toBe("yesil");
    sim.aracEkle("dogu");
    sim.adim(0.1);
    expect(sim.anlik().renkler.kuzey).toBe("sari");
    expect(sim.anlik().ambulansOnceligi).toBe(true);
  });

  it("yeşil yönde de ambulans varsa onun geçişi kesilmez", () => {
    const sim = kur();
    for (let i = 0; i < 30; i++) sim.adim(0.1);
    sim.aracEkle("kuzey");
    sim.aracEkle("dogu");
    sim.adim(0.1);
    expect(sim.anlik().renkler.kuzey).toBe("yesil");
    expect(sim.anlik().ambulansOnceligi).toBe(false);
  });

  it("her iki yönde ambulans olsa da hepsi geçer", () => {
    const sim = kur();
    for (let i = 0; i < 6; i++) {
      sim.aracEkle("kuzey");
      sim.aracEkle("dogu");
    }
    for (let i = 0; i < 900; i++) sim.adim(0.1);
    expect(sim.anlik().gecen).toBe(12);
  });
});
