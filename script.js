// Attendre que le DOM soit complètement chargé
document.addEventListener("DOMContentLoaded", () => {
    const colorBox = document.getElementById("color-box");
    const changeBtn = document.getElementById("change-color-btn");

    // Fonction pour générer une couleur aléatoire en hex
    function getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    // Ajouter un écouteur d'événement sur le bouton
    changeBtn.addEventListener("click", () => {
        const newColor = getRandomColor();
        colorBox.style.backgroundColor = newColor;
    });
});