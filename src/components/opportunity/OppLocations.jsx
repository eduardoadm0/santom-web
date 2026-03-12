import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const locations = ['Granollers', 'Cornellà', 'Barcelona', 'Tenerife'];

export function OppLocations() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.opp-loc-header *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.opp-loc-header', start: 'top 80%' }
        }
      );

      gsap.fromTo('.opp-loc-card', 
        { scale: 0.9, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.5)',
          scrollTrigger: { trigger: '.opp-loc-grid', start: 'top 80%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="ubicaciones" className="py-24 px-6 bg-white border-t border-santom-border">
      <div className="max-w-5xl mx-auto space-y-16">
        
        <div className="opp-loc-header text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight">
            Presencia y actividad
          </h2>
          <p className="text-lg md:text-xl text-santom-secondaryText max-w-2xl mx-auto">
            SANTOM desarrolla su actividad y proceso de incorporación en distintos puntos estratégicos.
          </p>
        </div>

        <div className="opp-loc-grid flex flex-wrap justify-center gap-4 md:gap-8">
           {locations.map((loc, i) => (
             <div key={i} className="opp-loc-card flex items-center justify-center gap-3 bg-santom-light/30 border border-santom-accent/30 rounded-2xl px-6 py-4 shadow-sm hover:shadow-soft hover:-translate-y-1 transition-all">
                <MapPin className="text-santom-accent" size={24} />
                <span className="text-lg font-bold text-santom-dark font-sans tracking-tight">{loc}</span>
             </div>
           ))}
        </div>

        <div className="opp-loc-header text-center">
           <p className="text-sm text-santom-secondaryText bg-gray-50 p-4 rounded-xl border border-gray-100 max-w-xl mx-auto">
             Buscamos talento con ganas de crecer en distintas zonas y con disponibilidad para integrarse en un proyecto comercial activo y en expansión.
           </p>
        </div>

      </div>
    </section>
  );
}
