// Inverser une Chaine de Caractere
function inverserchaine(Chaine) {
    let resultat= "";
    for (let i = Chaine.length - 1; i >= 0; i--) {
        resultat += Chaine[i];
    }
    return resultat;
} 

// Compter les Caracteres
function comptercaractere(Chaine) {
    let compteur = 0;
    for (let i = 0; i < Chaine.length; i++) {
        compteur++;
        }
}
    return compteur;

// Mettre la première lettre en majuscule
function MajusculeMots(Chaine) {
    let mot= Phrase.split(" ");
    let resultat= [];
    for (let i = 0; i < mot.length; i++) {
        let mot = mot[i];
        let premier = mot[0].toUpperCase();
        let reste = mot.slice(1);
        resultat.push(premier + reste);
    }
}
    return resultat.join(" ");

// Trouver le maximum
function trouvermax(Tableaux) {
    let max = Tableaux[0];
    for (let i = 1; i < Tableaux.length; i++) {
        if (Tableaux[i] > max) {
            max = Tableaux[i];
        }
    }
    return max;
}

// Trouver le minimum
function trouvermin(Tableaux) {
    let min = Tableaux[0];
    for (let i = 1; i < Tableaux.length; i++) {
        if (Tableaux[i] < min) {
            min = Tableaux[i];
        }
    }
    return min;
}

// Somme d'un Tableaux
function sommetableaux(Tableaux) {
    let somme = 0;
    for (let i = 0; i < Tableaux.length; i++) {
        somme += Tableaux[i];
    }
    return somme;
}

// Filtrer un tableau (exemple : nombres > 10)
function filtrertableau(Tableaux, valeur) {
    let resultat = [];
    for (let i = 0; i < Tableaux.length; i++) {
        if (Tableaux[i] > valeur) {
            resultat.push(Tableaux[i]);
        }
    }
    return resultat;
}

// Factorielle
function factorielle(n) {
    let resultat = 1;
    for (let i = 1; i <= n; i++) {
        resultat *= i;
    }
    return resultat;
}

// verifier si un nombre est premier
function estPremier(n) {
    if (n <= 1) {
        return false;
    }
    for (let i = 2; i < Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}

// Suite de Fibonacci
function fibonacci(n) {
    let resultat = [0, 1];
    for (let i = 2; i < n; i++) {
        resultat[i] = resultat[i - 1] + resultat[i - 2];
    }
    return resultat;
}
