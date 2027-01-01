import { AmbulansFabrikasi } from "../patterns/factory/AmbulansFabrikasi";
import { ArabaFabrikasi } from "../patterns/factory/ArabaFabrikasi";
import type { AracFabrikasi } from "../patterns/factory/AracFabrikasi";
import { OtobusFabrikasi } from "../patterns/factory/OtobusFabrikasi";

export interface KarisimParcasi {
  fabrika: AracFabrikasi;
  /** Bu araçtan gelme olasılığı, hepsinin toplamı 1 olmalı. */
  oran: number;
}

const normalTrafik = (): KarisimParcasi[] => [
  { fabrika: new ArabaFabrikasi(), oran: 0.65 },
  { fabrika: new OtobusFabrikasi(), oran: 0.2 },
  { fabrika: new AmbulansFabrikasi(), oran: 0.15 },
];

/** Sıradaki aracı hangi fabrikanın üreteceğini oranlara göre seçer. */
export class TrafikKarisimi {
  constructor(
    private readonly parcalar: readonly KarisimParcasi[] = normalTrafik(),
    private readonly rastgele: () => number = Math.random,
  ) {}

  fabrikaSec(): AracFabrikasi {
    let kalan = this.rastgele();
    for (const { fabrika, oran } of this.parcalar) {
      if (kalan < oran) return fabrika;
      kalan -= oran;
    }
    return this.parcalar[this.parcalar.length - 1]!.fabrika;
  }
}

/** Sadece tek tür araç gelen trafik. */
export const tekTur = (fabrika: AracFabrikasi): TrafikKarisimi => new TrafikKarisimi([{ fabrika, oran: 1 }]);
