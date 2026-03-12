import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    title: 'Escuchamos tu necesidad',
    desc: 'Entendemos si buscas mejorar tu agua, reducir la cal, limpiar con menos químicos, descansar mejor o explorar una oportunidad.'
  },
  {
    title: 'Te orientamos hacia la solución adecuada',
    desc: 'Te mostramos el producto, servicio o vía de colaboración que mejor encaja contigo.'
  },
  {
    title: 'Te acompañamos con soporte real',
    desc: 'Instalación, explicación, seguimiento y servicio técnico cuando lo necesitas.'
  },
  {
    title: 'Construimos relación, no solo una venta',
    desc: 'Queremos que tu experiencia con SANTOM siga funcionando bien con el tiempo.'
  }
];

export function Process() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.process-intro *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.process-intro', start: 'top 80%' }
        }
      );

      // Timeline animation desktop
      gsap.fromTo('.timeline-line',
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1, duration: 1.5, ease: 'power2.inOut',
          scrollTrigger: { trigger: '.timeline-container', start: 'top 70%' }
        }
      );

      gsap.fromTo('.timeline-node',
        { scale: 0, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.5, stagger: 0.2, ease: 'back.out(1.5)',
          scrollTrigger: { trigger: '.timeline-container', start: 'top 70%' }
        }
      );

      gsap.fromTo('.timeline-content',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, stagger: 0.2, ease: 'power3.out', delay: 0.2,
          scrollTrigger: { trigger: '.timeline-container', start: 'top 70%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="proceso" className="py-24 lg:py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="process-intro text-center mb-24 space-y-4">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight">
            Así trabaja SANTOM contigo
          </h2>
        </div>

        <div className="timeline-container relative max-w-6xl mx-auto pt-10">
          {/* Horizontal Line (Desktop) */}
          <div className="hidden md:block absolute top-[28px] left-0 w-full h-[2px] bg-santom-light rounded-full overflow-hidden">
            <div className="timeline-line w-full h-full bg-santom-accent"></div>
          </div>

          <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-4">
            {steps.map((step, i) => (
              <div key={i} className="relative flex md:flex-col items-start md:items-center w-full md:w-1/4">
                {/* Vertical Line (Mobile) */}
                {i !== steps.length - 1 && (
                  <div className="md:hidden absolute top-14 left-[28px] w-[2px] h-[calc(100%+2.5rem)] bg-santom-light z-0 overflow-hidden">
                    <div className="w-full h-full bg-santom-accent"></div>
                  </div>
                )}
                
                <div className="timeline-node relative z-10 w-14 h-14 rounded-full bg-white border-[3px] border-santom-blue flex items-center justify-center flex-shrink-0 shadow-soft mb-6 md:mb-8 mx-0 md:mx-auto">
                  <div className="w-10 h-10 rounded-full bg-santom-light flex items-center justify-center">
                    <span className="font-mono font-bold text-santom-accent text-sm">0{i + 1}</span>
                  </div>
                </div>

                <div className="timeline-content ml-6 md:ml-0 md:text-center mt-1 md:mt-0 pb-10 md:pb-0 md:px-4">
                  <h3 className="text-lg font-bold font-inter text-santom-dark mb-3 leading-snug min-h-[50px] md:flex md:items-center md:justify-center">
                    {step.title}
                  </h3>
                  <p className="text-sm text-santom-secondaryText leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
