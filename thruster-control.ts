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
        name: "Left Thruster",
        powerLevel: 0
    },
    right: {
        name: "Right Thruster",
        powerLevel: 0
    },
    main: {
        name: "Main Thruster",
        powerLevel: 0
    }
}

const setThrusterPower = (thruster: keyof Thrusters, powerLevel: number): string => {
    if (Object.values(thrusters).some(motors => motors.name != thruster)) {
        throw new Error(`Invalid thruster designation: ${thruster}`);
    }
    else if (Object.values(thrusters).some(motors => motors.powerLevel !== Math.min(Math.max( motors.powerLevel, 0)), 100)) {
        throw new Error("Power level out of acceptable range (0-100)");
    }

    thrusters[thruster].powerLevel = powerLevel;

    return `${thrusters[thruster].name}: ${powerLevel}% output`;
}