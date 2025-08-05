/* eslint-disable @typescript-eslint/no-explicit-any */
import { Legend } from '@headlessui/react';
import React from 'react';
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid
} from 'recharts';
import CustomDataTable from './CustomDataTable';

const COLORS = ['#B13131', '#FED00A', '#0088FE'];

export default function VendeurDetails({ data }: any) {
    // Pie chart : mix produits
    const mixData = Object.entries(data.mix).map(([name, value]) => ({
        name,
        value,
    }));

    // Pie chart : actions sensibles
    const actionsData = Object.entries(data.actions_sensibles).map(([name, value]) => ({
        name,
        value,
    }));

    // Bar chart : performance horaire
    const START_HOUR = 15; // Peut être 0 pour 00h ou 8 pour 08h

    const performanceData = data.performance_horaire.map((val: number, i: number) => {
        const hour = (START_HOUR + i) % 24;
        const heureStr = hour.toString().padStart(2, '0') + 'h';
        return {
            heure: heureStr,
            CA: val,
        };
    });

    const columnsTopProduits = [
        {
            name: "N°",
            selector: (_row: any, index: number) => index + 1,
            width: "60px",
        },
        {
            name: "Nom du Produit",
            selector: (row: any) => row.nom,
            sortable: true,
        },
        {
            name: "Quantité",
            selector: (row: any) => row.quantite,
            sortable: true,
            right: true,
        },
        {
            name: "Chiffre d'affaires ($)",
            selector: (row: any) => `$${row.ca.toFixed(2)}`,
            sortable: true,
            right: true,
        },
    ];

    return (
        <div className="p-4 text-sm space-y-6">
            <div className="grid md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 px-4 gap-4">
                <div className="border p-2 rounded-md ">
                    <div className="flex items-center space-x-1">
                        <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M10.007 3.447a.75.75 0 0 1 .046 1.06L5.705 9.25H20a.75.75 0 0 1 0 1.5H4a.75.75 0 0 1-.553-1.257l5.5-6a.75.75 0 0 1 1.06-.046m10.68 10.251A.75.75 0 0 0 20 13.25H4a.75.75 0 0 0 0 1.5h14.295l-4.348 4.743a.75.75 0 0 0 1.106 1.014l5.5-6a.75.75 0 0 0 .133-.809" clip-rule="evenodd" /></svg>
                        </div>
                        <div className="text-xs text-gray-700">
                            Articles par transaction
                        </div>
                    </div>
                    <div className='flex space-x-2 mt-4 justify-end items-center'>
                        <div className='text-2xl md:text-3xl font-semibold'>
                            {data.articles_par_transaction.toFixed(2)}
                        </div>
                    </div>
                </div>
                <div className="border p-2 rounded-md ">
                    <div className="flex items-center space-x-1">
                        <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 256 256"><path fill="currentColor" d="M152 116h-12V60h4a28 28 0 0 1 28 28a12 12 0 0 0 24 0a52.06 52.06 0 0 0-52-52h-4V24a12 12 0 0 0-24 0v12h-4a52 52 0 0 0 0 104h4v56h-12a28 28 0 0 1-28-28a12 12 0 0 0-24 0a52.06 52.06 0 0 0 52 52h12v12a12 12 0 0 0 24 0v-12h12a52 52 0 0 0 0-104m-40 0a28 28 0 0 1 0-56h4v56Zm40 80h-12v-56h12a28 28 0 0 1 0 56" /></svg>
                        </div>
                        <div className="text-xs text-gray-700">
                            Panier moyen
                        </div>
                    </div>
                    <div className='flex space-x-2 mt-4 justify-end items-center'>
                        <div className='text-2xl md:text-3xl font-semibold'>
                            ${data.panier_moyen.toFixed(2)}
                        </div>
                    </div>
                </div>
                <div className="border p-2 rounded-md ">
                    <div className="flex items-center space-x-1">
                        <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="M7 21q-.825 0-1.412-.587T5 19V6q-.425 0-.712-.288T4 5t.288-.712T5 4h4q0-.425.288-.712T10 3h4q.425 0 .713.288T15 4h4q.425 0 .713.288T20 5t-.288.713T19 6v13q0 .825-.587 1.413T17 21zM17 6H7v13h10zm-7 11q.425 0 .713-.288T11 16V9q0-.425-.288-.712T10 8t-.712.288T9 9v7q0 .425.288.713T10 17m4 0q.425 0 .713-.288T15 16V9q0-.425-.288-.712T14 8t-.712.288T13 9v7q0 .425.288.713T14 17M7 6v13z" /></svg>
                        </div>
                        <div className="text-xs text-gray-700">
                            Taux d&apos;annulation
                        </div>
                    </div>
                    <div className='flex space-x-2 mt-4 justify-end items-center'>
                        <div className='text-2xl md:text-3xl font-semibold'>
                            {data.annulation}%
                        </div>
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
                        <CustomDataTable columns={columnsTopProduits} data={data.top_produits} />
                    </div>
                </div>
                <div className="border p-2 rounded-md ">
                    <div className="flex items-center space-x-1">
                        <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 32 32"><path fill="currentColor" d="M4 2H2v26a2 2 0 0 0 2 2h26v-2H4Z" /><path fill="currentColor" d="M30 9h-7v2h3.59L19 18.59l-4.29-4.3a1 1 0 0 0-1.42 0L6 21.59L7.41 23L14 16.41l4.29 4.3a1 1 0 0 0 1.42 0l8.29-8.3V16h2Z" /></svg>
                        </div>
                        <div className="text-xs text-gray-700">
                            Performance Horaire (Graphique)
                        </div>
                    </div>
                    <div className="mt-2">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={performanceData}>
                                <XAxis dataKey="heure" />
                                <YAxis />
                                <Tooltip formatter={(value: number) => `${value} $`} />
                                <Bar dataKey="CA" fill="#B13131" name="Actives" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
            <div className="grid lg:grid-cols-2 px-4 gap-4 mt-4">
                <div className="border p-2 rounded-md ">
                    <div className="flex items-center space-x-1">
                        <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 1024 1024"><path fill="currentColor" d="M864 518H506V160c0-4.4-3.6-8-8-8h-26a398.46 398.46 0 0 0-282.8 117.1a398.2 398.2 0 0 0-85.7 127.1A397.6 397.6 0 0 0 72 552a398.46 398.46 0 0 0 117.1 282.8c36.7 36.7 79.5 65.6 127.1 85.7A397.6 397.6 0 0 0 472 952a398.46 398.46 0 0 0 282.8-117.1c36.7-36.7 65.6-79.5 85.7-127.1A397.6 397.6 0 0 0 872 552v-26c0-4.4-3.6-8-8-8M705.7 787.8A331.6 331.6 0 0 1 470.4 884c-88.1-.4-170.9-34.9-233.2-97.2C174.5 724.1 140 640.7 140 552s34.5-172.1 97.2-234.8c54.6-54.6 124.9-87.9 200.8-95.5V586h364.3c-7.7 76.3-41.3 147-96.6 201.8M952 462.4l-2.6-28.2c-8.5-92.1-49.4-179-115.2-244.6A399.4 399.4 0 0 0 589 74.6L560.7 72c-4.7-.4-8.7 3.2-8.7 7.9V464c0 4.4 3.6 8 8 8l384-1c4.7 0 8.4-4 8-8.6m-332.2-58.2V147.6a332.24 332.24 0 0 1 166.4 89.8c45.7 45.6 77 103.6 90 166.1z" /></svg>
                        </div>
                        <div className="text-xs text-gray-700">
                            Actions sensibles (Graphique)
                        </div>
                    </div>
                    <div className="mt-2">
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={actionsData}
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
                                    {actionsData.map((entry, index) => (
                                        <Cell key={`actions-cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="border p-2 rounded-md ">
                    <div className="flex items-center space-x-1">
                        <div className="p-1 bg-[#B13131] text-[#FED00A] rounded-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 1024 1024"><path fill="currentColor" d="M864 518H506V160c0-4.4-3.6-8-8-8h-26a398.46 398.46 0 0 0-282.8 117.1a398.2 398.2 0 0 0-85.7 127.1A397.6 397.6 0 0 0 72 552a398.46 398.46 0 0 0 117.1 282.8c36.7 36.7 79.5 65.6 127.1 85.7A397.6 397.6 0 0 0 472 952a398.46 398.46 0 0 0 282.8-117.1c36.7-36.7 65.6-79.5 85.7-127.1A397.6 397.6 0 0 0 872 552v-26c0-4.4-3.6-8-8-8M705.7 787.8A331.6 331.6 0 0 1 470.4 884c-88.1-.4-170.9-34.9-233.2-97.2C174.5 724.1 140 640.7 140 552s34.5-172.1 97.2-234.8c54.6-54.6 124.9-87.9 200.8-95.5V586h364.3c-7.7 76.3-41.3 147-96.6 201.8M952 462.4l-2.6-28.2c-8.5-92.1-49.4-179-115.2-244.6A399.4 399.4 0 0 0 589 74.6L560.7 72c-4.7-.4-8.7 3.2-8.7 7.9V464c0 4.4 3.6 8 8 8l384-1c4.7 0 8.4-4 8-8.6m-332.2-58.2V147.6a332.24 332.24 0 0 1 166.4 89.8c45.7 45.6 77 103.6 90 166.1z" /></svg>
                        </div>
                        <div className="text-xs text-gray-700">
                            Mix des ventes (Graphique)
                        </div>
                    </div>
                    <div className="mt-2">
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={mixData}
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
                                    {mixData.map((entry, index) => (
                                        <Cell key={`mix-cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
