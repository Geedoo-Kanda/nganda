/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useAuth } from "@/app/hooks/auth";
import { JSXElementConstructor, ReactElement, ReactNode, ReactPortal, useEffect, useState } from "react";
import Header from "../components/Header";
import {
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

import CustomDataTable from "../components/CustomDataTable";
import Link from "next/link";

const columns = [
  { name: 'N°', selector: (_row: any, index: number) => index + 1, width: '60px' },
  { name: 'Produit', selector: (row: { nom: string }) => row.nom, sortable: true },
  { name: 'Stock Dépôt', selector: (row: { depot: number }) => row.depot, sortable: true, right: true },
  { name: 'Stock Frigo', selector: (row: { frigo: number }) => row.frigo, sortable: true, right: true },
  {
    name: 'Statut',
    selector: (row: { statut: string }) => row.statut,
    sortable: true,
    cell: (row: { statut: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }) => {
      const color = row.statut === 'En stock' ? 'green' : row.statut === 'Stock bas' ? 'orange' : 'red';
      return <span className={`px-3 whitespace-nowrap py-1 rounded-sm text-white
  ${row.statut === 'En stock' ? 'bg-green-600' :
          row.statut === 'Stock bas' ? 'bg-orange-500' : 'bg-red-600'}
`}>
        {row.statut}
      </span>;
    },
  },
];

const stockProduits = [
  { nom: 'Eau Vitalo', depot: 150, frigo: 50 },
  { nom: 'Bière Primus', depot: 80, frigo: 20 },
  { nom: 'Cocktail Spécial', depot: 30, frigo: 10 },
  { nom: 'Jus Ananas', depot: 10, frigo: 5 },
  { nom: 'Thé Glacé', depot: 0, frigo: 0 },
].map(p => {
  const total = p.depot + p.frigo;
  let statut = 'En stock';
  if (total < 30 && total > 0) statut = 'Stock bas';
  if (total === 0) statut = 'En rupture';
  return { ...p, statut };
});

const HistColumns = [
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

const mouvementsProduits = [
  {
    nom: 'Eau Vitalo',
    type: 'Entrée',
    quantite: 200,
    origine: 'Fournisseur',
    destination: 'Dépôt',
    user: 'Admin',
    date: '2025-08-01',
    statut: 'Terminé',
  },
  {
    nom: 'Bière Primus',
    type: 'Sortie',
    quantite: 50,
    origine: 'Frigo',
    destination: 'Client',
    user: 'Geedoo',
    date: '2025-08-02',
    statut: 'Terminé',
  },
  {
    nom: 'Cocktail Spécial',
    type: 'Transfert',
    quantite: 20,
    origine: 'Dépôt',
    destination: 'Frigo',
    user: 'Responsable Stock',
    date: '2025-08-03',
    statut: 'En attente',
  },
  {
    nom: 'Jus Ananas',
    type: 'Sortie',
    quantite: 5,
    origine: 'Frigo',
    destination: 'Client',
    user: 'Caissier 1',
    date: '2025-08-03',
    statut: 'Échoué',
  },
  {
    nom: 'Thé Glacé',
    type: 'Entrée',
    quantite: 100,
    origine: 'Fournisseur',
    destination: 'Dépôt',
    user: 'Admin',
    date: '2025-08-01',
    statut: 'Terminé',
  },
];



// Données de paiement
const paymentData = [
  { name: 'Stocks Bas', value: 992 },
  { name: 'Produits en Rupture', value: 324 },
  { name: 'Péremption Proche', value: 5534 },
];

// Couleurs par méthode de paiement
const COLORS = ['#B13131', '#FED00A', '#0088FE'];

export default function Dashboard() {
  const { generateRandomNumber } = useAuth()

  const [Today, setToday] = useState<any | number | null>(null)
  const [Yesterday, setYesterday] = useState<any | number | null>(null)
  const [Week, setWeek] = useState<any | number | null>(null)

  useEffect(() => {
    const fetch = async () => {
      const { number } = await generateRandomNumber(500, 5000);
      setWeek(number);
    };
    fetch();
  }, []);

  useEffect(() => {
    const fetch = async () => {
      const { number } = await generateRandomNumber(500, 1000);
      setYesterday(number);
    };
    fetch();
  }, []);

  useEffect(() => {
    const fetch = async () => {
      const { number } = await generateRandomNumber(250, 500);
      setToday(number);
    };
    fetch();
  }, []);

  return (
    <main className="mb-5">
      <Header title={"Gestion des Stocks"} />
      <div className="px-4 mt-5 mb-1">
        vue d&apos;ensemble
      </div>
      <div className="grid md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 px-4 gap-4">
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 256 256"><path fill="currentColor" d="M152 116h-12V60h4a28 28 0 0 1 28 28a12 12 0 0 0 24 0a52.06 52.06 0 0 0-52-52h-4V24a12 12 0 0 0-24 0v12h-4a52 52 0 0 0 0 104h4v56h-12a28 28 0 0 1-28-28a12 12 0 0 0-24 0a52.06 52.06 0 0 0 52 52h12v12a12 12 0 0 0 24 0v-12h12a52 52 0 0 0 0-104m-40 0a28 28 0 0 1 0-56h4v56Zm40 80h-12v-56h12a28 28 0 0 1 0 56" /></svg>
            </div>
            <div className="text-xs text-gray-700">
              Totale du Stock($)
            </div>
          </div>
          <div className='flex space-x-2 mt-4 justify-end items-center'>
            <div className='text-2xl md:text-3xl font-semibold'>
              {Today}
            </div>
          </div>
        </div>
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 256 256"><path fill="currentColor" d="M152 116h-12V60h4a28 28 0 0 1 28 28a12 12 0 0 0 24 0a52.06 52.06 0 0 0-52-52h-4V24a12 12 0 0 0-24 0v12h-4a52 52 0 0 0 0 104h4v56h-12a28 28 0 0 1-28-28a12 12 0 0 0-24 0a52.06 52.06 0 0 0 52 52h12v12a12 12 0 0 0 24 0v-12h12a52 52 0 0 0 0-104m-40 0a28 28 0 0 1 0-56h4v56Zm40 80h-12v-56h12a28 28 0 0 1 0 56" /></svg>
            </div>
            <div className="text-xs text-gray-700">
              Produits en Rupture
            </div>
          </div>
          <div className='flex space-x-2 mt-4 justify-end items-center'>
            <div className='text-2xl md:text-3xl font-semibold'>
              {Yesterday}
            </div>
          </div>
        </div>
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 256 256"><path fill="currentColor" d="M152 116h-12V60h4a28 28 0 0 1 28 28a12 12 0 0 0 24 0a52.06 52.06 0 0 0-52-52h-4V24a12 12 0 0 0-24 0v12h-4a52 52 0 0 0 0 104h4v56h-12a28 28 0 0 1-28-28a12 12 0 0 0-24 0a52.06 52.06 0 0 0 52 52h12v12a12 12 0 0 0 24 0v-12h12a52 52 0 0 0 0-104m-40 0a28 28 0 0 1 0-56h4v56Zm40 80h-12v-56h12a28 28 0 0 1 0 56" /></svg>
            </div>
            <div className="text-xs text-gray-700">
              Produits à Stock Bas
            </div>
          </div>
          <div className='flex space-x-2 mt-4 justify-end items-center'>
            <div className='text-2xl md:text-3xl font-semibold'>
              {Week}
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 px-4 gap-4 mt-4">
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24">
              <path fill="currentColor" d="M9 19v-2h12v2zm0-6v-2h12v2zm0-6V5h12v2zM5 20q-.825 0-1.412-.587T3 18t.588-1.412T5 16t1.413.588T7 18t-.587 1.413T5 20m0-6q-.825 0-1.412-.587T3 12t.588-1.412T5 10t1.413.588T7 12t-.587 1.413T5 14m0-6q-.825 0-1.412-.587T3 6t.588-1.412T5 4t1.413.588T7 6t-.587 1.413T5 8" />
              </svg>
            </div>
            <div className="text-xs text-gray-700">
              Tableau de Suivi des Stocks
            </div>
          </div>
          <div className="mt-2">
            <CustomDataTable columns={columns} data={stockProduits} />
          </div>
          <div className='rounded-lg overflow-hidden mt-4'>
            <Link href={'/Stocks/suivi'}>
              <button className="w-full py-2 hover:bg-[#ffc524] bg-[#FED00A] text-gray-800 rounded-lg flex justify-center items-center gap-2 disabled:opacity-70">
                <span>
                  Afficher toute la liste
                </span>
                <div className='bg-black p-2 text-[#FED00A] rounded-full'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M6.4 18L5 16.6L14.6 7H6V5h12v12h-2V8.4z" /></svg>
                </div>
              </button>
            </Link>
          </div>
        </div>
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 1024 1024">
              <path fill="currentColor" d="M864 518H506V160c0-4.4-3.6-8-8-8h-26a398.46 398.46 0 0 0-282.8 117.1a398.2 398.2 0 0 0-85.7 127.1A397.6 397.6 0 0 0 72 552a398.46 398.46 0 0 0 117.1 282.8c36.7 36.7 79.5 65.6 127.1 85.7A397.6 397.6 0 0 0 472 952a398.46 398.46 0 0 0 282.8-117.1c36.7-36.7 65.6-79.5 85.7-127.1A397.6 397.6 0 0 0 872 552v-26c0-4.4-3.6-8-8-8M705.7 787.8A331.6 331.6 0 0 1 470.4 884c-88.1-.4-170.9-34.9-233.2-97.2C174.5 724.1 140 640.7 140 552s34.5-172.1 97.2-234.8c54.6-54.6 124.9-87.9 200.8-95.5V586h364.3c-7.7 76.3-41.3 147-96.6 201.8M952 462.4l-2.6-28.2c-8.5-92.1-49.4-179-115.2-244.6A399.4 399.4 0 0 0 589 74.6L560.7 72c-4.7-.4-8.7 3.2-8.7 7.9V464c0 4.4 3.6 8 8 8l384-1c4.7 0 8.4-4 8-8.6m-332.2-58.2V147.6a332.24 332.24 0 0 1 166.4 89.8c45.7 45.6 77 103.6 90 166.1z" />
              </svg>
            </div>
            <div className="text-xs text-gray-700">
              Répartition de l&apos;etat du stock (Graphique)
            </div>
          </div>
          <div className="mt-2">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={paymentData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  innerRadius={60}
                  fill="#8884d8"
                  dataKey="value"
                  paddingAngle={4}
                  label={({ name, percent }: any) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {paymentData.map((entry, index) => (
                    <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}`} />
                <Legend verticalAlign="bottom" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="mt-4 mx-4">
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns  ="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="M12 21q-3.45 0-6.012-2.287T3.05 13H5.1q.35 2.6 2.313 4.3T12 19q2.925 0 4.963-2.037T19 12t-2.037-4.962T12 5q-1.725 0-3.225.8T6.25 8H9v2H3V4h2v2.35q1.275-1.6 3.113-2.475T12 3q1.875 0 3.513.713t2.85 1.924t1.925 2.85T21 12t-.712 3.513t-1.925 2.85t-2.85 1.925T12 21m2.8-4.8L11 12.4V7h2v4.6l3.2 3.2z"/></svg>
            </div>
            <div className="text-xs text-gray-700">
              Historique des Mouvements
            </div>
          </div>
          <div className="mt-2">
            <CustomDataTable columns={HistColumns} data={mouvementsProduits} />
          </div>
          <div className='rounded-lg overflow-hidden mt-4'>
            <Link href={'/Stocks/history'}>
              <button className="w-full py-2 hover:bg-[#ffc524] bg-[#FED00A] text-gray-800 rounded-lg flex justify-center items-center gap-2 disabled:opacity-70">
                <span>
                  Afficher toute la liste
                </span>
                <div className='bg-black p-2 text-[#FED00A] rounded-full'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M6.4 18L5 16.6L14.6 7H6V5h12v12h-2V8.4z" /></svg>
                </div>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
