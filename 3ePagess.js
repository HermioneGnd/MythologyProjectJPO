

let reset = document.getElementById('reset')

if (reset){

  reset.addEventListener('click', function(e){
      localStorage.setItem('ressources', JSON.stringify([{
          nom : 'Pièces',
          valeur : 1000
        }, {
          nom : 'Boeuf',
          valeur : 16
        },{
          nom : 'Bois',
          valeur : 100
        }, {
          nom : 'Céréales',
          valeur : 40
        },{
          nom : 'Oeufs',
          valeur : 200
        },{
          nom : 'Raisin',
          valeur : 12
        },{
          nom : 'Olives',
          valeur : 15
        },{
          nom : 'Encre de Sèche',
          valeur : 35
        },{
          nom : 'Algues',
          valeur : 300
        },{
          nom : 'Perle',
          valeur : 4
        },{
          nom : 'Blasons',
          valeur : 0
        },{
          nom : 'Marcassins',
          valeur : 1
        },{
          nom : 'Charbon',
          valeur : 50
        },{
          nom : 'Fer',
          valeur : 46
        },{
          nom : 'Pierres Précieuses',
          valeur : 2
        },{
          nom : 'Marbre',
          valeur : 9
        },{
          nom : 'Vin',
          valeur : 27
        },{
          nom : 'Poissons',
          valeur : 80
        }]))
  })
}



// let sante = 1;
// let education = 1;
// let combativite = 1;
// let agriculture = 1;
// let productionMiniere = 1;

const competences ={
    niv_sante :5,
    niv_education :1,    
    niv_combat :1,
    niv_agriculture :1,
    niv_mines:1,
    niv_piete:1

}

let niv_competences = JSON.parse(localStorage.getItem('niv_competences')) || competences;
if (!Array.isArray(niv_competences) || niv_competences.length !== competences.length) {
  niv_competences = competences;
  localStorage.setItem('niv_competences', JSON.stringify(niv_competences));
}


// sante = JSON.parse(localStorage.getItem('sante')) || 1;
// // BACCHUS
// education = JSON.parse(localStorage.getItem('education')) || 1;
// // JUNON
// combativite = JSON.parse(localStorage.getItem('combativite')) || 1;
// // PLUTON NEPTUNE MARS
// agriculture = JSON.parse(localStorage.getItem('agriculture')) || 1;
// // CERES 
// productionMiniere = JSON.parse(localStorage.getItem('productionMiniere')) || 1;
// // PLUTON VULCAIN 


console.log("test");
// === Variables globales ===
let tempsEcoule = 0;
let intervalId = null;

// === INITIALISATION DES RESSOURCES ===
const ressourcesDefault = [
  { nom: 'Pièces', valeur: 1000 },
  { nom: 'Boeuf', valeur: 16 },
  { nom: 'Bois', valeur: 100 },
  { nom: 'Céréales', valeur: 40 },
  { nom: 'Oeufs', valeur: 200 },
  { nom: 'Raisin', valeur: 12 },
  { nom: 'Olives', valeur: 15 },
  { nom: 'Encre de Sèche', valeur: 35 },
  { nom: 'Algues', valeur: 300 },
  { nom: 'Perle', valeur: 4 },
  { nom: 'Blasons', valeur: 0 },
  { nom: 'Marcassins', valeur: 1 },
  { nom: 'Charbon', valeur: 50 },
  { nom: 'Fer', valeur: 46 },
  { nom: 'Pierres Précieuses', valeur: 2 },
  { nom: 'Marbre', valeur: 9 },
  { nom: 'Vin', valeur: 27 },
  { nom: 'Poissons', valeur: 80 }
];

let ressources = JSON.parse(localStorage.getItem('ressources')) || ressourcesDefault;
if (!Array.isArray(ressources) || ressources.length !== ressourcesDefault.length) {
  ressources = ressourcesDefault;
  localStorage.setItem('ressources', JSON.stringify(ressources));
}


// //idem pour les compétences 
// const niv_competences ={
//     niv_sante :5,
//     niv_education :1,    
//     niv_combat :1,
//     niv_agriculture :1,
//     niv_mines:1,
//     niv_piete:1

// }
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
    let ressources = JSON.parse(localStorage.getItem('ressources')) || [];
    for (const ressource in gainFinal) {
        ressources[ressource] += gainFinal[ressource];
        localStorage.setItem('ressources', JSON.stringify(ressources))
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





// === FONCTIONS UTILITAIRES ===
function updateRessource(index, amount) {
  ressources[index].valeur -= amount;
  localStorage.setItem('ressources', JSON.stringify(ressources));
}

function getRessourceValue(index) {
  return ressources[index]?.valeur ?? 0;
}

function setText(id, index, max) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = `${getRessourceValue(index)}/${max}`;
  }
}

// === OFFRANDES - PLUTON ===
function initPluton() {
  const data = [
    { id: "boeuf", index: 1, max: 1 },
    { id: "poisson", index: 17, max: 3 },
    { id: "charbon", index: 12, max: 6 }
  ];

  data.forEach(({ id, index, max }) => setText(id, index, max));

  const boutons = [
    { id: "bouton-boeuf", index: 1, cost: 1 },
    { id: "bouton-poisson", index: 17, cost: 3 },
    { id: "bouton-charbon", index: 12, cost: 6 }
  ];

  let boeufsDepenses = 0

  boutons.forEach(({ id, index, cost }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (getRessourceValue(index) >= cost) {
          updateRessource(index, cost);
          setText(data.find(d => d.index === index).id, index, data.find(d => d.index === index).max);
        } else {
          alert(`Erreur: Pas assez de ${ressources[index].nom}`);
          if (id == "bouton-boeuf"){
            boeufsDepenses ++;
            if (boeufsDepenses >=2){
              productionMiniere++;
              localStorage.setItem('productionMiniere', JSON.stringify(productionMiniere));
              boeufsDepenses = 0

              const nivMine = document.getElementById("niv_mines");
              if (nivMine){
                nivMine.textContent = productionMiniere;
              }
            }
          }
          else {
            alert(`Erreur: pas assez de ${ressources[index].nom}`)
          }
        }
      });

      
    }
  });
}
  
  // // let productionMiniere = JSON.parse(localStorage.getItem('productionMiniere')) || 1;
  // const nivMine = document.getElementById('niv-mines');
  // if (nivMine) {
  //   nivMine.textContent = `${productionMiniere}`;
  // }

  // // Compteur pour compétence
  // let boeufsDepenses = 0;
  // const boutonBoeuf = document.getElementById('bouton-boeuf');

  // if (boutonBoeuf) {
  //   boutonBoeuf.addEventListener('click', function () {
  //     // const boeuf = 'Boeuf';
  //     // if (boeuf && boeuf.total >= 1) {
  //       boeufsDepenses += 1;
  //       console.log("Bœufs dépensés :", boeufsDepenses);

  //       if (boeufsDepenses >= 2) {
  //         productionMiniere += 1;
  //         nivMine.innerHTML = `${productionMiniere}`;
  //         localStorage.setItem('productionMiniere', JSON.stringify(productionMiniere));
  //         boeufsDepenses = 0;

  //         if (nivMine) {
  //           nivMine.textContent = `${productionMiniere}`;
  //         }
  //       }
        
      
//     });
//   }
// };

// === OFFRANDES - BACCHUS ===
function initBacchus() {
  const data = [
    { id: "vin", index: 16, max: 6 },
    { id: "raisin", index: 5, max: 2 },
    { id: "oeuf", index: 4, max: 10 }
  ];

  data.forEach(({ id, index, max }) => setText(id, index, max));

  const boutons = [
    { id: "bouton-vin", index: 16, cost: 6 },
    { id: "bouton-raisin", index: 5, cost: 2 },
    { id: "bouton-oeuf", index: 4, cost: 10 }
  ];

  boutons.forEach(({ id, index, cost }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (getRessourceValue(index) >= cost) {
          updateRessource(index, cost);
          setText(data.find(d => d.index === index).id, index, data.find(d => d.index === index).max);
        } else {
          alert(`Erreur: Pas assez de ${ressources[index].nom}`);
        }
      });
    }
  });
}

// === OFFRANDES - Vulcain ===
function initVulcain() {
  const data = [
    { id: "fer", index: 13, max: 3 },
    { id: "marbre", index: 15, max: 2 },
    { id: "pierres", index: 14, max: 2 }
  ];

  data.forEach(({ id, index, max }) => setText(id, index, max));

  const boutons = [
    { id: "bouton-fer", index: 13, cost: 3 },
    { id: "bouton-marbre", index: 15, cost: 2 },
    { id: "bouton-pierres", index: 14, cost: 2 }
  ];

  boutons.forEach(({ id, index, cost }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (getRessourceValue(index) >= cost) {
          updateRessource(index, cost);
          setText(data.find(d => d.index === index).id, index, data.find(d => d.index === index).max);
        } else {
          alert(`Erreur: Pas assez de ${ressources[index].nom}`);
        }
      });
    }
  });
}

// === OFFRANDES - Junon ===
function initJunon() {
  const data = [
    { id: "encre", index: 7, max: 3 },
    { id: "marbre", index: 15, max: 2 },
    { id: "boeufs", index: 1, max: 2 }
  ];

  data.forEach(({ id, index, max }) => setText(id, index, max));

  const boutons = [
    { id: "bouton-encre", index: 7, cost: 3 },
    { id: "bouton-marbre", index: 15, cost: 2 },
    { id: "bouton-boeufs", index: 1, cost: 2 }
  ];

  boutons.forEach(({ id, index, cost }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (getRessourceValue(index) >= cost) {
          updateRessource(index, cost);
          setText(data.find(d => d.index === index).id, index, data.find(d => d.index === index).max);
        } else {
          alert(`Erreur: Pas assez de ${ressources[index].nom}`);
        }
      });
    }
  });
}

// === OFFRANDES - Cérès ===
function initCeres() {
  const data = [
    { id: "cereales", index: 3, max: 7 },
    { id: "olives", index: 6, max: 3 },
    { id: "bois", index: 2, max: 9 }
  ];

  data.forEach(({ id, index, max }) => setText(id, index, max));

  const boutons = [
    { id: "bouton-cereales", index: 3, cost: 7 },
    { id: "bouton-olive", index: 6, cost: 3 },
    { id: "bouton-bois", index: 2, cost: 9 }
  ];

  boutons.forEach(({ id, index, cost }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (getRessourceValue(index) >= cost) {
          updateRessource(index, cost);
          setText(data.find(d => d.index === index).id, index, data.find(d => d.index === index).max);
        } else {
          alert(`Erreur: Pas assez de ${ressources[index].nom}`);
        }
      });
    }
  });
}

// === OFFRANDES - Mars ===
function initMars() {
  const data = [
    { id: "bouclier", index: 10, max: 1 },
    { id: "boeufs", index: 1, max: 3 },
    { id: "perle", index: 9, max: 1 }
  ];

  data.forEach(({ id, index, max }) => setText(id, index, max));

  const boutons = [
    { id: "bouton-bouclier", index: 10, cost: 1 },
    { id: "bouton-boeufs", index: 1, cost: 3 },
    { id: "bouton-perle", index: 9, cost: 1 }
  ];

  boutons.forEach(({ id, index, cost }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (getRessourceValue(index) >= cost) {
          updateRessource(index, cost);
          setText(data.find(d => d.index === index).id, index, data.find(d => d.index === index).max);
        } else {
          alert(`Erreur: Pas assez de ${ressources[index].nom}`);
        }
      });
    }
  });
}

// === OFFRANDES - Neptune ===
function initNeptune() {
  const data = [
    { id: "poisson", index: 17, max: 5 },
    { id: "algue", index: 8, max: 12 },
    { id: "perle", index: 9, max: 1 }
  ];

  data.forEach(({ id, index, max }) => setText(id, index, max));

  const boutons = [
    { id: "bouton-poisson", index: 17, cost: 5 },
    { id: "bouton-algue", index: 8, cost: 12 },
    { id: "bouton-perle", index: 9, cost: 1 }
  ];

  boutons.forEach(({ id, index, cost }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (getRessourceValue(index) >= cost) {
          updateRessource(index, cost);
          setText(data.find(d => d.index === index).id, index, data.find(d => d.index === index).max);
        } else {
          alert(`Erreur: Pas assez de ${ressources[index].nom}`);
        }
      });
    }
  });
}

// === MENU DEROULANT COMMUN ===
function initMenu() {
  const menu = document.getElementById('menu');
  const ressource = document.getElementById('Ressource');
  const bouton = document.querySelector('.bouton');
  const boutonPluton = document.getElementById('bouton-offrande-long-pluton');
  const boutonBacchus = document.getElementById('bouton-offrande-long-bacchus');
  const boutonVulcain = document.getElementById('bouton-offrande-long-vulcain');
  const boutonJunon = document.getElementById('bouton-offrande-long-junon');
  const boutonCeres = document.getElementById('bouton-offrande-long-ceres');
  const boutonMars = document.getElementById('bouton-offrande-long-mars');
  const boutonNeptune = document.getElementById('bouton-offrande-long-neptune');
  const boutonRessource = document.querySelector('.inventory-button');

  function toggle(el) {
    el.style.display = (el.style.display === 'block') ? 'none' : 'block';
  }

  if (boutonRessource){
   boutonRessource.addEventListener('click', function(event) {
    console.log("boutoncliqué !")
    event.stopPropagation();
    toggle(ressource);
   
    
  });
}
;
  

  function toggle(el) {
    if (el) el.style.display = (el.style.display === 'block') ? 'none' : 'block';
  }

  if (bouton) {
    bouton.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(menu);
      if (ressource) ressource.style.display = 'none';
    });
  }

  if (boutonPluton) {
    boutonPluton.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(ressource);
      if (menu) menu.style.display = 'none';
    });
  }

  if (boutonBacchus) {
    boutonBacchus.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(ressource);
      if (menu) menu.style.display = 'none';
    });
  }

   if (boutonVulcain) {
    boutonVulcain.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(ressource);
      if (menu) menu.style.display = 'none';
    });
  }

   if (boutonJunon) {
    boutonJunon.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(ressource);
      if (menu) menu.style.display = 'none';
    });
  }

  if (boutonCeres) {
    boutonCeres.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(ressource);
      if (menu) menu.style.display = 'none';
    });
  }

  if (boutonMars) {
    boutonMars.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(ressource);
      if (menu) menu.style.display = 'none';
    });
  }

  if (boutonNeptune) {
    boutonNeptune.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(ressource);
      if (menu) menu.style.display = 'none';
    });
  }

  window.addEventListener('click', (e) => {
    if (menu && !menu.contains(e.target) && bouton && !bouton.contains(e.target)) {
      menu.style.display = 'none';
    }
    if (ressource && !ressource.contains(e.target) &&
        !boutonPluton?.contains(e.target) && !boutonBacchus?.contains(e.target)) {
      ressource.style.display = 'none';
    }
  });
}

// === INITIALISATION GLOBALE ===
window.onload = function () {
  initMenu();
  initPluton();
  initBacchus();
  initVulcain();
  initJunon();
  initCeres();
  initMars();
  initNeptune();
};



// var ressources = [{
//   nom : 'Pièces',
//   valeur : 1000
// }, {
//   nom : 'Boeuf',
//   valeur : 16
// },{
//   nom : 'Bois',
//   valeur : 100
// }, {
//   nom : 'Céréales',
//   valeur : 40
// },{
//   nom : 'Oeufs',
//   valeur : 200
// },{
//   nom : 'Raisin',
//   valeur : 12
// },{
//   nom : 'Olives',
//   valeur : 15
// },{
//   nom : 'Encre de Sèche',
//   valeur : 35
// },{
//   nom : 'Algues',
//   valeur : 300
// },{
//   nom : 'Perle',
//   valeur : 4
// },{
//   nom : 'Blasons',
//   valeur : 0
// },{
//   nom : 'Marcassins',
//   valeur : 1
// },{
//   nom : 'Charbon',
//   valeur : 50
// },{
//   nom : 'Fer',
//   valeur : 46
// },{
//   nom : 'Pierres Précieuses',
//   valeur : 2
// },{
//   nom : 'Marbre',
//   valeur : 9
// },{
//   nom : 'Vin',
//   valeur : 27
// },{
//   nom : 'Poissons',
//   valeur : 80
// }];

// ressources = JSON.parse(localStorage.getItem('ressources')) || [];

// var boeuf = document.getElementById("boeuf") || [];
// boeuf.innerHTML = ressources[1].valeur + '/1';

// var poisson = document.getElementById("poisson") || [];
// poisson.innerHTML = ressources[17].valeur + '/3';

// var charbon = document.getElementById("charbon") || [];
// charbon.innerHTML = ressources[12].valeur + '/6';

// var vin = document.getElementById("vin") || [];
// vin.innerHTML = ressources[16].valeur + '/6';

// var raisin = document.getElementById("raisin") || [];
// raisin.innerHTML = ressources[5].valeur + '/2';

// var oeuf = document.getElementById("oeuf") || [];
// oeuf.innerHTML = ressources[4].valeur + '/10';

// // let priereLonguePluton = document.getElementById("bouton-offrande-long-pluton");

// // if (priereLonguePluton){
// //     priereLonguePluton.addEventListener('click', function(e) {
// //     let marbre = JSON.parse(localStorage.getItem('ressources')) || [];
// //     // let userToUpdate = marbre.find(marbre => marbre.name === 'marbre');
// //     // if (userToUpdate) {
// //     //     userToUpdate.valeur -= 100;
// //     marbre[15].valeur -= 100;
// //     localStorage.setItem('ressources', JSON.stringify(marbre));
// //     let marbres = JSON.parse(localStorage.getItem('ressources'));
// //     alert(marbres[15].valeur);
// //     // alert((localStorage.getItem('ressources', parse(ressources))).[14].valeur);
// //   });
// // }

// // let bacchus = document.getElementById("bouton-offrande-long-bacchus");

// // if (bacchus){
// //     bacchus.addEventListener('click', function(e) {
// //     let ressources = JSON.parse(localStorage.getItem('ressources'))
// //     alert(ressources[15].valeur);
// //       // if (ressources[0].valeur < 0 || ressources[1].valeur < 0){
// //       //     alert('Erreur: Pas assez de ressources')
// //       // }
// //       // else{
// //       //     chRessources(ressources);
// //       //     divConstruction.innerHTML += '<img src="peche.png" alt="peche">'; 
// //       // };
// //       e.preventDefault(); 
// //   });
// // }




// // OFFRANDES PAGE PLUTON
// window.onload = function () {
//   const menu = document.getElementById('menu');
//   const ressource = document.getElementById('Ressource');
//   const bouton = document.getElementById('.bouton');
//   const boutonRessourcePluton = document.getElementById('bouton-offrande-long-pluton');
//   let boutonRessourcesBacchus = document.getElementById('bouton-offrande-long-bacchus');
//   function toggle(el) {
//     el.style.display = (el.style.display === 'block') ? 'none' : 'block';
//   };



// if (bouton){
//   bouton.addEventListener('click', function(event) {
//     event.stopPropagation();
//     toggle(menu);
//     ressource.style.display='none'
//   });
// }

// if (boutonRessourcePluton){
//    boutonRessourcePluton.addEventListener('click', function(event) {
//     event.stopPropagation();
//     toggle(ressource);
//     menu.style.display='none'
//   });
// }

// if (boutonRessourcesBacchus){
//    boutonRessourcesBacchus.addEventListener('click', function(event) {
//     event.stopPropagation();
//     toggle(ressource);
//     menu.style.display='none'
//   });
// }
//   window.addEventListener('click', function(event) {
//     if (!menu.contains(event.target) && !bouton.contains(event.target)) {
//       menu.style.display = 'none';
//     }
//     if (!ressource.contains(event.target) && !boutonRessourcesBacchus.contains(event.target)) {
//       ressource.style.display = 'none';
//     }
//   });
//     window.addEventListener('click', function(event) {
//     if (!menu.contains(event.target) && !bouton.contains(event.target)) {
//       menu.style.display = 'none';
//     }
//     if (!ressource.contains(event.target) && !boutonRessourcePluton.contains(event.target)) {
//       ressource.style.display = 'none';
//     }
//   });
// };

// var htmlBoeuf = document.getElementById('boeuf')
// var htmlPoisson = document.getElementById('poisson')
// var htmlCharbon = document.getElementById('charbon')

// let Boeuf = document.getElementsByClassName("Boeuf")
// let BoeufTexte = Boeuf[0].textContent.split(' ');
// let [boeufTotal, boeufMax] = htmlBoeuf.textContent.split('/').map(Number);
// maxb= 1

// let Poisson = document.getElementsByClassName("Poisson")
// let PoissonTexte = Poisson[0].textContent.split(' ');
// let [poissonTotal, poissonMax] = htmlPoisson.textContent.split('/').map(Number);
// maxp= 3

// let Charbon = document.getElementsByClassName("Charbon")
// let CharbonTexte = Charbon[0].textContent.split(' ');
// let [charbonTotal, charbonMax] = htmlCharbon.textContent.split('/').map(Number);
// maxc= 6


// // if ([charbonTotal, charbonMax], [poissonTotal, poissonMax], [boeufTotal, boeufMax]){
//   let ressourcesPluton = [
//   {
//     nom: BoeufTexte[0],
//     total: boeufTotal,      
//     max: boeufMax   
//   },
//   {
//     nom: PoissonTexte[0],
//     total: poissonTotal,
//     max: poissonMax
//   },
//   {
//     nom: CharbonTexte[0],
//     total: charbonTotal,
//     max: charbonMax
//   }
//   ];
// // }
// function chRessourcesPluton(ressource){
//   if(htmlBoeuf, htmlCharbon, htmlPoisson){
//     htmlBoeuf.innerHTML = `${ressource[0].total}/${ressource[0].max}`;
//     htmlPoisson.innerHTML = `${ressource[1].total}/${ressource[1].max}`;
//     htmlCharbon.innerHTML = `${ressource[2].total}/${ressource[2].max}`;
//   }
// };

// let boutonBoeuf = document.getElementById('bouton-boeuf')
// let boutonPoisson = document.getElementById('bouton-poisson')
// let boutonCharbon = document.getElementById('bouton-charbon')


// if (boutonBoeuf, ressourcesPluton){
//   boutonBoeuf.addEventListener('click', function(e) {
//       if (ressourcesPluton[0].total > 0) {
//           let ressourcePluton = JSON.parse(localStorage.getItem('ressources')) || [];
//           ressourcesPluton[0].total -= 1;
//           ressourcePluton[1].valeur -= 1;
//           localStorage.setItem('ressources', JSON.stringify(ressourcePluton));
//           chRessourcesPluton(ressourcesPluton);
//       } else {
//           alert('Erreur: Pas assez de Boeufs');
//       }
//       e.preventDefault();
//   });
// }

// if (boutonPoisson, ressourcesPluton){
//   boutonPoisson.addEventListener('click', function(e) {
//       if (ressourcesPluton[1].total >= 3) {
//           let ressourcePluton = JSON.parse(localStorage.getItem('ressources')) || [];
//           ressourcesPluton[1].total -= 3;
//           ressourcePluton[17].valeur -= 3;
//           localStorage.setItem('ressources', JSON.stringify(ressourcePluton));
//           chRessourcesPluton(ressourcesPluton);
//       } else {
//           alert('Erreur: Pas assez de Poissons');
//       }
//       e.preventDefault();
//   });
// }

// if (boutonCharbon, ressourcesPluton){
//   boutonCharbon.addEventListener('click', function(e) {
//       if (ressourcesPluton[2].total >= 6) {
//           let ressourcePluton = JSON.parse(localStorage.getItem('ressources')) || [];
//           ressourcesPluton[2].total -= 6;
//           ressourcePluton[12].valeur -= 6;
//           localStorage.setItem('ressources', JSON.stringify(ressourcePluton));
//           chRessourcesPluton(ressourcesPluton);
//       } else {
//           alert('Erreur: Pas assez de Charbon');
//       }
//       e.preventDefault();
//   });
// }


// // OFFRANDES PAGE BACCHUS


// var htmlvin = document.getElementById('vin')
// var htmlraisin = document.getElementById('raisin')
// var htmloeuf = document.getElementById('oeuf')

// let Vin = document.getElementsByClassName("Vin")
// let VinTexte = Vin[0].textContent.split(' ');
// let [vinTotal, vinMax] = htmlvin.textContent.split('/').map(Number);
// maxv= 6

// let Raisin = document.getElementsByClassName("Raisin")
// let RaisinTexte = Raisin[0].textContent.split(' ');
// let [raisinTotal, raisinMax] = htmlraisin.textContent.split('/').map(Number);
// maxr= 2

// let Oeuf = document.getElementsByClassName("Oeuf")
// let OeufTexte = Oeuf[0].textContent.split(' ');
// let [oeufTotal, oeufMax] = htmloeuf.textContent.split('/').map(Number);
// maxo= 10


// var ressourcesBacchus = [
//   {
//     nom: VinTexte[0],
//     total: vinTotal,      
//     max: vinMax 
//   },
//   {
//     nom: RaisinTexte[0],
//     total: raisinTotal,
//     max: raisinMax
//   },
//   {
//     nom: OeufTexte[0],
//     total: oeufTotal,
//     max: oeufMax
//   }
// ];

// if (htmlvin, htmlraisin, htmloeuf){
// function chRessourcesBacchus(ressources){
//   if (htmlvin, htmlraisin, htmloeuf){
//       htmlvin.innerHTML = `${ressources[0].total}/${ressources[0].max}`;
//       htmlraisin.innerHTML = `${ressources[1].total}/${ressources[1].max}`;
//       htmloeuf.innerHTML = `${ressources[2].total}/${ressources[2].max}`;
//   }
//   };
// }
// let boutonVin = document.getElementById('bouton-vin');
// let boutonRaisin = document.getElementById('bouton-raisin');
// let boutonOeuf = document.getElementById('bouton-oeuf');


// if (boutonVin){
//   boutonVin.addEventListener('click', function(e) {
//       if (ressourcesBacchus[0].total > 0) {
//           let ressourceBacchus = JSON.parse(localStorage.getItem('ressources')) || [];
//           ressourcesBacchus[0].total -= 6;
//           ressourceBacchus[16].valeur -= 6;
//           localStorage.setItem('ressources', JSON.stringify(ressourceBacchus));
//           chRessourcesBacchus(ressourcesBacchus);
//       } else {
//           alert('Erreur: Pas assez de Vin');
//       }
//       e.preventDefault();
//   });
// }

// if (boutonRaisin){
//   boutonRaisin.addEventListener('click', function(e) {
//       if (ressourcesBacchus[1].total >= 2) {
//           let ressourceBacchus = JSON.parse(localStorage.getItem('ressources')) || [];
//           ressourcesBacchus[1].total -= 2;
//           ressourceBacchus[5].valeur -= 2;
//           localStorage.setItem('ressources', JSON.stringify(ressourceBacchus))
//           chRessourcesBacchus(ressourcesBacchus);
//       } else {
//           alert('Erreur: Pas assez de Poissons');
//       }
//       e.preventDefault();
//   });
// }

// if (boutonOeuf){
//   boutonOeuf.addEventListener('click', function(e) {
//       if (ressourcesBacchus[2].total >= 10) {
//           let ressourceBacchus = JSON.parse(localStorage.getItem('ressources')) || [];
//           ressourcesBacchus[2].total -= 10;
//           ressourceBacchus[4].valeur -= 10;
//           localStorage.setItem('ressources', JSON.stringify(ressourceBacchus))
//           chRessourcesBacchus(ressourcesBacchus);
//       } else {
//           alert('Erreur: Pas assez de Charbon');
//       }
//       e.preventDefault();
//   });
// }


// window.onload = function () {
//   // --- MENU DÉROULANT ---
//   const ressource = document.getElementById('Ressource');
//   const boutonRessource = document.querySelector('#bouton-offrande-long-pluton');   

//   function toggle(el) {
//     const isHidden = window.getComputedStyle(el).display === 'none';
//     el.style.display = isHidden ? 'block' : 'none';
//   }

//   if (ressource && boutonRessource) {
//     boutonRessource.addEventListener('click', function (event) {
//       event.stopPropagation();
//       toggle(ressource);
//     });

//     window.addEventListener('click', function (event) {
//       if (!ressource.contains(event.target) && !boutonRessource.contains(event.target)) {
//         ressource.style.display = 'none';
//       }
//     });
//   }

//   // --- GESTION DES RESSOURCES ---
//   const Ressources = [];

//   function parseRessource(className, id) {
//     const classEl = document.getElementsByClassName(className);
//     const idEl = document.getElementById(id);

//     if (classEl.length === 0 || !idEl) return;

//     const nom = className;
//     const [total, max] = idEl.textContent.split('/').map(Number);
//     Ressources.push({ nom, total, max });
//   }

//   parseRessource("Boeuf", "boeuf");
//   parseRessource("Poisson", "poisson");
//   parseRessource("Encre", "encre");
//   parseRessource("Marbre", "marbre");
//   parseRessource("Cereale", "cereale");
//   parseRessource("Olive", "olive");
//   parseRessource("Bouclier", "bouclier");

//   console.log("Ressources initialisées :", Ressources);

//   function chRessources(ressources) {
//     ressources.forEach(r => {
//       const el = document.getElementById(r.nom.toLowerCase());
//       if (el) {
//         el.textContent = `${r.total}/${r.max}`;
//         console.log(`Mis à jour ${r.nom}: ${r.total}/${r.max} dans #${r.nom.toLowerCase()}`);
//       } else {
//         console.warn(`Élément manquant pour ${r.nom}`);
//       }
//     });
//   }

//   function setupButton(id, nom, cout) {
//     const btn = document.getElementById(id);
//     if (!btn) return;

//     btn.addEventListener('click', function () {
//       const ressource = Ressources.find(r => r.nom === nom);
//       if (ressource && ressource.total >= cout) {
//         ressource.total -= cout;
//         chRessources(Ressources);
//       } else {
//         alert(`Pas assez de ${nom}`);
//       }
//     });
//   }

//   setupButton('bouton-boeuf', 'Boeuf', 1);
//   setupButton('bouton-poisson', 'Poisson', 3);
//   setupButton('bouton-encre', 'Encre', 1);
//   setupButton('bouton-marbre', 'Marbre', 1);
//   setupButton('bouton-cereale', 'Cereale', 1);
//   setupButton('bouton-olive', 'Olive', 1);
//   setupButton('bouton-bouclier', 'Bouclier', 1);

//   // Compteur pour compétence
//   let boeufsDepenses = 0;
//   const boutonBoeuf = document.getElementById('bouton-boeuf');

//   if (boutonBoeuf) {
//     boutonBoeuf.addEventListener('click', function () {
//       const boeuf = Ressources.find(r => r.nom === 'Boeuf');
//       if (boeuf && boeuf.total >= 1) {
//         boeufsDepenses += 3;
//         console.log("Bœufs dépensés :", boeufsDepenses);

//         if (boeufsDepenses >= 6) {
//           if (typeof window.augmenterCompetence === 'function') {
//             window.augmenterCompetence();
//           } else {
//             console.warn("Fonction augmenterCompetence non définie");
//           }
//           boeufsDepenses = 0;
//         }
//       }
//     });
//   }

//   chRessources(Ressources);
// };