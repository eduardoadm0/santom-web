import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ProductsEcosystem() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.eco-content *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.eco-content', start: 'top 80%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 lg:py-32 px-6 bg-santom-dark text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-santom-accent/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full noise-bg opacity-30 pointer-events-none mix-blend-overlay" />
      
      <div className="eco-content relative z-10 max-w-4xl mx-auto text-center space-y-10">
        <h2 className="text-3xl md:text-5xl font-serif tracking-tight leading-tight">
          Tecnología desarrollada por RUFUS
        </h2>
        
        <div className="space-y-8 text-lg md:text-xl text-white/80 font-sans leading-relaxed text-balance">
          <p>
            Los sistemas presentados por SANTOM forman parte del ecosistema tecnológico desarrollado por RUFUS, una marca especializada en soluciones sostenibles para tratamiento de agua y bienestar doméstico.
          </p>
          <p>
            Estos equipos combinan innovación, sostenibilidad y eficiencia para mejorar la calidad del agua y optimizar el consumo, tanto en casa como en la empresa.
          </p>
        </div>
      </div>
    </section>
  );
}
