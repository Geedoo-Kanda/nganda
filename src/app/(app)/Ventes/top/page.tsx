/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useMemo, useState } from "react";
import Header from "../../components/Header";
import CustomDataTable from "../../components/CustomDataTable";

// Générateurs utilitaires
const categories = ['Boisson', 'Alcool', 'Snack', 'Soft', 'Énergie', 'Autre'];
const produitsBase = ['Whisky', 'Vin', 'Coca', 'Eau', 'Bière', 'Gin', 'Thé', 'Jus', 'Martini', 'Soda'];

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateProductName() {
  const base = produitsBase[getRandomInt(0, produitsBase.length - 1)];
  const suffix = ['Spécial', 'Extra', 'Premium', 'Light', 'Plus', 'Noir', 'Classique'];
  return `${base} ${suffix[getRandomInt(0, suffix.length - 1)]}`;
}

function generateProducts(count: number) {
  const produits = [];
  for (let i = 0; i < count; i++) {
    const quantite = getRandomInt(500, 5000);
    const prixUnitaire = getRandomInt(2, 20);
    const montant = quantite * prixUnitaire;
    const produit = {
      nom: generateProductName(),
      quantite,
      prixUnitaire,
      montant,
      categorie: categories[getRandomInt(0, categories.length - 1)],
      dateAjout: new Date(Date.now() - getRandomInt(0, 60) * 86400000).toISOString().slice(0, 10),
    };
    produits.push(produit);
  }

  // Classer par quantité décroissante et ajouter rang
  const sorted = produits.sort((a, b) => b.quantite - a.quantite).map((p, index) => ({
    ...p,
    classement: index + 1,
  }));

  return sorted;
}
export default function Dashboard() {
 const data = useMemo(() => generateProducts(500), []);

  const columns = [
    { name: 'N°', selector: (row: { classement: any; }) => row.classement, sortable: true, width: '100px' },
    { name: 'Date Ajout', selector: (row: { dateAjout: any; }) => row.dateAjout, sortable: true },
    { name: 'Nom', selector: (row: { nom: any; }) => row.nom, sortable: true },
    { name: 'Catégorie', selector: (row: { categorie: any; }) => row.categorie, sortable: true },
    { name: 'Quantité', selector: (row: { quantite: any; }) => row.quantite, sortable: true, right: true },
    {
      name: 'Prix Unitaire ($)',
      selector: (row: { prixUnitaire: any; }) => row.prixUnitaire,
      sortable: true,
      right: true,
      format: (row: { prixUnitaire: number; }) => `$${row.prixUnitaire.toFixed(2)}`,
    },
    {
      name: 'Montant ($)',
      selector: (row: { montant: any; }) => row.montant,
      sortable: true,
      right: true,
      format: (row: { montant: { toLocaleString: (arg0: string) => any; }; }) => `$${row.montant.toLocaleString('fr-FR')}`,
    },
  ];


  return (
    <main className="mb-5">
      <Header title={"Top Ventes"} />
      <div className="mt-4 mx-4">
        <div className="bg-white shadow p-2 rounded-md ">
          <CustomDataTable columns={columns} data={data} pagination={true} />
        </div>
      </div>
    </main>
  );
}
