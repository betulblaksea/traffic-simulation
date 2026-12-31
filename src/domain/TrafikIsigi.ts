import type { IsikBileseni } from "../patterns/composite/IsikBileseni";
import type { IsikGozlemcisi } from "../patterns/observer/IsikGozlemcisi";
import type { IsikBag, IsikDurumu } from "../patterns/state/IsikDurumu";
import { KirmiziDurum } from "../patterns/state/KirmiziDurum";
import type { ZamanlamaStratejisi } from "../patterns/strategy/ZamanlamaStratejisi";
import type { IsikRengi } from "./IsikRengi";
import type { Yon } from "./Yon";

export class TrafikIsigi implements IsikBag, IsikBileseni {
  private durum: IsikDurumu = new KirmiziDurum();
  private readonly gozlemciler = new Set<IsikGozlemcisi>();
  private zaman = 0;

  yesileIzin = false;
  zamanlayici = 0;
  kuyrukBoyutu = 0;

  constructor(
    readonly yon: Yon,
    public zamanlama: ZamanlamaStratejisi,
  ) {
    this.durum.baslat(this);
  }

  get renk(): IsikRengi {
    return this.durum.renk;
  }

  get kirmizida(): boolean {
    return this.renk === "kirmizi";
  }

  yesilIzniVer(izin: boolean): void {
    this.yesileIzin = izin;
  }

  kirmiziyaAl(): void {
    this.yesileIzin = false;
    if (!this.kirmizida) this.durumDegistir(new KirmiziDurum());
  }

  kuyrukBildir(aracSayisi: number): void {
    this.kuyrukBoyutu = aracSayisi;
  }

  zamanlamaSec(zamanlama: ZamanlamaStratejisi): void {
    this.zamanlama = zamanlama;
  }

  ekle(g: IsikGozlemcisi): void {
    this.gozlemciler.add(g);
  }

  cikar(g: IsikGozlemcisi): void {
    this.gozlemciler.delete(g);
  }

  durumDegistir(sonraki: IsikDurumu): void {
    const onceki = this.durum.renk;
    this.durum = sonraki;
    sonraki.baslat(this);
    this.bildir(onceki);
  }

  guncelle(dt: number, simZamani: number): void {
    this.zaman = simZamani;
    this.durum.guncelle(this, dt);
  }

  private bildir(onceki: IsikRengi): void {
    for (const g of this.gozlemciler) g.isikDegisti(this.yon, onceki, this.renk, this.zaman);
  }
}
