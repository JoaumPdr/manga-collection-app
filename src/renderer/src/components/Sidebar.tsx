import React from 'react';
import { Library, Activity, Settings, PlusCircle } from 'lucide-react';
import clsx from 'clsx';

interface SidebarProps {
    currentView: string;
    onChangeView: (view: string) => void;
}

export function Sidebar({ currentView, onChangeView }: SidebarProps) {
    const links = [
        { id: 'library', label: 'Collection', icon: Library },
        { id: 'dashboard', label: 'Dashboard', icon: Activity },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    return (
        <div className="w-64 h-full flex flex-col p-4 glass-panel border-r-0 rounded-r-none">
            <div className="mb-8 flex items-center gap-3 px-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20">
                    <Library className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                    MangaShelf
                </h1>
            </div>

            <div className="flex-1 space-y-2">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = currentView === link.id;
                    return (
                        <button
                            key={link.id}
                            onClick={() => onChangeView(link.id)}
                            className={clsx(
                                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
                                isActive
                                    ? "bg-primary/20 text-white shadow-lg shadow-primary/10 border border-primary/20 backdrop-blur-md"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                            )}
                        >
                            <Icon className={clsx("w-5 h-5 transition-transform duration-300", isActive ? "scale-110" : "group-hover:scale-110")} />
                            <span className="font-medium">{link.label}</span>
                            {isActive && (
                                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(59,130,246,1)]" />
                            )}
                        </button>
                    );
                })}
            </div>

            <div className="mt-auto">
                <button
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-secondary p-3 rounded-xl font-bold font-medium shadow-lg hover:shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                    onClick={() => onChangeView('add')}
                >
                    <PlusCircle className="w-5 h-5" />
                    <span>Add Work</span>
                </button>
            </div>
        </div>
    );
}
