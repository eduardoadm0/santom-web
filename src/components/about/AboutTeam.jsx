import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AboutTeam() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.team-content *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.team-content', start: 'top 80%' }
        }
      );
      
      gsap.fromTo('.team-img', 
        { scale: 0.9, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 1.2, ease: 'power2.out',
          scrollTrigger: { trigger: '.team-img', start: 'top 80%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        <div className="team-img relative rounded-[2.5rem] overflow-hidden shadow-soft border border-santom-border aspect-square lg:aspect-[4/3] object-cover">
             <img 
               src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1200" 
               alt="Equipo de SANTOM trabajando"
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-santom-dark/10 mix-blend-overlay"></div>
        </div>

        <div className="team-content space-y-8">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight leading-tight">
            Personas detrás de la marca
          </h2>
          
          <div className="space-y-6 text-base md:text-lg text-santom-secondaryText leading-relaxed">
            <p>
              SANTOM está formado por profesionales que creen en el bienestar del hogar y en el valor del servicio cercano.
            </p>
            <p>
              Nuestro equipo combina conocimiento técnico, experiencia comercial y una fuerte vocación por ayudar a las personas a mejorar su calidad de vida.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
