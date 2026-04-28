import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-brand-dark py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2">
            <div className="relative w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 12C18 15.3137 15.3137 18 12 18C8.68629 18 6 15.3137 6 12C6 8.68629 8.68629 6 12 6" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round"/>
                <path d="M12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3" stroke="#dbeafe" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="text-white font-bold tracking-wide">CoinCarrière</span>
          </div>

          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Mentions légales</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Confidentialité</a>
            <a href="#contact" className="text-slate-400 hover:text-white transition-colors text-sm">Contact</a>
            <a href="#" className="text-slate-400 hover:text-brand-blue transition-colors text-sm flex items-center gap-1">
              LinkedIn
            </a>
          </div>

          <div className="text-slate-500 text-sm">
            CoinCarrière © 2026. Tous droits réservés.
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
