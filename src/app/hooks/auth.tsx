/* eslint-disable @typescript-eslint/no-explicit-any */
import useSWR from 'swr'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios';

type User = {
    id: number;
    name: string;
    role: string;
    profil: string;
    email: string;
    email_verified_at?: string;
    [key: string]: any;
};

export const useAuth = ({ middleware, redirectIfAuthenticated }: any = {}) => {
    const router = useRouter();

    const setAuthToken = (token: string) => {
        localStorage.setItem('authToken', token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    };

    const getAuthToken = () => {
        return localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    };


    const setSession = (token: string) => {
        sessionStorage.setItem('Session', token);
    };

    const clearAuthToken = () => {
        localStorage.removeItem('authToken');
        sessionStorage.removeItem('Session');
        delete axios.defaults.headers.common['Authorization'];
    };

    const fetchUser = async () => {
        try {
            const token = getAuthToken();
            if (token) {
                axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            }
            const response = await axios.get('/user');
            return response.data;
        } catch (error) {
            // clearAuthToken();
            const currentPath = window.location.pathname;
            if (!getAuthToken() && !['/forgot-password', '/reset-password'].some(path => currentPath.startsWith(path))) {
                router.push('/login');
            }

            throw error;
        }
    };

    const mockLogin = async (props: any) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    token: 'mocked-jwt-token-123456',
                    status: 'success',
                    user: {
                        id: 1,
                        name: 'Bar Manager',
                        role: 'admin',
                        profil: 'profile.jpg',
                        email: 'admin@example.com',
                        email_verified_at: '2023-10-01T00:00:00Z',
                    },
                });
            }, 1000); // simulate 1s delay
        });
    };


    const { data: user, error, mutate } = useSWR<User>('/user', () => mockLogin({}) as Promise<User>);

    useEffect(() => {
        mutate()
        const intervalId = setInterval(mutate, 10000); // 60000 ms = 1 minute
        return () => clearInterval(intervalId);

    }, [mutate])


    const login = async ({ setErrors, setStatus, setLoader, ...props }: any) => {
        setErrors([]);
        setStatus(null);
        setLoader(true);

        try {
            // const { result } = await axios.post('/login', props);
            const result: any = await mockLogin(props);
            if (result.token) {
                setSession(result.token);
                setAuthToken(result.token);
                setStatus(result.status || 'success');
                setLoader(false);
                setErrors([]);
                mutate();
                return result;
            }
            throw new Error('Token is missing from response');
        } catch (error: any) {
            if (error.response) {
                if (error.response.status === 400) {
                    // Erreurs de validation
                    setErrors(error.response.data.errors || {});
                } else if (error.response.status === 401) {
                    // Identifiants incorrects
                    setErrors({ general: "Email ou mot de passe incorrect." });
                } else {
                    setErrors({ general: "Une erreur inattendue est survenue." });
                }
            } else {
                setErrors({ general: "Impossible de se connecter au serveur." });
            }
        } finally {
            setLoader(false);
        }
    };

    const logout = async () => {
        if (!error) {
            await axios.get('/logout').then(() => mutate())
        }
        clearAuthToken();
        window.location.href = '/login';
    };


    useEffect(() => {
        if (middleware === 'guest' && redirectIfAuthenticated && user) {
            router.push(redirectIfAuthenticated)
        } else if (window.location.pathname === '/verify-email' && user?.email_verified_at) {
            router.push(redirectIfAuthenticated)
        } else if (middleware === 'auth' && error) {
            logout()
        }
    }, [user, error, middleware, redirectIfAuthenticated, router]);

    const generateRandomNumber = async (min: number, max: number) => {
        const result = {
            loading: true,
            number: 0,
        };

        // Vérification basique
        if (min > max) throw new Error("Min doit être inférieur ou égal à Max");

        await new Promise(resolve => setTimeout(resolve, 1000));

        result.number = Math.floor(Math.random() * (max - min + 1)) + min;
        result.loading = false;

        return result;
    }

    return {
        user,
        login,
        logout,
        generateRandomNumber
    }
}
