
import React from 'react';
import { AppView } from '../types';
import { LayoutGrid, Users, PlusCircle, Search, Rocket } from 'lucide-react';

interface NavbarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  isSubscribed: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView, isSubscribed }) => {
  const navItems = [
    { label: 'Market', view: AppView.MARKETPLACE, icon: LayoutGrid },
    { label: 'Community', view: AppView.COMMUNITY, icon: Users },
    { label: 'Sell AI', view: AppView.DASHBOARD, icon: PlusCircle },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/80 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-2xl shadow-2xl z-50 flex items-center gap-8">
      <div className="flex items-center gap-2 mr-4 group cursor-pointer" onClick={() => setView(AppView.LANDING)}>
        <Rocket className="w-6 h-6 text-indigo-400 group-hover:rotate-12 transition-transform" />
        <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">SPECTRUM</span>
      </div>

      <div className="h-6 w-px bg-white/10" />

      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === item.view;
        return (
          <button
            key={item.view}
            onClick={() => setView(item.view)}
            className={`flex flex-col items-center gap-1 group transition-colors ${
              isActive ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''} transition-transform`} />
            <span className="text-[10px] uppercase tracking-widest font-bold">{item.label}</span>
          </button>
        );
      })}

      <div className="ml-4 flex items-center bg-slate-800/50 rounded-full px-3 py-1.5 border border-white/5">
        <div className={`w-2 h-2 rounded-full mr-2 ${isSubscribed ? 'bg-green-400' : 'bg-red-400'}`} />
        <span className="text-[10px] font-bold text-slate-300">
          {isSubscribed ? 'COMMUNITY ACTIVE' : 'RESTRICTED'}
        </span>
      </div>
    </nav>
  );
};
