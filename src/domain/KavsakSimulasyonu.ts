import type { IsikBileseni } from "../patterns/composite/IsikBileseni";
import { IsikGrubu } from "../patterns/composite/IsikGrubu";
import type { Arac } from "../patterns/factory/Arac";
import type { IsikGozlemcisi } from "../patterns/observer/IsikGozlemcisi";
import { OlayGunlugu } from "../patterns/observer/OlayGunlugu";
import type { SimOlayi } from "../patterns/observer/SimOlayi";
import { SabitZamanlama } from "../patterns/strategy/SabitZamanlama";
import { UyarlanabilirZamanlama } from "../patterns/strategy/UyarlanabilirZamanlama";
import type { IsikRengi } from "./IsikRengi";
import { TrafikIsigi } from "./TrafikIsigi";
import { TrafikKarisimi } from "./TrafikKarisimi";
import { FAZ_CIFTLERI, YONLER, type Yon } from "./Yon";

const KUYRUK_SINIRI = 6;
const YOGUN_KUYRUK = 3;
/** Bu ilerlemeyi geçen araç kavşağa girmiş sayılır ve geçişini tamamlar. */
const KAVSAGA_GIRIS = 0.2;
const GECIS_SONU = 2;
const EN_KISA_FAZ = 4;
const EN_UZUN_FAZ = 14;

export interface KavsakGorunumu {
  faz: readonly [Yon, Yon];
  acilDurum: boolean;
  /** Kırmızıda ambulans beklediği için yeşil erken bitiriliyorsa true. */
  ambulansOnceligi: boolean;
  renkler: Record<Yon, IsikRengi>;
  kuyruklar: Record<Yon, number>;
  gecen: number;
  olaylar: readonly SimOlayi[];
  araclar: { arac: Arac; sira: number }[];
}

export class KavsakSimulasyonu {
  private readonly isiklar = new Map<Yon, TrafikIsigi>();
  /** Karşılıklı ışık çiftleri, FAZ_CIFTLERI ile aynı sırada. */
  private readonly fazGruplari: IsikBileseni[];
  private readonly butunIsiklar: IsikBileseni;
  private readonly kuyruklar = new Map<Yon, Arac[]>();
  private readonly olayGunlugu = new OlayGunlugu();
  private readonly sabit = new SabitZamanlama();
  private readonly uyarlanabilir = new UyarlanabilirZamanlama();
  private acil = false;
  private fazIndeksi = 0;
  private fazZamanlayici = 0;
  private zaman = 0;
  private gecen = 0;

  constructor(private readonly karisim = new TrafikKarisimi()) {
    for (const yon of YONLER) {
      const isik = new TrafikIsigi(yon, this.sabit);
      isik.ekle(this.olayGunlugu);
      this.isiklar.set(yon, isik);
      this.kuyruklar.set(yon, []);
    }
    this.fazGruplari = FAZ_CIFTLERI.map((cift) => new IsikGrubu(...cift.map((y) => this.isiklar.get(y)!)));
    this.butunIsiklar = new IsikGrubu(...this.fazGruplari);
    this.fazBaslat();
  }

  get acilDurum(): boolean {
    return this.acil;
  }

  /** Açılınca bütün ışıklar kırmızıya döner, kapanınca kalınan faz baştan başlar. */
  acilDurumAyarla(acik: boolean): void {
    if (acik === this.acil) return;
    this.acil = acik;
    if (acik) this.butunIsiklar.kirmiziyaAl();
    else this.fazBaslat();
  }

  /** Kuyruk doluysa araç eklenmez, null döner. */
  aracEkle(yon: Yon): Arac | null {
    const kuyruk = this.kuyruklar.get(yon)!;
    if (kuyruk.length >= KUYRUK_SINIRI) return null;
    const arac = this.karisim.fabrikaSec().olustur(yon);
    kuyruk.push(arac);
    this.stratejiGuncelle();
    return arac;
  }

  gozlemciEkle(g: IsikGozlemcisi): void {
    for (const isik of this.isiklar.values()) isik.ekle(g);
  }

  gozlemciCikar(g: IsikGozlemcisi): void {
    for (const isik of this.isiklar.values()) isik.cikar(g);
  }

  /** Kavşağa girmeye başlamış ya da geçmiş araç çıkarılamaz, false döner. */
  aracCikar(arac: Arac): boolean {
    const kuyruk = this.kuyruklar.get(arac.yon)!;
    const i = kuyruk.indexOf(arac);
    if (i === -1 || arac.ilerleme > 0) return false;
    kuyruk.splice(i, 1);
    this.stratejiGuncelle();
    return true;
  }

  adim(dt: number): void {
    this.zaman += dt;
    if (!this.acil) this.fazGuncelle(dt);
    this.kuyruklariBildir();
    this.butunIsiklar.guncelle(dt, this.zaman);
    for (const yon of YONLER) this.kuyrukIlerlet(yon, this.isiklar.get(yon)!.renk, dt);
  }

  anlik(): KavsakGorunumu {
    const renkler = {} as Record<Yon, IsikRengi>;
    const kuyruklar = {} as Record<Yon, number>;
    for (const yon of YONLER) {
      renkler[yon] = this.isiklar.get(yon)!.renk;
      kuyruklar[yon] = this.kuyruklar.get(yon)!.length;
    }
    return {
      faz: FAZ_CIFTLERI[this.fazIndeksi]!,
      acilDurum: this.acil,
      ambulansOnceligi: !this.acil && this.oncelikBaskaFazda(),
      renkler,
      kuyruklar,
      gecen: this.gecen,
      olaylar: this.olayGunlugu.olaylar,
      araclar: YONLER.flatMap((y) => this.kuyruklar.get(y)!.map((arac, sira) => ({ arac, sira }))),
    };
  }

  private kuyrukIlerlet(yon: Yon, renk: IsikRengi, dt: number): void {
    const kuyruk = this.kuyruklar.get(yon)!;
    const bas = kuyruk[0];
    if (!bas) return;
    bas.bekliyor = renk !== "yesil" && bas.ilerleme <= KAVSAGA_GIRIS;
    if (bas.bekliyor) return;
    bas.ilerleme += dt * bas.hiz;
    if (bas.ilerleme >= GECIS_SONU) {
      kuyruk.shift();
      this.gecen += 1;
    }
  }

  private stratejiGuncelle(): void {
    const yogun = YONLER.some((y) => this.kuyruklar.get(y)!.length >= YOGUN_KUYRUK);
    this.butunIsiklar.zamanlamaSec(yogun ? this.uyarlanabilir : this.sabit);
  }

  /** Çiftin iki ışığı da uzun kuyruğa göre süre alır, böylece birlikte yanıp söner. */
  private kuyruklariBildir(): void {
    this.fazGruplari.forEach((grup, i) => {
      grup.kuyrukBildir(Math.max(...FAZ_CIFTLERI[i]!.map((y) => this.kuyruklar.get(y)!.length)));
    });
  }

  private fazBaslat(): void {
    this.butunIsiklar.yesilIzniVer(false);
    this.fazGruplari[this.fazIndeksi]!.yesilIzniVer(true);
    this.fazZamanlayici = 0;
  }

  private fazGuncelle(dt: number): void {
    this.fazZamanlayici += dt;
    const aktif = this.fazGruplari[this.fazIndeksi]!;
    if (this.fazZamanlayici > EN_KISA_FAZ && aktif.kirmizida) {
      this.fazIndeksi = (this.fazIndeksi + 1) % this.fazGruplari.length;
      this.fazBaslat();
      return;
    }
    if (this.fazZamanlayici > EN_UZUN_FAZ || this.oncelikBaskaFazda()) aktif.yesilIzniVer(false);
  }

  /** Aktif fazda öncelikli araç varsa önce o geçer, sıra kesilmez. */
  private oncelikBaskaFazda(): boolean {
    const oncelikliVar = (cift: readonly Yon[]) =>
      cift.some((y) => this.kuyruklar.get(y)!.some((arac) => arac.oncelikli));
    return !oncelikliVar(FAZ_CIFTLERI[this.fazIndeksi]!) && FAZ_CIFTLERI.some(oncelikliVar);
  }
}
