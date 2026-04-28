import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Nous avons réduit notre temps de recrutement de 70%. Les profils que nous recevons sont enfin qualifiés pour nos besoins.",
      author: "Marie Dubois",
      role: "Responsable RH",
      company: "LogisTrans Europe"
    },
    {
      quote: "Enfin une solution pensée spécifiquement pour la logistique. Le tri automatique des CACES et des permis est un gain de temps inestimable.",
      author: "Laurent Martin",
      role: "Directeur Transport",
      company: "Express Livraisons"
    },
    {
      quote: "L'interface est intuitive et le matching par IA est bluffant. Nous avons recruté 5 magasiniers en moins d'une semaine.",
      author: "Sophie Bernard",
      role: "Directrice Supply Chain",
      company: "StockPro"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-brand-dark relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ce que disent nos clients
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Découvrez comment CoinCarrière transforme le quotidien des recruteurs dans la logistique.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testi, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 rounded-2xl relative"
            >
              <Quote className="absolute top-6 right-6 text-brand-cyan/20" size={48} />
              
              <div className="flex text-yellow-400 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={16} fill="currentColor" />
                ))}
              </div>
              
              <p className="text-slate-300 mb-8 italic relative z-10">
                "{testi.quote}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-600 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${idx+5}`} alt={testi.author} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-white font-bold">{testi.author}</h4>
                  <p className="text-slate-400 text-sm">{testi.role}</p>
                  <p className="text-brand-cyan text-xs font-semibold">{testi.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
