// Exercice 1


const produits = [
  { nom: "Clavier", prix: 250, stock: 10 },
  { nom: "Souris", prix: 120, stock: 0 },
  { nom: "Écran", prix: 1800, stock: 5 },
  { nom: "Casque", prix: 350, stock: 8 },
  { nom: "Webcam", prix: 450, stock: 0 }
];

function afficherProduit(produit) {
  console.log(produit.nom + " - " + produit.prix + " DH - Stock: " + produit.stock);
}

function afficherSiDisponible(produit) {
  if (produit.stock > 0) {
    console.log(produit.nom + " est disponible (" + produit.stock + " en stock)");
  }
}

function afficherAvecReduction(produit) {
  let nouveauPrix = produit.prix - produit.prix * 0.1;
  console.log(produit.nom + " après réduction 10% : " + nouveauPrix + " DH");
}

function parcourirProduits(produits, callback) {
  for (let i = 0; i < produits.length; i++) {
    callback(produits[i]);
  }
}

parcourirProduits(produits, afficherProduit);
parcourirProduits(produits, afficherSiDisponible);
parcourirProduits(produits, afficherAvecReduction);

function filtrerProduits(produits, condition) {
  let res = [];
  for (let i = 0; i < produits.length; i++) {
    if (condition(produits[i])) {
      res.push(produits[i]);
    }
  }
  return res;
}

const disponibles = filtrerProduits(produits, function(p) {
  return p.stock > 0;
});
console.log(disponibles);

const moinsDe500 = filtrerProduits(produits, function(p) {
  return p.prix < 500;
});
console.log(moinsDe500);

const enRupture = filtrerProduits(produits, function(p) {
  return p.stock == 0;
});
console.log(enRupture);

function transformerProduits(produits, callback) {
  let res = [];
  for (let i = 0; i < produits.length; i++) {
    res.push(callback(produits[i]));
  }
  return res;
}

const noms = transformerProduits(produits, (p) => p.nom);
console.log(noms);

const prixReduits = transformerProduits(produits, (p) => p.prix * 0.8);
console.log(prixReduits);

const valeursStock = transformerProduits(produits, (p) => p.prix * p.stock);
console.log(valeursStock);

function estDisponible(p) {
  return p.stock > 0;
}
console.log(filtrerProduits(produits, estDisponible));

const estDispoAnon = function(p) {
  return p.stock > 0;
};
console.log(filtrerProduits(produits, estDispoAnon));

const estDispoFleche = (p) => p.stock > 0;
console.log(filtrerProduits(produits, estDispoFleche));

produits.forEach((p) => {
  console.log(p.nom + " : " + p.prix + " DH");
});

const dispoNative = produits.filter((p) => p.stock > 0);
console.log(dispoNative);

const nomsNative = produits.map((p) => p.nom);
console.log(nomsNative);

const nomsDispoMoins500 = produits
  .filter((p) => p.stock > 0 && p.prix < 500)
  .map((p) => p.nom);
console.log(nomsDispoMoins500);


// Exercice 2


function fraisCarte(montant) {
  return montant * 0.02;
}


function fraisWallet(montant) {
  return montant * 0.01;
}

function fraisLivraison(montant) {
  return 20;
}

function effectuerPaiement(montant, calculerFrais, confirmer) {
  if (montant <= 0) {
    console.log("Erreur : montant invalide");
    return;
  }
  let frais = calculerFrais(montant);
  let total = montant + frais;
  console.log("Montant initial : " + montant + " DH");
  console.log("Frais : " + frais + " DH");
  console.log("Total : " + total + " DH");

  if (confirmer) {
    confirmer(total);
  }
}

effectuerPaiement(1000, fraisCarte);
effectuerPaiement(1000, fraisWallet);
effectuerPaiement(1000, fraisLivraison);

function fraisVirement(montant) {
  return 0;
}
effectuerPaiement(1000, fraisVirement);


function confirmerEmail(total) {
  console.log("Email envoyé : paiement de " + total + " DH confirmé.");
}

function confirmerSMS(total) {
  console.log("SMS envoyé : paiement de " + total + " DH confirmé.");
}

effectuerPaiement(1000, fraisCarte, confirmerEmail);
effectuerPaiement(500, fraisWallet, confirmerSMS);



effectuerPaiement(
  800,
  function(m) {
    return m * 0.015;
  },
  (total) => console.log("Confirmation recue pour le montant de " + total + " DH")
);