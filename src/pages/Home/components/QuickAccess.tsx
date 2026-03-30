import React from 'react';
import { FolderKanban, BookOpen, Clock, FileBadge, FileStack } from 'lucide-react';
import { COLORS } from '../../../constants/theme';

export function QuickAccess() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-white">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold uppercase flex items-center gap-2" style={{ color: COLORS.textDark }}>
          <FolderKanban size={18} style={{ color: COLORS.gold }}/> QUICK ACCESS
        </h3>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Master List', icon: BookOpen, bg: COLORS.bgAccent + '40', text: COLORS.primaryNavy },
          { label: 'Pending Approvals', icon: Clock, bg: COLORS.sand, text: COLORS.orange },
          { label: 'External Docs', icon: FileBadge, bg: COLORS.bgAlt, text: COLORS.olive },
          { label: 'Master Record', icon: FileStack, bg: COLORS.grayBlue + '40', text: COLORS.darkBlue }
        ].map((item, i) => (
          <button key={i} className="flex flex-col items-center justify-center p-4 rounded-2xl border transition-colors gap-2 group hover:bg-gray-50" style={{ borderColor: COLORS.bgMain }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform" style={{ backgroundColor: item.bg, color: item.text }}>
              <item.icon size={20} />
            </div>
            <span className="text-xs font-bold" style={{ color: COLORS.textDark }}>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
