import { ArabaFabrikasi } from "../patterns/factory/ArabaFabrikasi";
import type { Arac } from "../patterns/factory/Arac";
import type { AracFabrikasi } from "../patterns/factory/AracFabrikasi";
import { OtobusFabrikasi } from "../patterns/factory/OtobusFabrikasi";
import type { IsikGozlemcisi } from "../patterns/observer/IsikGozlemcisi";
import { OlayGunlugu } from "../patterns/observer/OlayGunlugu";
import type { SimOlayi } from "../patterns/observer/SimOlayi";
import { SabitZamanlama } from "../patterns/strategy/SabitZamanlama";
import { UyarlanabilirZamanlama } from "../patterns/strategy/UyarlanabilirZamanlama";
import type { ZamanlamaStratejisi } from "../patterns/strategy/ZamanlamaStratejisi";
import type { IsikRengi } from "./IsikRengi";
import { TrafikIsigi } from "./TrafikIsigi";
import { FAZ_CIFTLERI, YONLER, type Yon } from "./Yon";

const KUYRUK_SINIRI = 6;
const YOGUN_KUYRUK = 3;
const OTOBUS_ORANI = 0.2;
/** Bu ilerlemeyi geçen araç kavşağa girmiş sayılır ve geçişini tamamlar. */
const KAVSAGA_GIRIS = 0.2;
const GECIS_SONU = 2;
const EN_KISA_FAZ = 4;
const EN_UZUN_FAZ = 14;

export interface KavsakGorunumu {
  faz: readonly [Yon, Yon];
  renkler: Record<Yon, IsikRengi>;
  kuyruklar: Record<Yon, number>;
  gecen: number;
  olaylar: readonly SimOlayi[];
  araclar: { arac: Arac; sira: number }[];
}

export class KavsakSimulasyonu {
  private readonly isiklar = new Map<Yon, TrafikIsigi>();
  private readonly kuyruklar = new Map<Yon, Arac[]>();
  private readonly olayGunlugu = new OlayGunlugu();
  private readonly sabit = new SabitZamanlama();
  private readonly uyarlanabilir = new UyarlanabilirZamanlama();
  private fazIndeksi = 0;
  private fazZamanlayici = 0;
  private zaman = 0;
  private gecen = 0;

  constructor(
    private readonly arabaFabrikasi: AracFabrikasi = new ArabaFabrikasi(),
    private readonly otobusFabrikasi: AracFabrikasi = new OtobusFabrikasi(),
    private readonly rastgele: () => number = Math.random,
  ) {
    for (const yon of YONLER) {
      const isik = new TrafikIsigi(yon, this.sabit);
      isik.ekle(this.olayGunlugu);
      this.isiklar.set(yon, isik);
      this.kuyruklar.set(yon, []);
    }
    this.fazBaslat();
  }

  /** Kuyruk doluysa araç eklenmez, null döner. */
  aracEkle(yon: Yon): Arac | null {
    const kuyruk = this.kuyruklar.get(yon)!;
    if (kuyruk.length >= KUYRUK_SINIRI) return null;
    const fabrika = this.rastgele() < OTOBUS_ORANI ? this.otobusFabrikasi : this.arabaFabrikasi;
    const arac = fabrika.olustur(yon);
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
    this.fazZamanlayici += dt;
    this.fazGuncelle();
    for (const yon of YONLER) {
      const isik = this.isiklar.get(yon)!;
      isik.kuyrukBoyutu = this.kuyruklar.get(yon)!.length;
      isik.guncelle(dt, this.zaman);
      this.kuyrukIlerlet(yon, isik.renk, dt);
    }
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
    const strateji: ZamanlamaStratejisi = yogun ? this.uyarlanabilir : this.sabit;
    for (const isik of this.isiklar.values()) isik.zamanlama = strateji;
  }

  private fazBaslat(): void {
    const aktif = new Set(FAZ_CIFTLERI[this.fazIndeksi]);
    for (const yon of YONLER) this.isiklar.get(yon)!.yesileIzin = aktif.has(yon);
    this.fazZamanlayici = 0;
  }

  private fazGuncelle(): void {
    const aktif = FAZ_CIFTLERI[this.fazIndeksi]!;
    const hepsiKirmizi = aktif.every((y) => this.isiklar.get(y)!.renk === "kirmizi");
    if (this.fazZamanlayici > EN_KISA_FAZ && hepsiKirmizi) {
      this.fazIndeksi = (this.fazIndeksi + 1) % FAZ_CIFTLERI.length;
      this.fazBaslat();
      return;
    }
    if (this.fazZamanlayici > EN_UZUN_FAZ) {
      for (const yon of aktif) this.isiklar.get(yon)!.yesileIzin = false;
    }
  }
}
