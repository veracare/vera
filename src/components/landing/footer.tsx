import React from 'react';
import { Activity } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-cyan-500 p-1.5 rounded-lg">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-navy">
                DentalFlow <span className="text-cyan-500">AI</span>
              </span>
            </Link>
            <p className="text-navy/60 max-w-sm font-medium leading-relaxed">
              El motor de ingresos automatizado número uno para clínicas dentales modernas. Liderando el futuro de la gestión odontológica con IA quirúrgica.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-navy mb-6">Producto</h4>
            <ul className="space-y-4 text-sm font-medium text-navy/60">
              <li><Link href="#" className="hover:text-cyan-500 transition-colors">Características</Link></li>
              <li><Link href="#" className="hover:text-cyan-500 transition-colors">Precios</Link></li>
              <li><Link href="#" className="hover:text-cyan-500 transition-colors">Seguridad</Link></li>
              <li><Link href="#" className="hover:text-cyan-500 transition-colors">API</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-navy mb-6">Compañía</h4>
            <ul className="space-y-4 text-sm font-medium text-navy/60">
              <li><Link href="#" className="hover:text-cyan-500 transition-colors">Sobre nosotros</Link></li>
              <li><Link href="#" className="hover:text-cyan-500 transition-colors">Blog</Link></li>
              <li><Link href="#" className="hover:text-cyan-500 transition-colors">Contacto</Link></li>
              <li><Link href="#" className="hover:text-cyan-500 transition-colors">Legal</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-slate-100 gap-4">
          <p className="text-sm font-medium text-navy/30">
            © {new Date().getFullYear()} DentalFlow AI. Todos los derechos reservados.
          </p>
          <div className="flex gap-8 text-sm font-medium text-navy/30">
            <Link href="#" className="hover:text-navy transition-colors">Privacidad</Link>
            <Link href="#" className="hover:text-navy transition-colors">Términos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
