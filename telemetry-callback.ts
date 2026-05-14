type TelemetryCallback = {
    (sensorReading: number, timeOfReading: number): void;
};

const logTelemetry: TelemetryCallback = (data, timestamp) => {
    console.log(`Data: ${data}, Timestamp: ${timestamp}`);
}