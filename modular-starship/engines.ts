import { EngineSystem } from "./types";

class Engines implements EngineSystem {
    powerLevel: number;
  constructor(powerLevel: number) {
    this.powerLevel = powerLevel;
  }

  setPower(powerLevel: number): void {
    this.powerLevel = powerLevel;
    console.log("Engine power set to:", this.powerLevel);
  }
}