import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';
import { cn } from '../../lib/utils';

gsap.registerPlugin(ScrollTrigger);

const testimonies = [
  {
    quote: "Empecé buscando una oportunidad flexible y descubrí un proyecto donde podía aprender, moverme y ganar confianza.",
    author: "Andrea, incorporación reciente"
  },
  {
    quote: "Lo que más me gustó fue que valoraran mi actitud por encima de mi experiencia.",
    author: "David, colaborador comercial"
  },
  {
    quote: "Buscaba un cambio y encontré una oportunidad con acompañamiento y recorrido.",
    author: "Marta, equipo SANTOM"
  }
];

export function OppTestimonials() {
  const container = useRef(null);
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.opp-t-header', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: container.current, start: 'top 80%' }
        }
      );
      
      gsap.fromTo('.opp-t-carousel', 
        { scale: 0.95, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 1, ease: 'power2.out',
          scrollTrigger: { trigger: container.current, start: 'top 70%' }
        }
      );
    }, container);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % testimonies.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section ref={container} className="py-24 px-6 bg-white overflow-hidden text-center relative pointer-events-none border-t border-santom-border">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-santom-light/50 rounded-full blur-[120px]" />
      
      <div className="opp-t-header max-w-2xl mx-auto relative z-10 mb-16 space-y-4">
        <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight leading-tight">
          Historias que empiezan con una decisión
        </h2>
        <p className="text-sm md:text-base font-mono text-santom-secondaryText uppercase tracking-[0.2em] pt-2">
          Perfiles distintos, una misma idea: crecer con implicación y una oportunidad real.
        </p>
      </div>

      <div className="opp-t-carousel relative z-10 w-full max-w-4xl mx-auto min-h-[250px] flex items-center justify-center pointer-events-auto">
         {testimonies.map((item, idx) => (
            <div 
              key={idx}
              className={cn(
                "absolute top-1/2 left-0 w-full -translate-y-1/2 transition-all duration-1000 ease-in-out px-4",
                currentIdx === idx 
                  ? "opacity-100 translate-x-0" 
                  : currentIdx < idx 
                    ? "opacity-0 translate-x-12" 
                    : "opacity-0 -translate-x-12"
              )}
            >
              <div className="flex flex-col items-center">
                 <Quote className="text-santom-accent mb-6 opacity-80" size={32} />
                 <p className="text-2xl md:text-4xl text-santom-dark font-serif italic mb-8 leading-relaxed max-w-3xl cursor-text">
                   "{item.quote}"
                 </p>
                 <div className="flex items-center gap-4">
                    <div className="h-px bg-santom-dark/10 w-12" />
                    <p className="text-santom-secondaryText font-mono text-xs md:text-sm uppercase tracking-widest">{item.author}</p>
                    <div className="h-px bg-santom-dark/10 w-12" />
                 </div>
              </div>
            </div>
         ))}
      </div>

      <div className="flex justify-center gap-3 mt-12 relative z-10 pointer-events-auto">
        {testimonies.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIdx(idx)}
            aria-label={`Ver testimonio ${idx + 1}`}
            className={cn(
              "w-2.5 h-2.5 rounded-full transition-all duration-300",
              currentIdx === idx ? "bg-santom-accent scale-125" : "bg-santom-dark/20 hover:bg-santom-dark/40"
            )}
          />
        ))}
      </div>

    </section>
  );
}
