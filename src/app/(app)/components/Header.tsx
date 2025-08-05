/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useAuth } from '@/app/hooks/auth';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import Link from 'next/link';
import { useState } from 'react';

export default function Header({ title }: any) {
    const { user }: any = useAuth({ middleware: 'auth' })

    const { logout } = useAuth()

    return (
        <div className="flex sticky top-0 lg:z-30 bg-white dark:bg-[#272727] p-2 px-4 shadow items-center justify-between">
            <div className="uppercase text-lg md:text-2xl font-semibold col-span-2">
                {title}
            </div>

            <div className='hidden md:flex justify-end gap-2'>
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
        </div>
    );
}
