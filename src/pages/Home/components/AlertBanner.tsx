import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { COLORS } from '../../../constants/theme';

export function AlertBanner() {
  return (
    <div className="rounded-2xl p-6 shadow-md flex gap-5 items-start relative overflow-hidden border-l-[6px]" style={{ background: 'linear-gradient(135deg, #FEE2E2 0%, #FFF5F5 100%)', borderLeftColor: COLORS.primaryRed, boxShadow: '0 10px 25px -5px rgba(165, 35, 28, 0.15)' }}>
      <div className="absolute right-0 top-0 opacity-[0.06] transform translate-x-4 -translate-y-4 pointer-events-none">
        <AlertTriangle size={180} style={{ color: COLORS.primaryRed }} />
      </div>
      <div className="text-white p-4 rounded-2xl shadow-lg shrink-0 z-10 animate-pulse" style={{ backgroundColor: COLORS.primaryRed }}>
        <AlertTriangle size={32} />
      </div>
      <div className="flex-1 z-10">
        <div className="flex items-center gap-3 mb-1.5">
          <h3 className="font-extrabold text-lg uppercase tracking-wider" style={{ color: COLORS.primaryRed }}>Shift Handover Alert</h3>
          <span className="text-white text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase shadow-sm" style={{ backgroundColor: COLORS.primaryRed }}>Urgent</span>
        </div>
        <p className="text-sm leading-relaxed font-medium" style={{ color: COLORS.steel }}>
          <span className="font-bold" style={{ color: COLORS.darkRed }}>Previous Shift Issue:</span> Metal detector on Line 2 rejected 5 packs of FG-Nugget-012 due to high sensitivity. 
          <br/>
          <span className="font-bold" style={{ color: COLORS.primaryRed }}>Action Required:</span> Current shift QC must recalibrate Line 2 detector and monitor every 30 mins.
        </p>
      </div>
      <div className="text-right shrink-0 z-10 hidden md:flex flex-col items-end justify-center">
        <p className="text-[9px] font-bold uppercase tracking-widest mb-1" style={{ color: COLORS.grayBlue }}>Reported By</p>
        <p className="text-sm font-extrabold" style={{ color: COLORS.textDark }}>Night Shift Supervisor</p>
        <p className="text-[11px] font-bold font-mono mt-0.5" style={{ color: COLORS.primaryRed }}>06:00 AM</p>
      </div>
    </div>
  );
}
