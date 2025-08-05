"use client";

import { Inter } from "next/font/google";
import "../globals.css";
import { useEffect, useState } from "react";
import Loading from "@/app/loading";
import { usePathname } from "next/navigation";
import { Toaster } from "sonner";
import SideBar from "./components/SideBar";
import Breadcrumbs from "./components/breadcrumbs";
const inter = Inter({ subsets: ["latin"] });

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    setIsLoading(true);

    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 700); // Réduit la latence perçue

    return () => clearTimeout(timeout); // Nettoyage en cas de changement rapide de page
  }, [pathname]);

  return (
    <>
      <SideBar />
      <div className="lg:ml-60 bg-gray-50 min-h-screen lg:mt-0 mt-8">
        {isLoading ? (
          <div className="h-[80vh] flex justify-center items-center">
            <Loading />
          </div>
        ) : (
          <div key={pathname}>
            <div className="bg-white border-b">
              <Breadcrumbs />
            </div>
            {children}
          </div>
        )}
        <div className="text-center py-3 mt-12 text-sm">
          © Copyright <span className="text-[#B13131] uppercase text-md font-semibold">Nganda</span>. All Rights Reserved
        </div>
      </div>
      <Toaster
        closeButton={true}
        toastOptions={{
          unstyled: true,
          classNames: {
            toast: 'border rounded-md p-2 dark:border-[#3c3c3c] shadow-xl dark:shadow-[#161616] dark:bg-[#272727] bg-white',
          },
        }}
      />
    </>
  );
}
