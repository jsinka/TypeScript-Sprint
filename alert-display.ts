const alertButton = document.querySelector('#alertButton') as HTMLButtonElement;
const alertDisplay = document.querySelector('#alertDisplay') as HTMLParagraphElement;

if (alertButton && alertDisplay) {
    alertButton.addEventListener('click', () => {
        alertDisplay.textContent = "Red Alert!";
    })
}