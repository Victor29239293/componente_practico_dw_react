import React, { useState } from 'react';
import { Loader2, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [formState, setFormState] = useState('inactivo'); // 'inactivo', 'enviando', 'exito'
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    monto: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('enviando');

    setTimeout(() => {
      setFormState('exito');
    
      setTimeout(() => {
        setFormState('inactivo');
        setFormData({ nombre: '', correo: '', monto: '' });
      }, 4000);
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Solicita tu pre-evaluación
          </h2>
          <p className="text-lg text-slate-400">
            Completa el formulario y descubre cuánto podemos prestarte en segundos.
          </p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 md:p-12 shadow-2xl relative min-h-[400px] flex items-center justify-center">
          
          <form 
            onSubmit={handleSubmit} 
            className={`w-full max-w-lg mx-auto space-y-6 transition-all duration-500 absolute ${formState === 'exito' ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}
          >
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-slate-300 mb-2">
                Nombre Completo
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                disabled={formState === 'enviando'}
                required
                className="w-full px-5 py-3.5 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all disabled:opacity-50"
                placeholder="Ej. Juan Pérez"
              />
            </div>

            <div>
              <label htmlFor="correo" className="block text-sm font-medium text-slate-300 mb-2">
                Correo Electrónico
              </label>
              <input
                type="email"
                id="correo"
                name="correo"
                value={formData.correo}
                onChange={handleChange}
                disabled={formState === 'enviando'}
                required
                className="w-full px-5 py-3.5 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all disabled:opacity-50"
                placeholder="juan@ejemplo.com"
              />
            </div>

            <div>
              <label htmlFor="monto" className="block text-sm font-medium text-slate-300 mb-2">
                Monto Solicitado (USD)
              </label>
              <input
                type="number"
                id="monto"
                name="monto"
                min="500"
                step="100"
                value={formData.monto}
                onChange={handleChange}
                disabled={formState === 'enviando'}
                required
                className="w-full px-5 py-3.5 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all disabled:opacity-50"
                placeholder="Ej. 5000"
              />
            </div>

            <button
              type="submit"
              disabled={formState === 'enviando'}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg shadow-emerald-500/25 flex justify-center items-center gap-2 disabled:opacity-80 disabled:cursor-not-allowed"
            >
              {formState === 'enviando' ? (
                <>
                  <Loader2 className="animate-spin" size={24} />
                  Procesando solicitud...
                </>
              ) : (
                'Solicitar Evaluación'
              )}
            </button>
          </form>

          <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${formState === 'exito' ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 pointer-events-none'}`}>
            <div className="text-center p-8">
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="text-emerald-400 w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">¡Solicitud Recibida!</h3>
              <p className="text-slate-300 max-w-sm mx-auto">
                Hemos pre-aprobado tu perfil. Revisa tu correo electrónico para los siguientes pasos.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
