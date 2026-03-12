import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AboutHistory() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.hist-content *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.hist-content', start: 'top 80%' }
        }
      );
      
      gsap.fromTo('.hist-img', 
        { scale: 0.9, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 1.2, ease: 'power2.out',
          scrollTrigger: { trigger: '.hist-img', start: 'top 80%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        <div className="hist-content space-y-8 order-2 lg:order-1">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight leading-tight">
            El origen de SANTOM
          </h2>
          
          <div className="space-y-6 text-base md:text-lg text-santom-secondaryText leading-relaxed">
            <p>
              SANTOM nace con una idea clara: mejorar la vida diaria de las personas a través de soluciones útiles, sostenibles y accesibles para el hogar.
            </p>
            <p>
              Con el paso del tiempo, la empresa ha reunido tecnologías y productos que ayudan a cuidar algo esencial: el agua que bebemos, el ambiente en el que vivimos y el bienestar cotidiano.
            </p>
            <p>
              Más que vender productos, SANTOM busca acompañar a cada cliente con asesoramiento, servicio técnico y atención cercana.
            </p>
            <p>
              La marca también representa Gran Caffè Garibaldi, una tradición italiana de café premium que aporta placer y calidad a la experiencia del hogar.
            </p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="hist-img relative rounded-[2.5rem] overflow-hidden shadow-soft border border-santom-border aspect-[4/5] object-cover">
             <img 
               src="https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=1000" 
               alt="Bienestar doméstico y estética moderna"
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-santom-blue/5 mix-blend-overlay"></div>
          </div>
        </div>

      </div>
    </section>
  );
}
