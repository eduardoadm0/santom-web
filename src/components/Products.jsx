import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from './ui/Button';

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    title: 'Agua purificada',
    refs: 'WAPA Pro, Wapa Hidrox, Wapa Top, RioTech',
    desc: 'Agua purificada, alcalina o hidrogenada directamente desde tu hogar o negocio, con foco en salud, sabor y confort.',
    img: 'https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Descalcificación',
    refs: 'Deskal, Calbreaker, Sistemas antical',
    desc: 'Protege tus instalaciones, alarga la vida útil de tus equipos y mejora el confort diario con soluciones contra la cal.',
    img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Limpieza ecológica',
    refs: 'Rio3 Ecologic Cleaner',
    desc: 'Limpieza y lavado con menos químicos, menos residuos y más eficiencia para una casa más saludable.',
    img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Descanso',
    refs: 'Sistemas de descanso, Colchones premium',
    desc: 'Bienestar integral también significa descansar mejor. Cuidamos de tu sueño como parte del ecosistema.',
    img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Café premium',
    refs: 'Gran Caffè Garibaldi',
    desc: 'Una experiencia de café italiano premium que añade placer, detalle y diferenciación a cada día.',
    img: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800'
  }
];

export function Products() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.prod-intro *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 70%' }
        }
      );

      gsap.fromTo('.prod-card', 
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.prod-grid', start: 'top 70%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="productos" className="py-24 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="prod-intro text-center max-w-3xl mx-auto mb-20 space-y-6">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight">
            Soluciones destacadas para vivir mejor
          </h2>
          <p className="text-lg text-santom-secondaryText text-balance">
            Selecciona un universo y descubre tecnologías pensadas para cuidar tu agua, tu hogar y tu bienestar.
          </p>
        </div>

        <div className="prod-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {products.map((prod, i) => (
            <div key={i} className={`prod-card group relative rounded-[2rem] overflow-hidden bg-white shadow-soft border border-santom-border flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl`}>
              <div className="relative h-56 w-full overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${prod.img})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-santom-dark/90 via-santom-dark/30 to-transparent" />
                <h3 className="absolute bottom-6 left-6 text-2xl font-bold font-inter text-white tracking-tight">
                  {prod.title}
                </h3>
              </div>
              
              <div className="p-6 flex flex-col flex-grow bg-white">
                <div className="mb-4">
                  <p className="text-xs font-mono text-santom-blue mb-2 uppercase tracking-wide font-semibold">Referencias</p>
                  <p className="text-sm font-medium text-santom-dark">{prod.refs}</p>
                </div>
                
                <p className="text-sm text-santom-secondaryText leading-relaxed mb-8 flex-grow">
                  {prod.desc}
                </p>
                
                <div className="mt-auto flex flex-col gap-3">
                  <Button variant="secondary" className="w-full justify-between group/btn text-xs py-2 h-10 border-santom-border/60">
                    <span>Ver ficha del fabricante</span>
                    <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                  </Button>
                  <a href="#mediamarkt" className="text-center text-xs font-medium text-santom-accent hover:text-santom-blue transition-colors py-2 flex items-center justify-center gap-2 font-inter">
                    Comprar en MediaMarkt
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
