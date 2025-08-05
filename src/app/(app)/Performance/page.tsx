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

import Link from "next/link";
import { generateVendeurs } from "../utils/generateVendeurs";
import CustomDataTable2 from "../components/CustomDataTable2";

const vendeurColumns = [
  {
    name: "Photo",
    selector: (row: any) => row.photo,
    cell: (row: any) => (
      <img
        src={row.photo}
        alt="photo"
        className="w-8 h-8 rounded-full object-cover"
      />
    ),
    width: "70px",
  },
  { name: "Nom", selector: (row: any) => row.nom, sortable: true },
  { name: "Sexe", selector: (row: any) => row.sexe, sortable: true },
  { name: "Âge", selector: (row: any) => row.age, sortable: true, right: true },
  {
    name: "Contact",
    selector: (row: any) => row.contact,
    sortable: true,
  },
  {
    name: "Ventes",
    selector: (row: any) => row.ventes,
    sortable: true,
    right: true,
  },
  {
    name: "Chiffre d'affaires",
    selector: (row: any) => `$${row.chiffre_affaire.toLocaleString()}`,
    sortable: true,
    right: true,
  },
  {
    name: "Statut",
    cell: (row: any) => {
      let statut = "Exemplaire";
      let color = "bg-green-600";
      if (row.annulation > 5) {
        statut = "À surveiller";
        color = "bg-orange-500";
      }
      if (row.annulation > 10) {
        statut = "Critique";
        color = "bg-red-600";
      }
      return (
        <span className={`px-2 py-1 rounded-sm text-white ${color}`}>
          {statut}
        </span>
      );
    },
  },
];



export default function Dashboard() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const vendeurs = generateVendeurs(500);
    setData(vendeurs);
  }, []);

  console.log(data);

  return (
    <main className="mb-5">
      <Header title={"Performance"} />

      <div className="mt-4 mx-4">
        <div className="bg-white shadow p-2 rounded-md ">

          <div className="mt-2">
            <CustomDataTable2 columns={vendeurColumns} data={data}  pagination={true}/>
          </div>
        </div>
      </div>
    </main>
  );
}
