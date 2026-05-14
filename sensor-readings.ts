const sensorReading1: {
    type: string;
    value: number;
    isCritical?: boolean
} = {
    type: "temperature",
    value: 25,
    isCritical: false
}

const sensorReading2: typeof sensorReading1 = {
    type: "radiation",
    value: 150
}