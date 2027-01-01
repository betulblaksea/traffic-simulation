import { RENK_ETIKET } from "../domain/IsikRengi";
import { YONLER, YON_ETIKET } from "../domain/Yon";
import type { ArayuzGorunumu } from "../patterns/facade/KavsakArayuzu";

export function durumMetni(an: ArayuzGorunumu): string {
  return [
    `Faz: ${fazMetni(an)}`,
    `Geçen: ${an.gecen}`,
    `Hız: ${an.hiz}x${an.duraklatildi ? " · duraklatıldı" : ""}`,
    `Son geri alınan: ${geriAlmaMetni(an)}`,
    "",
    ...YONLER.map((y) => `${YON_ETIKET[y]}: ${RENK_ETIKET[an.renkler[y]]} · kuyruk ${an.kuyruklar[y]}`),
  ].join("\n");
}

export function istatistikMetni({ yesilSayilari }: ArayuzGorunumu): string {
  return yesilSayilari ? YONLER.map((y) => `${YON_ETIKET[y]}: ${yesilSayilari[y]}`).join("\n") : "";
}

function fazMetni({ acilDurum, ambulansOnceligi, faz: [a, b] }: ArayuzGorunumu): string {
  if (acilDurum) return "acil durum";
  return `${YON_ETIKET[a]} – ${YON_ETIKET[b]}${ambulansOnceligi ? " · ambulans bekliyor" : ""}`;
}

function geriAlmaMetni({ sonGeriAlma }: ArayuzGorunumu): string {
  if (!sonGeriAlma) return "—";
  return sonGeriAlma.basarili ? sonGeriAlma.ad : `${sonGeriAlma.ad} (alınamadı, araç geçti)`;
}
