/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import Link from 'next/link';
import { useEffect, useState } from 'react';
import AuthSessionStatus from '@/app/(auth)/AuthSessionStatus';
import { useAuth } from '@/app/hooks/auth';
import { motion, AnimatePresence } from "motion/react"
import { CheckPicker, Radio, RadioGroup } from 'rsuite';

const data = [
    'Eugenia',
    'Bryan',
    'Linda',
    'Nancy',
    'Lloyd',
    'Alice',
    'Julia',
    'Albert',
    'Louisa',
    'Lester',
    'Lola',
    'Lydia',
    'Hal',
    'Hannah',
    'Harriet',
    'Hattie',
    'Hazel',
    'Hilda'
].map(item => ({ label: item, value: item }));

const Login = () => {
    const { login } = useAuth({ middleware: 'guest' });

    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [shouldRemember, setShouldRemember] = useState(false);
    const [code, setCode] = useState('');
    const [qrCode, setQrCode] = useState<any>(null);
    const [errors, setErrors] = useState<any>({});
    const [status, setStatus] = useState<any>(null);
    const [loader, setLoader] = useState<any>(false);


    const handleLogin = async (event: { preventDefault: () => void }) => {
        event.preventDefault();

        const response: any = await login({
            email,
            password,
            remember_me: shouldRemember,
            setErrors,
            setStatus,
            setLoader
        });

        if (response?.status === "success") {
            setIsAuthenticated(true);
        }
    };

    const handleFilter = async (event: { preventDefault: () => void }) => {
        event.preventDefault();
        setLoader(true);
        setInterval(()=>{
            window.location.href = '/dashboard';
            setLoader(false);
        }, 5000)
    };

    return (
        <>
            <AuthSessionStatus status={status} loader={loader} />
            <div className='flex h-screen justify-center items-center p-8 overflow-hidden'>
                <div className='bg-white shadow-lg p-2 rounded-md  w-full h-full relative grid lg:grid-cols-2 gap-2'>
                    <div className="overflow-hidden rounded-lg hidden lg:block">
                        <div className='flex items-center justify-center h-full overflow-hidden'>
                            <img src="/images/login-1.jpg" alt="" className='h-full w-full object-cover rounded-lg' />
                        </div>
                    </div>
                    <div className='lg:p-8 p-4 flex flex-col justify-center gap-4 overflow-hidden relative'>
                        <div className='flex mb-4'>
                            <img src="/images/logo.jpg" alt="" className='h-24 rounded-2xl w-auto' />
                        </div>

                        <AnimatePresence mode="wait">
                            {!isAuthenticated ? (
                                <motion.div
                                    key="login"
                                    initial={{ x: 300, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: -300, opacity: 0 }}
                                    transition={{ duration: 0.6 }}
                                    className=""
                                >
                                    <form onSubmit={handleLogin} className='w-96'>
                                        {/* Message global d'erreur */}
                                        {errors.general && (
                                            <div className="text-red-500 text-sm mb-3">
                                                {errors.general}
                                            </div>
                                        )}

                                        {/* Champ Email */}
                                        <div className="border rounded-md py-2 px-3 dark:border-gray-400">
                                            <label className='font-medium text-gray-600 text-xs dark:text-gray-300'>Identifiant</label>
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={e => setEmail(e.target.value)}
                                                required
                                                placeholder='Email'
                                                className="w-full bg-inherit outline-none"
                                            />
                                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email[0]}</p>}
                                        </div>

                                        {/* Champ Mot de passe */}
                                        <div className="border rounded-md py-2 px-3 dark:border-gray-400 mt-5">
                                            <label className='font-medium text-gray-600 text-xs dark:text-gray-300'>Mot de passe</label>
                                            <input
                                                type="password"
                                                value={password}
                                                onChange={e => setPassword(e.target.value)}
                                                required
                                                placeholder='*******'
                                                className="w-full bg-inherit outline-none"
                                            />
                                            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password[0]}</p>}
                                        </div>

                                        {/* Options */}
                                        <div className="flex justify-between items-center my-4">
                                            <label className="flex items-center gap-2">
                                                <input type="checkbox" onChange={e => setShouldRemember(e.target.checked)} className="mr-2" />
                                                <span className="text-xs">Remember me</span>
                                            </label>
                                            <Link href="/forgot-password" className="text-xs">Mot de passe oublié?</Link>
                                        </div>

                                        {/* Bouton de connexion */}
                                        <div className='rounded-lg overflow-hidden'>
                                            <button disabled={loader} type="submit" className="w-full py-2 hover:bg-[#ffc524] bg-[#FED00A] text-gray-800 rounded-lg flex justify-center items-center gap-2 disabled:opacity-70">
                                                <span>
                                                    Connexion
                                                </span>
                                                {loader ?
                                                    <div className='bg-black p-2 text-[#FED00A] rounded-full'>
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="" width="22" height="22" viewBox="0 0 24 24"><g><rect width="2" height="5" x="11" y="1" fill="currentColor" opacity=".14" /><rect width="2" height="5" x="11" y="1" fill="currentColor" opacity=".29" transform="rotate(30 12 12)" /><rect width="2" height="5" x="11" y="1" fill="currentColor" opacity=".43" transform="rotate(60 12 12)" /><rect width="2" height="5" x="11" y="1" fill="currentColor" opacity=".57" transform="rotate(90 12 12)" /><rect width="2" height="5" x="11" y="1" fill="currentColor" opacity=".71" transform="rotate(120 12 12)" /><rect width="2" height="5" x="11" y="1" fill="currentColor" opacity=".86" transform="rotate(150 12 12)" /><rect width="2" height="5" x="11" y="1" fill="currentColor" transform="rotate(180 12 12)" /><animateTransform attributeName="transform" calcMode="discrete" dur="0.75s" repeatCount="indefinite" type="rotate" values="0 12 12;30 12 12;60 12 12;90 12 12;120 12 12;150 12 12;180 12 12;210 12 12;240 12 12;270 12 12;300 12 12;330 12 12;360 12 12" /></g></svg>
                                                    </div> :
                                                    <div className='bg-black p-2 text-[#FED00A] rounded-full'>
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="M16.15 13H5q-.425 0-.712-.288T4 12t.288-.712T5 11h11.15L13.3 8.15q-.3-.3-.288-.7t.288-.7q.3-.3.713-.312t.712.287L19.3 11.3q.15.15.213.325t.062.375t-.062.375t-.213.325l-4.575 4.575q-.3.3-.712.288t-.713-.313q-.275-.3-.288-.7t.288-.7z" /></svg>
                                                    </div>
                                                }
                                            </button>
                                        </div>
                                    </form>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="filter"
                                    initial={{ x: 300, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: -300, opacity: 0 }}
                                    transition={{ duration: 0.6 }}
                                    className="overflow-hidden"
                                >
                                    <form onSubmit={handleFilter} className='w-96 login'>
                                        {/* Message global d'erreur */}
                                        {errors.general && (
                                            <div className="text-red-500 text-sm mb-3">
                                                {errors.general}
                                            </div>
                                        )}

                                        {/* Champ Email */}
                                        <div className="border rounded-md py-2 px-3 dark:border-gray-400">
                                            <label className='font-medium text-gray-600 text-xs dark:text-gray-300'>Selectionnez les bars</label>
                                            <div>
                                                <CheckPicker data={data} style={{ width: '100%' }} />
                                            </div>
                                        </div>

                                        {/* Champ Mot de passe */}
                                        <div className="border rounded-md py-2 px-3 dark:border-gray-400 mt-5">
                                            <label className='font-medium text-gray-600 text-xs dark:text-gray-300 wh'>Periode</label>
                                            <RadioGroup name="radio-group-inline" inline defaultValue="today">
                                                <Radio value="today">Aujourd&apos;hui</Radio>
                                                <Radio value="week">Cette semaine</Radio>
                                                <Radio value="month">Ce mois</Radio>
                                                <Radio value="year">Cette annee</Radio>
                                            </RadioGroup>
                                        </div>

                                        {/* Bouton de connexion */}
                                        <div className='rounded-lg overflow-hidden mt-4'>
                                            <button disabled={loader} type="submit" className="w-full py-2 hover:bg-[#ffc524] bg-[#FED00A] text-gray-800 rounded-lg flex justify-center items-center gap-2 disabled:opacity-70">
                                                <span>
                                                    Commencez à gérer vos bars
                                                </span>
                                                {loader ?
                                                    <div className='bg-black p-2 text-[#FED00A] rounded-full'>
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="" width="22" height="22" viewBox="0 0 24 24"><g><rect width="2" height="5" x="11" y="1" fill="currentColor" opacity=".14" /><rect width="2" height="5" x="11" y="1" fill="currentColor" opacity=".29" transform="rotate(30 12 12)" /><rect width="2" height="5" x="11" y="1" fill="currentColor" opacity=".43" transform="rotate(60 12 12)" /><rect width="2" height="5" x="11" y="1" fill="currentColor" opacity=".57" transform="rotate(90 12 12)" /><rect width="2" height="5" x="11" y="1" fill="currentColor" opacity=".71" transform="rotate(120 12 12)" /><rect width="2" height="5" x="11" y="1" fill="currentColor" opacity=".86" transform="rotate(150 12 12)" /><rect width="2" height="5" x="11" y="1" fill="currentColor" transform="rotate(180 12 12)" /><animateTransform attributeName="transform" calcMode="discrete" dur="0.75s" repeatCount="indefinite" type="rotate" values="0 12 12;30 12 12;60 12 12;90 12 12;120 12 12;150 12 12;180 12 12;210 12 12;240 12 12;270 12 12;300 12 12;330 12 12;360 12 12" /></g></svg>
                                                    </div> :
                                                    <div className='bg-black p-2 text-[#FED00A] rounded-full'>
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path fill="currentColor" d="M16.15 13H5q-.425 0-.712-.288T4 12t.288-.712T5 11h11.15L13.3 8.15q-.3-.3-.288-.7t.288-.7q.3-.3.713-.312t.712.287L19.3 11.3q.15.15.213.325t.062.375t-.062.375t-.213.325l-4.575 4.575q-.3.3-.712.288t-.713-.313q-.275-.3-.288-.7t.288-.7z" /></svg>
                                                    </div>
                                                }
                                            </button>
                                        </div>
                                    </form>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

        </>
    );
};

export default Login;
