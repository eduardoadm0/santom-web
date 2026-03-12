import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

export function ServiceCTA() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.serv-cta-content *', 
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
      <div className="max-w-6xl mx-auto bg-santom-light rounded-[3rem] overflow-hidden relative shadow-sm border border-santom-border p-10 md:p-20 text-center">
        
        <div className="absolute top-0 right-0 w-full h-full max-w-2xl bg-santom-accent/10 rounded-full blur-[100px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
        
        <div className="serv-cta-content relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl lg:text-5xl font-serif text-santom-dark mb-10 tracking-tight text-balance">
            Cuida tu agua y tu hogar con una revisión profesional
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
            <Button size="lg" className="w-full sm:w-auto text-base" variant="primary" href="#formulario-revision">
              Solicitar revisión gratuita
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-base border-santom-border text-santom-dark hover:bg-white" href="/productos">
              Ver productos
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}
