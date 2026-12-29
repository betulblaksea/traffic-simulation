import type { IsikBag, IsikDurumu } from "./IsikDurumu";
import { SariDurum } from "./SariDurum";

export class YesilDurum implements IsikDurumu {
  readonly renk = "yesil";

  baslat(isik: IsikBag): void {
    isik.zamanlayici = isik.zamanlama.yesilSuresi(isik.kuyrukBoyutu);
  }

  guncelle(isik: IsikBag, dt: number): void {
    isik.zamanlayici -= dt;
    if (isik.zamanlayici <= 0 || !isik.yesileIzin) isik.durumDegistir(new SariDurum());
  }
}
