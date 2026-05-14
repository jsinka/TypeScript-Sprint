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

const setThrusterPower = (thruster: "left" | "right"| "main", powerLevel: number): string => {
    const validThruster = Object.values(thrusters).find(sub => sub.name === thruster);

    if (!validThruster) {
        throw new Error(`Invalid thruster designation: ${thruster}`);
    } else if (powerLevel < 0 || powerLevel > 100) {
        throw new Error("Power level out of acceptable range (0-100)");
    }

    thrusters[thruster].powerLevel = powerLevel;

    return `${validThruster.name}: ${powerLevel}% output`;
}

console.log(setThrusterPower("left", 2))