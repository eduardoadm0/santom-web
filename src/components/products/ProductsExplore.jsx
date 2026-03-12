import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Droplets, Settings2, Leaf, Moon, Coffee } from 'lucide-react';
import { useLocation } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const exploreItems = [
  {
    id: 'tratamiento-agua',
    title: 'Tratamiento de agua',
    icon: Droplets,
    desc: 'Soluciones pensadas para mejorar la calidad del agua de consumo y ofrecer una experiencia más cómoda, saludable y sostenible tanto en casa como en espacios profesionales.',
    refs: ['WAPA PRO', 'WAPA HIDROX', 'RIOTECH'],
    micro: 'Purificación, agua de calidad y soluciones adaptadas a distintos niveles de uso.',
    cta: 'Ver soluciones',
    link: '#hogar'
  },
  {
    id: 'descalcificacion',
    title: 'Descalcificación',
    icon: Settings2,
    desc: 'Tecnologías orientadas a reducir la acumulación de cal, proteger instalaciones y prolongar la vida útil de los equipos en viviendas y negocios.',
    refs: ['DESKAL', 'CALBREAKER'],
    micro: 'Menos cal, más eficiencia y más tranquilidad en el mantenimiento diario.',
    cta: 'Ver soluciones',
    link: '#hogar'
  },
  {
    id: 'limpieza-ecologica',
    title: 'Limpieza ecológica',
    icon: Leaf,
    desc: 'Alternativas que ayudan a reducir el uso de productos químicos convencionales y promueven una limpieza más sostenible y eficiente.',
    refs: ['RIO3 ECOLOGIC CLEANER'],
    micro: 'Una forma más limpia y responsable de cuidar el entorno doméstico o profesional.',
    cta: 'Ver soluciones',
    link: '#hogar'
  },
  {
    id: 'sistemas-descanso',
    title: 'Sistemas de descanso',
    icon: Moon,
    desc: 'El bienestar también pasa por descansar mejor. Esta línea debe presentarse como parte del ecosistema global de calidad de vida de SANTOM.',
    refs: ['Sistemas de descanso', 'Soluciones orientadas al confort'],
    micro: 'Confort, recuperación y bienestar dentro de una propuesta más amplia de hogar saludable.',
    cta: 'Consultar esta línea',
    link: '#contacto'
  },
  {
    id: 'cafe-premium',
    title: 'Café premium',
    icon: Coffee,
    desc: 'Gran Caffè Garibaldi aporta una dimensión de experiencia, detalle y disfrute dentro del universo SANTOM.',
    refs: ['Gran Caffè Garibaldi', 'Cápsulas y experiencia café premium'],
    micro: 'Tradición italiana, sabor premium y un complemento diferencial dentro de la marca.',
    cta: 'Descubrir esta línea',
    link: '#contacto'
  }
];

export function ProductsExplore() {
  const containerRef = useRef(null);
  const location = useLocation();

  // Scroll to hash on mount if present
  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const el = document.querySelector(location.hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 500); // small delay to let GSAP calculations finalize
    }
  }, [location.hash]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.px-header *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.px-header', start: 'top 80%' }
        }
      );

      gsap.fromTo('.px-card', 
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.px-grid', start: 'top 75%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const el = document.querySelector(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={containerRef} className="py-24 px-6 bg-santom-light/30 border-y border-santom-border">
      <div className="max-w-7xl mx-auto">
        
        <div className="px-header text-center max-w-3xl mx-auto mb-16 space-y-6">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight leading-tight">
            Explora nuestras soluciones
          </h2>
          <p className="text-lg text-santom-secondaryText text-balance">
            Tecnologías y propuestas pensadas para mejorar el bienestar del hogar, optimizar el agua y aportar soluciones sostenibles tanto para particulares como para entornos profesionales.
          </p>
        </div>

        <div className="px-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
           {exploreItems.map((item, i) => (
             <div 
               key={i} 
               id={item.id}
               className={`px-card bg-white rounded-3xl p-8 border border-santom-border shadow-sm hover:shadow-soft transition-all duration-300 hover:-translate-y-2 hover:scale-[1.03] flex flex-col scroll-mt-32 ${i >= 3 ? 'lg:col-span-1.5' : ''}`}
             >
               <div className="w-12 h-12 rounded-full bg-santom-light flex items-center justify-center text-santom-accent mb-6">
                 <item.icon size={24} />
               </div>
               
               <h3 className="text-2xl font-bold font-inter text-santom-dark mb-4">
                 {item.title}
               </h3>
               
               <p className="text-santom-secondaryText leading-relaxed mb-6 flex-grow">
                 {item.desc}
               </p>

               <div className="mb-8">
                 <h4 className="text-xs font-mono font-bold text-santom-dark uppercase tracking-wider mb-2 opacity-50">
                   Modelos destacados:
                 </h4>
                 <ul className="space-y-1">
                   {item.refs.map((ref, idx) => (
                     <li key={idx} className="text-sm font-medium text-santom-blue flex items-center gap-2">
                       <span className="w-1 h-1 rounded-full bg-santom-accent inline-block"></span>
                       {ref}
                     </li>
                   ))}
                 </ul>
               </div>

               <div className="mt-auto pt-6 border-t border-gray-100 flex flex-col gap-4">
                 <p className="text-xs md:text-sm font-mono text-santom-secondaryText leading-relaxed">
                   {item.micro}
                 </p>
                 <a 
                   href={item.link}
                   onClick={(e) => {
                     // Solo saltamos con smooth scroll si la target existe en la misma web "#hogar" o "#profesional", si no, dejamos default para contacto (que en este caso es footer x ej)
                     if(item.link.startsWith('#')) handleScroll(e, item.link);
                   }}
                   className="inline-flex items-center gap-2 text-sm font-bold text-santom-accent hover:text-santom-blue transition-colors mt-2"
                 >
                   {item.cta} <span aria-hidden="true">&rarr;</span>
                 </a>
               </div>
             </div>
           ))}
        </div>

      </div>
    </section>
  );
}
