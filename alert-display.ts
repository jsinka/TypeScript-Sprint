const alertButton = document.querySelector('#alertButton') as HTMLButtonElement;
const alertDisplay = document.querySelector('#alertDisplay') as HTMLParagraphElement;

if (alertButton && alertDisplay) {
    alertButton.addEventListener('click', (event: MouseEvent) => {
        alertDisplay.textContent = "Red Alert!";
    })
}