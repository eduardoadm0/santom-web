import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Clock, Settings, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  { name: 'Mejora la calidad del agua', icon: DropletsIcon },
  { name: 'Prolonga la vida útil del equipo', icon: Clock },
  { name: 'Previene averías costosas', icon: ShieldCheck },
  { name: 'Optimiza el rendimiento del sistema', icon: Zap },
  { name: 'Evita acumulaciones de cal internas', icon: Settings }
];

function DropletsIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7 2.99 7 2.99s-2.29 6.07-3.29 7.07C2.57 11.02 2 12.12 2 13.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M16 21c2.76 0 5-2.24 5-5s-5-9-5-9-5 6.24-5 9 2.24 5 5 5z"/>
    </svg>
  );
}

export function ServiceBenefits() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.ben-header *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.ben-header', start: 'top 80%' }
        }
      );

      gsap.fromTo('.ben-item', 
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.ben-grid', start: 'top 75%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-6 bg-white relative">
      <div className="max-w-4xl mx-auto">
        <div className="ben-header text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight leading-tight">
            Por qué es importante revisar tu sistema
          </h2>
        </div>

        <div className="ben-grid grid grid-cols-1 md:grid-cols-2 gap-4">
          {benefits.map((ben, i) => (
             <div key={i} className={`ben-item flex items-center gap-4 bg-santom-light/30 border border-santom-border rounded-2xl p-6 ${i === benefits.length - 1 ? 'md:col-span-2 md:justify-center' : ''}`}>
               <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-santom-accent flex-shrink-0">
                 <ben.icon size={24} />
               </div>
               <span className="text-lg text-santom-dark font-medium capitalize-first">
                 {ben.name}
               </span>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
}
