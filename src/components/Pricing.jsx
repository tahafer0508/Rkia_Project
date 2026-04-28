import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      target: "Pour PME logistique",
      price: "199€",
      period: "/mois",
      features: [
        "Jusqu'à 5 offres d'emploi",
        "Réception centralisée des CV",
        "Tri basique par mots-clés",
        "Support email"
      ],
      isPopular: false
    },
    {
      name: "Pro",
      target: "Pour entreprises en croissance",
      price: "499€",
      period: "/mois",
      features: [
        "Offres d'emploi illimitées",
        "Matching intelligent par IA",
        "Classement automatique",
        "Dashboard RH complet",
        "Support prioritaire"
      ],
      isPopular: true
    },
    {
      name: "Enterprise",
      target: "Pour grands groupes",
      price: "Sur mesure",
      period: "",
      features: [
        "Tout du plan Pro",
        "Intégration API & ATS",
        "Marque employeur personnalisée",
        "Gestion multi-sites",
        "Account Manager dédié"
      ],
      isPopular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">
            Des tarifs adaptés à votre volume
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Choisissez le plan qui correspond à la taille de votre flotte et à vos besoins de recrutement.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center">
          {plans.map((plan, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`rounded-2xl p-8 relative ${
                plan.isPopular 
                  ? 'bg-brand-dark text-white shadow-2xl ring-4 ring-brand-blue/30 transform lg:-translate-y-4' 
                  : 'bg-white text-brand-dark border border-slate-200 shadow-sm'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-brand-cyan to-brand-blue text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  Plus populaire
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className={`text-2xl font-bold mb-1 ${plan.isPopular ? 'text-white' : 'text-brand-dark'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.isPopular ? 'text-slate-400' : 'text-slate-500'}`}>
                  {plan.target}
                </p>
                <div className="flex items-end justify-center gap-1">
                  <span className={`text-4xl font-extrabold ${plan.isPopular ? 'text-white' : 'text-brand-dark'}`}>
                    {plan.price}
                  </span>
                  <span className={`font-medium mb-1 ${plan.isPopular ? 'text-slate-400' : 'text-slate-500'}`}>
                    {plan.period}
                  </span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3">
                    <Check size={18} className={plan.isPopular ? "text-brand-cyan" : "text-brand-blue"} />
                    <span className={plan.isPopular ? "text-slate-300" : "text-slate-600"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 px-6 rounded-lg font-bold transition-all ${
                plan.isPopular
                  ? 'bg-brand-blue hover:bg-blue-600 text-white shadow-lg'
                  : 'bg-brand-light hover:bg-blue-100 text-brand-blue'
              }`}>
                {plan.name === 'Enterprise' ? 'Nous contacter' : 'Commencer gratuitement'}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
