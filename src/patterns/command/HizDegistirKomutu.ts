import type { KavsakArayuzu } from "../facade/KavsakArayuzu";
import type { Komut } from "./Komut";

export class HizDegistirKomutu implements Komut {
  private onceki = 1;

  constructor(
    private readonly kavsak: KavsakArayuzu,
    private readonly yeniHiz: number,
  ) {}

  get ad(): string {
    return `Hız ${this.yeniHiz}x`;
  }

  calistir(): void {
    this.onceki = this.kavsak.hiz;
    this.kavsak.hiz = this.yeniHiz;
  }

  geriAl(): void {
    this.kavsak.hiz = this.onceki;
  }
}
