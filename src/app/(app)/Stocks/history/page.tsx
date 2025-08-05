/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useMemo } from "react";
import Header from "../../components/Header";
import CustomDataTable from "../../components/CustomDataTable";

// Données de base
const users = ['Admin', 'Caissier 1', 'Geedoo', 'Manager', 'Responsable Stock'];
const produitsBase = ['Whisky', 'Vin', 'Coca', 'Eau', 'Bière', 'Gin', 'Thé', 'Jus', 'Martini', 'Soda'];
const types = ['Entrée', 'Sortie', 'Transfert'];
const lieux = ['Dépôt', 'Frigo', 'Client', 'Fournisseur', 'Perte'];

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateProductName() {
  const base = produitsBase[getRandomInt(0, produitsBase.length - 1)];
  const suffix = ['Spécial', 'Extra', 'Premium', 'Light', 'Plus', 'Noir', 'Classique'];
  return `${base} ${suffix[getRandomInt(0, suffix.length - 1)]}`;
}

function generateMouvements(count: number) {
  const mouvements = [];
  for (let i = 0; i < count; i++) {
    const quantite = getRandomInt(5, 500);
    const type = types[getRandomInt(0, types.length - 1)];
    const origine = lieux[getRandomInt(0, lieux.length - 1)];
    const destination = lieux[getRandomInt(0, lieux.length - 1)];
    const date = new Date(Date.now() - getRandomInt(0, 60) * 86400000).toISOString().slice(0, 10);
    const statut = quantite < 20 ? 'Échoué' : quantite < 50 ? 'En attente' : 'Terminé';
    const user = users[getRandomInt(0, users.length - 1)];

    mouvements.push({
      nom: generateProductName(),
      type,
      quantite,
      origine,
      destination,
      date,
      user,
      statut,
    });
  }

  return mouvements;
}

export default function HistoriqueMouvements() {
  const data = useMemo(() => generateMouvements(300), []);

  const columns = [
    { name: 'N°', selector: (_row: any, index: number) => index + 1, width: '60px' },
    { name: 'Date', selector: (row: { date: string }) => row.date, sortable: true },
    { name: 'Produit', selector: (row: { nom: string }) => row.nom, sortable: true },
    { name: 'Type', selector: (row: { type: string }) => row.type, sortable: true },
    { name: 'Quantité', selector: (row: { quantite: number }) => row.quantite, sortable: true, right: true },
    { name: 'Origine', selector: (row: { origine: string }) => row.origine, sortable: true },
    { name: 'Destination', selector: (row: { destination: string }) => row.destination, sortable: true },
    { name: 'Utilisateur', selector: (row: { user: string }) => row.user, sortable: true },
    {
      name: 'Statut',
      selector: (row: { statut: string }) => row.statut,
      sortable: true,
      cell: (row: { statut: string }) => (
        <span
          className={`px-3 py-1 rounded-sm text-white whitespace-nowrap font-medium
            ${row.statut === 'Terminé' ? 'bg-green-600' :
              row.statut === 'En attente' ? 'bg-orange-500' : 'bg-red-600'}
          `}
        >
          {row.statut}
        </span>
      ),
    },
  ];

  return (
    <main className="mb-5">
      <Header title={"Historique des Mouvements"} />
      <div className="mt-4 mx-4">
        <div className="bg-white shadow p-2 rounded-md">
          <CustomDataTable columns={columns} data={data} pagination={true} />
        </div>
      </div>
    </main>
  );
}
