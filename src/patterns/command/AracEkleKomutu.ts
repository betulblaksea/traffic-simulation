import { YON_ETIKET, type Yon } from "../../domain/Yon";
import type { KavsakArayuzu } from "../facade/KavsakArayuzu";
import type { Arac } from "../factory/Arac";
import type { Komut } from "./Komut";

export class AracEkleKomutu implements Komut {
  private arac: Arac | null = null;

  constructor(
    private readonly kavsak: KavsakArayuzu,
    private readonly yon: Yon,
  ) {}

  get ad(): string {
    return `${YON_ETIKET[this.yon]} yönüne araç ekle`;
  }

  calistir(): void {
    this.arac = this.kavsak.aracEkle(this.yon);
  }

  // Araç kavşağa girmeye başladıysa geri alınamaz.
  geriAl(): void {
    if (this.arac) this.kavsak.aracCikar(this.arac);
    this.arac = null;
  }
}
