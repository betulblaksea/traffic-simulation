import type { ZamanlamaStratejisi } from "../strategy/ZamanlamaStratejisi";

/** Tek ışığın ve ışık gruplarının ortak arayüzü. */
export interface IsikBileseni {
  /** Tek ışıkta ışığın kendisi, grupta bütün ışıklar kırmızıysa true. */
  readonly kirmizida: boolean;
  yesilIzniVer(izin: boolean): void;
  kirmiziyaAl(): void;
  kuyrukBildir(aracSayisi: number): void;
  zamanlamaSec(zamanlama: ZamanlamaStratejisi): void;
  guncelle(dt: number, simZamani: number): void;
}
