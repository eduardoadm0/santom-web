import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: '01',
    title: 'Conocemos tu perfil',
    desc: 'Queremos entender tu momento, tu disponibilidad y tus objetivos.'
  },
  {
    num: '02',
    title: 'Te explicamos la oportunidad',
    desc: 'Te mostramos cómo funciona el modelo, qué productos representamos y cómo se desarrolla la actividad.'
  },
  {
    num: '03',
    title: 'Te acompañamos en el arranque',
    desc: 'Recibes orientación para empezar con claridad, seguridad y foco.'
  },
  {
    num: '04',
    title: 'Evolucionas con tu rendimiento',
    desc: 'A medida que avanzas, puedes aumentar dedicación, aprendizaje y capacidad de generar ingresos.'
  }
];

export function OppWorking() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Line drawing animation
      gsap.fromTo('.opp-work-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.opp-work-container',
            start: 'top 60%',
          }
        }
      );

      // Steps reveal
      gsap.fromTo('.opp-work-step',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.opp-work-container',
            start: 'top 60%',
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-[#F8FAFC] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight text-center mb-6">
          Una dinámica ágil, cercana y orientada a resultados
        </h2>

        <div className="opp-work-container relative mt-24">
          {/* Timeline Line (Desktop only) */}
          <div className="hidden lg:block absolute top-[28px] left-[5%] right-[5%] h-[2px] bg-santom-border origin-left">
            <div className="opp-work-line h-full w-full bg-santom-accent origin-left" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative">
            {steps.map((step, i) => (
              <div key={i} className="opp-work-step flex flex-col items-center text-center lg:items-start lg:text-left group relative">
                {/* Node */}
                <div className="w-14 h-14 rounded-full bg-white border-2 border-santom-border flex items-center justify-center text-santom-accent font-mono font-bold text-lg mb-8 relative z-10 transition-colors duration-300 group-hover:border-santom-accent group-hover:bg-santom-light shadow-sm">
                  {step.num}
                </div>
                
                <h3 className="text-xl font-bold font-inter text-santom-dark mb-3 tracking-tight">
                  {step.title}
                </h3>
                
                <p className="text-sm text-santom-secondaryText leading-relaxed max-w-[280px]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
