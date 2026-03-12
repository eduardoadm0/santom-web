import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

export function OppHero() {
  const container = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      gsap.set('.opp-hero-el', { y: 30, opacity: 0 });

      tl.to('.opp-hero-el', {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.2
      });

      // Parallax text and bg on scroll
      gsap.to('.opp-hero-bg', {
        y: '15%',
        ease: 'none',
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }, container);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative h-[90vh] min-h-[600px] w-full overflow-hidden flex items-center justify-center pt-20">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div 
          className="opp-hero-bg absolute inset-[-10%] bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=2000")' }}
        />
        <div className="absolute inset-0 bg-santom-blue/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-santom-dark/80 via-santom-dark/30 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center flex flex-col items-center space-y-8">
        
        <h1 className="opp-hero-el text-4xl md:text-6xl font-sans font-bold tracking-tight text-white leading-[1.1]">
          Convierte tu ambición en una oportunidad real <span className="block mt-2 font-serif italic text-santom-accent">crecer.</span>
        </h1>

        <p className="opp-hero-el text-lg md:text-xl text-white/90 font-sans leading-relaxed text-balance max-w-3xl mx-auto">
          En SANTOM buscamos personas con actitud, ganas de aprender y motivación para desarrollarse en un proyecto comercial con altas comisiones, flexibilidad y recorrido profesional.
        </p>

        <p className="opp-hero-el text-sm md:text-base font-mono text-white/70 tracking-wide pt-2 max-w-2xl mx-auto bg-black/20 p-4 rounded-xl backdrop-blur-sm border border-white/10">
          Tanto si buscas tu primer empleo como si quieres reinventarte, aquí puedes construir una oportunidad con apoyo real y posibilidad de crecimiento.
        </p>

        <div className="opp-hero-el pt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Button size="lg" variant="primary" href="#cv-form" className="w-full sm:w-auto">
            Enviar currículum
          </Button>
          <Button size="lg" variant="outline" href="#por-que" className="w-full sm:w-auto text-white border-white/30 hover:bg-white hover:text-santom-dark">
            Descubrir la oportunidad
          </Button>
          <a href="#ubicaciones" className="hidden md:inline-block text-white/70 hover:text-white transition-colors text-sm font-medium underline underline-offset-4 ml-4">
            Ver ubicaciones
          </a>
        </div>

      </div>
    </section>
  );
}
