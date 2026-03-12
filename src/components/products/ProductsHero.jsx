import { useEffect, useRef } from 'react';
import { Button } from '../ui/Button';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ProductsHero() {
  const container = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      gsap.set('.prod-hero-el', { y: 30, opacity: 0 });

      tl.to('.prod-hero-el', {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.2
      });

      gsap.to('.prod-hero-bg', {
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
    <section ref={container} className="relative h-[80vh] min-h-[500px] w-full overflow-hidden flex items-center justify-center pt-20">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div 
          className="prod-hero-bg absolute inset-[-10%] bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000")' }}
        />
        <div className="absolute inset-0 bg-santom-blue/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-santom-dark/80 via-santom-dark/40 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center space-y-8">
        
        <h1 className="prod-hero-el text-4xl md:text-5xl lg:text-7xl font-serif italic tracking-tight text-white mb-6 leading-tight">
          Soluciones inteligentes para el bienestar del agua y del hogar
        </h1>

        <p className="prod-hero-el text-lg md:text-xl text-white/90 font-sans leading-relaxed text-balance max-w-3xl mx-auto">
          SANTOM reúne tecnologías sostenibles desarrolladas por RUFUS para mejorar la calidad del agua, reducir la cal, optimizar la limpieza y cuidar el bienestar diario.
        </p>

        <div className="prod-hero-el pt-8">
          <Button size="lg" variant="primary" href="#hogar">
            Explorar soluciones
          </Button>
        </div>

      </div>
    </section>
  );
}
