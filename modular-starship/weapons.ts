import { WeaponSystem } from "./types";

export class Weapons implements WeaponSystem {
  constructor(public target: string | null) {}

  lockTarget(target: string | null): void {
    this.target = target;
    console.log("Target locked:", this.target);
  }
  fire(): void {
    console.log("Fire!");
  }
}