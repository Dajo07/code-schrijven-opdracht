class Kat {
    #naam;
    #kleur;
    #gewicht;
    #leeftijd;

    constructor(naam, kleur, gewicht, leeftijd) {
        this.#naam = naam;
        this.#kleur = kleur;
        this.#gewicht = gewicht;
        this.#leeftijd = leeftijd;
    }

    getNaam() {
        return this.#naam;
    }

    getKleur() {
        return this.#kleur;
    }

    getGewicht() {
        return this.#gewicht;
    }

    getLeeftijd() {
        return this.#leeftijd;
    }

    setGewicht(gewicht) {
        this.#gewicht = gewicht;
    }

    setLeeftijd(leeftijd) {
        this.#leeftijd = leeftijd;
    }
}

const katten = [
    new Kat("Garfield", "Oranje", 6, 5),
    new Kat("Larry", "Zwart", 2, 3),
    new Kat("Dumbass", "Tuxedo", 3, 4),
    new Kat("Nekomata", "Rood", 35, 7),
    new Kat("Felix", "Tuxedo", 100, 8)
];

function maakOverzicht() {
    return katten.map((kat) => ({
        naam: kat.getNaam(),
        kleur: kat.getKleur(),
        gewicht: kat.getGewicht().toFixed(1).replace(".", ","),
        leeftijd: kat.getLeeftijd()
    }));
}

console.table(maakOverzicht());

for (let i = 0; i < katten.length; i++) {
    katten[i].setGewicht(katten[i].getGewicht() * 1.1);
    katten[i].setLeeftijd(katten[i].getLeeftijd() + 1);
}

console.table(maakOverzicht());