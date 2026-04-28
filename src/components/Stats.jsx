import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const Stats = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-16 bg-brand-blue relative overflow-hidden" ref={ref}>
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
          
          <div className="py-4">
            <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 flex items-center justify-center">
              + {inView ? <CountUp end={500} duration={2.5} /> : '0'}
            </div>
            <p className="text-brand-light font-medium text-lg">Recrutements réussis</p>
          </div>
          
          <div className="py-4">
            <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 flex items-center justify-center">
              + {inView ? <CountUp end={120} duration={2.5} /> : '0'}
            </div>
            <p className="text-brand-light font-medium text-lg">Entreprises clientes</p>
          </div>
          
          <div className="py-4">
            <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 flex items-center justify-center">
              - {inView ? <CountUp end={65} duration={2.5} /> : '0'} %
            </div>
            <p className="text-brand-light font-medium text-lg">Temps de recrutement</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Stats;
