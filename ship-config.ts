interface ShipConfig {
    engineType: string;
    maxSpeed: number;
    shieldCapacity: number
}

type PartialShipConfig = Partial<ShipConfig>;
type ReadonlyShipConfig = Readonly<ShipConfig>;

const initialConfig: ShipConfig = { engineType: "main", maxSpeed: 100, shieldCapacity: 50 };
const configUpdate: PartialShipConfig = { engineType: "secondary"};
const readOnlyConfig: ReadonlyShipConfig = initialConfig;