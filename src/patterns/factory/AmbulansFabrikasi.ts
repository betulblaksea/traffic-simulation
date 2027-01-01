import type { Yon } from "../../domain/Yon";
import { Ambulans } from "./Ambulans";
import type { Arac } from "./Arac";
import { AracFabrikasi } from "./AracFabrikasi";

export class AmbulansFabrikasi extends AracFabrikasi {
  protected aracUret(no: number, yon: Yon): Arac {
    return new Ambulans(`ambulans-${no}`, yon);
  }
}
