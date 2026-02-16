import React from 'react';

export function SocialProof() {
  return (
    <section className="py-12 bg-slate-50 border-y border-slate-100">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm font-bold text-navy/40 uppercase tracking-[0.2em] mb-10">
          Clínicas de alto rendimiento ya confían en nosotros
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2 font-bold text-xl text-navy">
             <div className="w-8 h-8 rounded-full bg-slate-200" />
             ClinicDente
          </div>
          <div className="flex items-center gap-2 font-bold text-xl text-navy">
             <div className="w-8 h-8 rounded bg-slate-200" />
             SmileCenter
          </div>
          <div className="flex items-center gap-2 font-bold text-xl text-navy">
             <div className="w-8 h-8 rotate-45 bg-slate-200" />
             NovaDent
          </div>
          <div className="flex items-center gap-2 font-bold text-xl text-navy">
             <div className="w-8 h-2 bg-slate-200 rounded-full" />
             OdontoPro
          </div>
          <div className="flex items-center gap-2 font-bold text-xl text-navy">
             <div className="w-2 h-8 bg-slate-200 rounded-full" />
             Vitalis
          </div>
        </div>
      </div>
    </section>
  );
}
