'use client';

import Link from 'next/link';
import { useSelectedLayoutSegments } from 'next/navigation';
import { breadcrumbIcons } from '../icons/breadcrumbIcons';

export default function Breadcrumbs() {
    const segments = useSelectedLayoutSegments();

    const buildPath = (index: number) => '/' + segments.slice(0, index + 1).join('/');
    const formatLabel = (label: string) =>
        label.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());

    return (
        <nav className="text-xs text-gray-600 mt-2 ml-4">
            <ul className="flex items-center flex-wrap gap-1">
                {/* Accueil */}
                <li>
                    <Link href="/">
                        <div className="flex items-center gap-1 hover:text-[#B13131]">
                            <svg xmlns="http://www.w3.org/2000/svg" className="" width="16" height="16" viewBox="0 0 512 512"><path fill="currentColor" d="M469.666 216.45L271.078 33.749a34 34 0 0 0-47.062.98L41.373 217.373L32 226.745V496h176V328h96v168h176V225.958ZM248.038 56.771c.282 0 .108.061-.013.18c-.125-.119-.269-.18.013-.18M448 464H336V328a32 32 0 0 0-32-32h-96a32 32 0 0 0-32 32v136H64V240L248.038 57.356c.013-.012.014-.023.024-.035L448 240Z" /></svg>
                            <span>Accueil</span>
                        </div>
                    </Link>
                </li>

                {segments.map((segment, index) => {
                    const path = buildPath(index);
                    const icon = breadcrumbIcons[segment.toLowerCase()];
                    const isLast = index === segments.length - 1;

                    return (
                        <li key={path} className="flex items-center gap-1">
                            <span className="mx-1 text-gray-400">/</span>
                            {isLast ? (
                                <span className="text-[#B13131] font-medium flex items-center gap-1">
                                    {icon}
                                    <span>
                                        {formatLabel(segment)}
                                    </span>
                                </span>
                            ) : (
                                <Link href={path}>
                                    <div className="flex items-center gap-1 hover:text-[#B13131]">
                                        {icon}
                                        <span>
                                            {formatLabel(segment)}
                                        </span>
                                    </div>
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
