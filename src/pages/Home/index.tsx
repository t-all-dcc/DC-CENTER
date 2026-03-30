import React from 'react';
import { Greeting } from './components/Greeting';
import { HeroBanner } from './components/HeroBanner';
import { KpiCards } from './components/KpiCards';
import { AlertBanner } from './components/AlertBanner';
import { NewDocuments } from './components/NewDocuments';
import { RecentApprovals } from './components/RecentApprovals';
import { QuickAccess } from './components/QuickAccess';

export default function Home() {
  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out] pb-10">
      <Greeting />
      <HeroBanner />
      <KpiCards />
      <AlertBanner />
      <NewDocuments />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <RecentApprovals />
         <QuickAccess />
      </div>
    </div>
  );
}
