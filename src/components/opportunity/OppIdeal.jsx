import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, XCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const pros = [
  "quieres empezar a trabajar y aprender rápido",
  "buscas una oportunidad con comisiones",
  "te motiva tratar con personas",
  "quieres crecer profesionalmente",
  "te interesa una media jornada o una jornada completa",
  "quieres formar parte de un proyecto con producto, servicio y recorrido"
];

const cons = [
  "buscas una oportunidad sin implicación",
  "no te interesa aprender",
  "quieres resultados sin constancia",
  "no disfrutas del trato con personas"
];

export function OppIdeal() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.opp-ideal-col', 
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 75%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-6 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* Ideal Box */}
        <div className="opp-ideal-col flex-1 bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-santom-accent/30 hover:shadow-soft transition-all duration-300 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-santom-accent/10 rounded-full blur-[40px] translate-x-1/2 -translate-y-1/2" />
          
          <h3 className="text-2xl md:text-3xl font-serif text-santom-dark mb-10 tracking-tight relative z-10">
            Esta oportunidad puede encajar contigo si...
          </h3>

          <ul className="space-y-6 relative z-10">
            {pros.map((item, i) => (
              <li key={i} className="flex gap-4 items-start">
                <CheckCircle2 className="text-santom-accent flex-shrink-0 mt-0.5" size={24} />
                <span className="text-santom-dark font-medium leading-relaxed pt-0.5">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Not Ideal Box */}
        <div className="opp-ideal-col flex-1 bg-gray-50 rounded-[2.5rem] p-8 md:p-12 border border-gray-200 hover:shadow-sm transition-all duration-300 relative overflow-hidden">
          <h3 className="text-2xl md:text-3xl font-serif text-gray-500 mb-10 tracking-tight relative z-10">
            No es para ti si...
          </h3>

          <ul className="space-y-6 relative z-10 opacity-70">
            {cons.map((item, i) => (
              <li key={i} className="flex gap-4 items-start">
                <XCircle className="text-gray-400 flex-shrink-0 mt-0.5" size={24} />
                <span className="text-gray-600 font-medium leading-relaxed pt-0.5">{item}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
