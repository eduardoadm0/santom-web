import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AboutVision() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.vis-content *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.vis-content', start: 'top 80%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 lg:py-32 px-6 bg-santom-light relative overflow-hidden">
      {/* Soft noise and shapes */}
      <div className="absolute top-0 left-0 w-full h-full noise-bg opacity-30 pointer-events-none mix-blend-overlay" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/40 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-santom-accent/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="vis-content relative z-10 max-w-4xl mx-auto text-center space-y-10">
        <h2 className="text-sm md:text-base font-mono font-bold text-santom-blue uppercase tracking-[0.2em]">
          Nuestra visión
        </h2>
        
        <div className="space-y-8 text-xl md:text-3xl text-santom-dark font-serif italic leading-relaxed text-balance">
          <p>
            Creemos que la tecnología doméstica debe ser útil, sostenible y fácil de integrar en la vida diaria.
          </p>
          <p>
            Por eso trabajamos para acercar soluciones que mejoran el agua, el descanso, la limpieza y el bienestar del hogar.
          </p>
          <p className="font-sans not-italic text-lg md:text-xl font-medium text-santom-secondaryText pt-4">
            Nuestro objetivo no es vender más productos, sino ayudar a crear hogares más saludables, eficientes y cómodos.
          </p>
        </div>
      </div>
    </section>
  );
}
