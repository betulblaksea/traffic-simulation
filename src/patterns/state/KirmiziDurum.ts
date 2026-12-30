import { IsikDurumuSablonu } from "../template/IsikDurumuSablonu";
import { HazirlikDurum } from "./HazirlikDurum";
import type { IsikBag, IsikDurumu } from "./IsikDurumu";

/** İzin geldikten sonra kavşağın boşalması için beklenen süre (sn). */
const GUVENLIK_PAYI = 1;

export class KirmiziDurum extends IsikDurumuSablonu {
  readonly renk = "kirmizi";

  protected sure(): number {
    return GUVENLIK_PAYI;
  }

  protected sonraki(): IsikDurumu {
    return new HazirlikDurum();
  }

  protected override beklemede(isik: IsikBag): boolean {
    return !isik.yesileIzin;
  }
}
