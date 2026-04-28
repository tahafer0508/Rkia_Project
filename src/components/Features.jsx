import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Inbox, Brain, BarChart3, LayoutDashboard, TrendingUp } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <FileText className="text-brand-blue" size={24} />,
      title: "Publication rapide d'annonces",
      description: "Diffusez vos offres sur de multiples canaux en quelques clics."
    },
    {
      icon: <Inbox className="text-brand-cyan" size={24} />,
      title: "Réception centralisée des CV",
      description: "Fini les boîtes mail saturées. Retrouvez tous vos candidats au même endroit."
    },
    {
      icon: <Brain className="text-purple-500" size={24} />,
      title: "Tri intelligent des candidatures",
      description: "Notre IA analyse et met en avant les profils les plus pertinents."
    },
    {
      icon: <BarChart3 className="text-emerald-500" size={24} />,
      title: "Classement automatique",
      description: "Les candidats sont classés selon leur adéquation avec vos critères."
    },
    {
      icon: <LayoutDashboard className="text-orange-500" size={24} />,
      title: "Dashboard RH moderne",
      description: "Une interface intuitive pour suivre l'avancement de vos recrutements."
    },
    {
      icon: <TrendingUp className="text-pink-500" size={24} />,
      title: "Statistiques de recrutement",
      description: "Analysez vos performances et optimisez vos processus avec nos rapports."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="features" className="py-20 bg-brand-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">
            Tout ce dont vous avez besoin pour recruter
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Une suite complète d'outils pensés spécifiquement pour les enjeux des ressources humaines dans le secteur logistique.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-brand-light transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
