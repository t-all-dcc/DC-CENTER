import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  ChevronLeft, ChevronRight, ChevronDown, Library, LogOut 
} from 'lucide-react';
import { COLORS } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { MENU_ITEMS } from '../config/menu';

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export default function Sidebar({ isCollapsed, setIsCollapsed }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({});

  const toggleMenu = (key: string) => {
    setExpandedMenus(prev => ({ ...prev, [key]: !prev[key] }));
    if (isCollapsed) setIsCollapsed(false);
  };

  const handleMenuClick = (path: string) => {
    navigate(path);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className={`flex flex-col text-white transition-all duration-300 relative z-30 shadow-2xl ${!isCollapsed ? 'w-[280px]' : 'w-20'}`} style={{ backgroundColor: COLORS.sidebarBg }}>
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)} 
        className="absolute -right-3 top-8 p-1 rounded-full border-2 hover:opacity-90 transition-opacity z-40 flex items-center justify-center text-white shadow-lg"
        style={{ backgroundColor: COLORS.primaryRed, borderColor: '#111827' }}
      >
        {!isCollapsed ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>

      {/* Logo Area */}
      <div className="h-24 flex items-center justify-center border-b border-gray-800/50">
        <div className="flex items-center gap-3 px-6 w-full">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shrink-0" style={{ backgroundColor: COLORS.primaryRed }}>
            <Library size={22} className="text-white" />
          </div>
          <div className={`transition-all duration-300 overflow-hidden ${!isCollapsed ? 'w-auto opacity-100' : 'w-0 opacity-0'}`}>
            <h1 className="font-extrabold text-lg tracking-wider leading-tight text-white whitespace-nowrap">DC <span style={{ color: COLORS.primaryRed }}>CENTER</span></h1>
            <p className="text-[8px] tracking-[0.2em] font-bold uppercase whitespace-nowrap" style={{ color: COLORS.grayBlue }}>ISO MS HUB</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-4 overflow-y-auto custom-scrollbar space-y-2">
        {MENU_ITEMS.map((item) => (
          <div key={item.id}>
            {item.isGroup ? (
              <>
                <button 
                  onClick={() => toggleMenu(item.id)}
                  className={`w-full flex items-center p-3 rounded-xl transition-all ${!isCollapsed ? 'justify-between' : 'justify-center'} text-gray-400 hover:text-white hover:bg-white/5`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={18} className={expandedMenus[item.id] ? 'text-white' : ''}/>
                    {!isCollapsed && <span className={`text-[11px] font-bold uppercase tracking-wider ${expandedMenus[item.id] ? 'text-white' : ''}`}>{item.name}</span>}
                  </div>
                  {!isCollapsed && <ChevronDown size={14} className={`transition-transform duration-300 ${expandedMenus[item.id] ? 'rotate-180 text-white' : ''}`} />}
                </button>
                
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${expandedMenus[item.id] && !isCollapsed ? 'max-h-96 opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
                  <div className="pl-4 border-l border-gray-700 ml-5 py-2 space-y-1">
                    {item.subItems?.map(sub => {
                      const active = isActive(sub.path);
                      return (
                        <button
                          key={sub.id}
                          onClick={() => handleMenuClick(sub.path)}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${active ? 'text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                          style={active ? { background: COLORS.activeMenuBg } : {}}
                        >
                          {active && <span className="w-1 h-4 bg-white rounded-full absolute left-4"></span>}
                          <span className="text-left leading-tight truncate">{sub.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              <button
                onClick={() => handleMenuClick(item.path!)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all mb-4 ${!isCollapsed ? '' : 'justify-center'} ${isActive(item.path!) ? 'text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                style={isActive(item.path!) ? { background: COLORS.activeMenuBg } : {}}
              >
                <item.icon size={18} />
                {!isCollapsed && <span className="text-[11px] font-bold uppercase tracking-wider">{item.name}</span>}
              </button>
            )}
          </div>
        ))}
      </nav>

      {/* User Profile Area */}
      <div className="p-4 border-t border-gray-800/50" style={{ backgroundColor: '#0B111D' }}>
        <div className={`flex items-center gap-3 ${isCollapsed && 'justify-center'}`}>
          <div className="w-10 h-10 rounded-full shrink-0 border-2 border-gray-700 overflow-hidden bg-gray-800">
            <img 
              src={user?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Developer"} 
              alt="Profile" 
              className="w-full h-full object-cover"
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "https://api.dicebear.com/7.x/avataaars/svg?seed=Developer"; }}
            />
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-extrabold text-white truncate tracking-wide">{user?.name || 'User'}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: COLORS.primaryRed }}></span>
                <p className="text-[9px] font-bold uppercase tracking-widest" style={{ color: COLORS.grayBlue }}>Logged in</p>
              </div>
            </div>
          )}
          {!isCollapsed && (
            <button onClick={logout} className="text-gray-500 hover:text-white cursor-pointer transition-colors" title="Logout">
              <LogOut size={16} />
            </button>
          )}
        </div>
        {isCollapsed && (
          <button onClick={logout} className="mt-4 w-full flex justify-center text-gray-500 hover:text-white cursor-pointer transition-colors" title="Logout">
            <LogOut size={16} />
          </button>
        )}
      </div>
    </aside>
  );
}

