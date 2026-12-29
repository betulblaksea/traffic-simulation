import type { Yon } from "../../domain/Yon";
import type { Arac } from "./Arac";
import { AracFabrikasi } from "./AracFabrikasi";
import { Otobus } from "./Otobus";

export class OtobusFabrikasi extends AracFabrikasi {
  protected aracUret(no: number, yon: Yon): Arac {
    return new Otobus(`otobus-${no}`, yon);
  }
}
