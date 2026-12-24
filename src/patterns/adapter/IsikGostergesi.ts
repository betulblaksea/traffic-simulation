import type * as THREE from "three";
import type { IsikRengi } from "../../domain/IsikRengi";

export interface IsikGostergesi {
  readonly nesne: THREE.Object3D;
  goster(renk: IsikRengi): void;
}

export const LAMBA_RENGI: Record<IsikRengi, number> = {
  kirmizi: 0xff2222,
  sari: 0xffcc00,
  yesil: 0x22cc55,
};
