import type { SimulasyonSaati } from "../../domain/SimulasyonSaati";
import type { Komut } from "./Komut";

export class HizDegistirKomutu implements Komut {
  readonly ad: string;
  private onceki = 1;

  constructor(
    private readonly saat: SimulasyonSaati,
    private readonly yeni: number,
  ) {
    this.ad = `Hız ${yeni}x`;
  }

  calistir(): boolean {
    this.onceki = this.saat.hiz;
    this.saat.hiz = this.yeni;
    return this.onceki !== this.yeni;
  }

  geriAl(): boolean {
    this.saat.hiz = this.onceki;
    return true;
  }
}
