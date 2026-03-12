import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Clock, GraduationCap, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: 'Altas comisiones',
    desc: 'Un modelo pensado para que el rendimiento tenga recompensa y puedas aspirar a ingresos atractivos según tu implicación y resultados.',
    icon: TrendingUp
  },
  {
    title: 'Flexibilidad real',
    desc: 'Posibilidad de desarrollar la actividad a media jornada o jornada completa, en función de tu disponibilidad y objetivos.',
    icon: Clock
  },
  {
    title: 'Formación y acompañamiento',
    desc: 'No buscamos experiencia perfecta. Buscamos actitud. Te acompañamos para que aprendas y avances.',
    icon: GraduationCap
  },
  {
    title: 'Proyección',
    desc: 'Una oportunidad para crecer personal y profesionalmente dentro de un entorno dinámico y con recorrido.',
    icon: Briefcase
  }
];

export function OppWhy() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.opp-why-header *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 80%' }
        }
      );

      gsap.fromTo('.opp-why-card', 
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.opp-why-grid', start: 'top 75%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="por-que" className="py-24 lg:py-32 px-6 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">
        
        <div className="opp-why-header text-center max-w-3xl mx-auto mb-16 space-y-6">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight leading-tight">
            Una oportunidad pensada para personas con ganas de más
          </h2>
          <p className="text-lg text-santom-secondaryText text-balance">
            SANTOM apuesta por un modelo comercial directo donde el esfuerzo, la actitud y la constancia pueden abrir una vía real de desarrollo.
          </p>
        </div>

        <div className="opp-why-grid grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feat, i) => (
            <div key={i} className="opp-why-card bg-white rounded-3xl p-8 lg:p-10 border border-santom-border shadow-sm hover:shadow-soft transition-all duration-300 hover:-translate-y-2 hover:scale-[1.03] flex flex-col gap-4">
              <div className="w-14 h-14 rounded-2xl bg-santom-light flex items-center justify-center text-santom-accent mb-2">
                <feat.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold font-inter text-santom-dark">
                {feat.title}
              </h3>
              <p className="text-base text-santom-secondaryText leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
