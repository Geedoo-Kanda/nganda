/* eslint-disable @typescript-eslint/no-explicit-any */
// utils/generateVendeurs.ts

const prenoms = [
    "Sarah", "Patrick", "Clarisse", "David", "Nadine", "Yann", "Lucie", "Bruno", "Fatou", "Serge"
];

const noms = [
    "Mbala", "Kunda", "Nsimba", "Ngoy", "Kabongo", "Mwamba", "Makiese", "Kalala", "Nzita", "Tshibanda"
];
const produitsPossibles = [
    { nom: "Heineken", prix: 2.5 },
    { nom: "Skol", prix: 1.8 },
    { nom: "Guinness", prix: 2.2 },
    { nom: "Martini", prix: 3.0 },
    { nom: "Mojito", prix: 3.5 },
    { nom: "Coca-Cola", prix: 1.5 },
    { nom: "Fanta", prix: 1.4 },
    { nom: "Eau Vitalo", prix: 1.0 },
    { nom: "Bière Primus", prix: 2.3 },
    { nom: "Cocktail Spécial", prix: 4.0 },
    { nom: "Jus Ananas", prix: 1.8 },
    { nom: "Thé Glacé", prix: 1.2 },
];

function randomNameAndGender() {
    const prenom = prenoms[Math.floor(Math.random() * prenoms.length)];
    const nom = noms[Math.floor(Math.random() * noms.length)];

    const isFemme = ["Sarah", "Clarisse", "Nadine", "Lucie", "Fatou"].includes(prenom);

    return {
        fullName: `${prenom} ${nom}`,
        gender: isFemme ? "Femme" : "Homme",
        randomUserGender: isFemme ? "women" : "men",
    };
}

function generateTopProduits() {
    const shuffled = produitsPossibles.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 5).map((p) => {
        const quantite = Math.floor(Math.random() * 40) + 10;
        return {
            nom: p.nom,
            quantite,
            ca: parseFloat((quantite * p.prix).toFixed(2)),
        };
    });
}


function randomPhoto(gender: "men" | "women"): string {
    const index = Math.floor(Math.random() * 99);
    return `https://randomuser.me/api/portraits/${gender}/${index}.jpg`;
}

function randomPhone(): string {
    const number = Math.floor(Math.random() * 900000000) + 100000000;
    return `+243${number}`;
}

function generateVendeur() {
    const { fullName, gender, randomUserGender }: any = randomNameAndGender();
    const ventes = Math.floor(Math.random() * 251) + 50;
    const chiffre_affaire = parseFloat((Math.random() * 4500 + 500).toFixed(2));
    const annulation = Math.floor(Math.random() * Math.min(ventes / 5, 20));
    const bieres = Math.floor(Math.random() * 60) + 10;
    const cocktails = Math.floor(Math.random() * (100 - bieres));
    const softs = 100 - bieres - cocktails;

    return {
        nom: fullName,
        sexe: gender,
        age: Math.floor(Math.random() * 28) + 18, // 18 à 45 ans
        contact: randomPhone(),
        photo: randomPhoto(randomUserGender),
        ventes,
        chiffre_affaire,
        annulation,
        mix: { Bieres: bieres, Cocktails: cocktails, Softs: softs },
        panier_moyen: parseFloat((chiffre_affaire / ventes).toFixed(2)),
        articles_par_transaction: parseFloat((Math.random() * 2 + 1.5).toFixed(2)),
        actions_sensibles: {
            annulations: annulation,
            remises: Math.floor(Math.random() * 6),
            vides: Math.floor(Math.random() * 4),
        },
        top_produits: generateTopProduits(),
        performance_horaire: Array.from({ length: 12 }, () => Math.floor(Math.random() * 101)),
    };
}

export function generateVendeurs(count = 500) {
    return Array.from({ length: count }, generateVendeur);
}
