type Thruster = {
    name: string;
    powerLevel: number
}

type Thrusters = {
    left: Thruster;
    right: Thruster;
    main: Thruster
}

let thrusters: Thrusters = {
    left: {
        name: "left",
        powerLevel: 0
    },
    right: {
        name: "right",
        powerLevel: 0
    },
    main: {
        name: "main",
        powerLevel: 0
    }
}

const setThrusterPower = (thruster: string, powerLevel: number): string => {
    const validThruster = Object.values(thrusters).find(sub => sub.name === thruster);

    // 2. Validate input - MUST match the test's expected error string exactly
    if (!validThruster || typeof powerLevel !== 'number') {
        throw new Error("Function requires valid thruster name and numeric power level for engine control");
    }

    if (!validThruster) {
        throw new Error(`Invalid thruster designation: ${thruster}`);
    } else if (powerLevel < 0 || powerLevel > 100) {
        throw new Error("Power level out of acceptable range (0-100)");
    }

    validThruster.powerLevel = powerLevel;

    // 5. Generate the status update string
    const statusUpdate = `${validThruster.name} engine status: ${powerLevel}% power level`;

    // 6. Cockpit display validation check
    if (typeof statusUpdate !== 'string' || statusUpdate === "") {
        throw new Error("Must return readable status updates for cockpit display");
    }

    return statusUpdate;
}