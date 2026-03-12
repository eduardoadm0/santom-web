import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

export function ProductsCTA() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.prod-cta-content *', 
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
      <div className="max-w-6xl mx-auto bg-gradient-to-br from-[#1b518c] to-[#0A1325] rounded-[3rem] overflow-hidden relative shadow-2xl p-10 md:p-20 text-center border border-white/10">
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-3xl bg-santom-accent/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="prod-cta-content relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl lg:text-5xl font-sans font-bold text-white mb-12 tracking-tight leading-tight">
            Descubre la solución adecuada para tu hogar o negocio
          </h2>

          <div className="flex flex-col lg:flex-row items-center justify-center gap-4 w-full mb-8">
            <Button size="lg" className="w-full lg:w-auto bg-santom-accent text-santom-dark hover:bg-white hover:scale-[1.03] text-base" href="https://rufus.es">
              Explorar en Rufus
            </Button>
            <Button variant="outline" size="lg" className="w-full lg:w-auto text-base hover:bg-white/10 hover:text-white border-white/20" href="#mediamarkt">
              Comprar en MediaMarkt
            </Button>
            <Button size="lg" className="w-full lg:w-auto bg-white text-santom-dark hover:bg-santom-light hover:scale-[1.03] text-base" href="/#revision">
              Solicitar asesoramiento
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}
