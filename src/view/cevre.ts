import * as THREE from "three";
import { modelYukle } from "./modelAraclari";
import { kavsakKur, yolParcalariniYukle } from "./yolKiti";

const ZEMIN_YARICAPI = 70;
const AGAC_BOYU = 5;
const AGAC_HALKALARI = [12, 22, 32];
const AGAC_ACI_ARALIGI = 0.9;
/** Yola bu kadar yakın yere ağaç konmaz. */
const YOL_PAYI = 7;

export function gunesIsigi(): THREE.Group {
  const gunes = new THREE.DirectionalLight(0xffffff, 1.4);
  gunes.position.set(10, 20, 8);
  return new THREE.Group().add(
    new THREE.AmbientLight(0xffffff, 0.55),
    new THREE.HemisphereLight(0xdbeafe, 0x556677, 0.7),
    gunes,
  );
}

export function zemin(): THREE.Mesh {
  const z = new THREE.Mesh(
    new THREE.CircleGeometry(ZEMIN_YARICAPI, 48),
    new THREE.MeshStandardMaterial({ color: 0x5f8f55, roughness: 0.92 }),
  );
  z.rotation.x = -Math.PI / 2;
  z.position.y = -0.08;
  return z;
}

export async function yollariYukle(): Promise<THREE.Group> {
  try {
    return kavsakKur(await yolParcalariniYukle());
  } catch (e) {
    console.error("Yol modeli yüklenemedi", e);
    return new THREE.Group();
  }
}

export async function agaclariYukle(): Promise<THREE.Group> {
  const agaclar = new THREE.Group();
  const sablon = await modelYukle("/models/oak_trees.glb", AGAC_BOYU);
  if (!sablon) return agaclar;
  yapraklariAyarla(sablon);
  for (let aci = 0; aci < Math.PI * 2; aci += AGAC_ACI_ARALIGI) {
    for (const uzaklik of AGAC_HALKALARI) {
      const x = Math.cos(aci) * uzaklik;
      const z = Math.sin(aci) * uzaklik;
      if (Math.abs(x) < YOL_PAYI || Math.abs(z) < YOL_PAYI) continue;
      const agac = sablon.clone(true);
      agac.position.set(x, agac.position.y, z);
      agac.rotation.y = aci;
      agaclar.add(agac);
    }
  }
  return agaclar;
}

function yapraklariAyarla(sablon: THREE.Group): void {
  sablon.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    const yaprak = o.name.toLowerCase().includes("leaf");
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
      m.side = THREE.DoubleSide;
      if (yaprak) {
        m.transparent = true;
        m.alphaTest = 0.4;
      }
    }
  });
}
