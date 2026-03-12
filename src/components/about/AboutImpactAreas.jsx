import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Droplets, Wrench, BriefcaseBusiness, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function AboutImpactAreas() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.impact-intro *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.impact-intro', start: 'top 80%' }
        }
      );

      gsap.fromTo('.impact-card', 
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.impact-grid', start: 'top 75%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="areas" className="py-24 lg:py-32 px-6 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">
        
        <div className="impact-intro text-center max-w-3xl mx-auto mb-20 space-y-6">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight leading-tight">
            Las tres áreas de impacto
          </h2>
        </div>

        <div className="impact-grid grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Card 1 */}
          <div className="impact-card bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-santom-border hover:shadow-soft transition-shadow flex flex-col">
            <div className="w-14 h-14 rounded-2xl bg-santom-light flex items-center justify-center text-santom-accent mb-8">
              <Droplets size={28} />
            </div>
            <h3 className="text-xl md:text-2xl font-bold font-inter text-santom-dark mb-6">
              Soluciones para el hogar
            </h3>
            <ul className="space-y-4 mb-8 text-sm text-santom-secondaryText">
              {['Tratamiento de agua', 'Descalcificación', 'Limpieza ecológica', 'Descanso', 'Café premium'].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <CheckCircle2 size={18} className="text-santom-accent flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2 */}
          <div className="impact-card bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-santom-border hover:shadow-soft transition-shadow flex flex-col relative overflow-hidden">
            {/* Soft highlight */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-santom-accent/5 rounded-[2.5rem] rounded-bl-full pointer-events-none" />
            
            <div className="w-14 h-14 rounded-2xl bg-santom-blue/10 flex items-center justify-center text-santom-blue mb-8 relative z-10">
              <Wrench size={28} />
            </div>
            <h3 className="text-xl md:text-2xl font-bold font-inter text-santom-dark mb-6 relative z-10">
              Servicio técnico especializado
            </h3>
            <ul className="space-y-4 mb-8 text-sm text-santom-secondaryText relative z-10">
              {['Revisión de descalcificadores', 'Mantenimiento de sistemas de ósmosis', 'Asesoramiento técnico'].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <CheckCircle2 size={18} className="text-santom-accent flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto p-4 bg-santom-light/50 rounded-2xl border border-santom-border relative z-10">
              <p className="text-xs font-medium text-santom-dark leading-relaxed text-center">
                Revisión gratuita con 30 cápsulas de <span className="font-bold text-santom-blue">Gran Caffè Garibaldi</span> de regalo.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="impact-card bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-santom-border hover:shadow-soft transition-shadow flex flex-col">
            <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-santom-dark mb-8">
              <BriefcaseBusiness size={28} />
            </div>
            <h3 className="text-xl md:text-2xl font-bold font-inter text-santom-dark mb-6">
              Oportunidad de colaboración
            </h3>
            <ul className="space-y-4 mb-8 text-sm text-santom-secondaryText">
              {['Modelo de venta directa', 'Altas comisiones', 'Apoyo comercial'].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <CheckCircle2 size={18} className="text-santom-accent flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
