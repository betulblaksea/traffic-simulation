import type { IsikRengi } from "../../domain/IsikRengi";
import type { Yon } from "../../domain/Yon";
import type { IsikGozlemcisi } from "./IsikGozlemcisi";

/** Eklendiği andan itibaren her yönün kaç kez yeşil yandığını sayar. */
export class YesilSayaci implements IsikGozlemcisi {
  readonly sayilar: Record<Yon, number> = { kuzey: 0, guney: 0, dogu: 0, bati: 0 };

  isikDegisti(yon: Yon, _onceki: IsikRengi, sonraki: IsikRengi): void {
    if (sonraki === "yesil") this.sayilar[yon] += 1;
  }
}
