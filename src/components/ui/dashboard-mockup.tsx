import React from 'react';

export function DashboardMockup() {
  return (
    <div className="relative w-full aspect-[4/3] bg-white rounded-lg shadow-2xl border border-slate-200 overflow-hidden group">
      {/* Sidebar Mock */}
      <div className="absolute left-0 top-0 bottom-0 w-16 md:w-20 bg-slate-50 border-r border-slate-100 flex flex-col items-center py-6 gap-6">
        <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center">
          <div className="w-4 h-4 rounded-sm bg-cyan-500" />
        </div>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="w-6 h-2 rounded-full bg-slate-200" />
        ))}
      </div>
      
      {/* Top Bar Mock */}
      <div className="absolute left-16 md:left-20 right-0 top-0 h-12 border-b border-slate-100 flex items-center px-4 justify-between">
        <div className="w-32 h-3 rounded-full bg-slate-100" />
        <div className="flex gap-2">
          <div className="w-6 h-6 rounded-full bg-slate-100" />
          <div className="w-12 h-6 rounded-md bg-green-500/10" />
        </div>
      </div>

      {/* Main Content Mock */}
      <div className="absolute left-16 md:left-20 top-12 right-0 bottom-0 p-6 grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="h-40 rounded-xl bg-slate-50 border border-slate-100 p-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 to-transparent" />
            <div className="w-2/3 h-4 bg-slate-200 rounded-full mb-4" />
            <div className="flex gap-2">
              <div className="w-1/3 h-20 bg-white rounded-lg border border-slate-100 shadow-sm" />
              <div className="w-1/3 h-20 bg-white rounded-lg border border-slate-100 shadow-sm" />
              <div className="w-1/3 h-20 bg-white rounded-lg border border-slate-100 shadow-sm" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="h-32 rounded-xl border border-slate-100 bg-white shadow-sm p-4">
               <div className="w-12 h-2 bg-green-500/20 rounded-full mb-2" />
               <div className="w-full h-1 bg-slate-100 rounded-full my-4" />
               <div className="w-full h-1 bg-slate-100 rounded-full" />
            </div>
            <div className="h-32 rounded-xl border border-slate-100 bg-white shadow-sm p-4">
               <div className="w-12 h-2 bg-cyan-500/20 rounded-full mb-2" />
               <div className="w-full h-1 bg-slate-100 rounded-full my-4" />
               <div className="w-full h-1 bg-slate-100 rounded-full" />
            </div>
          </div>
        </div>
        <div className="col-span-1 border-l border-slate-100 pl-6 space-y-4">
          <div className="w-full h-6 rounded-full bg-slate-50" />
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-100 shrink-0" />
              <div className="space-y-2 w-full">
                <div className="w-2/3 h-2 rounded-full bg-slate-100" />
                <div className="w-1/3 h-1.5 rounded-full bg-slate-50" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating AI Notification */}
      <div className="absolute bottom-6 right-6 w-56 p-4 bg-navy rounded-xl shadow-xl animate-bounce-slow">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] text-white/60 font-medium uppercase tracking-wider">IA Activa</span>
        </div>
        <p className="text-white text-xs leading-relaxed">
          Slot de las 14:30 llenado con el paciente <span className="text-cyan-400">Juan Pérez</span>.
        </p>
      </div>
    </div>
  );
}
