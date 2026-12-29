import type { AracTuru } from "../../domain/AracTuru";
import type { Yon } from "../../domain/Yon";

/** Ürün: her araç türü kendi türünü ve hızını belirler. */
export abstract class Arac {
  abstract readonly tur: AracTuru;
  /** Kavşaktan geçiş hızı, araba 1 kabul edilir. */
  abstract readonly hiz: number;

  ilerleme = 0;
  bekliyor = true;

  constructor(
    readonly id: string,
    readonly yon: Yon,
  ) {}
}
