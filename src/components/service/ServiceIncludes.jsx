import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const includes = [
  "Diagnóstico del sistema",
  "Comprobación del estado del equipo",
  "Verificación del funcionamiento del descalcificador",
  "Revisión de sistemas de purificación de agua",
  "Asesoramiento sobre mantenimiento",
  "Recomendaciones para mejorar el rendimiento"
];

export function ServiceIncludes() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.inc-header *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.inc-header', start: 'top 80%' }
        }
      );

      gsap.fromTo('.inc-item', 
        { x: -30, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out',
          scrollTrigger: { trigger: '.inc-list', start: 'top 75%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="incluye" className="py-24 px-6 bg-[#F8FAFC]">
      <div className="max-w-4xl mx-auto">
        
        <div className="inc-header text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight">
            Una revisión completa para tu tranquilidad
          </h2>
        </div>

        <div className="inc-list bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-santom-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {includes.map((item, i) => (
              <div key={i} className="inc-item flex items-start gap-4 p-4 rounded-2xl hover:bg-santom-light/50 transition-colors">
                 <CheckCircle2 size={24} className="text-santom-accent flex-shrink-0 mt-0.5" />
                 <span className="text-base text-santom-dark font-medium leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
