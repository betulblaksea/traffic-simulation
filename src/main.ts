import { KavsakArayuzu } from "./patterns/facade/KavsakArayuzu";
import { KavsakSahnesi } from "./view/KavsakSahnesi";
import { Panel } from "./view/Panel";

/** Sekme arka planda kalınca simülasyonun sıçramasını önler (sn). */
const EN_UZUN_KARE = 0.05;

const kavsak = new KavsakArayuzu();
const sahne = new KavsakSahnesi(document.querySelector<HTMLCanvasElement>("#scene")!);
const panel = new Panel(kavsak, sahne);

let onceki = performance.now();

function kare(simdi: number): void {
  kavsak.adim(Math.min(EN_UZUN_KARE, (simdi - onceki) / 1000));
  onceki = simdi;

  const an = kavsak.anlik();
  sahne.senkronizeEt(an);
  sahne.ciz();
  panel.guncelle(an);

  requestAnimationFrame(kare);
}

requestAnimationFrame(kare);
