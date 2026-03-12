import { useEffect, useRef } from 'react';
import { Button } from '../ui/Button';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AboutHero() {
  const container = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      gsap.set('.about-hero-el', { y: 30, opacity: 0 });

      tl.to('.about-hero-el', {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.2
      });

      // Parallax text and bg on scroll
      gsap.to('.about-hero-bg', {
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
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div 
          className="about-hero-bg absolute inset-[-10%] bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000")' }}
        />
        <div className="absolute inset-0 bg-santom-light/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-santom-dark/40 via-santom-dark/20 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center space-y-8">
        
        <h1 className="about-hero-el text-4xl md:text-6xl font-sans font-bold tracking-tight text-white mb-6">
          SANTOM Cultura y Bienestar
        </h1>

        <p className="about-hero-el text-xl md:text-3xl text-white/90 font-serif italic leading-relaxed text-balance max-w-3xl mx-auto">
          Una empresa creada para mejorar la forma en que vivimos el hogar: con agua de calidad, tecnología sostenible, bienestar real y atención profesional.
        </p>

        <p className="about-hero-el text-sm md:text-base font-mono text-white/70 tracking-wide uppercase pt-4 max-w-2xl mx-auto">
          Desde soluciones para el tratamiento de agua hasta café premium italiano, SANTOM conecta productos, servicio técnico y oportunidades en un mismo ecosistema.
        </p>

        <div className="about-hero-el pt-8">
          <Button size="lg" variant="primary" href="#areas">
            Conocer nuestras soluciones
          </Button>
        </div>

      </div>
    </section>
  );
}
