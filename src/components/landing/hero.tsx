import React from 'react';
import { Button } from '@/components/ui/button';
import { DashboardMockup } from '@/components/ui/dashboard-mockup';
import { PlayCircle, ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-20 pb-24 lg:pt-32 lg:pb-40 overflow-hidden bg-white">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-600 text-xs font-bold uppercase tracking-widest mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              Tecnología de Ingresos Automatizada
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-navy leading-[1.1] mb-8 tracking-tight">
              Llene su agenda, <span className="text-cyan-500 italic">sin mover un dedo.</span>
            </h1>
            
            <p className="text-xl text-navy/60 leading-relaxed mb-10 font-medium">
              DentalFlow AI utiliza Inteligencia Artificial Quirúrgica para reactivar pacientes inactivos, llenar cancelaciones al instante y aumentar la facturación de su clínica automáticamente.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="btn-green-conversion h-14 px-8 text-base font-bold shadow-xl shadow-green-100 group">
                Empieza a llenar tu agenda hoy
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-base font-bold border-slate-200 text-navy hover:bg-slate-50">
                <PlayCircle className="mr-2 h-5 w-5 text-cyan-500" />
                Ver Demo
              </Button>
            </div>
            
            <div className="mt-10 flex items-center gap-6 text-sm text-navy/40 font-medium">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 overflow-hidden">
                    <img src={`https://picsum.photos/seed/${i + 50}/100/100`} alt="User" />
                  </div>
                ))}
              </div>
              <p>+500 dentistas ya escalan sus ingresos</p>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-500/10 via-transparent to-green-500/5 blur-3xl rounded-full" />
            <DashboardMockup />
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[800px] h-[800px] bg-slate-50 rounded-full opacity-50 blur-3xl pointer-events-none" />
    </section>
  );
}
