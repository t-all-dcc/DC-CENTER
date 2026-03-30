import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import SecurityGuard from './SecurityGuard';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../constants/theme';

export default function Layout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { user } = useAuth();

  return (
    <SecurityGuard>
      <div className="flex h-screen w-full font-sans overflow-hidden" style={{ backgroundColor: COLORS.bgMain, color: COLORS.textDark }}>
        <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
        <main className="flex-1 flex flex-col min-w-0 relative">
          <Header />
          <div className="flex-1 overflow-y-auto px-8 custom-scrollbar">
            <div className="max-w-7xl mx-auto min-h-full flex flex-col pt-6">
              <div className="flex-1">
                <Outlet />
              </div>
              <footer className="mt-8 pb-6 text-center">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] mb-1" style={{ color: COLORS.lightSlate }}>
                  DOCUMENT CENTER SYSTEM • DRIVING EXCELLENCE
                </p>
                <p className="text-[9px] font-bold tracking-wider font-mono" style={{ color: COLORS.grayBlue }}>
                  System by <span style={{ color: COLORS.primaryRed }}>T All Intelligence</span> | 📞 082-5695654 | 📧 {user?.email || 'tallintelligence.dcc@gmail.com'}
                </p>
              </footer>
            </div>
          </div>
        </main>
      </div>
    </SecurityGuard>
  );
}
