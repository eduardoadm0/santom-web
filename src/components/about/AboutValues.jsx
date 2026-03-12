import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Leaf, Shield, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    title: 'Bienestar real',
    desc: 'Cada solución que ofrecemos debe mejorar la vida diaria de forma tangible.',
    icon: Heart
  },
  {
    title: 'Sostenibilidad',
    desc: 'Reducir residuos, químicos innecesarios y consumo innecesario es parte del futuro del hogar.',
    icon: Leaf
  },
  {
    title: 'Confianza',
    desc: 'Trabajamos con transparencia, asesoramiento honesto y servicio técnico real.',
    icon: Shield
  },
  {
    title: 'Cercanía',
    desc: 'SANTOM cree en el trato humano y en acompañar al cliente más allá de la compra.',
    icon: Users
  }
];

export function AboutValues() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.val-title', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 80%' }
        }
      );

      gsap.fromTo('.val-card', 
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.val-grid', start: 'top 75%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="val-title text-3xl md:text-5xl font-serif text-santom-dark tracking-tight text-center mb-16">
          Nuestros valores
        </h2>

        <div className="val-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div key={i} className="val-card bg-white rounded-3xl p-8 border border-santom-border shadow-sm hover:shadow-soft transition-shadow flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-santom-light flex items-center justify-center text-santom-accent mb-4">
                <v.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold font-inter text-santom-dark">
                {v.title}
              </h3>
              <p className="text-sm text-santom-secondaryText leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
