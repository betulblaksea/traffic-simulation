import { describe, expect, it } from "vitest";
import { KavsakSimulasyonu } from "../../domain/KavsakSimulasyonu";
import { tekTur } from "../../domain/TrafikKarisimi";
import { Ambulans } from "./Ambulans";
import { AmbulansFabrikasi } from "./AmbulansFabrikasi";
import { Araba } from "./Araba";
import { ArabaFabrikasi } from "./ArabaFabrikasi";
import { Otobus } from "./Otobus";
import { OtobusFabrikasi } from "./OtobusFabrikasi";

describe("Factory Method", () => {
  it("her fabrika kendi aracını üretir", () => {
    expect(new ArabaFabrikasi().olustur("kuzey")).toBeInstanceOf(Araba);
    expect(new OtobusFabrikasi().olustur("bati")).toBeInstanceOf(Otobus);
    expect(new AmbulansFabrikasi().olustur("dogu")).toBeInstanceOf(Ambulans);
  });

  it("numaralar her fabrikada baştan başlar ve tekrar etmez", () => {
    const f = new ArabaFabrikasi();
    expect([f.olustur("kuzey").id, f.olustur("dogu").id]).toEqual(["araba-1", "araba-2"]);
    expect(new ArabaFabrikasi().olustur("kuzey").id).toBe("araba-1");
  });

  it("simülasyon aracın türünü fabrikaya bırakır", () => {
    const sim = new KavsakSimulasyonu(tekTur(new OtobusFabrikasi()));
    expect(sim.aracEkle("kuzey")?.tur).toBe("otobus");
  });
});
