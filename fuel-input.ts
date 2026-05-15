const form = document.querySelector('#fuelForm') as HTMLFormElement;
const fuelInput = document.querySelector('#fuelInput') as HTMLInputElement;
const message = document.querySelector('#message') as HTMLParagraphElement;

const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    const fuelValue = fuelInput.value;
    const fuelValueAsNumber = Number(fuelValue);
    if (!isNaN(fuelValueAsNumber) && fuelValueAsNumber >= 0 && fuelValueAsNumber <= 100) {
        message.textContent = `Fuel level set to: ${fuelValue}`;
    }
    else {
        message.textContent = "Invalid fuel input. Please enter a number between 0 and 100.";
    }
}

form.addEventListener('submit', handleSubmit);