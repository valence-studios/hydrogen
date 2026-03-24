import React from 'react';
import { TooltipProvider } from '@/components/ui/tooltip';
import { TopBar } from '@/components/TopBar';
import { Sidebar } from '@/components/Sidebar';
import { InspectorPanel } from '@/components/InspectorPanel';
import { StatusBar } from '@/components/StatusBar';
import { ScoreCanvas } from '@/features/notation/ScoreCanvas';

export function AppShell() {
  return (
    <TooltipProvider delayDuration={400}>
      <div className="h-screen flex flex-col bg-zinc-950 text-zinc-100 overflow-hidden select-none">
        <TopBar />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-hidden flex flex-col">
            <ScoreCanvas />
          </main>
          <InspectorPanel />
        </div>
        <StatusBar />
      </div>
    </TooltipProvider>
  );
}
