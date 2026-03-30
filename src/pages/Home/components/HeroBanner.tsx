import React from 'react';
import { COLORS } from '../../../constants/theme';

export function HeroBanner() {
  return (
    <div className="relative rounded-3xl overflow-hidden h-64 shadow-md" style={{ backgroundColor: COLORS.sidebarBg }}>
      <img 
        src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2000&auto=format&fit=crop" 
        alt="Library Bookshelf" 
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/95 via-[#111827]/50 to-transparent"></div>
      <div className="relative z-10 p-10 flex flex-col justify-center h-full">
        <div className="flex items-center gap-4 mb-3">
          <div className="w-1 h-8" style={{ backgroundColor: COLORS.gold }}></div>
          <h2 className="text-3xl font-extrabold text-white tracking-widest uppercase">
            Knowledge is Power
          </h2>
        </div>
        <p className="max-w-2xl text-sm italic font-medium" style={{ color: COLORS.bgAccent }}>
          "The Document Control Center ensures that every procedure, manual, and record is accurate, accessible, and up-to-date. A small mistake in documentation can have huge consequences."
        </p>
        <p className="font-bold mt-4 text-xs tracking-widest uppercase" style={{ color: COLORS.gold }}>ISO MANAGEMENT HUB</p>
      </div>
    </div>
  );
}
