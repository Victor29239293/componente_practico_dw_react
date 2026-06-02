import React from 'react';
import { Clock, Percent, ShieldCheck } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Clock className="w-8 h-8 text-emerald-500" />,
      title: "Aprobación Inmediata",
      description: "Recibe una respuesta en minutos. Nuestro sistema automatizado evalúa tu perfil rápidamente para que no pierdas tiempo."
    },
    {
      icon: <Percent className="w-8 h-8 text-teal-500" />,
      title: "Tasas Competitivas",
      description: "Ofrecemos las tasas de interés más justas del mercado, adaptadas a tu historial y capacidad de pago."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-emerald-600" />,
      title: "100% Seguro",
      description: "Tu información está protegida con encriptación de nivel bancario. Operamos bajo las regulaciones financieras vigentes."
    }
  ];

  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            ¿Por qué elegir <span className="text-emerald-600">CréditoFácil</span>?
          </h2>
          <p className="text-lg text-slate-600">
            Diseñamos nuestros préstamos pensando en tu comodidad, combinando tecnología de punta con condiciones transparentes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-slate-50 border border-slate-100 rounded-3xl p-8 hover:-translate-y-2 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
