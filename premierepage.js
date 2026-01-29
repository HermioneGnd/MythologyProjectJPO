console.log("test");
// === Variables globales ===
let tempsEcoule = 0;
let intervalId = null;
//Initialisation du tableau des ressources qui centralisera toutes les transactions 
const ressources = {

        boeufs :16,
        pieces :1000,
        bois :100,cereales :40,
        fer :46,
        charbon :50 ,
        poissons:80,
        perles :4,
        gemmes :2,
        vin:27,
        marbre :9,
        marcassin :1,
        oeufs : 200,
        raisins : 15,
        olives :12,
        encre :10,
        algues :2,
        blason:0
};
//idem pour les compétences 
const niv_competences ={
    niv_sante :5,
    niv_education :1,    
    niv_combat :1,
    niv_agriculture :1,
    niv_mines:1,
    niv_piete:1

}
//Tableau associant les niveau de compétences au différentes ressources, associations approximatives 
//Ainsi le niveau de argiculture influe sur le nombre de bois de boeufs et de cereales généres toutes les trois minutes 
const competenceVersRessources = {
    niv_agriculture: ['bois', ,'boeufs','cereales'],
    niv_mines: ['fer', 'marbre','charbon'],
    niv_combat: ['pieces','olives','gemmes'],
    niv_sante: ['algues','raisins','oeufs'],
    niv_education: ['perles','encre'],
    niv_piete: ['vin'],
};




/* fonction d'actualisation des niveeau  de compétences */
function chCompetences() {
    for (const nom in niv_competences) {
        const elem = document.getElementById(nom);
        if (elem) {
            elem.innerHTML = niv_competences[nom];
        }
    }
}


//Idem pour les ressources 

function chRessources() {
    for (const nom in ressources) {
        const elem = document.getElementById(nom);
        if (elem) {
            elem.innerHTML = ressources[nom];
        }
    }
}


// Applique un coefficient de compétence sur les ressources affectées, ex : bois associé a agriculture, a
//lors pour chaque niveau pris par agriculture, bois gragne toutes les trois minutes la valeur de base + 10% fois le niveau -1
function appliquerBonusCompetences(baseGain) {
    const gainAvecBonus = {};

    for (const ressource in baseGain) {
        let bonus = 1;

        // On cherche quelle compétence affecte cette ressource
        for (const competence in competenceVersRessources) {
            if (competenceVersRessources[competence].includes(ressource)) {
                const niveau = niv_competences[competence];
                bonus += (niveau - 1) * 0.1; // +10% par niveau au-dessus de 1
            }
        }

        gainAvecBonus[ressource] = Math.floor(baseGain[ressource] * bonus);
    }

    return gainAvecBonus;
}

// Ajoute un objet de ressources à l'objet global
function ajouterRessources(baseGain) {
    const gainFinal = appliquerBonusCompetences(baseGain);

    for (const ressource in gainFinal) {
        ressources[ressource] += gainFinal[ressource];
    }

    chRessources();
}


// Ajoute des ressources dans le tableau et actualise (pour les ressources des 3 minutes)
function ajouterRessources3() {
    const base = {
        boeufs: 1,
        bois: 10,
        poissons: 5,
        oeufs: 20
    };
    ajouterRessources(base);
}
//Toutes les 5 minutes 
function ajouterRessources5() {
    const base = {
        perles: 1,
        pieces: 50,
        marbre: 2,
        vin: 2,
        fer: 6
    };
    ajouterRessources(base);
}

// Ajoute des ressources dans le tableau et actualise 
// function ajouterRessources3() {
//     ressources.boeufs += 1;
//     ressources.bois +=10;
//     ressources.poissons += 5;
//     ressources.oeufs +=20;
//      // ici on ajoute 10 boeufs 
//     if (typeof chRessources === "function") {
//         chRessources(ressources);
//     }
    
// }
// //Idem mais pour le sressources plus rares /5mins 
// function ajouterRessources5() {

//     ressources.perles +=1;
//     ressources.pieces +=50;
//     ressources.marbre +=2;
//     ressources.vin += 2;
//     ressources.fer+= 6;


 
//     if (typeof chRessources === "function") {
//         chRessources(ressources);
//     }
    
// }


// === Timer principal ===
function demarrerTimerRessources() {
    intervalId = setInterval(() => {
        tempsEcoule++;

        if (tempsEcoule % 10 === 0) {
            ajouterRessources3();
            
        }
        if (tempsEcoule % 300 == 0){
            ajouterRessources5();
        }
    }, 1000);
}

// === Arrêt du timer à la fermeture de la page ===
window.addEventListener("beforeunload", () => {
    clearInterval(intervalId);
});

// === Lancement à l'ouverture de la page ===
window.addEventListener("load", () => {
    demarrerTimerRessources();         // on démarre le timer
});


console.log("test");

window.onload = function () {
  const ressource = document.getElementById('Ressource');
  const bouton = document.querySelector('.inventory-button');
  const boutonRessource = document.querySelector('.inventory-button');

  function toggle(el) {
    el.style.display = (el.style.display === 'block') ? 'none' : 'block';
  }


   boutonRessource.addEventListener('click', function(event) {
    console.log("boutoncliqué !")
    event.stopPropagation();
    toggle(ressource);
    
  });


};


