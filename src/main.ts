import { RENK_ETIKET, type IsikRengi } from "./domain/IsikRengi";
import { YON_ETIKET, type Yon } from "./domain/Yon";
import { AracEkleKomutu } from "./patterns/command/AracEkleKomutu";
import { DuraklatKomutu } from "./patterns/command/DuraklatKomutu";
import { HizDegistirKomutu } from "./patterns/command/HizDegistirKomutu";
import { KomutGecmisi } from "./patterns/command/KomutGecmisi";
import { KavsakArayuzu } from "./patterns/facade/KavsakArayuzu";
import { KavsakSahnesi, type IsikModeli } from "./view/KavsakSahnesi";

const canvas = document.querySelector<HTMLCanvasElement>("#scene")!;
const durumEl = document.querySelector<HTMLPreElement>("#status")!;
const olaylarEl = document.querySelector<HTMLUListElement>("#events")!;
const duraklatBtn = document.querySelector<HTMLButtonElement>("#pause")!;
const geriAlBtn = document.querySelector<HTMLButtonElement>("#undo")!;
const hizBtnleri = document.querySelectorAll<HTMLButtonElement>("button[data-hiz]");
const modelBtnleri = document.querySelectorAll<HTMLButtonElement>("button[data-model]");

const kavsak = new KavsakArayuzu();
const sahne = new KavsakSahnesi(canvas);
const gecmis = new KomutGecmisi();
let sonGeriAlinan = "—";

document.querySelector("#add-vehicle")!.addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest("button[data-dir]");
  if (btn) gecmis.calistir(new AracEkleKomutu(kavsak, btn.getAttribute("data-dir") as Yon));
});

duraklatBtn.addEventListener("click", () => gecmis.calistir(new DuraklatKomutu(kavsak)));

for (const btn of hizBtnleri) {
  btn.addEventListener("click", () => {
    const hiz = Number(btn.dataset.hiz);
    if (hiz !== kavsak.hiz) gecmis.calistir(new HizDegistirKomutu(kavsak, hiz));
  });
}

for (const btn of modelBtnleri) {
  btn.addEventListener("click", () => sahne.isikModeliSec(btn.dataset.model as IsikModeli));
}

geriAlBtn.addEventListener("click", () => {
  const komut = gecmis.geriAl();
  if (komut) sonGeriAlinan = komut.ad;
});

let onceki = performance.now();

function kare(simdi: number): void {
  const dt = Math.min(0.05, (simdi - onceki) / 1000);
  onceki = simdi;
  kavsak.adim(dt);
  sahne.senkronizeEt(kavsak);
  sahne.ciz();

  const s = kavsak.anlik();
  const [a, b] = s.faz.split("-") as Yon[];
  durumEl.textContent = [
    `Faz: ${YON_ETIKET[a!]} – ${YON_ETIKET[b!]}`,
    `Geçen: ${s.gecen}`,
    `Hız: ${kavsak.hiz}x${kavsak.duraklatildi ? " · duraklatıldı" : ""}`,
    `Son geri alınan: ${sonGeriAlinan}`,
    "",
    ...Object.entries(s.renkler).map(
      ([d, c]) => `${YON_ETIKET[d as Yon]}: ${RENK_ETIKET[c as IsikRengi]} · kuyruk ${s.kuyruklar[d]}`,
    ),
  ].join("\n");

  olaylarEl.innerHTML = s.olaylar
    .slice(0, 12)
    .map((e) => `<li>${e.mesaj}</li>`)
    .join("");

  duraklatBtn.textContent = kavsak.duraklatildi ? "Devam et" : "Duraklat";
  geriAlBtn.disabled = gecmis.bos;
  for (const btn of hizBtnleri) btn.classList.toggle("aktif", Number(btn.dataset.hiz) === kavsak.hiz);
  for (const btn of modelBtnleri) btn.classList.toggle("aktif", btn.dataset.model === sahne.isikModeli);

  requestAnimationFrame(kare);
}

requestAnimationFrame(kare);
