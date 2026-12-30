import * as THREE from "three";
import type { AracTuru } from "../domain/AracTuru";
import type { KavsakGorunumu } from "../domain/KavsakSimulasyonu";
import { aracKonumu } from "./aracKonumu";
import { arabaRengiSec, modelYukle, sablonKopyala } from "./modelAraclari";

const ARABA_RENKLERI = ["blue", "red", "yellow", "black", "silver", "white"];
const ARABA_BOYU = 2.6;
const OTOBUS_BOYU = 4;
const YOL_YUKSEKLIGI = 0.05;

const rastgeleSec = <T>(liste: readonly T[]): T => liste[Math.floor(Math.random() * liste.length)]!;

/** Simülasyondaki araçları 3D modellerle eşler. */
export class AracGorunumleri {
  readonly nesne = new THREE.Group();
  private readonly gorunumler = new Map<string, THREE.Group>();
  private arabalar: THREE.Group[] = [];
  private otobus: THREE.Group | null = null;

  async yukle(): Promise<void> {
    const [araba1, araba2, otobus] = await Promise.all([
      modelYukle("/models/car.glb", ARABA_BOYU),
      modelYukle("/models/car2.glb", ARABA_BOYU),
      modelYukle("/models/bus.glb", OTOBUS_BOYU),
    ]);
    this.arabalar = [araba1, araba2].filter((m) => m !== null);
    this.otobus = otobus;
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
    if (tur === "otobus" && this.otobus) return sablonKopyala(this.otobus);
    if (this.arabalar.length > 0) {
      const araba = sablonKopyala(rastgeleSec(this.arabalar));
      arabaRengiSec(araba, rastgeleSec(ARABA_RENKLERI));
      return araba;
    }
    // Hiçbir model yüklenemediyse araç kutu olarak görünür.
    return new THREE.Group().add(
      new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.5, 1.4), new THREE.MeshStandardMaterial({ color: 0x3b82f6 })),
    );
  }
}
