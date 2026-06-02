import React from 'react';
import { Banknote, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-gradient-to-tr from-emerald-500 to-teal-400 p-2 rounded-xl text-white">
                <Banknote size={24} strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-bold text-white">
                CréditoFácil
              </span>
            </div>
            <p className="text-slate-400 max-w-sm mb-6">
              Revolucionando el acceso al crédito con tecnología financiera de punta. Rápido, seguro y sin complicaciones.
            </p>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Globe size={16} />
              <span>Disponible en toda Latinoamérica</span>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6">Producto</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">Préstamos Personales</a></li>
              <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">Simulador</a></li>
              <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">Tasas y Tarifas</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">Términos de Servicio</a></li>
              <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">Política de Privacidad</a></li>
              <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">Seguridad</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} CréditoFácil. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-emerald-400 transition-colors">Soporte</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Contacto</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
