import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

const proProducts = [
  {
    name: 'RIOTECH',
    tag: 'Tratamiento de agua',
    desc: 'Sistema de purificación diseñado para entornos de alto consumo.',
    img: 'https://images.unsplash.com/photo-1542382257-80da9fc34d98?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'WAPA PRO BUSINESS',
    tag: 'Tratamiento de agua',
    desc: 'Versión profesional de sistemas de purificación y dispensación.',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'SISTEMAS ANTICAL',
    tag: 'Descalcificación',
    desc: 'Descalcificación robusta para instalaciones y fábricas.',
    img: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'AGUA HOSTELERÍA',
    tag: 'Múltiples Soluciones',
    desc: 'Equipos clave para restaurantes donde el agua influye en la receta.',
    img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800'
  }
];

export function ProductsPro() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.pro-prod-header *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.pro-prod-header', start: 'top 80%' }
        }
      );

      gsap.fromTo('.pro-prod-card', 
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.pro-prod-grid', start: 'top 70%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="profesional" className="py-24 lg:py-32 px-6 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">
        <div className="pro-prod-header text-center max-w-3xl mx-auto mb-16 space-y-6">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight leading-tight">
            Soluciones para empresas y entornos profesionales
          </h2>
          <p className="text-lg text-santom-secondaryText text-balance">
            Sistemas pensados para negocios, restauración, oficinas y entornos donde la calidad del agua y la eficiencia son fundamentales.
          </p>
        </div>

        <div className="pro-prod-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {proProducts.map((prod, i) => (
            <div key={i} className={`pro-prod-card group relative rounded-[2rem] overflow-hidden bg-white shadow-sm border border-santom-border flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-soft hover:scale-[1.03]`}>
              <div className="relative h-48 w-full overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${prod.img})` }}
                />
                <div className="absolute inset-0 bg-santom-blue/20 mix-blend-multiply group-hover:opacity-50 transition-opacity duration-500" />
              </div>
              
              <div className="p-6 flex flex-col flex-grow bg-white">
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 bg-santom-blue/10 text-santom-blue text-[10px] font-bold uppercase tracking-wider rounded-md">
                    {prod.tag}
                  </span>
                </div>
                <h3 className="text-lg font-bold font-inter text-santom-blue mb-2">
                  {prod.name}
                </h3>
                
                <p className="text-sm text-santom-secondaryText leading-relaxed mb-8 flex-grow">
                  {prod.desc}
                </p>
                
                <div className="mt-auto flex flex-col gap-3">
                  <Button variant="outline" className="w-full justify-center text-xs font-semibold py-2 h-10 border-santom-border text-santom-dark hover:bg-santom-light" href="https://rufus.es">
                    Ver en Rufus
                  </Button>
                  <Button variant="secondary" className="w-full text-xs font-semibold py-2 h-10" href="#mediamarkt">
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
