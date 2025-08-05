"use client"

import Link from "next/link";

export default function Home() {
    return <div className='h-full bg-gray-100'>
        <div className='flex h-screen justify-center items-center p-8'>
            <div className='bg-white shadow-lg p-2 rounded-md  w-full h-full relative grid lg:grid-cols-2 gap-2'>
                <div className='lg:p-8 p-4 flex flex-col justify-between gap-4'>
                    <div className='flex mb-4'>
                        <img src="/images/logo.jpg" alt="" className='h-24 rounded-2xl w-auto' />
                    </div>
                    <div>
                        <h1 className='text-3xl lg:text-4xl font-semibold mb-4'>Pilotez l’activité de vos bars en temps réel</h1>
                        <p className=' text-gray-600'>Supervisez, analysez et optimisez les performances de vos bars partenaires grâce à un tableau de bord intelligent. Nganda Control vous offre une visibilité complète sur les ventes, la fréquentation, les stocks et les événements en cours. Prenez les bonnes décisions, au bon moment, depuis un seul espace.</p>
                    </div>
                    <div className=''>
                        <Link href={'/login'} className=''>
                            <div className="w-full py-2 hover:bg-[#ffc524] mt-4 bg-[#FED00A] text-gray-800 rounded-lg flex justify-center items-center gap-2">
                                <span>
                                    Accéder à mon espace
                                </span>
                                <div className='bg-black p-2 text-[#FED00A] rounded-full'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="M16.15 13H5q-.425 0-.712-.288T4 12t.288-.712T5 11h11.15L13.3 8.15q-.3-.3-.288-.7t.288-.7q.3-.3.713-.312t.712.287L19.3 11.3q.15.15.213.325t.062.375t-.062.375t-.213.325l-4.575 4.575q-.3.3-.712.288t-.713-.313q-.275-.3-.288-.7t.288-.7z" /></svg>
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>
                <div className="overflow-hidden rounded-lg">
                    <div className='flex items-center justify-center h-full overflow-hidden'>
                        <img src="/images/login.jpg" alt="" className='h-auto w-full object-cover rounded-lg' />
                    </div>
                </div>
            </div>
        </div>
    </div>
}
