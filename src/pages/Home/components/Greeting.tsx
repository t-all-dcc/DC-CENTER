import React from 'react';
import { Library, AlertCircle } from 'lucide-react';
import { COLORS } from '../../../constants/theme';

export function Greeting() {
  return (
    <div className="flex justify-between items-end">
      <div>
        <h1 className="text-3xl font-extrabold uppercase tracking-wider mb-1" style={{ color: COLORS.textDark }}>
          SAWASDEE, DCC TEAM!
        </h1>
        <p className="text-xs font-bold uppercase tracking-widest flex items-center gap-2" style={{ color: COLORS.primaryRed }}>
          Document Control Center <span className="text-gray-300">•</span> <span style={{ color: COLORS.olive }}>SYSTEM ACTIVE</span>
        </p>
      </div>
      <div className="flex gap-3">
        <button className="bg-white border px-4 py-2 rounded-full text-xs font-bold uppercase hover:bg-gray-50 transition-colors flex items-center gap-2 shadow-sm" style={{ borderColor: COLORS.grayBlue, color: COLORS.textDark }}>
          <Library size={16} style={{ color: COLORS.primaryRed }} /> SYSTEM OVERVIEW
        </button>
        <button className="text-white px-5 py-2 rounded-full text-xs font-bold uppercase transition-colors shadow-md flex items-center gap-2 hover:scale-105" style={{ background: COLORS.activeMenuBg }}>
          <AlertCircle size={16} /> REQUEST DAR
        </button>
      </div>
    </div>
  );
}
