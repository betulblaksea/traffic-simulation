import { IsikDurumuSablonu } from "../template/IsikDurumuSablonu";
import type { IsikBag, IsikDurumu } from "./IsikDurumu";
import { KirmiziDurum } from "./KirmiziDurum";

export class SariDurum extends IsikDurumuSablonu {
  readonly renk = "sari";

  protected sure(isik: IsikBag): number {
    return isik.zamanlama.sariSuresi();
  }

  protected sonraki(): IsikDurumu {
    return new KirmiziDurum();
  }
}
