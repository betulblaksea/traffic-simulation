import { IsikDurumuSablonu } from "../template/IsikDurumuSablonu";
import type { IsikDurumu } from "./IsikDurumu";
import { YesilDurum } from "./YesilDurum";

const HAZIRLIK_SURESI = 1;

/** Yeşilden hemen önce kırmızı ve sarı birlikte yanar. */
export class HazirlikDurum extends IsikDurumuSablonu {
  readonly renk = "kirmiziSari";

  protected sure(): number {
    return HAZIRLIK_SURESI;
  }

  protected sonraki(): IsikDurumu {
    return new YesilDurum();
  }
}
