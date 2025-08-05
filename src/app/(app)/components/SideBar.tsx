/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { useAuth } from '@/app/hooks/auth';

const SideBar = () => {
    const location = usePathname();
    const { logout } = useAuth()
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user }: any = useAuth({ middleware: 'auth' })

    const sidebarLink = [
        {
            name: "Tableau de bord",
            url: "/dashboard",
            icon: <svg xmlns="http://www.w3.org/2000/svg" className='mr-3' width="25" height="25" viewBox="0 0 24 24">
                <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8.557 2.75H4.682A1.932 1.932 0 0 0 2.75 4.682v3.875a1.942 1.942 0 0 0 1.932 1.942h3.875a1.942 1.942 0 0 0 1.942-1.942V4.682A1.942 1.942 0 0 0 8.557 2.75m10.761 0h-3.875a1.942 1.942 0 0 0-1.942 1.932v3.875a1.943 1.943 0 0 0 1.942 1.942h3.875a1.942 1.942 0 0 0 1.932-1.942V4.682a1.932 1.932 0 0 0-1.932-1.932M8.557 13.5H4.682a1.943 1.943 0 0 0-1.932 1.943v3.875a1.932 1.932 0 0 0 1.932 1.932h3.875a1.942 1.942 0 0 0 1.942-1.932v-3.875a1.942 1.942 0 0 0-1.942-1.942m8.818-.001a3.875 3.875 0 1 0 0 7.75a3.875 3.875 0 0 0 0-7.75" />
            </svg>
        },
        {
            name: "Analyse des Ventes ",
            url: "/Ventes",
            icon: <svg xmlns="http://www.w3.org/2000/svg" className='mr-3' width="25" height="25" viewBox="0 0 32 32">
                <path fill="currentColor" d="M4 2H2v26a2 2 0 0 0 2 2h26v-2H4Z" /><path fill="currentColor" d="M30 9h-7v2h3.59L19 18.59l-4.29-4.3a1 1 0 0 0-1.42 0L6 21.59L7.41 23L14 16.41l4.29 4.3a1 1 0 0 0 1.42 0l8.29-8.3V16h2Z" />
                </svg>
        },
        {
            name: "Gestion des Stocks",
            url: "/Stocks",
            icon: <svg xmlns="http://www.w3.org/2000/svg" className='mr-3' width="25" height="25" viewBox="0 0 16 16">
                <path fill-rule="evenodd" d="M1 4.27v7.47c0 .45.3.84.75.97l6.5 1.73c.16.05.34.05.5 0l6.5-1.73c.45-.13.75-.52.75-.97V4.27c0-.45-.3-.84-.75-.97l-6.5-1.74a1.4 1.4 0 0 0-.5 0L1.75 3.3c-.45.13-.75.52-.75.97zm7 9.09l-6-1.59V5l6 1.61v6.75zM2 4l2.5-.67L11 5.06l-2.5.67L2 4zm13 7.77l-6 1.59V6.61l2-.55V8.5l2-.53V5.53L15 5v6.77zm-2-7.24L6.5 2.8l2-.53L15 4l-2 .53z" fill="currentColor" />
                </svg>
        },
        {
            name: "Performance",
            url: "/Performance",
            icon: <svg xmlns="http://www.w3.org/2000/svg" className='mr-3' width="25" height="25" viewBox="0 0 24 24">
                <path fill="currentColor" d="M15 22.007H5v-2h10ZM22 4l-4.735 5.955l-.22.27l-5.63 7.19a2.001 2.001 0 1 1-2.83-2.83ZM2.645 7.234A10.84 10.84 0 0 0 1.19 15H2v-1a9.7 9.7 0 0 1 1.69-5.52ZM12 2a10.96 10.96 0 0 0-8.119 3.597L5.025 6.96A7.43 7.43 0 0 1 10 5a7.43 7.43 0 0 1 4.997 1.978l3.55-2.802A10.94 10.94 0 0 0 12 2m6.83 9.2l-.233.287l-.728.93A10 10 0 0 1 18 14v1h4.81a10.88 10.88 0 0 0-1.183-7.318Z" />
                </svg>
        },
        {
            name: "Analyse Comparative",
            url: "/Comparative",
            icon: <svg xmlns="http://www.w3.org/2000/svg" className='mr-3' width="25" height="25" viewBox="0 0 24 24">
                <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="5" cy="6" r="3" /><path d="M12 6h5a2 2 0 0 1 2 2v7" /><path d="m15 9l-3-3l3-3" /><circle cx="19" cy="18" r="3" /><path d="M12 18H7a2 2 0 0 1-2-2V9" /><path d="m9 15l3 3l-3 3" /></g>
                </svg>
        },

    ]

    return (
        <>
            <nav className={`border-r dark:border-0 bg-white dark:bg-[#272727] w-full shadow-md py-3 lg:w-60 lg:h-screen top-0  fixed z-10 px-4`}>
                <div className="container mx-auto flex flex-col justify-between h-full">
                    <div className="lg:block flex justify-between items-center">
                        <div className='flex justify-between items-center w-full flex-wrap'>
                            <div className="lg:w-full flex justify-center items-center space-x-1 mb-3">
                                <img src="/images/logo.jpg" alt="" className='h-14 lg:h-18 rounded-2xl w-auto' />
                            </div>
                            <div className="lg:hidden">
                                <button
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className="text-gray-500 focus:outline-none focus:text-gray-700"
                                >
                                    <svg
                                        className="h-5 w-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M4 6h16M4 12h16m-7 6h7"
                                        />
                                    </svg>
                                </button>
                            </div>
                            <ul className='my-2 lg:block hidden w-full'>
                                {sidebarLink.map((lien, index) => {
                                    return (
                                        <li
                                            className={` rounded-lg overflow-hidden font-sans w-full my-1  hover:bg-[#FED00A] hover:border-l-5 hover:border-gray-800 hover:text-gray-800 
                                                ${(location == lien.url || location.includes(lien.url)) ?
                                                    'bg-[#FED00A] hover:bg-[#FED00A] border-l-5 border-gray-800 text-gray-800'
                                                    : 'text-gray-700'}`}
                                            key={index}
                                        >
                                            <Link href={lien.url} className="text-xs flex justify-between px-4 py-3 items-center">
                                                <span className="flex items-center">
                                                    {lien.icon}
                                                    {lien.name}
                                                </span>
                                            </Link>
                                        </li>
                                    );
                                })}

                                <li className='border-t dark:border-[#3c3c3c] my-2'></li>

                                <li
                                    className={` rounded-lg overflow-hidden font-sans w-full my-1  hover:bg-[#FED00A] hover:border-l-5 hover:border-gray-800 hover:text-gray-800 
                                                ${(location == '/Parametre' || location.includes('/Parametre')) ?
                                            'bg-[#FED00A] hover:bg-[#ffc524] border-l-5 border-gray-800 text-gray-800'
                                            : 'text-gray-700'}`}
                                >
                                    <Link href={'/Parametre'} className="text-xs flex justify-between px-4 py-3 items-center">
                                        <span className=" flex items-center">
                                            <svg xmlns="http://www.w3.org/2000/svg" className='mr-3' width="25" height="25" viewBox="0 0 24 24"><g fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"><path d="M12 8.25a3.75 3.75 0 1 0 0 7.5a3.75 3.75 0 0 0 0-7.5M9.75 12a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 0 1-4.5 0" /><path d="M11.975 1.25c-.445 0-.816 0-1.12.02a2.8 2.8 0 0 0-.907.19a2.75 2.75 0 0 0-1.489 1.488c-.145.35-.184.72-.2 1.122a.87.87 0 0 1-.415.731a.87.87 0 0 1-.841-.005c-.356-.188-.696-.339-1.072-.389a2.75 2.75 0 0 0-2.033.545a2.8 2.8 0 0 0-.617.691c-.17.254-.356.575-.578.96l-.025.044c-.223.385-.408.706-.542.98c-.14.286-.25.568-.29.88a2.75 2.75 0 0 0 .544 2.033c.231.301.532.52.872.734a.87.87 0 0 1 .426.726a.87.87 0 0 1-.426.726c-.34.214-.64.433-.872.734a2.75 2.75 0 0 0-.545 2.033c.041.312.15.594.29.88c.135.274.32.595.543.98l.025.044c.222.385.408.706.578.96c.177.263.367.5.617.69a2.75 2.75 0 0 0 2.033.546c.376-.05.716-.2 1.072-.389a.87.87 0 0 1 .84-.005a.86.86 0 0 1 .417.731c.015.402.054.772.2 1.122a2.75 2.75 0 0 0 1.488 1.489c.29.12.59.167.907.188c.304.021.675.021 1.12.021h.05c.445 0 .816 0 1.12-.02c.318-.022.617-.069.907-.19a2.75 2.75 0 0 0 1.489-1.488c.145-.35.184-.72.2-1.122a.87.87 0 0 1 .415-.732a.87.87 0 0 1 .841.006c.356.188.696.339 1.072.388a2.75 2.75 0 0 0 2.033-.544c.25-.192.44-.428.617-.691c.17-.254.356-.575.578-.96l.025-.044c.223-.385.408-.706.542-.98c.14-.286.25-.569.29-.88a2.75 2.75 0 0 0-.544-2.033c-.231-.301-.532-.52-.872-.734a.87.87 0 0 1-.426-.726c0-.278.152-.554.426-.726c.34-.214.64-.433.872-.734a2.75 2.75 0 0 0 .545-2.033a2.8 2.8 0 0 0-.29-.88a18 18 0 0 0-.543-.98l-.025-.044a18 18 0 0 0-.578-.96a2.8 2.8 0 0 0-.617-.69a2.75 2.75 0 0 0-2.033-.546c-.376.05-.716.2-1.072.389a.87.87 0 0 1-.84.005a.87.87 0 0 1-.417-.731c-.015-.402-.054-.772-.2-1.122a2.75 2.75 0 0 0-1.488-1.489c-.29-.12-.59-.167-.907-.188c-.304-.021-.675-.021-1.12-.021zm-1.453 1.595c.077-.032.194-.061.435-.078c.247-.017.567-.017 1.043-.017s.796 0 1.043.017c.241.017.358.046.435.078c.307.127.55.37.677.677c.04.096.073.247.086.604c.03.792.439 1.555 1.165 1.974s1.591.392 2.292.022c.316-.167.463-.214.567-.227a1.25 1.25 0 0 1 .924.247c.066.051.15.138.285.338c.139.206.299.483.537.895s.397.69.506.912c.107.217.14.333.15.416a1.25 1.25 0 0 1-.247.924c-.064.083-.178.187-.48.377c-.672.422-1.128 1.158-1.128 1.996s.456 1.574 1.128 1.996c.302.19.416.294.48.377c.202.263.29.595.247.924c-.01.083-.044.2-.15.416c-.109.223-.268.5-.506.912s-.399.689-.537.895c-.135.2-.219.287-.285.338a1.25 1.25 0 0 1-.924.247c-.104-.013-.25-.06-.567-.227c-.7-.37-1.566-.398-2.292.021s-1.135 1.183-1.165 1.975c-.013.357-.046.508-.086.604a1.25 1.25 0 0 1-.677.677c-.077.032-.194.061-.435.078c-.247.017-.567.017-1.043.017s-.796 0-1.043-.017c-.241-.017-.358-.046-.435-.078a1.25 1.25 0 0 1-.677-.677c-.04-.096-.073-.247-.086-.604c-.03-.792-.439-1.555-1.165-1.974s-1.591-.392-2.292-.022c-.316.167-.463.214-.567.227a1.25 1.25 0 0 1-.924-.247c-.066-.051-.15-.138-.285-.338a17 17 0 0 1-.537-.895c-.238-.412-.397-.69-.506-.912c-.107-.217-.14-.333-.15-.416a1.25 1.25 0 0 1 .247-.924c.064-.083.178-.187.48-.377c.672-.422 1.128-1.158 1.128-1.996s-.456-1.574-1.128-1.996c-.302-.19-.416-.294-.48-.377a1.25 1.25 0 0 1-.247-.924c.01-.083.044-.2.15-.416c.109-.223.268-.5.506-.912s.399-.689.537-.895c.135-.2.219-.287.285-.338a1.25 1.25 0 0 1 .924-.247c.104.013.25.06.567.227c.7.37 1.566.398 2.292-.022c.726-.419 1.135-1.182 1.165-1.974c.013-.357.046-.508.086-.604c.127-.307.37-.55.677-.677" /></g></svg>
                                            Paramètre
                                        </span>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </nav>

            <div
                onClick={() => setIsMenuOpen(false)}
                className={`bg-black/30 fixed block lg:hidden inset-0 z-50 transition-opacity duration-300 ease-in-out ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
            >
                {/* Conteneur principal du menu */}
                <div
                    onClick={(e) => e.stopPropagation()}
                    className={`fixed bg-white dark:bg-[#272727] h-full w-[80%] top-0 right-0 pt-8 px-4 transition-transform duration-300 ease-in-out overflow-auto transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'
                        }`}
                >
                    {/* Bouton de fermeture */}
                    <div className="flex justify-end items-end -mt-4">
                        <svg
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            xmlns="http://www.w3.org/2000/svg"
                            className="text-gray-700 dark:text-white dark:hover:text-blue-600 hover:text-blue-600 cursor-pointer"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                        >
                            <path
                                fill="none"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeWidth="2"
                                d="M6 18L18 6m0 12L6 6"
                            />
                        </svg>
                    </div>

                    {/* Contenu principal */}
                    <div className="flex lg:hidden flex-col justify-between h-full">
                        {/* Section supérieure : notifications et utilisateur */}
                        <div>
                            <div className="flex justify-end mt-3 gap-2">
                                <div className='relative '>
                                    <span className="border rounded-md p-2 hover:bg-[#FED00A] hover:border-[#FED00A] cursor-pointer flex items-center px-4 gap-1">
                                        <span>Filtres</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><g fill="none"><path d="m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z" /><path fill="currentColor" d="M14 17a1 1 0 0 1 .117 1.993L14 19h-4a1 1 0 0 1-.117-1.993L10 17zm3-6a1 1 0 1 1 0 2H7a1 1 0 1 1 0-2zm3-6a1 1 0 1 1 0 2H4a1 1 0 0 1 0-2z" /></g></svg>
                                    </span>
                                </div>
                                <span className=''>
                                    <Menu>
                                        <MenuButton>
                                            {user && (
                                                <div className="flex justify-center items-center">
                                                    <div>
                                                        <img
                                                            src="https://randomuser.me/api/portraits/men/51.jpg"
                                                            alt="Avatar"
                                                            className="h-10 w-auto bg-cover rounded-full"
                                                        />
                                                    </div>
                                                    <div className="flex flex-col text-left px-2">
                                                        <span className="text-xs font-semibold uppercase">
                                                            Jean-Paul Kalonji
                                                        </span>
                                                        <small className="text-sm text-gray-500">
                                                            jean-paul.kalonji@example.com
                                                        </small>
                                                    </div>

                                                </div>
                                            )}
                                        </MenuButton>
                                        <MenuItems
                                            anchor="bottom end"
                                            className="w-52 origin-top-right rounded-xl border border-white/5 dark:bg-[#3c3c3c] dark:text-white bg-white shadow-lg p-1 text-sm/6 text-gray-700 transition duration-100 ease-out [--anchor-gap:var(--spacing-1)] focus:outline-none data-[closed]:scale-95 data-[closed]:opacity-0"
                                        >
                                            <MenuItem>
                                                <Link href={'/Profile'} className="group flex w-full items-center gap-2 rounded-lg py-1.5 px-3 hover:bg-blue-600 hover:text-white">
                                                    Profile
                                                </Link>
                                            </MenuItem>

                                            <div className="my-1 h-px bg-white/5" />
                                            <MenuItem>
                                                <button className="group flex w-full items-center gap-2 rounded-lg py-1.5 px-3 data-[focus]:bg-blue-600 data-[focus]:text-white" onClick={logout}>
                                                    Deconnexion
                                                </button>
                                            </MenuItem>

                                        </MenuItems>
                                    </Menu>
                                </span>
                            </div>

                            {/* Navigation */}
                            <ul className='my-2 block lg:hidden w-full'>
                                {sidebarLink.map((lien, index) => {
                                    return (
                                        <li
                                            className={` rounded-lg overflow-hidden font-sans w-full my-1  hover:bg-[#FED00A] hover:border-l-5 hover:border-gray-800 hover:text-gray-800 
                                                ${(location == lien.url || location.includes(lien.url)) ?
                                                    'bg-[#FED00A] hover:bg-[#ffc524] border-l-5 border-gray-800 text-gray-800'
                                                    : 'text-gray-700'}`}
                                            key={index}
                                        >
                                            <Link href={lien.url} className="text-xs flex justify-between px-4 py-3 items-center">
                                                <span className="flex items-center">
                                                    {lien.icon}
                                                    {lien.name}
                                                </span>
                                            </Link>
                                        </li>
                                    );
                                })}

                                <li className='border-t dark:border-[#3c3c3c] my-2'></li>

                                <li
                                    className={` rounded-lg overflow-hidden font-sans w-full my-1  hover:bg-[#FED00A] hover:border-l-5 hover:border-gray-800 hover:text-gray-800 
                                                ${(location == '/Parametre' || location.includes('/Parametre')) ?
                                            'bg-[#FED00A] hover:bg-[#ffc524] border-l-5 border-gray-800 text-gray-800'
                                            : 'text-gray-700'}`}
                                >
                                    <Link href={'/Parametre'} className="text-xs flex justify-between px-4 py-3 items-center">
                                        <span className=" flex items-center">
                                            <svg xmlns="http://www.w3.org/2000/svg" className='mr-3' width="25" height="25" viewBox="0 0 24 24"><g fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"><path d="M12 8.25a3.75 3.75 0 1 0 0 7.5a3.75 3.75 0 0 0 0-7.5M9.75 12a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 0 1-4.5 0" /><path d="M11.975 1.25c-.445 0-.816 0-1.12.02a2.8 2.8 0 0 0-.907.19a2.75 2.75 0 0 0-1.489 1.488c-.145.35-.184.72-.2 1.122a.87.87 0 0 1-.415.731a.87.87 0 0 1-.841-.005c-.356-.188-.696-.339-1.072-.389a2.75 2.75 0 0 0-2.033.545a2.8 2.8 0 0 0-.617.691c-.17.254-.356.575-.578.96l-.025.044c-.223.385-.408.706-.542.98c-.14.286-.25.568-.29.88a2.75 2.75 0 0 0 .544 2.033c.231.301.532.52.872.734a.87.87 0 0 1 .426.726a.87.87 0 0 1-.426.726c-.34.214-.64.433-.872.734a2.75 2.75 0 0 0-.545 2.033c.041.312.15.594.29.88c.135.274.32.595.543.98l.025.044c.222.385.408.706.578.96c.177.263.367.5.617.69a2.75 2.75 0 0 0 2.033.546c.376-.05.716-.2 1.072-.389a.87.87 0 0 1 .84-.005a.86.86 0 0 1 .417.731c.015.402.054.772.2 1.122a2.75 2.75 0 0 0 1.488 1.489c.29.12.59.167.907.188c.304.021.675.021 1.12.021h.05c.445 0 .816 0 1.12-.02c.318-.022.617-.069.907-.19a2.75 2.75 0 0 0 1.489-1.488c.145-.35.184-.72.2-1.122a.87.87 0 0 1 .415-.732a.87.87 0 0 1 .841.006c.356.188.696.339 1.072.388a2.75 2.75 0 0 0 2.033-.544c.25-.192.44-.428.617-.691c.17-.254.356-.575.578-.96l.025-.044c.223-.385.408-.706.542-.98c.14-.286.25-.569.29-.88a2.75 2.75 0 0 0-.544-2.033c-.231-.301-.532-.52-.872-.734a.87.87 0 0 1-.426-.726c0-.278.152-.554.426-.726c.34-.214.64-.433.872-.734a2.75 2.75 0 0 0 .545-2.033a2.8 2.8 0 0 0-.29-.88a18 18 0 0 0-.543-.98l-.025-.044a18 18 0 0 0-.578-.96a2.8 2.8 0 0 0-.617-.69a2.75 2.75 0 0 0-2.033-.546c-.376.05-.716.2-1.072.389a.87.87 0 0 1-.84.005a.87.87 0 0 1-.417-.731c-.015-.402-.054-.772-.2-1.122a2.75 2.75 0 0 0-1.488-1.489c-.29-.12-.59-.167-.907-.188c-.304-.021-.675-.021-1.12-.021zm-1.453 1.595c.077-.032.194-.061.435-.078c.247-.017.567-.017 1.043-.017s.796 0 1.043.017c.241.017.358.046.435.078c.307.127.55.37.677.677c.04.096.073.247.086.604c.03.792.439 1.555 1.165 1.974s1.591.392 2.292.022c.316-.167.463-.214.567-.227a1.25 1.25 0 0 1 .924.247c.066.051.15.138.285.338c.139.206.299.483.537.895s.397.69.506.912c.107.217.14.333.15.416a1.25 1.25 0 0 1-.247.924c-.064.083-.178.187-.48.377c-.672.422-1.128 1.158-1.128 1.996s.456 1.574 1.128 1.996c.302.19.416.294.48.377c.202.263.29.595.247.924c-.01.083-.044.2-.15.416c-.109.223-.268.5-.506.912s-.399.689-.537.895c-.135.2-.219.287-.285.338a1.25 1.25 0 0 1-.924.247c-.104-.013-.25-.06-.567-.227c-.7-.37-1.566-.398-2.292.021s-1.135 1.183-1.165 1.975c-.013.357-.046.508-.086.604a1.25 1.25 0 0 1-.677.677c-.077.032-.194.061-.435.078c-.247.017-.567.017-1.043.017s-.796 0-1.043-.017c-.241-.017-.358-.046-.435-.078a1.25 1.25 0 0 1-.677-.677c-.04-.096-.073-.247-.086-.604c-.03-.792-.439-1.555-1.165-1.974s-1.591-.392-2.292-.022c-.316.167-.463.214-.567.227a1.25 1.25 0 0 1-.924-.247c-.066-.051-.15-.138-.285-.338a17 17 0 0 1-.537-.895c-.238-.412-.397-.69-.506-.912c-.107-.217-.14-.333-.15-.416a1.25 1.25 0 0 1 .247-.924c.064-.083.178-.187.48-.377c.672-.422 1.128-1.158 1.128-1.996s-.456-1.574-1.128-1.996c-.302-.19-.416-.294-.48-.377a1.25 1.25 0 0 1-.247-.924c.01-.083.044-.2.15-.416c.109-.223.268-.5.506-.912s.399-.689.537-.895c.135-.2.219-.287.285-.338a1.25 1.25 0 0 1 .924-.247c.104.013.25.06.567.227c.7.37 1.566.398 2.292-.022c.726-.419 1.135-1.182 1.165-1.974c.013-.357.046-.508.086-.604c.127-.307.37-.55.677-.677" /></g></svg>
                                            Paramètre
                                        </span>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
};

export default SideBar;
