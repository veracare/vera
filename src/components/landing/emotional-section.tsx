import React from 'react';
import { ShieldCheck, Zap, Heart } from 'lucide-react';

export function EmotionalSection() {
  return (
    <section className="py-24 lg:py-40 bg-navy relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-10 leading-tight">
            La tranquilidad de saber que su clínica <span className="text-cyan-400">nunca deja de vender.</span>
          </h2>
          <p className="text-xl text-white/60 mb-16 leading-relaxed max-w-2xl mx-auto">
            Recupere el control de su tiempo. Deje que la tecnología se encargue del trabajo repetitivo mientras usted se enfoca en lo que realmente importa: sus pacientes.
          </p>
          
          <div className="grid md:grid-cols-3 gap-10">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="h-6 w-6 text-green-400" />
              </div>
              <h4 className="text-white font-bold text-lg">Alivio Financiero</h4>
              <p className="text-white/40 text-sm">Previsibilidad total en sus ingresos mensuales, sin sorpresas.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="h-6 w-6 text-cyan-400" />
              </div>
              <h4 className="text-white font-bold text-lg">Control Automatizado</h4>
              <p className="text-white/40 text-sm">Su clínica funciona perfectamente, incluso cuando usted no está.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-6 w-6 text-red-400" />
              </div>
              <h4 className="text-white font-bold text-lg">Personal Libre</h4>
              <p className="text-white/40 text-sm">Libere a su recepcionista de las llamadas de ventas manuales.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
