import { WeaponSystem } from "./types";

export default class Weapons implements WeaponSystem {
    target: string | null;
  constructor(target: string | null) {
    this.target = target;
  }

  lockTarget(target: string | null): void {
    this.target = target;
    console.log("Target locked:", this.target);
  }
  fire(): void {
    console.log("Fire!");
  }
}