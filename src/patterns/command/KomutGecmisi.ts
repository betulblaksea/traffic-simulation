import type { Komut } from "./Komut";

const GECMIS_SINIRI = 20;

export interface GeriAlmaSonucu {
  ad: string;
  basarili: boolean;
}

/** Invoker: komutun ne yaptığını bilmeden çalıştırır, saklar ve geri alır. */
export class KomutGecmisi {
  private readonly gecmis: Komut[] = [];

  calistir(komut: Komut): void {
    if (!komut.calistir()) return;
    this.gecmis.push(komut);
    if (this.gecmis.length > GECMIS_SINIRI) this.gecmis.shift();
  }

  geriAl(): GeriAlmaSonucu | null {
    const komut = this.gecmis.pop();
    return komut ? { ad: komut.ad, basarili: komut.geriAl() } : null;
  }

  get bos(): boolean {
    return this.gecmis.length === 0;
  }
}
