import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AboutDifferentiation() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.diff-intro *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.diff-intro', start: 'top 80%' }
        }
      );

      gsap.fromTo('.diff-col', 
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.diff-grid', start: 'top 75%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 lg:py-32 px-6 bg-santom-dark text-white relative overflow-hidden">
      {/* Glow bg */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-santom-accent/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="diff-intro text-center max-w-3xl mx-auto mb-20 space-y-6">
          <h2 className="text-3xl md:text-5xl font-serif tracking-tight leading-tight">
            Mucho más que una empresa de productos
          </h2>
          <p className="text-lg text-white/70 text-balance">
            SANTOM combina producto, servicio y oportunidad dentro de una misma propuesta.
          </p>
        </div>

        <div className="diff-grid grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="diff-col space-y-4 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <h3 className="text-xl font-bold font-inter text-santom-light">Productos útiles</h3>
            <p className="text-sm text-white/60 leading-relaxed">
              tecnología pensada para el hogar
            </p>
          </div>

          <div className="diff-col space-y-4 p-8 rounded-3xl bg-santom-accent/10 border border-santom-accent/20 backdrop-blur-sm relative">
            <div className="absolute top-0 left-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-santom-accent to-transparent -translate-x-1/2"></div>
            <h3 className="text-xl font-bold font-inter text-santom-accent">Servicio técnico</h3>
            <p className="text-sm text-white/60 leading-relaxed">
              revisión y mantenimiento profesional
            </p>
          </div>

          <div className="diff-col space-y-4 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <h3 className="text-xl font-bold font-inter text-santom-light">Oportunidad profesional</h3>
            <p className="text-sm text-white/60 leading-relaxed">
              una vía de ingresos basada en recomendación
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
