/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

const AuthSessionStatus = ({ status }: any) => {
    const [hasShownNotification, setHasShownNotification] = useState<string | null>(null);

    useEffect(() => {
        // Vérification si status n'est ni vide ni déjà montré
        if (status && status !== hasShownNotification) {
            toast.custom(
                (t) => (
                    <div className="dark:bg-[#272727] text-sm bg-white p-2 rounded-md relative hover:text-inherit">
                        <div className="flex gap-1 items-center py-1">
                            <svg xmlns="http://www.w3.org/2000/svg" className="text-green-500" width="24" height="24" viewBox="0 0 48 48"><defs><mask id="ipSSuccess0"><g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4"><path fill="#fff" stroke="#fff" d="m24 4l5.253 3.832l6.503-.012l1.997 6.188l5.268 3.812L41 24l2.021 6.18l-5.268 3.812l-1.997 6.188l-6.503-.012L24 44l-5.253-3.832l-6.503.012l-1.997-6.188l-5.268-3.812L7 24l-2.021-6.18l5.268-3.812l1.997-6.188l6.503.012z" /><path stroke="#000" d="m17 24l5 5l10-10" /></g></mask></defs><path fill="currentColor" d="M0 0h48v48H0z" mask="url(#ipSSuccess0)" /></svg>
                            <span>{status}</span>
                        </div>
                        <button className="hover:text-red-600 absolute top-0 right-0" onClick={() => toast.dismiss(t)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 7L7 17M7 7l10 10" /></svg>
                        </button>
                    </div>
                ),
            );
            setHasShownNotification(status); // Marquer que la notification a été affichée
        }
    }, [status, hasShownNotification]); // Dépendances pour déclencher l'effet uniquement si status change

    return null;
};

export default AuthSessionStatus;
