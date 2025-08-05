/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useMemo } from "react";
import Header from "../../components/Header";
import CustomDataTable from "../../components/CustomDataTable";

const produitsBase = ['Whisky', 'Vin', 'Coca', 'Eau', 'Bière', 'Gin', 'Thé', 'Jus', 'Martini', 'Soda'];
const categories = ['Alcool', 'Boisson', 'Soft', 'Énergie', 'Snack', 'Autre'];

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateProductName() {
  const base = produitsBase[getRandomInt(0, produitsBase.length - 1)];
  const suffix = ['Spécial', 'Extra', 'Premium', 'Light', 'Plus', 'Noir', 'Classique'];
  return `${base} ${suffix[getRandomInt(0, suffix.length - 1)]}`;
}

function generateStocks(count: number) {
  const stocks = [];

  for (let i = 0; i < count; i++) {
    const depot = getRandomInt(0, 500);
    const frigo = getRandomInt(0, 300);
    const total = depot + frigo;
    const categorie = categories[getRandomInt(0, categories.length - 1)];
    const dateMaj = new Date(Date.now() - getRandomInt(0, 30) * 86400000).toISOString().slice(0, 10);

    let statut = "En stock";
    if (total === 0) statut = "Rupture";
    else if (total < 30) statut = "Stock bas";

    stocks.push({
      nom: generateProductName(),
      depot,
      frigo,
      total,
      categorie,
      dateMaj,
      statut,
    });
  }

  return stocks;
}

export default function SuiviStock() {
  const data = useMemo(() => generateStocks(200), []);

  const handleTransfer = (row: any) => alert(`Transférer : ${row.nom}`);
  const handleAdjust = (row: any) => alert(`Ajuster : ${row.nom}`);
  const handleOrder = (row: any) => alert(`Commander : ${row.nom}`);

  const columns = [
    { name: 'N°', selector: (_row: any, index: number) => index + 1, width: '60px' },
    { name: 'Last update', selector: (row: { dateMaj: string }) => row.dateMaj, sortable: true },
    { name: 'Produit', selector: (row: { nom: string }) => row.nom, sortable: true },
    { name: 'Catégorie', selector: (row: { categorie: string }) => row.categorie, sortable: true },
    { name: 'Stock Dépôt', selector: (row: { depot: number }) => row.depot, sortable: true, right: true },
    { name: 'Stock Frigo', selector: (row: { frigo: number }) => row.frigo, sortable: true, right: true },
    { name: 'Stock Total', selector: (row: { total: number }) => row.total, sortable: true, right: true },
    {
      name: 'Statut',
      selector: (row: { statut: string }) => row.statut,
      cell: (row: { statut: string }) => (
        <span
          className={`px-3 py-1 rounded-sm text-white whitespace-nowrap font-medium
            ${row.statut === 'En stock' ? 'bg-green-600' :
              row.statut === 'Stock bas' ? 'bg-orange-500' : 'bg-red-600'}
          `}
        >
          {row.statut}
        </span>
      ),
    },
    {
      name: 'Actions',
      cell: (row: any) => (
        <div className="flex gap-1 text-white items-center">
          <button
            onClick={() => handleTransfer(row)}
            className="rounded-full bg-blue-600 text-white p-1 hover:bg-blue-700"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="m16 8.4l-8.9 8.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7L14.6 7H7q-.425 0-.712-.288T6 6t.288-.712T7 5h10q.425 0 .713.288T18 6v10q0 .425-.288.713T17 17t-.712-.288T16 16z"/></svg>
          </button>
          <button
            onClick={() => handleAdjust(row)}
            className="rounded-full bg-yellow-500 text-white p-1 hover:bg-yellow-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="M16.84 2.73c-.39 0-.77.15-1.07.44l-2.12 2.12l5.3 5.31l2.12-2.1c.6-.61.6-1.56 0-2.14L17.9 3.17c-.3-.29-.68-.44-1.06-.44M12.94 6l-8.1 8.11l2.56.28l.18 2.29l2.28.17l.29 2.56l8.1-8.11m-14 3.74L2.5 21.73l6.7-1.79l-.24-2.16l-2.31-.17l-.18-2.32"/></svg>
          </button>
          <button
            onClick={() => handleOrder(row)}
            className="rounded-full bg-[#B13131] text-white p-1 hover:bg-[#B13131]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="M19 12.998h-6v6h-2v-6H5v-2h6v-6h2v6h6z"/></svg>
          </button>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <main className="mb-5">
      <Header title={"Suivi des Stocks"} />
      <div className="mt-4 mx-4">
        <div className="bg-white shadow p-2 rounded-md">
          <CustomDataTable columns={columns} data={data} pagination={true} />
        </div>
      </div>
    </main>
  );
}
