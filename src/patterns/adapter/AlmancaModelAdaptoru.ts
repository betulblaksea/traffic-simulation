import * as THREE from "three";
import type { IsikRengi } from "../../domain/IsikRengi";
import { LAMBA_RENGI, YANAN_LAMBALAR, type IsikGostergesi, type Lamba } from "./IsikGostergesi";

// Modeldeki lamba adları: rot, gelb, grün. "ü" dosyada bozuk olduğu için "gr" aranır.
const ALMANCA_AD: [string, Lamba][] = [
  ["rot", "kirmizi"],
  ["gelb", "sari"],
  ["gr", "yesil"],
];

export class AlmancaModelAdaptoru implements IsikGostergesi {
  private lambalar = new Map<Lamba, THREE.MeshStandardMaterial>();

  constructor(readonly nesne: THREE.Object3D) {
    nesne.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const ad = o.name.toLowerCase();
      const eslesen = ALMANCA_AD.find(([almanca]) => ad.includes(almanca));
      if (eslesen) this.lambalar.set(eslesen[1], o.material as THREE.MeshStandardMaterial);
    });
    if (this.lambalar.size !== 3) throw new Error("Modelde rot, gelb ve grün lambaları bulunamadı");
    this.goster("kirmizi");
  }

  goster(renk: IsikRengi): void {
    for (const [lamba, mat] of this.lambalar) {
      const acik = YANAN_LAMBALAR[renk].includes(lamba);
      mat.color.setHex(acik ? LAMBA_RENGI[lamba] : 0x111111);
      mat.emissive.setHex(acik ? LAMBA_RENGI[lamba] : 0x000000);
      mat.emissiveIntensity = acik ? 2 : 0;
      mat.toneMapped = false;
    }
  }
}
