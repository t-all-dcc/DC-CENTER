import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { COLORS } from '../../../constants/theme';

export function RecentApprovals() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-white">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold uppercase flex items-center gap-2" style={{ color: COLORS.textDark }}>
          <CheckCircle2 size={18} style={{ color: COLORS.olive }}/> RECENT APPROVALS
        </h3>
        <span className="text-[9px] px-2 py-1 rounded font-bold uppercase tracking-wider" style={{ backgroundColor: COLORS.pink + '40', color: COLORS.primaryRed }}>Live Updates</span>
      </div>
      <div className="space-y-4">
        {[
          { doc: 'WI-PR-005', title: 'Injection Machine Operation', time: '10:45 AM' },
          { doc: 'FM-HR-012', title: 'Employee Training Record', time: '09:15 AM' },
          { doc: 'SOP-QA-002', title: 'Final Inspection Process', time: 'Yesterday' }
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0" style={{ borderColor: COLORS.bgMain }}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: COLORS.bgAccent + '40', color: COLORS.primaryNavy }}>
                <CheckCircle2 size={14} />
              </div>
              <div>
                <p className="text-xs font-bold" style={{ color: COLORS.textDark }}>{item.title}</p>
                <p className="text-[10px] font-mono mt-0.5" style={{ color: COLORS.lightSlate }}>{item.doc}</p>
              </div>
            </div>
            <span className="text-[10px] font-mono" style={{ color: COLORS.grayBlue }}>{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
