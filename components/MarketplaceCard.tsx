
import React from 'react';
import { AISoftware } from '../types';
import { Download, ExternalLink, ShieldCheck } from 'lucide-react';
import { Button } from './Button';

interface MarketplaceCardProps {
  software: AISoftware;
  onViewDetails: (id: string) => void;
}

export const MarketplaceCard: React.FC<MarketplaceCardProps> = ({ software, onViewDetails }) => {
  return (
    <div className="group relative bg-slate-900 border border-white/5 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10">
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={software.image} 
          alt={software.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
        <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-md px-2 py-1 rounded-md border border-white/10">
          <span className="text-xs font-bold text-indigo-400">v{software.version}</span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-400/10 px-2 py-0.5 rounded-full">
            {software.category}
          </span>
          <div className="flex items-center text-slate-500 text-xs">
            <ShieldCheck className="w-3 h-3 mr-1 text-green-400" />
            Verified
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
          {software.name}
        </h3>
        
        <p className="text-slate-400 text-sm line-clamp-2 mb-4 h-10">
          {software.description}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 uppercase font-bold">Price</span>
            <span className="text-xl font-bold text-white">
              {software.price === 0 ? 'FREE' : `$${software.price}`}
            </span>
          </div>
          
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => onViewDetails(software.id)}
            className="group/btn"
          >
            Access <ExternalLink className="w-3 h-3 ml-2 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
};
