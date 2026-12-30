import * as THREE from "three";
import type { IsikRengi } from "../../domain/IsikRengi";
import { LAMBA_RENGI, YANAN_LAMBALAR, type IsikGostergesi, type Lamba } from "./IsikGostergesi";

// Lambaların yüksekliği, model boyuna oranla.
const LAMBA_YUKSEKLIGI: [Lamba, number][] = [
  ["kirmizi", 0.855],
  ["sari", 0.795],
  ["yesil", 0.7366],
];

// Bu modelde lambalar ayrı parça değil, dokuya boyalı. Adaptör üstlerine kendi lambalarını koyar.
export class TekParcaModelAdaptoru implements IsikGostergesi {
  readonly nesne = new THREE.Group();
  private lambalar = new Map<Lamba, THREE.Mesh>();

  constructor(model: THREE.Object3D) {
    const boy = new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3()).y;
    this.nesne.add(model);
    for (const [renk, oran] of LAMBA_YUKSEKLIGI) {
      const lamba = new THREE.Mesh(
        new THREE.SphereGeometry(boy * 0.027, 20, 14),
        new THREE.MeshBasicMaterial({ color: LAMBA_RENGI[renk], toneMapped: false }),
      );
      // Siperliğin altında kalmasın diye biraz önde durur.
      lamba.position.set(boy * 0.045, boy * oran, 0);
      this.nesne.add(lamba);
      this.lambalar.set(renk, lamba);
    }
    // Model +X yönüne bakıyor, sahne +Z bekliyor.
    this.nesne.rotation.y = -Math.PI / 2;
    this.goster("kirmizi");
  }

  goster(renk: IsikRengi): void {
    for (const [ad, lamba] of this.lambalar) lamba.visible = YANAN_LAMBALAR[renk].includes(ad);
  }
}
