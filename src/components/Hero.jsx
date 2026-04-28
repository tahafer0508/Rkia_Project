import React from 'react';
import { motion } from 'framer-motion';
import { Users, Star, CheckCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-20 overflow-hidden relative">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-brand-light/40 blur-3xl"></div>
        <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-brand-cyan/10 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark leading-tight mb-6">
              Recrutez les meilleurs talents logistiques en un <span className="text-gradient">temps record</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              CoinCarrière aide les entreprises de logistique à publier leurs annonces, analyser les CV et recruter rapidement les bons profils grâce à l'IA.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-brand-blue hover:bg-blue-700 text-white px-8 py-3.5 rounded-lg font-medium transition-all shadow-lg hover:shadow-xl text-lg flex items-center justify-center">
                Demander une démo
              </button>
              <button className="bg-white border-2 border-slate-200 hover:border-brand-blue text-brand-dark px-8 py-3.5 rounded-lg font-medium transition-all shadow-sm hover:shadow-md text-lg flex items-center justify-center">
                Publier une offre
              </button>
            </div>
            
            <div className="mt-8 flex items-center gap-4 text-sm text-slate-500 font-medium">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <p>Rejoint par +120 entreprises de logistique</p>
            </div>
          </motion.div>

          {/* Right Mockup */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:ml-10"
          >
            <div className="glass rounded-2xl p-6 shadow-2xl border border-white/50 bg-white/60 relative z-10">
              
              {/* Dashboard Header */}
              <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-bold text-brand-dark text-lg">Candidats Récents</h3>
                  <p className="text-sm text-slate-500">Chauffeur Poids Lourd (H/F)</p>
                </div>
                <div className="bg-brand-light text-brand-blue px-3 py-1 rounded-full text-xs font-semibold">
                  12 Nouveaux
                </div>
              </div>

              {/* Candidate List */}
              <div className="space-y-4">
                {[
                  { name: 'Thomas Dubois', role: 'Chauffeur SPL', score: 98, match: 'Excellent' },
                  { name: 'Sarah Martin', role: 'Responsable Entrepôt', score: 92, match: 'Très bon' },
                  { name: 'Karim Haddad', role: 'Cariste CACES 3', score: 88, match: 'Bon' },
                ].map((candidate, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${idx+20}`} alt={candidate.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-brand-dark text-sm">{candidate.name}</h4>
                        <p className="text-xs text-slate-500">{candidate.role}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="flex items-center gap-1 text-brand-cyan mb-1">
                        <Star size={12} fill="currentColor" />
                        <span className="text-xs font-bold">{candidate.score}% Score IA</span>
                      </div>
                      <div className="flex items-center gap-1 text-emerald-500">
                        <CheckCircle size={12} />
                        <span className="text-xs font-medium">{candidate.match} matching</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Floating element */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -right-6 -bottom-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-500">
                  <CheckCircle size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Temps gagné</p>
                  <p className="text-sm font-bold text-brand-dark">-65% par recrutement</p>
                </div>
              </motion.div>
              
            </div>
            
            {/* Background shape for mockup */}
            <div className="absolute top-8 -right-8 w-full h-full bg-brand-blue/10 rounded-2xl -z-10 blur-sm"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
