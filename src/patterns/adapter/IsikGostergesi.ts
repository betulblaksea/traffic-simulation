import type * as THREE from "three";
import type { IsikRengi } from "../../domain/IsikRengi";

export interface IsikGostergesi {
  readonly nesne: THREE.Object3D;
  goster(renk: IsikRengi): void;
}

export type Lamba = "kirmizi" | "sari" | "yesil";

export const LAMBA_RENGI: Record<Lamba, number> = {
  kirmizi: 0xff2222,
  sari: 0xffcc00,
  yesil: 0x22cc55,
};

export const YANAN_LAMBALAR: Record<IsikRengi, readonly Lamba[]> = {
  kirmizi: ["kirmizi"],
  kirmiziSari: ["kirmizi", "sari"],
  yesil: ["yesil"],
  sari: ["sari"],
};
