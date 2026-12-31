import type { ZamanlamaStratejisi } from "../strategy/ZamanlamaStratejisi";
import type { IsikBileseni } from "./IsikBileseni";

/** Composite: parçalar tek ışık ya da başka bir grup olabilir, grup aradaki farkı bilmez. */
export class IsikGrubu implements IsikBileseni {
  private readonly parcalar: readonly IsikBileseni[];

  constructor(...parcalar: IsikBileseni[]) {
    this.parcalar = parcalar;
  }

  get kirmizida(): boolean {
    return this.parcalar.every((p) => p.kirmizida);
  }

  yesilIzniVer(izin: boolean): void {
    for (const p of this.parcalar) p.yesilIzniVer(izin);
  }

  kirmiziyaAl(): void {
    for (const p of this.parcalar) p.kirmiziyaAl();
  }

  kuyrukBildir(aracSayisi: number): void {
    for (const p of this.parcalar) p.kuyrukBildir(aracSayisi);
  }

  zamanlamaSec(zamanlama: ZamanlamaStratejisi): void {
    for (const p of this.parcalar) p.zamanlamaSec(zamanlama);
  }

  guncelle(dt: number, simZamani: number): void {
    for (const p of this.parcalar) p.guncelle(dt, simZamani);
  }
}
