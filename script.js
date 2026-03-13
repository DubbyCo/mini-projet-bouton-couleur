const genererCouleur = () => {
    const code = "0123456789ABCDEF";
    let couleur = "#";
    for (let i = 0; i < 6; i++) {
        couleur += code[Math.floor(Math.random()*16)];
    };

    return couleur;
};

const bouton = document.querySelector("button");
bouton.addEventListener("click", () => {
    const couleur = genererCouleur();
    document.body.style.backgroundColor = couleur;
    document.querySelector("#affichageCouleur").textContent = couleur;
    document.querySelector("#affichageTemp").textContent = degres(couleur);
});


document.querySelector("p").style.fontSize = "200%";


const degres = () => {
    const RGB = genererCouleur ();
    const R = parseInt(RGB.slice(1, 3), 16);
    const B = parseInt(RGB.slice(5, 7), 16);

    if (R - B > 64) {
        return "Warm 🔥";
    }
     else if (B - R > 64) {
        return "Cold ❄️";
    }

    else {
        return "Neutral";
    }
};

