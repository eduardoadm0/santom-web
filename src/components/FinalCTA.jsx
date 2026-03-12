import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from './ui/Button';

gsap.registerPlugin(ScrollTrigger);

export function FinalCTA() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.cta-content *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 70%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-6 relative z-10 -mb-32">
      <div className="max-w-6xl mx-auto bg-santom-dark rounded-[3rem] overflow-hidden relative shadow-2xl p-10 md:p-20 text-center border border-white/10">
        
        {/* Glow bg */}
        <div className="absolute inset-0 bg-gradient-to-br from-santom-dark via-[#0d1627] to-[#0a101d]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-3xl bg-santom-accent/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="cta-content relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6 tracking-tight leading-tight">
            Elige cómo quieres empezar con <span className="italic text-santom-accent">SANTOM</span>
          </h2>
          
          <p className="text-lg md:text-xl text-white/70 mb-12 text-balance leading-relaxed">
            Explora productos, compra online o solicita una revisión profesional sin coste.
          </p>

          <div className="flex flex-col lg:flex-row items-center justify-center gap-4 w-full mb-16">
            <Button size="lg" className="w-full lg:w-auto bg-santom-accent text-santom-dark hover:bg-white hover:scale-[1.03] text-base" href="#productos">
              Explorar soluciones
            </Button>
            <Button variant="outline" size="lg" className="w-full lg:w-auto text-base" href="#mediamarkt">
              Comprar en MediaMarkt
            </Button>
            <Button size="lg" className="w-full lg:w-auto bg-white text-santom-dark hover:bg-santom-light hover:scale-[1.03] text-base" href="#revision">
              Solicitar revisión gratuita
            </Button>
          </div>

          <div className="inline-flex items-center justify-center mb-10 border border-santom-accent/20 bg-santom-accent/5 rounded-full px-5 py-2.5 backdrop-blur-sm">
            <span className="text-santom-accent text-sm font-medium flex items-center gap-2 text-balance">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0"><path d="M20 6 9 17l-5-5"/></svg>
              Revisión gratuita de descalcificador + 30 cápsulas Gran Caffè Garibaldi de regalo
            </span>
          </div>

          <p className="text-[11px] font-mono text-white/40 uppercase tracking-[0.2em]">
            Bienestar, tecnología y atención real en una sola marca.
          </p>
        </div>
      </div>
    </section>
  );
}
