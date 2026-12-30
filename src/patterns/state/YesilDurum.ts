import { IsikDurumuSablonu } from "../template/IsikDurumuSablonu";
import type { IsikBag, IsikDurumu } from "./IsikDurumu";
import { SariDurum } from "./SariDurum";

export class YesilDurum extends IsikDurumuSablonu {
  readonly renk = "yesil";

  protected sure(isik: IsikBag): number {
    return isik.zamanlama.yesilSuresi(isik.kuyrukBoyutu);
  }

  protected sonraki(): IsikDurumu {
    return new SariDurum();
  }

  protected override erkenBiter(isik: IsikBag): boolean {
    return !isik.yesileIzin;
  }
}
