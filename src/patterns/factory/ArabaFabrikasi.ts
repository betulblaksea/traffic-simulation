import type { Yon } from "../../domain/Yon";
import { Araba } from "./Araba";
import type { Arac } from "./Arac";
import { AracFabrikasi } from "./AracFabrikasi";

export class ArabaFabrikasi extends AracFabrikasi {
  protected aracUret(no: number, yon: Yon): Arac {
    return new Araba(`araba-${no}`, yon);
  }
}
