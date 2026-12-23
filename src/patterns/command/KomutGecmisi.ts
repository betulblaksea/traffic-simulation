import type { Komut } from "./Komut";

export class KomutGecmisi {
  private gecmis: Komut[] = [];

  calistir(komut: Komut): void {
    komut.calistir();
    this.gecmis.push(komut);
    if (this.gecmis.length > 20) this.gecmis.shift();
  }

  geriAl(): Komut | undefined {
    const komut = this.gecmis.pop();
    komut?.geriAl();
    return komut;
  }

  get bos(): boolean {
    return this.gecmis.length === 0;
  }
}
