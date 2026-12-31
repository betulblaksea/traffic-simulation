import { describe, expect, it } from "vitest";
import { TrafikIsigi } from "../../domain/TrafikIsigi";
import type { Yon } from "../../domain/Yon";
import { SabitZamanlama } from "../strategy/SabitZamanlama";
import { UyarlanabilirZamanlama } from "../strategy/UyarlanabilirZamanlama";
import type { IsikBileseni } from "./IsikBileseni";
import { IsikGrubu } from "./IsikGrubu";

const isikYap = (yon: Yon) => new TrafikIsigi(yon, new SabitZamanlama());

function yesileGetir(bilesen: IsikBileseni): void {
  bilesen.yesilIzniVer(true);
  bilesen.guncelle(1, 1);
  bilesen.guncelle(1, 2);
}

describe("Composite", () => {
  it("tek ışık ve grup aynı şekilde kullanılır", () => {
    const tek = isikYap("kuzey");
    const parcalar = [isikYap("dogu"), isikYap("bati")];
    for (const b of [tek, new IsikGrubu(...parcalar)] satisfies IsikBileseni[]) {
      yesileGetir(b);
      expect(b.kirmizida).toBe(false);
    }
    expect([tek, ...parcalar].map((i) => i.renk)).toEqual(["yesil", "yesil", "yesil"]);
  });

  it("iç içe grupta komut bütün ışıklara ulaşır", () => {
    const isiklar = (["kuzey", "guney", "dogu", "bati"] as Yon[]).map(isikYap);
    const [k, g, d, b] = isiklar;
    const kavsak = new IsikGrubu(new IsikGrubu(k!, g!), new IsikGrubu(d!, b!));
    yesileGetir(kavsak);
    kavsak.kirmiziyaAl();
    expect(isiklar.every((i) => i.renk === "kirmizi")).toBe(true);
    kavsak.guncelle(60, 62);
    expect(kavsak.kirmizida).toBe(true);
  });

  it("bir ışık bile yanıyorsa grup kırmızıda sayılmaz", () => {
    const yanan = isikYap("kuzey");
    const grup = new IsikGrubu(yanan, isikYap("guney"));
    expect(grup.kirmizida).toBe(true);
    yesileGetir(yanan);
    expect(grup.kirmizida).toBe(false);
  });

  it("kuyruk ve zamanlama gruptaki her ışığa geçer", () => {
    const parcalar = [isikYap("dogu"), isikYap("bati")];
    const grup = new IsikGrubu(...parcalar);
    grup.zamanlamaSec(new UyarlanabilirZamanlama());
    grup.kuyrukBildir(4);
    yesileGetir(grup);
    expect(parcalar.map((i) => i.zamanlayici)).toEqual([9, 9]);
  });
});
