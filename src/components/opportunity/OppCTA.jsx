import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

export function OppCTA() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.opp-cta-content *', 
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
      <div className="max-w-6xl mx-auto bg-gradient-to-br from-[#1D5FA8] to-[#0A1325] rounded-[3rem] overflow-hidden relative shadow-2xl p-10 md:p-20 text-center border border-white/5">
        
        <div className="absolute top-0 right-0 w-full h-full max-w-2xl bg-santom-accent/20 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
        
        <div className="opp-cta-content relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl lg:text-5xl font-sans font-bold text-white mb-6 tracking-tight">
            Da el primer paso hacia una nueva etapa
          </h2>
          
          <p className="text-lg md:text-xl text-white/80 mb-12 text-balance leading-relaxed">
            Si buscas una oportunidad seria, flexible y con potencial de crecimiento, queremos conocerte.
          </p>

          <div className="flex flex-col lg:flex-row items-center justify-center gap-4 w-full mb-12">
            <Button size="lg" className="w-full lg:w-auto bg-santom-accent text-santom-dark hover:bg-white hover:scale-[1.03] text-base" href="#cv-form">
              Enviar currículum
            </Button>
            <Button variant="outline" size="lg" className="w-full lg:w-auto text-base hover:bg-white/10 hover:text-white border-white/20" href="/quienes-somos">
              Hablar con el equipo
            </Button>
            <Button size="lg" className="w-full lg:w-auto bg-white text-santom-dark hover:bg-santom-light hover:scale-[1.03] text-base" href="/productos">
              Ver productos
            </Button>
          </div>

          <div className="pt-8 border-t border-white/10 w-full">
             <p className="text-sm md:text-base font-mono space-x-2 md:space-x-4 text-white/60 tracking-wider">
               <span>Granollers</span>
               <span>·</span>
               <span>Cornellà</span>
               <span>·</span>
               <span>Barcelona</span>
               <span>·</span>
               <span>Tenerife</span>
             </p>
          </div>

        </div>
      </div>
    </section>
  );
}
