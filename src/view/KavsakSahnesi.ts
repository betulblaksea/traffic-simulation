import * as THREE from "three";
import type { KavsakGorunumu } from "../domain/KavsakSimulasyonu";
import { AracGorunumleri } from "./AracGorunumleri";
import { agaclariYukle, gunesIsigi, yollariYukle, zemin } from "./cevre";
import { IsikGorunumleri, type IsikModeli } from "./IsikGorunumleri";

export type { IsikModeli };

/** Kamerayı ve çizimi yönetir, araç ve ışıkları kendi görünüm sınıflarına bırakır. */
export class KavsakSahnesi {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly sahne = new THREE.Scene();
  private readonly kamera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
  private readonly araclar = new AracGorunumleri();
  private readonly isiklar = new IsikGorunumleri();
  private hazir = false;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.setClearColor(0x87a0b8);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.kamera.position.set(15.5, 17, 15.5);
    this.kamera.lookAt(0, 0, 0);
    this.sahne.add(gunesIsigi(), zemin(), this.araclar.nesne, this.isiklar.nesne);

    this.boyutlandir();
    window.addEventListener("resize", () => this.boyutlandir());
    void this.yukle();
  }

  get isikModeli(): IsikModeli {
    return this.isiklar.model;
  }

  isikModeliSec(model: IsikModeli): void {
    this.isiklar.modelSec(model);
  }

  senkronizeEt(an: KavsakGorunumu): void {
    if (!this.hazir) return;
    this.isiklar.senkronizeEt(an.renkler);
    this.araclar.senkronizeEt(an.araclar);
  }

  ciz(): void {
    this.renderer.render(this.sahne, this.kamera);
  }

  private async yukle(): Promise<void> {
    const [yollar, agaclar] = await Promise.all([
      yollariYukle(),
      agaclariYukle(),
      this.araclar.yukle(),
      this.isiklar.yukle(),
    ]);
    this.sahne.add(yollar, agaclar);
    this.hazir = true;
  }

  private boyutlandir(): void {
    const c = this.renderer.domElement;
    this.renderer.setSize(c.clientWidth, c.clientHeight, false);
    this.kamera.aspect = c.clientWidth / Math.max(c.clientHeight, 1);
    this.kamera.updateProjectionMatrix();
  }
}
