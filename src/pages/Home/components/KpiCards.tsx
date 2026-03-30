import React from 'react';
import { FileStack, ShieldCheck, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { COLORS } from '../../../constants/theme';

export function KpiCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {/* Card 1 */}
      <div className="bg-white rounded-3xl p-5 relative overflow-hidden shadow-sm border border-white flex flex-col justify-between h-36">
        <FileStack size={120} className="absolute -right-6 -bottom-6 opacity-20" style={{ color: COLORS.bgAccent }} />
        <div className="text-[10px] font-bold uppercase tracking-widest z-10" style={{ color: COLORS.steel }}>Total Documents</div>
        <div className="flex justify-between items-end z-10 mt-2">
          <div className="text-4xl font-extrabold" style={{ color: COLORS.primaryNavy }}>1,245</div>
          <div className="p-2 rounded-xl" style={{ backgroundColor: COLORS.bgAccent + '40', color: COLORS.primaryNavy }}><FileStack size={20}/></div>
        </div>
        <div className="text-[10px] font-bold mt-2 flex items-center gap-1.5 z-10" style={{ color: COLORS.lightSlate }}>
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.primaryNavy }}></span> Active in System
        </div>
      </div>

      {/* Card 2 */}
      <div className="bg-white rounded-3xl p-5 relative overflow-hidden shadow-sm border border-white flex flex-col justify-between h-36">
        <ShieldCheck size={120} className="absolute -right-6 -bottom-6 opacity-20" style={{ color: COLORS.bgAlt }} />
        <div className="text-[10px] font-bold uppercase tracking-widest z-10" style={{ color: COLORS.steel }}>Approval Rate</div>
        <div className="flex justify-between items-end z-10 mt-2">
          <div className="text-4xl font-extrabold" style={{ color: COLORS.olive }}>98.5%</div>
          <div className="p-2 rounded-xl" style={{ backgroundColor: COLORS.bgAlt, color: COLORS.olive }}><CheckCircle2 size={20}/></div>
        </div>
        <div className="text-[10px] font-bold mt-2 flex items-center gap-1.5 z-10" style={{ color: COLORS.lightSlate }}>
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.olive }}></span> KPI Target: {'>'}95%
        </div>
      </div>

      {/* Card 3 */}
      <div className="bg-white rounded-3xl p-5 relative overflow-hidden shadow-sm border border-white flex flex-col justify-between h-36">
        <Clock size={120} className="absolute -right-6 -bottom-6 opacity-20" style={{ color: COLORS.sand }} />
        <div className="text-[10px] font-bold uppercase tracking-widest z-10" style={{ color: COLORS.steel }}>Pending DAR</div>
        <div className="flex justify-between items-end z-10 mt-2">
          <div className="text-4xl font-extrabold" style={{ color: COLORS.orange }}>12</div>
          <div className="p-2 rounded-xl" style={{ backgroundColor: COLORS.sand, color: COLORS.orange }}><Clock size={20}/></div>
        </div>
        <div className="text-[10px] font-bold mt-2 flex items-center gap-1.5 z-10" style={{ color: COLORS.lightSlate }}>
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.orange }}></span> Awaiting Review
        </div>
      </div>

      {/* Card 4 */}
      <div className="bg-white rounded-3xl p-5 relative overflow-hidden shadow-sm border border-white flex flex-col justify-between h-36">
        <AlertTriangle size={120} className="absolute -right-6 -bottom-6 opacity-10" style={{ color: COLORS.primaryRed }} />
        <div className="text-[10px] font-bold uppercase tracking-widest z-10" style={{ color: COLORS.steel }}>Overdue Reviews</div>
        <div className="flex justify-between items-end z-10 mt-2">
          <div className="text-4xl font-extrabold" style={{ color: COLORS.primaryRed }}>3</div>
          <div className="p-2 rounded-xl" style={{ backgroundColor: COLORS.pink + '40', color: COLORS.primaryRed }}><AlertTriangle size={20}/></div>
        </div>
        <div className="text-[10px] font-bold mt-2 flex items-center gap-1.5 z-10" style={{ color: COLORS.lightSlate }}>
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS.primaryRed }}></span> Action Required
        </div>
      </div>
    </div>
  );
}
