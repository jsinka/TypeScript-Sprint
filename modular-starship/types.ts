export interface NavSystem {
    x: number;
    y: number;
    z: number
}

export interface EngineSystem { powerLevel: number }

export interface WeaponSystem { target: string | null }