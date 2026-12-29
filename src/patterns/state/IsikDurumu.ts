import type { IsikRengi } from "../../domain/IsikRengi";
import type { ZamanlamaStratejisi } from "../strategy/ZamanlamaStratejisi";

/** Durumların ışıkta görebildiği alanlar. */
export interface IsikBag {
  readonly yesileIzin: boolean;
  readonly kuyrukBoyutu: number;
  readonly zamanlama: ZamanlamaStratejisi;
  zamanlayici: number;
  durumDegistir(sonraki: IsikDurumu): void;
}

export interface IsikDurumu {
  readonly renk: IsikRengi;
  /** Duruma girilince çağrılır, durum kendi süresini belirler. */
  baslat(isik: IsikBag): void;
  guncelle(isik: IsikBag, dt: number): void;
}
