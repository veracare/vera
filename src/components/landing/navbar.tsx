import React from 'react';
import { Button } from '@/components/ui/button';
import { Activity } from 'lucide-react';
import Link from 'next/link';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-cyan-500 p-1.5 rounded-lg shadow-sm group-hover:shadow-cyan-200 transition-all">
            <Activity className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-navy">
            DentalFlow <span className="text-cyan-500">AI</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          <Link href="#features" className="text-sm font-medium text-navy/70 hover:text-navy transition-colors">
            Características
          </Link>
          <Link href="#pricing" className="text-sm font-medium text-navy/70 hover:text-navy transition-colors">
            Precios
          </Link>
          <Link href="#about" className="text-sm font-medium text-navy/70 hover:text-navy transition-colors">
            Sobre nosotros
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" className="text-sm font-medium text-navy hidden sm:flex">
            Iniciar Sesión
          </Button>
          <Button className="btn-green-conversion px-6 font-semibold shadow-lg shadow-green-200/50">
            Probar Gratis
          </Button>
        </div>
      </div>
    </nav>
  );
}
