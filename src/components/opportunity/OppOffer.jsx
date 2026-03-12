import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const offers = [
  {
    title: 'Un producto fácil de explicar',
    text: 'SANTOM trabaja con soluciones relacionadas con bienestar, agua, hogar, limpieza ecológica y café premium: categorías útiles y comprensibles para el día a día.'
  },
  {
    title: 'Una propuesta con sentido',
    text: 'No se trata de vender por vender, sino de acercar soluciones que pueden mejorar la vida cotidiana de muchas personas.'
  },
  {
    title: 'Comisiones atractivas',
    text: 'El modelo está orientado a resultados y puede convertirse en una vía interesante de ingresos para personas comprometidas.'
  },
  {
    title: 'Posibilidad de crecimiento',
    text: 'La oportunidad puede empezar como complemento o media jornada y evolucionar hacia una dedicación mayor.'
  },
  {
    title: 'Entorno humano',
    text: 'Queremos personas que quieran crecer dentro de una cultura de cercanía, aprendizaje y acción.'
  }
];

export function OppOffer() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.opp-offer-header *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 80%' }
        }
      );

      gsap.fromTo('.opp-offer-block', 
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.opp-offer-list', start: 'top 75%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 lg:py-32 px-6 bg-santom-dark text-white relative overflow-hidden">
      {/* Glow bg */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-santom-accent/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-santom-blue/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="opp-offer-header text-center mb-20 space-y-6">
          <h2 className="text-3xl md:text-5xl font-serif tracking-tight leading-tight">
            Lo que encontrarás en esta oportunidad
          </h2>
        </div>

        <div className="opp-offer-list space-y-6">
           {offers.map((offer, i) => (
             <div key={i} className="opp-offer-block bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300 group">
               <h3 className="text-xl md:text-2xl font-bold font-inter text-santom-light mb-4 flex items-center gap-4">
                 <span className="text-santom-accent font-mono text-sm opacity-60">0{i + 1}</span> {offer.title}
               </h3>
               <p className="text-base md:text-lg text-white/70 leading-relaxed max-w-3xl ml-0 md:ml-9">
                 {offer.text}
               </p>
             </div>
           ))}
        </div>

        <div className="opp-offer-header mt-12 p-6 rounded-2xl bg-santom-blue/20 border border-santom-blue/30 text-center">
           <p className="text-sm md:text-base text-white/80 font-medium">
             <span className="text-white font-bold block mb-1">Un modelo basado en la transparencia:</span>
             No prometemos cifras exactas ni ingresos garantizados. Presentamos una oportunidad ambiciosa y seria operada a través de desempeño, constancia y desarrollo mutuo.
           </p>
        </div>

      </div>
    </section>
  );
}
