import type { SimulasyonSaati } from "../../domain/SimulasyonSaati";
import type { Komut } from "./Komut";

export class DuraklatKomutu implements Komut {
  readonly ad: string;
  private onceki = false;

  constructor(
    private readonly saat: SimulasyonSaati,
    private readonly duraklat: boolean,
  ) {
    this.ad = duraklat ? "Duraklat" : "Devam et";
  }

  calistir(): boolean {
    this.onceki = this.saat.duraklatildi;
    this.saat.duraklatildi = this.duraklat;
    return this.onceki !== this.duraklat;
  }

  geriAl(): boolean {
    this.saat.duraklatildi = this.onceki;
    return true;
  }
}
