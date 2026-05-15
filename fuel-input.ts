const form = document.querySelector('#fuelForm') as HTMLFormElement;
const fuelInput = document.querySelector('#fuelInput') as HTMLInputElement;
const fuelButton = document.querySelector('#submitFuel') as HTMLButtonElement;
const message = document.querySelector('#message') as HTMLParagraphElement;

fuelButton.addEventListener('click', (event: MouseEvent) => {
    let validValue = true;
    const fuelValue = fuelInput.textContent;
    let fuelValueAsNumber;
    if (typeof fuelValue === 'string') {
        if (!isNaN(Number(fuelValue))) {
            fuelValueAsNumber = Number(fuelValue);
            if (fuelValueAsNumber < 0 || fuelValueAsNumber > 100) {
                validValue = false;
            }
        }
        else {
            validValue = false;
        }
    }
    else if (typeof fuelValue === 'number') {
        if (fuelValue < 0 || fuelValue > 100) {
            validValue = false;
        }
    }

    if (!validValue) {
        message.textContent = "Invalid fuel input. Please enter a number between 0 and 100.";
    } else {
        message.textContent = `"Fuel level set to: ${fuelInput.textContent}"`;
    }
})