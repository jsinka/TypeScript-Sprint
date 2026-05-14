type Thruster = {
    name: string;
    powerLevel: number;
}

type Thrusters = {
    left: Thruster;
    right: Thruster;
    main: Thruster;
}

const thrusters: Thrusters = {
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

const setThrusterPower = (thruster: "left" | "right" | "main", powerLevel: number): string => {

    if (!thrusters[thruster]) {
        throw new Error(`Invalid thruster designation: ${thruster}`);
    }
    
    if (powerLevel < 0 || powerLevel > 100) {
        throw new Error("Power level out of acceptable range (0-100)");
    }

    thrusters[thruster].powerLevel = powerLevel;

    return `${thrusters[thruster].name}: ${powerLevel}% output`;
}