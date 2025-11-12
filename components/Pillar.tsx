
import React from 'react';
import { Pillar as PillarType } from '../types';

interface PillarProps {
  pillar: PillarType;
  children: React.ReactNode;
}

const Pillar: React.FC<PillarProps> = ({ pillar, children }) => {
  const Icon = pillar.icon;
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 md:p-6 border border-slate-700/50 flex-1 min-w-[300px] flex flex-col">
      <div className="flex items-center mb-4">
        <Icon className="w-8 h-8 text-cyan-400 mr-4" />
        <div>
          <h2 className="text-xl font-bold text-slate-100">{pillar.title}</h2>
          <p className="text-xs text-slate-400">{pillar.description}</p>
        </div>
      </div>
      <div className="flex-grow overflow-y-auto pr-2">
        {children}
      </div>
    </div>
  );
};

export default Pillar;
