/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useAuth } from "@/app/hooks/auth";
import { useEffect, useState } from "react";
import Header from "../components/Header";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import BoissonPieChart from "../components/BoissonPieChart";
import Link from "next/link";
import Breadcrumbs from "../components/breadcrumbs";

const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
export default function Dashboard() {
  const { generateRandomNumber } = useAuth()

  const [dataChart1, setDataChart1] = useState<any>([]);
  const [dataChart2, setDataChart2] = useState<any>([]);

  const [ChiffreAffaire, setChiffreAffaire] = useState<any | number | null>(null)
  const [Panier, setPanier] = useState<any | number | null>(null)
  const [Clients, setClients] = useState<any | number | null>(null)
  const [Transactions, setTransactions] = useState<any | number | null>(null)

  useEffect(() => {
    const generateWeeklyData = async () => {
      const chart1 = [];
      const chart2 = [];

      for (const day of days) {
        const chiffreAffaire = await generateRandomNumber(1000, 10000);
        const panierMoyen = await generateRandomNumber(1000, 5000);

        const clients = await generateRandomNumber(250, 500);
        const transactions = await generateRandomNumber(500, 1000);

        chart1.push({
          day,
          chiffreAffaire: chiffreAffaire.number,
          panierMoyen: panierMoyen.number,
        });

        chart2.push({
          day,
          clients: clients.number,
          transactions: transactions.number,
        });
      }

      setDataChart1(chart1);
      setDataChart2(chart2);
    };

    generateWeeklyData();
  }, []);

  useEffect(() => {
    const fetch = async () => {
      const { number } = await generateRandomNumber(1000, 10000);
      setChiffreAffaire(number);
    };
    fetch();
  }, []);

  useEffect(() => {
    const fetch = async () => {
      const { number } = await generateRandomNumber(500, 5000);
      setPanier(number);
    };
    fetch();
  }, []);

  useEffect(() => {
    const fetch = async () => {
      const { number } = await generateRandomNumber(250, 500);
      setClients(number);
    };
    fetch();
  }, []);

  useEffect(() => {
    const fetch = async () => {
      const { number } = await generateRandomNumber(500, 1000);
      setTransactions(number);
    };
    fetch();
  }, []);

  return (
    <main className="mb-5">
      <Header title={"Tableau de bord"} />
      <div className="px-4 mt-5 mb-1">
        vue d&apos;ensemble
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-4 px-4 gap-4">
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 256 256"><path fill="currentColor" d="M152 116h-12V60h4a28 28 0 0 1 28 28a12 12 0 0 0 24 0a52.06 52.06 0 0 0-52-52h-4V24a12 12 0 0 0-24 0v12h-4a52 52 0 0 0 0 104h4v56h-12a28 28 0 0 1-28-28a12 12 0 0 0-24 0a52.06 52.06 0 0 0 52 52h12v12a12 12 0 0 0 24 0v-12h12a52 52 0 0 0 0-104m-40 0a28 28 0 0 1 0-56h4v56Zm40 80h-12v-56h12a28 28 0 0 1 0 56" /></svg>
            </div>
            <div className="text-xs text-gray-700">
              Chiffre d&apos;Affaires($)
            </div>
          </div>
          <div className='flex space-x-2 mt-4 justify-end items-center'>
            <div className='text-2xl md:text-3xl font-semibold'>
              {ChiffreAffaire}
            </div>
          </div>
        </div>
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.34 16.878L3.179 9.936c-.19-1.13-.284-1.694.007-2.065c.292-.371.83-.371 1.906-.371H18.91c1.076 0 1.614 0 1.906.37c.29.372.196.936.007 2.066l-1.163 6.942c-.41 2.448-.615 3.672-1.427 4.397S16.253 22 13.92 22h-3.84c-2.333 0-3.5 0-4.312-.725c-.812-.724-1.017-1.949-1.427-4.397M7 7.5V7a5 5 0 0 1 10 0v.5m-12.5 10h15" color="currentColor" /></svg>
            </div>
            <div className="text-xs text-gray-700">
              Panier Moyen($)
            </div>
          </div>
          <div className='flex space-x-2 mt-4 justify-end items-center'>
            <div className='text-2xl md:text-3xl font-semibold'>
              {Panier}
            </div>
          </div>
        </div>
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" color="currentColor"><path d="M17 11.805c0-.346 0-.519.052-.673c.151-.448.55-.621.95-.803c.448-.205.672-.307.895-.325c.252-.02.505.034.721.155c.286.16.486.466.69.714c.943 1.146 1.415 1.719 1.587 2.35c.14.51.14 1.044 0 1.553c-.251.922-1.046 1.694-1.635 2.41c-.301.365-.452.548-.642.655a1.27 1.27 0 0 1-.721.155c-.223-.018-.447-.12-.896-.325c-.4-.182-.798-.355-.949-.803c-.052-.154-.052-.327-.052-.672zm-10 0c0-.436-.012-.827-.364-1.133c-.128-.111-.298-.188-.637-.343c-.449-.204-.673-.307-.896-.325c-.667-.054-1.026.402-1.41.87c-.944 1.145-1.416 1.718-1.589 2.35a2.94 2.94 0 0 0 0 1.553c.252.921 1.048 1.694 1.636 2.409c.371.45.726.861 1.363.81c.223-.018.447-.12.896-.325c.34-.154.509-.232.637-.343c.352-.306.364-.697.364-1.132z" /><path d="M20 10.5V9c0-3.866-3.582-7-8-7S4 5.134 4 9v1.5m16 7c0 4.5-4 4.5-8 4.5" /></g></svg>
            </div>
            <div className="text-xs text-gray-700">
              Clients Servis
            </div>
          </div>
          <div className='flex space-x-2 mt-4 justify-end items-center'>
            <div className='text-2xl md:text-3xl font-semibold'>
              {Clients}
            </div>
          </div>
        </div>
        <div className="bg-white shadow p-2 rounded-md ">
          <div className="flex items-center space-x-1">
            <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="M10.25 4a.75.75 0 0 0-1.303-.507l-5.5 6A.75.75 0 0 0 4 10.75h16a.75.75 0 0 0 0-1.5h-9.75zm3.5 16v-5.25H4a.75.75 0 0 1 0-1.5h16a.75.75 0 0 1 .553 1.257l-5.5 6A.75.75 0 0 1 13.75 20" /></svg>
            </div>
            <div className="text-xs text-gray-700">
              Transactions
            </div>
          </div>
          <div className='flex space-x-2 mt-4 justify-end items-center'>
            <div className='text-2xl md:text-3xl font-semibold'>
              {Transactions}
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
              <BarChart data={dataChart1}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="chiffreAffaire" fill="#B13131" name="Chiffre d'affaire" />
                <Bar dataKey="panierMoyen" fill="#FED00A" name="Panier moyen" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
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
              <BarChart data={dataChart2}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="clients" fill="#B13131" name="Clients Servis" />
                <Bar dataKey="transactions" fill="#FED00A" name="Transactions" />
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
        <div className="">
          <div className="grid gap-4">
            <div className="bg-white shadow p-2 rounded-md grid grid-cols-7 gap-4">
              <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg flex justify-center items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="60%" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11 22c-.818 0-1.6-.33-3.163-.99C3.946 19.366 2 18.543 2 17.16V7m9 15V11.355M11 22c.617 0 1.12-.188 2-.563M20 7v5m-4 3l3 3m0 0l3 3m-3-3l-3 3m3-3l3-3M7.326 9.691L4.405 8.278C2.802 7.502 2 7.114 2 6.5s.802-1.002 2.405-1.778l2.92-1.413C9.13 2.436 10.03 2 11 2s1.871.436 3.674 1.309l2.921 1.413C19.198 5.498 20 5.886 20 6.5s-.802 1.002-2.405 1.778l-2.92 1.413C12.87 10.564 11.97 11 11 11s-1.871-.436-3.674-1.309M5 12l2 1m9-9L6 9" color="currentColor" /></svg>
              </div>

              <div className='col-span-6'>
                <div className="">
                  Produits en Rupture
                </div>
                <div className="flex justify-between items-center">
                  <div className='text-2xl md:text-3xl font-semibold'>
                    {Panier}
                  </div>
                  <Link href={'#'}>
                    <div className="hover:bg-[#FED00A] bg-[#FED00A] flex text-gray-800 p-1 text-xs rounded-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M6.4 18L5 16.6L14.6 7H6V5h12v12h-2V8.4z" /></svg>
                      <span>Voir plus</span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-white shadow p-2 rounded-md grid grid-cols-7 gap-4">
              <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg flex justify-center items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="60%" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11 22c-.818 0-1.6-.33-3.163-.99C3.946 19.366 2 18.543 2 17.16V7m9 15V11.355M11 22c.34 0 .646-.057 1-.172M20 7v4.5M18 18l.906-.905M22 18a4 4 0 1 0-8 0a4 4 0 0 0 8 0M7.326 9.691L4.405 8.278C2.802 7.502 2 7.114 2 6.5s.802-1.002 2.405-1.778l2.92-1.413C9.13 2.436 10.03 2 11 2s1.871.436 3.674 1.309l2.921 1.413C19.198 5.498 20 5.886 20 6.5s-.802 1.002-2.405 1.778l-2.92 1.413C12.87 10.564 11.97 11 11 11s-1.871-.436-3.674-1.309M5 12l2 1m9-9L6 9" color="currentColor" /></svg>
              </div>

              <div className='col-span-6'>
                <div className="">
                  Stocks Bas
                </div>
                <div className="flex justify-between items-center">
                  <div className='text-2xl md:text-3xl font-semibold'>
                    {ChiffreAffaire}
                  </div>
                  <Link href={'#'}>
                    <div className="hover:bg-[#FED00A] bg-[#FED00A] flex text-gray-800 p-1 text-xs rounded-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M6.4 18L5 16.6L14.6 7H6V5h12v12h-2V8.4z" /></svg>
                      <span>Voir plus</span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-white shadow p-2 rounded-md grid grid-cols-7 gap-4">
              <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg flex justify-center items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="60%" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11 22c-.818 0-1.6-.33-3.163-.99C3.946 19.366 2 18.543 2 17.16V7m9 15V11.355M11 22c.34 0 .646-.057 1-.172M20 7v4.5M7.326 9.691L4.405 8.278C2.802 7.502 2 7.114 2 6.5s.802-1.002 2.405-1.778l2.92-1.413C9.13 2.436 10.03 2 11 2s1.871.436 3.674 1.309l2.921 1.413C19.198 5.498 20 5.886 20 6.5s-.802 1.002-2.405 1.778l-2.92 1.413C12.87 10.564 11.97 11 11 11s-1.871-.436-3.674-1.309M5 12l2 1m9-9L6 9m14.132 11.159L22 22m-.793-4.404a3.6 3.6 0 0 1-3.603 3.597A3.6 3.6 0 0 1 14 17.596A3.6 3.6 0 0 1 17.604 14a3.6 3.6 0 0 1 3.603 3.596" color="currentColor" /></svg>
              </div>

              <div className='col-span-6'>
                <div className="">
                  Péremption Proche
                </div>
                <div className="flex justify-between items-center">
                  <div className='text-2xl md:text-3xl font-semibold'>
                    {Transactions}
                  </div>
                  <Link href={'#'}>
                    <div className="hover:bg-[#FED00A] bg-[#FED00A] flex text-gray-800 p-1 text-xs rounded-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M6.4 18L5 16.6L14.6 7H6V5h12v12h-2V8.4z" /></svg>
                      <span>Voir plus</span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </main>
  );
}
