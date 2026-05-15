const form = document.querySelector('#fuelForm') as HTMLFormElement;
const fuelInput = form.elements.namedItem('fuelInput') as HTMLInputElement;
const message = document.querySelector('#message') as HTMLParagraphElement;

const fuelButton = form.elements.namedItem('submitFuel') as HTMLButtonElement;

if (fuelButton) {
    fuelButton.addEventListener('click', (event: MouseEvent) => {
        event.preventDefault;
        let validValue = true;
        const fuelValue = fuelInput.textContent;
        let fuelValueAsNumber = Number(fuelValue);
        if (!isNaN(fuelValueAsNumber)) {
            if (fuelValueAsNumber < 0 || fuelValueAsNumber > 100) {
                validValue = false;
            }
        }
        else {
            validValue = false;
        }

        if (!validValue) {
            message.textContent = "Invalid fuel input. Please enter a number between 0 and 100.";
        } else {
            message.textContent = `Fuel level set to: ${fuelValue}`;
        }
    });
}