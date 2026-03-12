import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

const profiles = [
  "Primer empleo",
  "Sin experiencia comercial previa",
  "Personas con don de gentes",
  "Perfiles ambiciosos",
  "Personas en cambio profesional",
  "Personas que quieren ingresos variables por resultados",
  "Perfiles para media jornada",
  "Perfiles para jornada completa"
];

export function OppProfile() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.opp-prof-text *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 80%' }
        }
      );

      gsap.fromTo('.opp-prof-chip', 
        { scale: 0.9, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'back.out(1.5)',
          scrollTrigger: { trigger: '.opp-prof-grid', start: 'top 75%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-6 relative overflow-hidden bg-white">
      {/* Soft noise and shapes */}
      <div className="absolute top-0 left-0 w-full h-full noise-bg opacity-30 pointer-events-none mix-blend-overlay" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-santom-blue/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 text-center space-y-12">
        <div className="opp-prof-text space-y-6">
           <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight leading-tight">
             Buscamos actitud, no una trayectoria perfecta
           </h2>
           <p className="text-lg md:text-xl text-santom-secondaryText text-balance">
             Esta oportunidad está abierta a perfiles muy distintos. Lo que más valoramos es la energía, la mentalidad de crecimiento y las ganas de construir algo.
           </p>
        </div>

        <div className="opp-prof-grid flex flex-wrap justify-center gap-3 md:gap-4 py-4">
           {profiles.map((chip, i) => (
             <div key={i} className="opp-prof-chip bg-santom-light/50 border border-santom-accent/30 text-santom-dark font-medium px-5 py-3 rounded-full text-sm md:text-base hover:bg-santom-light hover:border-santom-accent transition-colors">
               {chip}
             </div>
           ))}
        </div>

        <div className="opp-prof-text pt-6 border-t border-santom-border">
          <p className="text-xl md:text-2xl font-serif italic text-santom-dark mb-8">
            Si tienes actitud, capacidad de trato con personas y ganas de mejorar tu situación, queremos conocerte.
          </p>
          <Button size="lg" variant="primary" href="#cv-form">
            Enviar currículum
          </Button>
        </div>

      </div>
    </section>
  );
}
