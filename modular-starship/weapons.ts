import { WeaponSystem } from "./types";

export class Weapons implements WeaponSystem {
    public target: string | null;
  constructor(target: string | null) {
    this.target = target;
  }

  public lockTarget(target: string | null): void {
    this.target = target;
    console.log("Target locked:", this.target);
  }
  public fire(): void {
    console.log("Fire!");
  }
}