// --- L'Économie du jeu ---
let ressources = {
    or: 500,
    petrole: 200,
    diamants: 10
};

// --- Les Bâtiments ---
let maBase = [
    { nom: "QG", niveau: 1, pv: 1000 },
    { nom: "Mine d'Or", niveau: 1, production: 10 }
];

// --- Fonction pour Améliorer (Générer du profit) ---
function ameliorerBatiment(index) {
    let batiment = maBase[index];
    let cout = batiment.niveau * 100;

    if (ressources.or >= cout) {
        ressources.or -= cout;
        batiment.niveau++;
        batiment.pv += 50;
        alert(batiment.nom + " est maintenant niveau " + batiment.niveau);
        updateUI();
    } else {
        alert("Pas assez d'or ! Achetez des diamants ?");
    }
}

// --- Mise à jour de l'affichage ---
function updateUI() {
    document.getElementById('or-display').innerText = "Or: " + ressources.or;
    document.getElementById('diamant-display').innerText = "Diamants: " + ressources.diamants;
}let or = 500;
let diamants = 10;
let hqLvl = 1;
let mineLvl = 1;

// Mise à jour visuelle
function refreshUI() {
    document.getElementById('or-count').innerText = or;
    document.getElementById('diamant-count').innerText = diamants;
}

// Fonction de récolte automatique
setInterval(() => {
    or += mineLvl * 5; // La mine produit de l'or toutes les 3 secondes
    refreshUI();
}, 3000);

// Fonction d'amélioration
function ameliorer(type) {
    if (type === 'mine' && or >= 150) {
        or -= 150;
        mineLvl++;
        alert("Mine améliorée !");
    } else if (type === 'hq' && or >= 200) {
        or -= 200;
        hqLvl++;
        alert("QG amélioré !");
    } else {
        alert("Pas assez d'or ! Allez à la boutique ?");
    }
    refreshUI();
}

// Gestion Boutique
function ouvrirBoutique() { document.getElementById('shop-modal').classList.remove('hidden'); }
function fermerBoutique() { document.getElementById('shop-modal').classList.add('hidden'); }

function acheterPack(prix) {
    alert("Redirection vers paiement sécurisé... (Prix: " + prix + "€)");
    // Ici on ajoutera plus tard le lien Stripe ou PayPal
}

let or = 500;
let diamants = 10;
let hqLvl = 1;
let mineLvl = 1;

// Mise à jour visuelle
function refreshUI() {
    document.getElementById('or-count').innerText = or;
    document.getElementById('diamant-count').innerText = diamants;
}

// Fonction de récolte automatique
setInterval(() => {
    or += mineLvl * 5; // La mine produit de l'or toutes les 3 secondes
    refreshUI();
}, 3000);

// Fonction d'amélioration
function ameliorer(type) {
    if (type === 'mine' && or >= 150) {
        or -= 150;
        mineLvl++;
        alert("Mine améliorée !");
    } else if (type === 'hq' && or >= 200) {
        or -= 200;
        hqLvl++;
        alert("QG amélioré !");
    } else {
        alert("Pas assez d'or ! Allez à la boutique ?");
    }
    refreshUI();
}

// Gestion Boutique
function ouvrirBoutique() { document.getElementById('shop-modal').classList.remove('hidden'); }

function fermerBoutique() { document.getElementById('shop-modal').classList.add('hidden'); }

function acheterPack(prix) {
    alert("Redirection vers paiement sécurisé... (Prix: " + prix + "€)");
    // Ici on ajoutera plus tard le lien Stripe ou PayPal
}