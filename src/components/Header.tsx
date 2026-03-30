import React, { useState, useEffect } from 'react';
import { Clock, Bell } from 'lucide-react';
import { COLORS } from '../constants/theme';

export default function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-24 px-8 flex items-center justify-between z-10 sticky top-0 bg-white/40 backdrop-blur-xl border-b border-white/60">
      {/* Slogan */}
      <div className="flex items-center gap-4 animate-[fadeIn_0.5s_ease-out]">
        <div className="hidden sm:flex flex-col">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="w-8 h-[2px] rounded-full" style={{ backgroundColor: COLORS.primaryRed }}></span>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.3em]" style={{ color: COLORS.lightSlate }}>
              Centralized Knowledge Hub
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight" style={{ color: COLORS.textDark }}>
            Empowering <span style={{ color: COLORS.primaryRed }}>Quality</span> & Standards.
          </h2>
        </div>
      </div>

      {/* Right Header Actions */}
      <div className="flex items-center gap-3">
        <div className="bg-white rounded-full flex items-center shadow-sm border border-white p-1">
          <div className="px-4 text-right">
            <p className="text-[9px] font-extrabold uppercase tracking-widest" style={{ color: COLORS.primaryRed }}>{time.toLocaleDateString('en-GB', { weekday: 'long' })}</p>
            <p className="text-[10px] font-bold" style={{ color: COLORS.slate }}>{time.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
          </div>
          <div className="text-white px-4 py-2 rounded-full text-xs font-bold font-mono tracking-widest flex items-center gap-2" style={{ backgroundColor: COLORS.darkRed }}>
            <Clock size={12}/> {time.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
        <button className="w-10 h-10 rounded-full bg-white border border-white text-gray-500 hover:text-[#C81E1E] shadow-sm flex items-center justify-center relative transition-colors">
          <Bell size={18} />
          <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS.primaryRed }}></span>
        </button>
      </div>
    </header>
  );
}
