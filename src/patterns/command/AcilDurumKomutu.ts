import type { KavsakSimulasyonu } from "../../domain/KavsakSimulasyonu";
import type { Komut } from "./Komut";

export class AcilDurumKomutu implements Komut {
  readonly ad: string;
  private onceki = false;

  constructor(
    private readonly sim: KavsakSimulasyonu,
    private readonly acik: boolean,
  ) {
    this.ad = acik ? "Acil durum" : "Normale dön";
  }

  calistir(): boolean {
    this.onceki = this.sim.acilDurum;
    this.sim.acilDurumAyarla(this.acik);
    return this.onceki !== this.acik;
  }

  geriAl(): boolean {
    this.sim.acilDurumAyarla(this.onceki);
    return true;
  }
}
