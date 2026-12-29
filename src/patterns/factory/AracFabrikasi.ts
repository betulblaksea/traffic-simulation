import type { Yon } from "../../domain/Yon";
import type { Arac } from "./Arac";

/** Creator: ortak üretim adımları burada, hangi aracın üretileceği alt sınıfta. */
export abstract class AracFabrikasi {
  private sayac = 0;

  olustur(yon: Yon): Arac {
    this.sayac += 1;
    return this.aracUret(this.sayac, yon);
  }

  /** Factory Method */
  protected abstract aracUret(no: number, yon: Yon): Arac;
}
