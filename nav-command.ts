type Timestamp = { timestamp: Date };

type Destination = { planetName: string; sector: string } & Timestamp;

type WarpDrive = { warpFactor: number } & Timestamp;

type NavigationCommand = Destination | WarpDrive;

const destination: Destination = {
    planetName: "Mars",
    sector: "Solar System",
    timestamp: new Date()
}

const warpDrive: WarpDrive = {
    warpFactor: 500,
    timestamp: new Date(500)
}

const navigationCommand: NavigationCommand = destination;