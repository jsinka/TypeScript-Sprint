type Component = 
    | string
    | number
    | { type: "sensor"; status: string }
    | { type: "motor"; speed: number };

function getComponentInfo(component: Component) {
    if (typeof component === "string") {
        return `Component ID: ${component}`;
    }
    else if (typeof component === "number") {
        return `Component Value: ${component}`;
    }
    else if (typeof component === "object") {
        if (component === null) {
            return "Unknown Object Component";
        }
        else if (component.type === "sensor") {
            return `Sensor Status: ${component.status}`;
        }
        else if (component.type === "motor") {
            return `Motor Speed: ${component.speed}`;
        }
        else {
            return "Unknown Object Component";
        }
    }
    else {
        return "Invalid Component Type";
    }
}