import * as THREE from "three";
import type { AracTuru } from "../domain/AracTuru";
import type { KavsakGorunumu } from "../domain/KavsakSimulasyonu";
import { aracKonumu } from "./aracKonumu";
import { arabaRengiSec, modelYukle, sablonKopyala } from "./modelAraclari";

const ARABA_RENKLERI = ["blue", "red", "yellow", "black", "silver", "white"];
const MODELLER: Record<AracTuru, { boy: number; dosyalar: string[] }> = {
  araba: { boy: 2.6, dosyalar: ["/models/car.glb", "/models/car2.glb"] },
  otobus: { boy: 4, dosyalar: ["/models/bus.glb"] },
  ambulans: { boy: 3, dosyalar: ["/models/ambulans.glb"] },
};
const YOL_YUKSEKLIGI = 0.05;

const rastgeleSec = <T>(liste: readonly T[]): T => liste[Math.floor(Math.random() * liste.length)]!;

/** Simülasyondaki araçları 3D modellerle eşler. */
export class AracGorunumleri {
  readonly nesne = new THREE.Group();
  private readonly gorunumler = new Map<string, THREE.Group>();
  private readonly sablonlar = new Map<AracTuru, THREE.Group[]>();

  async yukle(): Promise<void> {
    await Promise.all(
      (Object.keys(MODELLER) as AracTuru[]).map(async (tur) => {
        const { boy, dosyalar } = MODELLER[tur];
        const modeller = await Promise.all(dosyalar.map((url) => modelYukle(url, boy)));
        this.sablonlar.set(tur, modeller.filter((m) => m !== null));
      }),
    );
  }

  senkronizeEt(araclar: KavsakGorunumu["araclar"]): void {
    const gorulen = new Set<string>();
    for (const { arac, sira } of araclar) {
      gorulen.add(arac.id);
      const gorunum = this.gorunumler.get(arac.id) ?? this.ekle(arac.id, arac.tur);
      const { x, z, aci } = aracKonumu(arac, sira);
      gorunum.position.set(x, YOL_YUKSEKLIGI, z);
      gorunum.rotation.y = aci;
    }
    for (const [id, gorunum] of this.gorunumler) {
      if (gorulen.has(id)) continue;
      this.nesne.remove(gorunum);
      this.gorunumler.delete(id);
    }
  }

  private ekle(id: string, tur: AracTuru): THREE.Group {
    const gorunum = this.modelOlustur(tur);
    this.gorunumler.set(id, gorunum);
    this.nesne.add(gorunum);
    return gorunum;
  }

  private modelOlustur(tur: AracTuru): THREE.Group {
    const sablonlar = this.sablonlar.get(tur) ?? [];
    if (sablonlar.length > 0) {
      const model = sablonKopyala(rastgeleSec(sablonlar));
      if (tur === "araba") arabaRengiSec(model, rastgeleSec(ARABA_RENKLERI));
      return model;
    }
    // Model yüklenemediyse araç kutu olarak görünür.
    return new THREE.Group().add(
      new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.5, 1.4), new THREE.MeshStandardMaterial({ color: 0x3b82f6 })),
    );
  }
}
