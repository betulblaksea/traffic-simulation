import { KavsakSimulasyonu, type KavsakGorunumu } from "../../domain/KavsakSimulasyonu";
import { SimulasyonSaati } from "../../domain/SimulasyonSaati";
import type { Yon } from "../../domain/Yon";
import { AcilDurumKomutu } from "../command/AcilDurumKomutu";
import { AracEkleKomutu } from "../command/AracEkleKomutu";
import { DuraklatKomutu } from "../command/DuraklatKomutu";
import { HizDegistirKomutu } from "../command/HizDegistirKomutu";
import { KomutGecmisi, type GeriAlmaSonucu } from "../command/KomutGecmisi";
import { YesilSayaci } from "../observer/YesilSayaci";

export interface ArayuzGorunumu extends KavsakGorunumu {
  duraklatildi: boolean;
  hiz: number;
  geriAlinabilir: boolean;
  sonGeriAlma: GeriAlmaSonucu | null;
  /** İstatistik kapalıysa null. */
  yesilSayilari: Readonly<Record<Yon, number>> | null;
}

/** Simülasyon, saat, komut geçmişi ve istatistiği tek ve basit bir arayüzde toplar. */
export class KavsakArayuzu {
  private readonly saat = new SimulasyonSaati();
  private readonly gecmis = new KomutGecmisi();
  private sonGeriAlma: GeriAlmaSonucu | null = null;
  private sayac: YesilSayaci | null = null;

  constructor(private readonly sim = new KavsakSimulasyonu()) {}

  aracEkle(yon: Yon): void {
    this.gecmis.calistir(new AracEkleKomutu(this.sim, yon));
  }

  duraklatVeyaDevamEt(): void {
    this.gecmis.calistir(new DuraklatKomutu(this.saat, !this.saat.duraklatildi));
  }

  acilDurumVeyaNormaleDon(): void {
    this.gecmis.calistir(new AcilDurumKomutu(this.sim, !this.sim.acilDurum));
  }

  hizAyarla(hiz: number): void {
    this.gecmis.calistir(new HizDegistirKomutu(this.saat, hiz));
  }

  geriAl(): void {
    this.sonGeriAlma = this.gecmis.geriAl() ?? this.sonGeriAlma;
  }

  /** Açılınca sayım sıfırdan başlar, kapanınca gözlemci ışıklardan çıkarılır. */
  istatistikAcKapat(): void {
    if (this.sayac) {
      this.sim.gozlemciCikar(this.sayac);
      this.sayac = null;
      return;
    }
    this.sayac = new YesilSayaci();
    this.sim.gozlemciEkle(this.sayac);
  }

  adim(dt: number): void {
    const sure = this.saat.simSuresi(dt);
    if (sure > 0) this.sim.adim(sure);
  }

  anlik(): ArayuzGorunumu {
    return {
      ...this.sim.anlik(),
      duraklatildi: this.saat.duraklatildi,
      hiz: this.saat.hiz,
      geriAlinabilir: !this.gecmis.bos,
      sonGeriAlma: this.sonGeriAlma,
      yesilSayilari: this.sayac?.sayilar ?? null,
    };
  }
}
