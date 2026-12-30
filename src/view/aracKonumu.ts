import type { Yon } from "../domain/Yon";
import type { Arac } from "../patterns/factory/Arac";

/** Kavşak merkezinden bekleyen ilk araca uzaklık. */
const DURMA_CIZGISI = 7.5;
/** Kuyruktaki iki araç arasındaki mesafe. */
const ARAC_ARALIGI = 3;
/** İlerleme 1 arttığında alınan yol. */
const ILERLEME_YOLU = 5;
/** Şerit ortasının yol ortasına uzaklığı. */
const SERIT = 1.2;

export interface Konum {
  x: number;
  z: number;
  aci: number;
}

const YON_KONUMU: Record<Yon, (uzaklik: number) => Konum> = {
  kuzey: (u) => ({ x: -SERIT, z: -u, aci: 0 }),
  guney: (u) => ({ x: SERIT, z: u, aci: Math.PI }),
  dogu: (u) => ({ x: u, z: -SERIT, aci: -Math.PI / 2 }),
  bati: (u) => ({ x: -u, z: SERIT, aci: Math.PI / 2 }),
};

export function aracKonumu(arac: Pick<Arac, "yon" | "bekliyor" | "ilerleme">, sira: number): Konum {
  const uzaklik = arac.bekliyor
    ? DURMA_CIZGISI + sira * ARAC_ARALIGI
    : DURMA_CIZGISI - arac.ilerleme * ILERLEME_YOLU;
  return YON_KONUMU[arac.yon](uzaklik);
}
