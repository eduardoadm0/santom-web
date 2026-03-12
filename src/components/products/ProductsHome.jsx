import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

const homeProducts = [
  {
    name: 'WAPA PRO',
    tag: 'Tratamiento de agua',
    desc: 'Sistema avanzado de purificación para mejorar el sabor y la calidad del agua doméstica.',
    img: 'https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'WAPA HIDROX',
    tag: 'Tratamiento de agua',
    desc: 'Sistema de agua hidrogenada orientado al bienestar diario.',
    img: 'https://images.unsplash.com/photo-1560706834-eea2c5dc9426?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'WAPA TOP',
    tag: 'Tratamiento de agua',
    desc: 'Purificación compacta, ideal para hogares que buscan confort desde el grifo.',
    img: 'https://images.unsplash.com/photo-1517420879524-86d64ac2f339?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'WAPA MAX',
    tag: 'Tratamiento de agua',
    desc: 'Alto rendimiento y capacidad para mayor consumo residencial.',
    img: 'https://images.unsplash.com/photo-1502598808160-55e1fc44280f?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'RIO3 ECOLOGIC CLEANER',
    tag: 'Limpieza ecológica',
    desc: 'Limpieza sin detergentes basada en procesos sostenibles que cuidan el entorno.',
    img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'CALBREAKER',
    tag: 'Descalcificación',
    desc: 'Tecnología avanzada para reducir la cal y proteger instalaciones de la vivienda.',
    img: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'DESKAL',
    tag: 'Descalcificación',
    desc: 'Descalcificación efectiva para alargar la vida útil de electrodomésticos y tuberías.',
    img: 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&q=80&w=800'
  }
];

export function ProductsHome() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.home-prod-header *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.home-prod-header', start: 'top 80%' }
        }
      );

      gsap.fromTo('.home-prod-card', 
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.home-prod-grid', start: 'top 70%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="hogar" className="py-24 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="home-prod-header text-center max-w-3xl mx-auto mb-16 space-y-6">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight">
            Soluciones para el hogar
          </h2>
          <p className="text-lg text-santom-secondaryText text-balance">
            Tecnología diseñada para mejorar la calidad del agua, proteger los equipos domésticos y reducir el uso de químicos.
          </p>
        </div>

        <div className="home-prod-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {homeProducts.map((prod, i) => (
            <div key={i} className={`home-prod-card group relative rounded-[2rem] overflow-hidden bg-white shadow-sm border border-santom-border flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-soft hover:scale-[1.03]`}>
              <div className="relative h-48 w-full overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${prod.img})` }}
                />
                <div className="absolute inset-0 bg-santom-dark/10 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              
              <div className="p-6 flex flex-col flex-grow bg-white">
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 bg-santom-light text-santom-accent text-[10px] font-bold uppercase tracking-wider rounded-md">
                    {prod.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold font-inter text-santom-dark mb-2">
                  {prod.name}
                </h3>
                
                <p className="text-sm text-santom-secondaryText leading-relaxed mb-8 flex-grow">
                  {prod.desc}
                </p>
                
                <div className="mt-auto flex flex-col gap-3">
                  <Button variant="outline" className="w-full justify-center text-xs font-semibold py-2 h-10 border-santom-border text-santom-dark hover:bg-santom-light" href="https://rufus.es">
                    Ver en Rufus
                  </Button>
                  <Button variant="primary" className="w-full text-xs font-semibold py-2 h-10" href="#mediamarkt">
                    Comprar en MediaMarkt
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
