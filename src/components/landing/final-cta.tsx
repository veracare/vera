import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="bg-[#F8FAFC] rounded-[32px] p-12 lg:p-24 text-center border border-slate-100 relative overflow-hidden">
          {/* Accent blurs */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-cyan-500/10 blur-3xl rounded-full" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-green-500/10 blur-3xl rounded-full" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl lg:text-6xl font-bold text-navy mb-8 leading-tight tracking-tight">
              ¿Listo para dejar de perder dinero en citas vacías?
            </h2>
            <p className="text-xl text-navy/60 mb-12 font-medium">
              Únase a cientos de clínicas que ya están usando la IA para maximizar su rentabilidad. Pruébelo gratis por 14 días. Sin tarjeta de crédito.
            </p>
            
            <div className="flex flex-col items-center gap-6">
              <Button size="lg" className="btn-green-conversion h-20 px-12 text-2xl font-black rounded-2xl shadow-2xl shadow-green-200 group hover:scale-105 transition-all">
                INICIAR PRUEBA GRATUITA
                <ArrowRight className="ml-4 h-8 w-8 group-hover:translate-x-2 transition-transform" />
              </Button>
              <p className="text-sm text-navy/30 font-bold uppercase tracking-widest">
                Configuración en menos de 5 minutos
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
