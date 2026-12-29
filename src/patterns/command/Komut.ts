export interface Komut {
  readonly ad: string;
  /** İşlem bir şey değiştirmediyse false döner ve geçmişe yazılmaz. */
  calistir(): boolean;
  /** İşlem artık geri alınamıyorsa false döner. */
  geriAl(): boolean;
}
