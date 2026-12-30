import * as THREE from "three";
import type { IsikRengi } from "../domain/IsikRengi";
import type { Yon } from "../domain/Yon";
import { AlmancaModelAdaptoru } from "../patterns/adapter/AlmancaModelAdaptoru";
import type { IsikGostergesi } from "../patterns/adapter/IsikGostergesi";
import { TekParcaModelAdaptoru } from "../patterns/adapter/TekParcaModelAdaptoru";
import { modelYukle, sablonKopyala } from "./modelAraclari";

export type IsikModeli = "almanca" | "tekParca";

const ISIK_MODELLERI: Record<
  IsikModeli,
  { url: string; adaptor: new (model: THREE.Object3D) => IsikGostergesi }
> = {
  almanca: { url: "/models/traffic_light__animation.glb", adaptor: AlmancaModelAdaptoru },
  tekParca: { url: "/models/traffic_light.glb", adaptor: TekParcaModelAdaptoru },
};

const ISIK_BOYU = 3.5;
/** Direklerin kavşak merkezine uzaklığı. */
const KOSE = 3.2;
const YERLER: { yon: Yon; x: number; z: number; aci: number }[] = [
  { yon: "kuzey", x: -KOSE, z: -KOSE, aci: Math.PI },
  { yon: "guney", x: KOSE, z: KOSE, aci: 0 },
  { yon: "dogu", x: KOSE, z: -KOSE, aci: Math.PI / 2 },
  { yon: "bati", x: -KOSE, z: KOSE, aci: -Math.PI / 2 },
];

/** Dört ışığı seçili 3D modelle sahneye koyar. */
export class IsikGorunumleri {
  readonly nesne = new THREE.Group();
  private readonly gostergeler = new Map<Yon, IsikGostergesi>();
  private readonly sablonlar = new Map<IsikModeli, THREE.Group>();
  private secili: IsikModeli = "almanca";

  get model(): IsikModeli {
    return this.secili;
  }

  async yukle(): Promise<void> {
    const adlar = Object.keys(ISIK_MODELLERI) as IsikModeli[];
    await Promise.all(
      adlar.map(async (ad) => {
        const model = await modelYukle(ISIK_MODELLERI[ad].url, ISIK_BOYU);
        if (model) this.sablonlar.set(ad, model);
      }),
    );
    this.yerlestir();
  }

  modelSec(model: IsikModeli): void {
    this.secili = model;
    this.yerlestir();
  }

  senkronizeEt(renkler: Record<Yon, IsikRengi>): void {
    for (const [yon, gosterge] of this.gostergeler) gosterge.goster(renkler[yon]);
  }

  private yerlestir(): void {
    const sablon = this.sablonlar.get(this.secili);
    if (!sablon) return;
    this.nesne.clear();
    this.gostergeler.clear();
    for (const { yon, x, z, aci } of YERLER) {
      const gosterge = new ISIK_MODELLERI[this.secili].adaptor(sablonKopyala(sablon));
      const direk = new THREE.Group().add(gosterge.nesne);
      direk.position.set(x, 0, z);
      direk.rotation.y = aci;
      this.nesne.add(direk);
      this.gostergeler.set(yon, gosterge);
    }
  }
}
