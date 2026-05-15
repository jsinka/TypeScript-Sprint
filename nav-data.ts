interface NavigationLogEntry {
    timestamp: number;
    coordinates: [number, number, number];
    speed: number;
    event: string;
    notes: string
}

type NavigationData = Pick<NavigationLogEntry, "timestamp" | "coordinates">;
type LogSummary = Omit<NavigationLogEntry, "notes">;

const navData: NavigationData = { timestamp: 10, coordinates: [1, 2, 3] };
const logSmry: LogSummary = { timestamp: 15, coordinates: [9, 8, 7], speed: 999, event: "wow" };