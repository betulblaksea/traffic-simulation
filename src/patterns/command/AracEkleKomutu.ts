import type { KavsakSimulasyonu } from "../../domain/KavsakSimulasyonu";
import { YON_ETIKET, type Yon } from "../../domain/Yon";
import type { Arac } from "../factory/Arac";
import type { Komut } from "./Komut";

export class AracEkleKomutu implements Komut {
  readonly ad: string;
  private arac: Arac | null = null;

  constructor(
    private readonly sim: KavsakSimulasyonu,
    private readonly yon: Yon,
  ) {
    this.ad = `${YON_ETIKET[yon]} yönüne araç ekle`;
  }

  calistir(): boolean {
    this.arac = this.sim.aracEkle(this.yon);
    return this.arac !== null;
  }

  geriAl(): boolean {
    return this.arac !== null && this.sim.aracCikar(this.arac);
  }
}
