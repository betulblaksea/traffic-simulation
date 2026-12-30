import type { IsikRengi } from "../../domain/IsikRengi";
import type { IsikBag, IsikDurumu } from "../state/IsikDurumu";

/** Bütün ışık durumlarının ortak akışı. Alt sınıflar sadece farklı olan adımları yazar. */
export abstract class IsikDurumuSablonu implements IsikDurumu {
  abstract readonly renk: IsikRengi;

  baslat(isik: IsikBag): void {
    isik.zamanlayici = this.sure(isik);
  }

  /** Template Method: adımların sırası sabittir, alt sınıflar bu metodu değiştirmez. */
  guncelle(isik: IsikBag, dt: number): void {
    if (this.beklemede(isik)) return;
    isik.zamanlayici -= dt;
    if (isik.zamanlayici <= 0 || this.erkenBiter(isik)) isik.durumDegistir(this.sonraki());
  }

  protected abstract sure(isik: IsikBag): number;
  protected abstract sonraki(): IsikDurumu;

  /** Hook: true dönerse süre işlemez. */
  protected beklemede(_isik: IsikBag): boolean {
    return false;
  }

  /** Hook: true dönerse süre dolmadan sonraki duruma geçilir. */
  protected erkenBiter(_isik: IsikBag): boolean {
    return false;
  }
}
