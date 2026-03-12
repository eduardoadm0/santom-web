import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Coffee, Settings, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function ServicePromo() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.promo-content *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.promo-content', start: 'top 80%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-6 bg-white relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-santom-accent/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto bg-santom-light/40 rounded-[3rem] border border-santom-border overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          
          <div className="p-10 md:p-16 flex flex-col justify-center promo-content relative z-10">
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-santom-accent/10 text-santom-blue text-xs font-mono font-bold uppercase tracking-wider mb-8 w-max">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-santom-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-santom-accent"></span>
                </span>
                Promoción especial de revisión
             </div>

             <h2 className="text-3xl md:text-4xl font-serif text-santom-dark tracking-tight leading-tight mb-8">
               Revisión técnica con detalle de café
             </h2>

             <p className="text-lg text-santom-dark font-medium mb-6">
               Al solicitar la revisión gratuita recibirás:
             </p>

             <ul className="space-y-6 mb-10 text-santom-dark font-medium">
               <li className="flex gap-4 items-start">
                 <div className="w-10 h-10 rounded-full bg-santom-accent flex items-center justify-center text-santom-dark flex-shrink-0 mt-0.5">
                   <CheckCircle2 size={18} />
                 </div>
                 <span className="text-lg pt-1">Revisión técnica del descalcificador</span>
               </li>
               <li className="flex gap-4 items-start">
                 <div className="w-10 h-10 rounded-full bg-santom-blue flex items-center justify-center text-white flex-shrink-0 mt-0.5">
                   <Settings size={18} />
                 </div>
                 <span className="text-lg pt-1">Asesoramiento sobre tu sistema de agua</span>
               </li>
               <li className="flex gap-4 items-start">
                 <div className="w-10 h-10 rounded-full bg-santom-dark flex items-center justify-center text-white flex-shrink-0 mt-0.5">
                   <Coffee size={18} />
                 </div>
                 <span className="text-lg pt-1">30 cápsulas de café Gran Caffè Garibaldi gratis</span>
               </li>
               <li className="flex gap-4 items-start">
                 <div className="w-10 h-10 rounded-full bg-santom-accent flex items-center justify-center text-santom-dark flex-shrink-0 mt-0.5">
                   <CheckCircle2 size={18} />
                 </div>
                 <span className="text-lg pt-1">Higienización y puesta a punto de tu cafetera</span>
               </li>
             </ul>

             <p className="text-sm text-santom-secondaryText leading-relaxed p-4 bg-white rounded-2xl border border-gray-100 shadow-soft">
               Una forma sencilla de asegurarte de que tu equipo funciona correctamente mientras disfrutas de un pequeño detalle de café premium.
             </p>
          </div>

          <div className="relative min-h-[400px] lg:min-h-full">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1000")' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-santom-light/40 to-transparent lg:hidden" />
          </div>

        </div>
      </div>
    </section>
  );
}
