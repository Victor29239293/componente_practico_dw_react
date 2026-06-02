import React from 'react';
import { ChevronRight, ArrowUpRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">

      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-teal-100 blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-emerald-100 blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
        
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold mb-6 shadow-sm border border-emerald-200">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
              Aprobación en 24 horas
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
              Tu futuro financiero,{' '}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                respaldado hoy.
              </span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Obtén el crédito que necesitas con procesos ágiles, tasas competitivas y la seguridad que mereces. Sin papeleos interminables, directo a tu cuenta.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-8 py-3.5 rounded-full transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 flex items-center justify-center gap-2 group">
                Solicitar ahora
                <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold px-8 py-3.5 rounded-full transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2">
                Simular crédito
              </button>
            </div>
          </div>


          <div className="w-full lg:w-1/2 hidden md:block">
            <div className="relative mx-auto w-[340px] h-[680px] bg-slate-900 rounded-[3rem] p-4 shadow-2xl shadow-emerald-500/20 border-[8px] border-slate-800 flex flex-col overflow-hidden">
               <div className="w-32 h-6 bg-slate-800 rounded-b-2xl mx-auto absolute top-0 left-1/2 -translate-x-1/2"></div>
              

              <div className="flex-grow bg-slate-50 rounded-[2rem] overflow-hidden flex flex-col relative">
               
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-white pb-12 rounded-b-3xl">
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-semibold text-emerald-50">CréditoFácil</span>
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                      <span className="text-sm font-bold">VC</span>
                    </div>
                  </div>
                  <p className="text-emerald-100 text-sm mb-1">Monto Disponible</p>
                  <h3 className="text-4xl font-bold">$ 25,000.00</h3>
                </div>

                 <div className="px-5 -mt-6 relative z-10 flex-grow">
                  <div className="bg-white rounded-2xl p-4 shadow-lg shadow-slate-200 mb-6 flex justify-between items-center">
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Próximo pago</p>
                      <p className="text-sm font-bold text-slate-900">15 Oct 2026</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500 font-medium">Monto</p>
                      <p className="text-sm font-bold text-emerald-600">$ 450.00</p>
                    </div>
                  </div>

                  <div className="mb-2 flex justify-between items-end">
                    <h4 className="text-sm font-bold text-slate-800">Transacciones Recientes</h4>
                    <span className="text-xs text-emerald-600 font-medium">Ver todas</span>
                  </div>

                  <div className="space-y-3 overflow-y-auto pb-4">
                    {[
                      { title: 'Desembolso Inicial', date: '01 Oct 2026', amount: '+$25,000.00', pos: true },
                      { title: 'Pago en Tienda', date: '05 Oct 2026', amount: '-$1,250.00', pos: false },
                      { title: 'Transferencia', date: '08 Oct 2026', amount: '-$400.00', pos: false },
                    ].map((tx, i) => (
                      <div key={i} className="bg-white p-3 rounded-xl flex justify-between items-center shadow-sm border border-slate-100">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.pos ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
                            <ArrowUpRight size={18} className={tx.pos ? '' : 'rotate-180'} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-800">{tx.title}</p>
                            <p className="text-xs text-slate-500">{tx.date}</p>
                          </div>
                        </div>
                        <span className={`text-sm font-bold ${tx.pos ? 'text-emerald-600' : 'text-slate-700'}`}>
                          {tx.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

 
                <div className="absolute bottom-0 w-full bg-white border-t border-slate-100 px-6 py-4 flex justify-between items-center rounded-b-[2rem]">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center"><ChevronRight size={20} className="rotate-90"/></div>
                  <div className="w-10 h-10 rounded-full text-slate-400 flex items-center justify-center"><ChevronRight size={20} /></div>
                  <div className="w-10 h-10 rounded-full text-slate-400 flex items-center justify-center"><ChevronRight size={20} /></div>
                </div>
              </div>
            </div>
 
            <div className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[600px] bg-emerald-500/20 blur-[100px] rounded-full -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
