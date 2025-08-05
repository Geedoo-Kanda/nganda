/* eslint-disable @typescript-eslint/no-explicit-any */
// components/CustomDataTable.jsx
import Loading from '@/app/loading';
import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import VendeurDetails from './VendeurDetails';

export default function CustomDataTable2({ columns, data, pagination = null }: any) {
    const [loading, setLoading] = useState(true);

    // Simuler un chargement de 2 secondes
    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);
    return (
        <DataTable
            columns={columns}
            data={data}
            pagination={pagination}
            highlightOnHover
            striped
            responsive
            progressPending={loading}
            progressComponent={<Loading />}
            pointerOnHover
            expandableRows
            expandableRowsComponent={VendeurDetails}
        />
    );
}
