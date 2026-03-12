import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ProductsIntro() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.prod-intro-text *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.prod-intro-text', start: 'top 80%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-6 bg-santom-light relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full noise-bg opacity-30 pointer-events-none mix-blend-overlay" />
      
      <div className="prod-intro-text relative z-10 max-w-3xl mx-auto text-center space-y-8">
        <h2 className="text-sm md:text-base font-mono font-bold text-santom-blue uppercase tracking-[0.2em]">
          Tecnología sostenible para cada entorno
        </h2>
        
        <p className="text-xl md:text-2xl text-santom-dark font-serif italic leading-relaxed text-balance">
          Desde sistemas de purificación de agua hasta soluciones contra la cal o tecnologías de limpieza ecológica, SANTOM ofrece un catálogo de soluciones diseñadas tanto para hogares como para entornos profesionales.
        </p>
      </div>
    </section>
  );
}
