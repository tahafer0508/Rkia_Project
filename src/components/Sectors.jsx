import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Package, Warehouse, Map, Globe, Boxes, MapPin } from 'lucide-react';

const Sectors = () => {
  const sectors = [
    { name: "Transport routier", icon: <Truck size={20} /> },
    { name: "Supply Chain", icon: <Package size={20} /> },
    { name: "Entrepôts", icon: <Warehouse size={20} /> },
    { name: "Livraison", icon: <MapPin size={20} /> },
    { name: "Import / Export", icon: <Globe size={20} /> },
    { name: "Gestion des stocks", icon: <Boxes size={20} /> },
    { name: "Distribution", icon: <Map size={20} /> }
  ];

  return (
    <section id="sectors" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mb-4">
            Une expertise pour chaque métier de la logistique
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {sectors.map((sector, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -5, scale: 1.05 }}
              className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-6 py-3 rounded-full text-slate-700 font-medium hover:bg-brand-light hover:text-brand-blue hover:border-brand-blue/30 cursor-pointer shadow-sm transition-colors"
            >
              <span className="text-brand-cyan">{sector.icon}</span>
              {sector.name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sectors;
