/** Gerçek süreyi, duraklatma ve hız ayarına göre simülasyon süresine çevirir. */
export class SimulasyonSaati {
  duraklatildi = false;
  hiz = 1;

  simSuresi(dt: number): number {
    return this.duraklatildi ? 0 : dt * this.hiz;
  }
}
