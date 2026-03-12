import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Settings2, Droplets, GlassWater, Coffee } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const equipment = [
  {
    title: 'Descalcificadores domésticos',
    desc: 'Revisión del sistema antical y comprobación de funcionamiento.',
    icon: Settings2
  },
  {
    title: 'Sistemas de ósmosis',
    desc: 'Verificación del estado del sistema de purificación de agua.',
    icon: Droplets
  },
  {
    title: 'Sistemas de agua purificada',
    desc: 'Revisión de funcionamiento y rendimiento.',
    icon: GlassWater
  },
  {
    title: 'Cafeteras compatibles',
    desc: 'Higienización y puesta a punto como parte de la promoción.',
    icon: Coffee
  }
];

export function ServiceEquipment() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.eq-title', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 80%' }
        }
      );

      gsap.fromTo('.eq-card', 
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.eq-grid', start: 'top 75%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="eq-title text-3xl md:text-5xl font-serif text-santom-dark tracking-tight text-center mb-16">
          Equipos que revisa nuestro servicio técnico
        </h2>

        <div className="eq-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {equipment.map((item, i) => (
            <div key={i} className="eq-card bg-white rounded-3xl p-8 border border-santom-border shadow-sm hover:shadow-soft transition-all duration-300 hover:-translate-y-2 hover:scale-[1.03] flex flex-col items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-santom-light flex items-center justify-center text-santom-accent mb-4">
                <item.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold font-inter text-santom-dark">
                {item.title}
              </h3>
              <p className="text-sm text-santom-secondaryText leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
