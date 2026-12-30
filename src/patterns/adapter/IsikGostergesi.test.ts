import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { AlmancaModelAdaptoru } from "./AlmancaModelAdaptoru";
import { TekParcaModelAdaptoru } from "./TekParcaModelAdaptoru";

function parca(ad: string): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial());
  m.name = ad;
  return m;
}

describe("Adapter", () => {
  it("renk Almanca adlı lambaya çevrilir", () => {
    const [rot, gelb, grun] = ["lichtanimation rot", "lichtanimation gelb", "lichtanimation grün"].map(parca);
    const model = new THREE.Group().add(parca("ampel"), rot!, gelb!, grun!);
    const isik = new AlmancaModelAdaptoru(model);
    const guc = () => [rot, gelb, grun].map((m) => (m!.material as THREE.MeshStandardMaterial).emissiveIntensity);

    isik.goster("sari");
    expect(guc()).toEqual([0, 2, 0]);
    isik.goster("yesil");
    expect(guc()).toEqual([0, 0, 2]);
    isik.goster("kirmiziSari");
    expect(guc()).toEqual([2, 2, 0]);
  });

  it("lambaları olmayan modelde hata verir", () => {
    expect(() => new AlmancaModelAdaptoru(new THREE.Group().add(parca("ampel")))).toThrow();
  });

  it("tek parça modelde sadece istenen lamba görünür", () => {
    const govde = parca("TrafficLight");
    const isik = new TekParcaModelAdaptoru(govde);
    isik.goster("yesil");
    const gorunen = isik.nesne.children.filter((c) => c !== govde && c.visible);
    expect(gorunen).toHaveLength(1);
    expect(((gorunen[0] as THREE.Mesh).material as THREE.MeshBasicMaterial).color.getHex()).toBe(0x22cc55);
  });
});
