/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useAuth } from "@/app/hooks/auth";
import { useEffect, useState } from "react";
import Header from "../components/Header";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

import BoissonPieChart from "../components/BoissonPieChart";
import CustomDataTable from "../components/CustomDataTable";
import Link from "next/link";

const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const hours = ['15h', '16h', '17h', '18h', '19h', '20h', '21h', '22h', '23h', '00h', '01h', '02h'];

const columns = [
  { name: 'N°', selector: (row: any, index: number) => index + 1, width: '60px' },
  { name: 'Nom', selector: (row: { nom: any; }) => row.nom, sortable: true },
  { name: 'Quantité', selector: (row: { quantite: any; }) => row.quantite, sortable: true, right: true },
  {
    name: 'Montant ($)',
    selector: (row: { montant: any; }) => row.montant,
    sortable: true,
    right: true,
    format: (row: { montant: { toLocaleString: (arg0: string) => any; }; }) => row.montant.toLocaleString('fr-FR'),
  },
];

const flopProduits = [
  { nom: 'Vin rouge', quantite: 5, montant: 15000 },
  { nom: 'Whisky Johnny Walker', quantite: 10, montant: 70000 },
  { nom: 'Coca-Cola', quantite: 12, montant: 3600 },
  { nom: 'Eau Gazeuse', quantite: 8, montant: 1600 },
  { nom: 'Bière Chimay', quantite: 6, montant: 4800 },
];

const topProduits = [
  { nom: 'Eau Vitalo', quantite: 120, montant: 18000 },
  { nom: 'Bière Primus', quantite: 95, montant: 47000 },
  { nom: 'Cocktail Spécial', quantite: 80, montant: 40000 },
  { nom: 'Jus Ananas', quantite: 75, montant: 22500 },
  { nom: 'Thé Glacé', quantite: 65, montant: 16250 },
];


// Données de paiement
const paymentData = [
  { name: 'Cash', value: 350 },
  { name: 'Mobile Money', value: 500 },
  { name: 'Banque', value: 150 },
];

// Couleurs par méthode de paiement
const COLORS = ['#B13131', '#FED00A', '#0088FE'];

export default function Dashboard() {
  const { generateRandomNumber } = useAuth()

  const [dataChart1, setDataChart1] = useState<any>([]);
  const [dataChart2, setDataChart2] = useState<any>([]);

  const [Today, setToday] = useState<any | number | null>(null)
  const [Yesterday, setYesterday] = useState<any | number | null>(null)
  const [Week, setWeek] = useState<any | number | null>(null)
  const [Month, setMonth] = useState<any | number | null>(null)
  const [Year, setYear] = useState<any | number | null>(null)

  useEffect(() => {
    const generateWeeklyData = async () => {
      const chart1 = [];
      for (const day of days) {
        const items = await generateRandomNumber(1000, 10000);
        const prev = await generateRandomNumber(500, 15000);

        chart1.push({
          day,
          value: items.number,
          prev: prev.number,
        });
      }

      setDataChart1(chart1);
    };

    generateWeeklyData();
  }, []);

  useEffect(() => {
    const generateWeeklyData = async () => {
      const chart1 = [];
      for (const hour of hours) {
        const items = await generateRandomNumber(250, 500);
        const prev = await generateRandomNumber(250, 1000);

        chart1.push({
          hour,
          value: items.number,
          prev: prev.number,
        });
      }

      setDataChart2(chart1);
    };

    generateWeeklyData();
  }, []);

  useEffect(() => {
    const fetch = async () => {
      const { number } = await generateRandomNumber(10000, 100000);
      setYear(number);
    };
    fetch();
  }, []);

  useEffect(() => {
    const fetch = async () => {
      const { number } = await generateRandomNumber(1000, 10000);
      setMonth(number);
    };
    fetch();
  }, []);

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
      <Header title={"Analyse des Ventes"} />
      <div className="px-4 mt-5 mb-1">
        Chiffre d&apos;Affaires($)
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 px-4 gap-4">
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 256 256"><path fill="currentColor" d="M152 116h-12V60h4a28 28 0 0 1 28 28a12 12 0 0 0 24 0a52.06 52.06 0 0 0-52-52h-4V24a12 12 0 0 0-24 0v12h-4a52 52 0 0 0 0 104h4v56h-12a28 28 0 0 1-28-28a12 12 0 0 0-24 0a52.06 52.06 0 0 0 52 52h12v12a12 12 0 0 0 24 0v-12h12a52 52 0 0 0 0-104m-40 0a28 28 0 0 1 0-56h4v56Zm40 80h-12v-56h12a28 28 0 0 1 0 56" /></svg>
            </div>
            <div className="text-xs text-gray-700">
              Aujourd&apos;hui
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
              Hier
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
              Cette semaine
            </div>
          </div>
          <div className='flex space-x-2 mt-4 justify-end items-center'>
            <div className='text-2xl md:text-3xl font-semibold'>
              {Week}
            </div>
          </div>
        </div>
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 256 256"><path fill="currentColor" d="M152 116h-12V60h4a28 28 0 0 1 28 28a12 12 0 0 0 24 0a52.06 52.06 0 0 0-52-52h-4V24a12 12 0 0 0-24 0v12h-4a52 52 0 0 0 0 104h4v56h-12a28 28 0 0 1-28-28a12 12 0 0 0-24 0a52.06 52.06 0 0 0 52 52h12v12a12 12 0 0 0 24 0v-12h12a52 52 0 0 0 0-104m-40 0a28 28 0 0 1 0-56h4v56Zm40 80h-12v-56h12a28 28 0 0 1 0 56" /></svg>
            </div>
            <div className="text-xs text-gray-700">
              Ce mois
            </div>
          </div>
          <div className='flex space-x-2 mt-4 justify-end items-center'>
            <div className='text-2xl md:text-3xl font-semibold'>
              {Month}
            </div>
          </div>
        </div>
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 256 256"><path fill="currentColor" d="M152 116h-12V60h4a28 28 0 0 1 28 28a12 12 0 0 0 24 0a52.06 52.06 0 0 0-52-52h-4V24a12 12 0 0 0-24 0v12h-4a52 52 0 0 0 0 104h4v56h-12a28 28 0 0 1-28-28a12 12 0 0 0-24 0a52.06 52.06 0 0 0 52 52h12v12a12 12 0 0 0 24 0v-12h12a52 52 0 0 0 0-104m-40 0a28 28 0 0 1 0-56h4v56Zm40 80h-12v-56h12a28 28 0 0 1 0 56" /></svg>
            </div>
            <div className="text-xs text-gray-700">
              Cette annee
            </div>
          </div>
          <div className='flex space-x-2 mt-4 justify-end items-center'>
            <div className='text-2xl md:text-3xl font-semibold'>
              {Year}
            </div>
          </div>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 px-4 gap-4 mt-4">
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 32 32"><path fill="currentColor" d="M4 2H2v26a2 2 0 0 0 2 2h26v-2H4Z" /><path fill="currentColor" d="M30 9h-7v2h3.59L19 18.59l-4.29-4.3a1 1 0 0 0-1.42 0L6 21.59L7.41 23L14 16.41l4.29 4.3a1 1 0 0 0 1.42 0l8.29-8.3V16h2Z" /></svg>
            </div>
            <div className="text-xs text-gray-700">
              Performance des Ventes (Graphique)
            </div>
          </div>
          <div className="mt-2">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dataChart1}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#B13131"
                  name="Actives"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="prev"
                  stroke="#FED00A"
                  name="Precedent"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                  strokeDasharray="5 5"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 32 32"><path fill="currentColor" d="M4 2H2v26a2 2 0 0 0 2 2h26v-2H4Z" /><path fill="currentColor" d="M30 9h-7v2h3.59L19 18.59l-4.29-4.3a1 1 0 0 0-1.42 0L6 21.59L7.41 23L14 16.41l4.29 4.3a1 1 0 0 0 1.42 0l8.29-8.3V16h2Z" /></svg>
            </div>
            <div className="text-xs text-gray-700">
              Taux de Fréquentation (Graphique)
            </div>
          </div>
          <div className="mt-2">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dataChart2}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" stackId="a" fill="#B13131" name="Actives" />
                <Bar dataKey="prev" stackId="a" fill="#FED00A" name="Precedent" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 px-4 gap-4 mt-4">
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 1024 1024"><path fill="currentColor" d="M864 518H506V160c0-4.4-3.6-8-8-8h-26a398.46 398.46 0 0 0-282.8 117.1a398.2 398.2 0 0 0-85.7 127.1A397.6 397.6 0 0 0 72 552a398.46 398.46 0 0 0 117.1 282.8c36.7 36.7 79.5 65.6 127.1 85.7A397.6 397.6 0 0 0 472 952a398.46 398.46 0 0 0 282.8-117.1c36.7-36.7 65.6-79.5 85.7-127.1A397.6 397.6 0 0 0 872 552v-26c0-4.4-3.6-8-8-8M705.7 787.8A331.6 331.6 0 0 1 470.4 884c-88.1-.4-170.9-34.9-233.2-97.2C174.5 724.1 140 640.7 140 552s34.5-172.1 97.2-234.8c54.6-54.6 124.9-87.9 200.8-95.5V586h364.3c-7.7 76.3-41.3 147-96.6 201.8M952 462.4l-2.6-28.2c-8.5-92.1-49.4-179-115.2-244.6A399.4 399.4 0 0 0 589 74.6L560.7 72c-4.7-.4-8.7 3.2-8.7 7.9V464c0 4.4 3.6 8 8 8l384-1c4.7 0 8.4-4 8-8.6m-332.2-58.2V147.6a332.24 332.24 0 0 1 166.4 89.8c45.7 45.6 77 103.6 90 166.1z" /></svg>
            </div>
            <div className="text-xs text-gray-700">
              Répartition par produits (Graphique)
            </div>
          </div>
          <div className="mt-2">
            <BoissonPieChart />
          </div>
        </div>
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 1024 1024"><path fill="currentColor" d="M864 518H506V160c0-4.4-3.6-8-8-8h-26a398.46 398.46 0 0 0-282.8 117.1a398.2 398.2 0 0 0-85.7 127.1A397.6 397.6 0 0 0 72 552a398.46 398.46 0 0 0 117.1 282.8c36.7 36.7 79.5 65.6 127.1 85.7A397.6 397.6 0 0 0 472 952a398.46 398.46 0 0 0 282.8-117.1c36.7-36.7 65.6-79.5 85.7-127.1A397.6 397.6 0 0 0 872 552v-26c0-4.4-3.6-8-8-8M705.7 787.8A331.6 331.6 0 0 1 470.4 884c-88.1-.4-170.9-34.9-233.2-97.2C174.5 724.1 140 640.7 140 552s34.5-172.1 97.2-234.8c54.6-54.6 124.9-87.9 200.8-95.5V586h364.3c-7.7 76.3-41.3 147-96.6 201.8M952 462.4l-2.6-28.2c-8.5-92.1-49.4-179-115.2-244.6A399.4 399.4 0 0 0 589 74.6L560.7 72c-4.7-.4-8.7 3.2-8.7 7.9V464c0 4.4 3.6 8 8 8l384-1c4.7 0 8.4-4 8-8.6m-332.2-58.2V147.6a332.24 332.24 0 0 1 166.4 89.8c45.7 45.6 77 103.6 90 166.1z" /></svg>
            </div>
            <div className="text-xs text-gray-700">
              Répartition par moyen de paiement (Graphique)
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
                <Tooltip formatter={(value) => `${value} $`} />
                {/* <Legend verticalAlign="bottom" /> */}
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 px-4 gap-4 mt-4">
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 32 32">
              <path fill="currentColor" d="M4 2H2v26a2 2 0 0 0 2 2h26v-2H4Z" /><path fill="currentColor" d="M30 9h-7v2h3.59L19 18.59l-4.29-4.3a1 1 0 0 0-1.42 0L6 21.59L7.41 23L14 16.41l4.29 4.3a1 1 0 0 0 1.42 0l8.29-8.3V16h2Z" />
              </svg>
            </div>
            <div className="text-xs text-gray-700">
              Top produits vendus
            </div>
          </div>
          <div className="mt-2">
            <CustomDataTable columns={columns} data={topProduits} />
          </div>
          <div className='rounded-lg overflow-hidden mt-4'>
            <Link href={'/Ventes/top'}>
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
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 256 256">
              <path fill="currentColor" d="M232 208a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8V48a8 8 0 0 1 16 0v12.69l56 56l26.34-26.35a8 8 0 0 1 11.32 0L192 148.69V128a8 8 0 0 1 16 0v40a7 7 0 0 1 0 .8c0 .11 0 .21-.05.32s0 .3-.07.46a3 3 0 0 1-.09.37c0 .13-.06.26-.1.39s-.08.23-.12.35l-.14.39l-.15.31c-.06.13-.12.27-.19.4s-.11.18-.16.28l-.24.39l-.21.28l-.26.35c-.11.14-.24.27-.36.4l-.16.18l-.17.15a5 5 0 0 1-.42.37a4 4 0 0 1-.32.25l-.3.22l-.38.23a3 3 0 0 1-.3.17l-.37.19l-.34.15l-.36.13a3 3 0 0 1-.38.13l-.36.1c-.14 0-.26.07-.4.09l-.42.07l-.35.05a7 7 0 0 1-.79 0H160a8 8 0 0 1 0-16h20.69L128 107.31l-26.34 26.35a8 8 0 0 1-11.32 0L40 83.31V200h184a8 8 0 0 1 8 8"/>
              </svg>
            </div>
            <div className="text-xs text-gray-700">
              Flop produits vendus
            </div>
          </div>
          <div className="mt-2">
            <CustomDataTable columns={columns} data={flopProduits} />
          </div>
          <div className='rounded-lg overflow-hidden mt-4'>
            <Link href={'/Ventes/flop'}>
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
