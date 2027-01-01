import type { Yon } from "../domain/Yon";
import type { ArayuzGorunumu, KavsakArayuzu } from "../patterns/facade/KavsakArayuzu";
import type { IsikModeli, KavsakSahnesi } from "./KavsakSahnesi";
import { durumMetni, istatistikMetni } from "./panelMetni";

const GOSTERILEN_OLAY = 12;

const bul = <T extends HTMLElement>(secici: string): T => document.querySelector<T>(secici)!;
const butonlar = (secici: string) => [...document.querySelectorAll<HTMLButtonElement>(secici)];

/** Sağ panel: butonları kavşağa bağlar ve durumu yazar. */
export class Panel {
  private readonly durum = bul("#status");
  private readonly olaylar = bul("#events");
  private readonly istatistik = bul("#stats");
  private readonly istatistikBtn = bul<HTMLButtonElement>("#stats-toggle");
  private readonly duraklatBtn = bul<HTMLButtonElement>("#pause");
  private readonly acilBtn = bul<HTMLButtonElement>("#emergency");
  private readonly geriAlBtn = bul<HTMLButtonElement>("#undo");
  private readonly hizBtnleri = butonlar("button[data-hiz]");
  private readonly modelBtnleri = butonlar("button[data-model]");

  constructor(
    kavsak: KavsakArayuzu,
    private readonly sahne: KavsakSahnesi,
  ) {
    for (const btn of butonlar("button[data-dir]")) btn.onclick = () => kavsak.aracEkle(btn.dataset.dir as Yon);
    for (const btn of this.hizBtnleri) btn.onclick = () => kavsak.hizAyarla(Number(btn.dataset.hiz));
    for (const btn of this.modelBtnleri) btn.onclick = () => sahne.isikModeliSec(btn.dataset.model as IsikModeli);
    this.duraklatBtn.onclick = () => kavsak.duraklatVeyaDevamEt();
    this.acilBtn.onclick = () => kavsak.acilDurumVeyaNormaleDon();
    this.geriAlBtn.onclick = () => kavsak.geriAl();
    this.istatistikBtn.onclick = () => kavsak.istatistikAcKapat();
  }

  guncelle(an: ArayuzGorunumu): void {
    this.durum.textContent = durumMetni(an);
    this.istatistik.textContent = istatistikMetni(an);
    this.olaylar.innerHTML = an.olaylar
      .slice(0, GOSTERILEN_OLAY)
      .map((o) => `<li>${o.mesaj}</li>`)
      .join("");

    this.istatistikBtn.textContent = an.yesilSayilari ? "Kapat" : "Aç";
    this.duraklatBtn.textContent = an.duraklatildi ? "Devam et" : "Duraklat";
    this.acilBtn.textContent = an.acilDurum ? "Normale dön" : "Acil durum";
    this.acilBtn.classList.toggle("aktif", an.acilDurum);
    this.geriAlBtn.disabled = !an.geriAlinabilir;
    for (const btn of this.hizBtnleri) btn.classList.toggle("aktif", Number(btn.dataset.hiz) === an.hiz);
    for (const btn of this.modelBtnleri) btn.classList.toggle("aktif", btn.dataset.model === this.sahne.isikModeli);
  }
}
