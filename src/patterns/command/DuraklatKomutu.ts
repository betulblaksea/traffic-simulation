import type { KavsakArayuzu } from "../facade/KavsakArayuzu";
import type { Komut } from "./Komut";

export class DuraklatKomutu implements Komut {
  private onceki = false;

  constructor(private readonly kavsak: KavsakArayuzu) {}

  get ad(): string {
    return this.onceki ? "Devam et" : "Duraklat";
  }

  calistir(): void {
    this.onceki = this.kavsak.duraklatildi;
    this.kavsak.duraklatildi = !this.onceki;
  }

  geriAl(): void {
    this.kavsak.duraklatildi = this.onceki;
  }
}
