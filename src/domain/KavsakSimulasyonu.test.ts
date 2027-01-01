import { describe, expect, it } from "vitest";
import { OtobusFabrikasi } from "../patterns/factory/OtobusFabrikasi";
import { KavsakSimulasyonu } from "./KavsakSimulasyonu";
import { tekTur } from "./TrafikKarisimi";

describe("KavsakSimulasyonu", () => {
  it("araç eklenir", () => {
    const sim = new KavsakSimulasyonu();
    sim.aracEkle("kuzey");
    expect(sim.anlik().kuyruklar.kuzey).toBe(1);
  });

  it("ışıklar döngüde yeşile geçer", () => {
    const sim = new KavsakSimulasyonu();
    for (let i = 0; i < 30; i++) sim.adim(0.2);
    const yesiller = Object.values(sim.anlik().renkler).filter((c) => c === "yesil");
    expect(yesiller.length).toBeGreaterThanOrEqual(1);
  });

  it("yeşilde araç geçer", () => {
    const sim = new KavsakSimulasyonu();
    sim.aracEkle("kuzey");
    sim.aracEkle("guney");
    for (let i = 0; i < 100; i++) sim.adim(0.2);
    expect(sim.anlik().gecen).toBeGreaterThanOrEqual(1);
  });

  it("dolu kuyruğa araç eklenmez", () => {
    const sim = new KavsakSimulasyonu();
    for (let i = 0; i < 6; i++) expect(sim.aracEkle("kuzey")).not.toBeNull();
    expect(sim.aracEkle("kuzey")).toBeNull();
  });

  it("kavşağa giren otobüs ışık değişse de geçişini tamamlar", () => {
    const sim = new KavsakSimulasyonu(tekTur(new OtobusFabrikasi()));
    for (let i = 0; i < 6; i++) sim.aracEkle("kuzey");
    for (let i = 0; i < 1200; i++) {
      sim.adim(0.05);
      for (const { arac } of sim.anlik().araclar) {
        if (arac.ilerleme > 0.2) expect(arac.bekliyor).toBe(false);
      }
    }
    expect(sim.anlik().gecen).toBe(6);
  });
});
