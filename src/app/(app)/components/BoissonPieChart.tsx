/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

type PieLabelProps = {
    cx: number;
    cy: number;
    midAngle?: number;
    innerRadius: number;
    outerRadius: number;
    percent?: number;
};

const data = [
    { name: 'Primus', value: 320 },
    { name: 'Turbo King', value: 240 },
    { name: 'Tembo', value: 180 },
    { name: 'Skol', value: 160 },
    { name: 'Lotoko', value: 90 },
    { name: 'Ngok', value: 164 },
];

const COLORS = [
    '#B13131', // rouge Nganda
    '#FED00A', // orange Nganda
    '#3A86FF', // bleu vibrant
    '#8338EC', // violet
    '#FF006E', // rose fuchsia
    '#FB5607', // orange vif
];

export default function BoissonPieChart() {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <PieChart>
                <Pie
                    data={data}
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
                    {data.map((entry, index) => (
                        <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip formatter={(value) => `${value} $`} />

                {/* <Legend /> */}
            </PieChart>
        </ResponsiveContainer>
    );
}
