import { Arac } from "./Arac";

export class Ambulans extends Arac {
  readonly tur = "ambulans";
  readonly hiz = 1.3;
  override readonly oncelikli = true;
}
