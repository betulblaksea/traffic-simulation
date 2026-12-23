import { KavsakSimulasyonu } from "../../domain/KavsakSimulasyonu";
import type { Yon } from "../../domain/Yon";
import type { Arac } from "../factory/Arac";

export class KavsakArayuzu {
  private readonly sim = new KavsakSimulasyonu();

  duraklatildi = false;
  hiz = 1;

  get kuyruklar() {
    return this.sim.kuyruklar;
  }

  aracEkle(yon: Yon): Arac | null {
    return this.sim.aracEkle(yon);
  }

  aracCikar(arac: Arac): boolean {
    return this.sim.aracCikar(arac);
  }

  adim(dt: number): void {
    if (this.duraklatildi) return;
    this.sim.adim(dt * this.hiz);
  }

  anlik() {
    return this.sim.anlik();
  }
}
