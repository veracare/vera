import React from 'react';
import { Mic, Calendar, TrendingUp } from 'lucide-react';

const features = [
  {
    title: 'Agente de Voz IA',
    description: 'Nuestra IA llama a pacientes inactivos con una voz humana empática, recordando citas pendientes y agendando nuevas visitas sin que su personal mueva un dedo.',
    icon: Mic,
    highlight: 'Reactivación 24/7'
  },
  {
    title: 'Calendario Autosanable',
    description: '¿Una cancelación de último minuto? La IA detecta el hueco y contacta automáticamente a los pacientes más probables de asistir para llenar la silla en segundos.',
    icon: Calendar,
    highlight: 'Cero Tiempos Muertos'
  },
  {
    title: 'Embudo de Tratamientos',
    description: 'Seguimiento automatizado para presupuestos de alto valor. No deje que los tratamientos costosos se olviden en un cajón. Persuasión basada en datos.',
    icon: TrendingUp,
    highlight: 'ROI Inmediato'
  }
];

export function FeaturesGrid() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 text-center mb-20">
        <h2 className="text-sm font-bold text-cyan-500 uppercase tracking-widest mb-4">La solución inteligente</h2>
        <p className="text-4xl lg:text-5xl font-bold text-navy max-w-3xl mx-auto leading-tight">
          Tres motores potentes diseñados para <span className="text-cyan-500">eliminar las pérdidas.</span>
        </p>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="group p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-xl bg-cyan-50 flex items-center justify-center mb-8 group-hover:bg-cyan-500 transition-colors">
                <feature.icon className="h-8 w-8 text-cyan-500 group-hover:text-white transition-colors" />
              </div>
              <div className="inline-block px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-[10px] font-bold text-navy/40 uppercase tracking-wider mb-4">
                {feature.highlight}
              </div>
              <h3 className="text-2xl font-bold text-navy mb-4">{feature.title}</h3>
              <p className="text-navy/60 leading-relaxed font-medium">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
