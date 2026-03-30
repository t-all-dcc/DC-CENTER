import React from 'react';
import { Lock, Eye, ChevronDown } from 'lucide-react';
import { MENU_ITEMS } from '../../config/menu';
import { COLORS } from '../../constants/theme';

interface Props {
  confidentialityMap: Record<string, boolean>;
  toggleConfidentiality: (id: string) => void;
  expandedModules: Record<string, boolean>;
  toggleExpand: (id: string) => void;
}

const ConfidentialityStep: React.FC<Props> = ({ confidentialityMap, toggleConfidentiality, expandedModules, toggleExpand }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
      <div className="md:col-span-1 space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold mb-2 flex items-center gap-2" style={{ color: COLORS.textDark }}>
            <Lock size={20} style={{ color: COLORS.darkBlue }} />
            Confidentiality Rules
          </h3>
          <div className="space-y-4 mt-4">
            <div className="p-4 rounded-xl border" style={{ backgroundColor: `${COLORS.bgAlt}80`, borderColor: COLORS.grayBlue }}>
              <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider mb-1" style={{ color: COLORS.darkOlive }}>
                <Eye size={16} /> Public (No Lock)
              </div>
              <p className="text-sm leading-relaxed" style={{ color: COLORS.steel }}>
                Every logged-in user will have <strong>Read Only</strong> access by default. Specific rights can be added in Step 2.
              </p>
            </div>
            <div className="p-4 rounded-xl border" style={{ backgroundColor: `${COLORS.pink}20`, borderColor: `${COLORS.primaryRed}40` }}>
              <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider mb-1" style={{ color: COLORS.primaryRed }}>
                <Lock size={16} /> Confidential (Locked)
              </div>
              <p className="text-sm leading-relaxed" style={{ color: COLORS.darkRed }}>
                Only users explicitly assigned in <strong>Step 2</strong> will have access. Others will have <strong>No Access</strong>.
              </p>
            </div>
          </div>
        </div>
        
        <div className="p-6 rounded-2xl shadow-lg text-white" style={{ backgroundColor: COLORS.darkBlue }}>
          <h4 className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: COLORS.grayBlue }}>Quick Summary</h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
              <span style={{ color: COLORS.lightSlate }}>Total Modules</span>
              <span className="font-bold">{MENU_ITEMS.length}</span>
            </div>
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
              <span style={{ color: COLORS.lightSlate }}>Confidential</span>
              <span className="font-bold" style={{ color: COLORS.pink }}>{Object.values(confidentialityMap).filter(v => v).length}</span>
            </div>
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
              <span style={{ color: COLORS.lightSlate }}>Public</span>
              <span className="font-bold" style={{ color: COLORS.sand }}>{Object.values(confidentialityMap).filter(v => !v).length}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-[70vh]">
        <div className="p-4 border-b flex justify-between items-center" style={{ backgroundColor: COLORS.bgMain, borderColor: COLORS.grayBlue }}>
          <h3 className="text-sm font-bold uppercase tracking-wider" style={{ color: COLORS.textDark }}>Module Configuration</h3>
          <span className="text-xs font-medium" style={{ color: COLORS.slate }}>Toggle Lock to set Confidentiality</span>
        </div>
        <div className="overflow-y-auto p-6 space-y-4">
          {MENU_ITEMS.map(module => {
            const isConfidential = confidentialityMap[module.id];
            const hasSub = module.subItems && module.subItems.length > 0;
            const isExpanded = expandedModules[module.id];

            return (
              <div key={module.id} className="space-y-2">
                <div className={`flex items-center justify-between p-4 rounded-xl border transition-all ${isConfidential ? 'bg-red-50/50 border-red-100' : 'bg-white border-gray-200'}`}>
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-xl ${isConfidential ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'}`}>
                      <module.icon size={20} />
                    </div>
                    <div>
                      <div className="font-bold text-sm flex items-center gap-2" style={{ color: COLORS.textDark }}>
                        {module.name}
                        {hasSub && (
                          <button onClick={() => toggleExpand(module.id)} className="p-1 hover:bg-gray-200 rounded transition-colors">
                            <ChevronDown size={14} className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                          </button>
                        )}
                      </div>
                      <div className="text-xs font-medium mt-0.5" style={{ color: COLORS.slate }}>
                        {isConfidential ? 'Restricted Access' : 'Public Access (Read Only for all)'}
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => toggleConfidentiality(module.id)}
                    className={`p-2 rounded-lg transition-all ${isConfidential ? 'text-white shadow-md' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
                    style={isConfidential ? { backgroundColor: COLORS.primaryRed } : {}}
                  >
                    {isConfidential ? <Lock size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {hasSub && isExpanded && (
                  <div className="ml-12 space-y-2">
                    {module.subItems?.map(sub => {
                      const subConfidential = confidentialityMap[sub.id];
                      return (
                        <div key={sub.id} className={`flex items-center justify-between p-3 rounded-lg border transition-all ${subConfidential ? 'bg-red-50/50 border-red-100' : 'bg-gray-50 border-gray-200'}`}>
                          <span className="text-sm font-medium" style={{ color: COLORS.steel }}>{sub.name}</span>
                          <button 
                            onClick={() => toggleConfidentiality(sub.id)}
                            className={`p-1.5 rounded transition-all ${subConfidential ? '' : 'text-gray-400 hover:text-gray-600'}`}
                            style={subConfidential ? { color: COLORS.primaryRed } : {}}
                          >
                            {subConfidential ? <Lock size={14} /> : <Eye size={14} />}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ConfidentialityStep;
