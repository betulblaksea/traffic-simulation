import { RENK_ETIKET } from "./domain/IsikRengi";
import { YONLER, YON_ETIKET, type Yon } from "./domain/Yon";
import { KavsakArayuzu, type ArayuzGorunumu } from "./patterns/facade/KavsakArayuzu";
import { KavsakSahnesi, type IsikModeli } from "./view/KavsakSahnesi";

const canvas = document.querySelector<HTMLCanvasElement>("#scene")!;
const durumEl = document.querySelector<HTMLPreElement>("#status")!;
const olaylarEl = document.querySelector<HTMLUListElement>("#events")!;
const istatistikEl = document.querySelector<HTMLPreElement>("#stats")!;
const istatistikBtn = document.querySelector<HTMLButtonElement>("#stats-toggle")!;
const duraklatBtn = document.querySelector<HTMLButtonElement>("#pause")!;
const acilBtn = document.querySelector<HTMLButtonElement>("#emergency")!;
const geriAlBtn = document.querySelector<HTMLButtonElement>("#undo")!;
const yonBtnleri = document.querySelectorAll<HTMLButtonElement>("button[data-dir]");
const hizBtnleri = document.querySelectorAll<HTMLButtonElement>("button[data-hiz]");
const modelBtnleri = document.querySelectorAll<HTMLButtonElement>("button[data-model]");

const kavsak = new KavsakArayuzu();
const sahne = new KavsakSahnesi(canvas);

for (const btn of yonBtnleri) btn.addEventListener("click", () => kavsak.aracEkle(btn.dataset.dir as Yon));
istatistikBtn.addEventListener("click", () => kavsak.istatistikAcKapat());
for (const btn of hizBtnleri) btn.addEventListener("click", () => kavsak.hizAyarla(Number(btn.dataset.hiz)));
for (const btn of modelBtnleri) {
  btn.addEventListener("click", () => sahne.isikModeliSec(btn.dataset.model as IsikModeli));
}
duraklatBtn.addEventListener("click", () => kavsak.duraklatVeyaDevamEt());
acilBtn.addEventListener("click", () => kavsak.acilDurumVeyaNormaleDon());
geriAlBtn.addEventListener("click", () => kavsak.geriAl());

function geriAlmaMetni({ sonGeriAlma }: ArayuzGorunumu): string {
  if (!sonGeriAlma) return "—";
  return sonGeriAlma.basarili ? sonGeriAlma.ad : `${sonGeriAlma.ad} (alınamadı, araç geçti)`;
}

function paneliGuncelle(an: ArayuzGorunumu): void {
  const [a, b] = an.faz;
  durumEl.textContent = [
    `Faz: ${an.acilDurum ? "acil durum" : `${YON_ETIKET[a]} – ${YON_ETIKET[b]}`}`,
    `Geçen: ${an.gecen}`,
    `Hız: ${an.hiz}x${an.duraklatildi ? " · duraklatıldı" : ""}`,
    `Son geri alınan: ${geriAlmaMetni(an)}`,
    "",
    ...YONLER.map((y) => `${YON_ETIKET[y]}: ${RENK_ETIKET[an.renkler[y]]} · kuyruk ${an.kuyruklar[y]}`),
  ].join("\n");

  const sayilar = an.yesilSayilari;
  istatistikBtn.textContent = sayilar ? "Kapat" : "Aç";
  istatistikEl.textContent = sayilar ? YONLER.map((y) => `${YON_ETIKET[y]}: ${sayilar[y]}`).join("\n") : "";

  olaylarEl.innerHTML = an.olaylar
    .slice(0, 12)
    .map((e) => `<li>${e.mesaj}</li>`)
    .join("");

  duraklatBtn.textContent = an.duraklatildi ? "Devam et" : "Duraklat";
  acilBtn.textContent = an.acilDurum ? "Normale dön" : "Acil durum";
  acilBtn.classList.toggle("aktif", an.acilDurum);
  geriAlBtn.disabled = !an.geriAlinabilir;
  for (const btn of hizBtnleri) btn.classList.toggle("aktif", Number(btn.dataset.hiz) === an.hiz);
  for (const btn of modelBtnleri) btn.classList.toggle("aktif", btn.dataset.model === sahne.isikModeli);
}

let onceki = performance.now();

function kare(simdi: number): void {
  const dt = Math.min(0.05, (simdi - onceki) / 1000);
  onceki = simdi;
  kavsak.adim(dt);

  const an = kavsak.anlik();
  sahne.senkronizeEt(an);
  sahne.ciz();
  paneliGuncelle(an);

  requestAnimationFrame(kare);
}

requestAnimationFrame(kare);
