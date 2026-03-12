import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

export function ServiceHero() {
  const container = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      gsap.set('.serv-hero-el', { y: 30, opacity: 0 });

      tl.to('.serv-hero-el', {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.2
      });

      gsap.to('.serv-hero-bg', {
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
    <section ref={container} className="relative h-[80vh] min-h-[500px] w-full overflow-hidden flex items-center justify-center pt-20 bg-santom-dark">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div 
          className="serv-hero-bg absolute inset-[-10%] bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1558904541-efaadcdea259?auto=format&fit=crop&q=80&w=2000")' }}
        />
        <div className="absolute inset-0 bg-santom-dark/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-santom-dark/90 via-santom-blue/30 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center space-y-8 flex flex-col items-center">
        
        <div className="serv-hero-el inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-mono font-bold uppercase tracking-wider mb-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-santom-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-santom-accent"></span>
          </span>
          Servicio técnico y revisiones disponibles en toda Cataluña
        </div>

        <h1 className="serv-hero-el text-4xl md:text-5xl lg:text-7xl font-serif italic tracking-tight text-white mb-6 leading-tight">
          Revisamos tu sistema de agua mientras tomas un café con nosotros
        </h1>

        <p className="serv-hero-el text-lg md:text-xl text-white/90 font-sans leading-relaxed text-balance max-w-3xl mx-auto">
          Solicita una revisión gratuita de tu descalcificador y disfruta de una experiencia de café premium.
        </p>

        <div className="serv-hero-el pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" variant="primary" href="#formulario-revision">
            Solicitar revisión gratuita
          </Button>
          <Button size="lg" variant="outline" href="#incluye">
            Consultar servicio
          </Button>
        </div>

      </div>
    </section>
  );
}
