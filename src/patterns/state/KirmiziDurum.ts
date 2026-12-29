import type { IsikBag, IsikDurumu } from "./IsikDurumu";
import { YesilDurum } from "./YesilDurum";

/** İzin geldikten sonra yeşile geçmeden önceki güvenlik payı (sn). */
const YESIL_ONCESI_BEKLEME = 1;

export class KirmiziDurum implements IsikDurumu {
  readonly renk = "kirmizi";

  baslat(isik: IsikBag): void {
    isik.zamanlayici = YESIL_ONCESI_BEKLEME;
  }

  guncelle(isik: IsikBag, dt: number): void {
    if (!isik.yesileIzin) return;
    isik.zamanlayici -= dt;
    if (isik.zamanlayici <= 0) isik.durumDegistir(new YesilDurum());
  }
}
