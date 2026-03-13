// Somme de deux nombre 
function somme(a, b) {
    return a + b;
}

// Produit de deux nombre
function produit(a, b) {
    return a * b;
}

// Verification d'age
function verifierAge(age) {
    if (age >= 18) {
        return "Vous êtes majeur.";
    } else {
        return "Vous êtes mineur.";
    }
}

// Nombre positif ou Negatif
function verifierNombre(nombre) {
    if (nombre > 0) {
        return "Le nombre est positif.";
    } else if (nombre < 0) {
        return "Le nombre est négatif.";
    } else {
        return "Le nombre est zéro.";
    }
}

// Jour de la semaine
function jourSemaine(numero) {
    switch (numero) {
        case 1:
            return "Lundi";
        case 2:
            return "Mardi";
        case 3:
            return "Mercredi";
        case 4:
            return "Jeudi";
        case 5:
            return "Vendredi";
        case 6:
            return "Samedi";
        case 7:
            return "Dimanche";
        default:
            return "Numéro de jour invalide.";
    }
}

// Apreciation Scolaire
function appreciation(note) {
    switch(note) {
        case "A":
            return "Excellent";
        case "B":
            return "Bien";
        case "C":
            return "Passable";
        case "D":
            return "Insuffisant";
        default:
            return "Note invalide.";
    }
}

// Nombre pair entre 0 et 10
for (let i = 0; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i + " est un nombre pair.");
    }
}

// Affichage de 1 a 5
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// Compte a rebours
let i = 5
while (i >= 1) {
    console.log(i);
    i--;
}

// Comptage croissant
let j = 1;
while (j <= 5) {
    console.log(j);
    j++;
}
