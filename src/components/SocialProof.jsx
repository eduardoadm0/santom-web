import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonies = [
  {
    text: "Nos revisaron el descalcificador de forma muy profesional y además nos explicaron cómo mejorar el mantenimiento. El detalle de las cápsulas de café fue un plus.",
    author: "Marta G.",
    role: "Clienta hogar"
  },
  {
    text: "Lo que más valoro de SANTOM es que no solo venden el equipo: también responden cuando necesitas soporte.",
    author: "Jordi R.",
    role: "Cliente de tratamiento de agua"
  },
  {
    text: "Me interesó primero por los productos y terminé viendo una oportunidad comercial muy atractiva. La marca transmite confianza.",
    author: "Laura P.",
    role: "Colaboradora"
  }
];

export function SocialProof() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.sp-intro *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.sp-intro', start: 'top 80%' }
        }
      );

      gsap.fromTo('.sp-card',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.sp-grid', start: 'top 75%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 lg:py-32 px-6 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">
        <div className="sp-intro text-center max-w-3xl mx-auto mb-20 space-y-6">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight leading-tight">
            La confianza también se construye en la experiencia
          </h2>
          <p className="text-lg text-santom-secondaryText text-balance">
            Clientes y colaboradores valoran la combinación de producto útil, trato cercano y soporte profesional.
          </p>
        </div>

        {/* Carousel / Grid */}
        <div className="sp-grid grid grid-cols-1 md:grid-cols-3 gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
          {testimonies.map((test, i) => (
            <div key={i} className="sp-card bg-white rounded-3xl p-8 shadow-sm border border-santom-border flex flex-col flex-shrink-0 w-full md:w-auto snap-center hover:shadow-soft transition-shadow">
              <div className="text-santom-accent mb-6">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
              </div>
              <p className="text-santom-dark/80 text-sm md:text-base leading-relaxed mb-8 flex-grow font-medium italic">
                "{test.text}"
              </p>
              <div className="mt-auto flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-santom-light flex items-center justify-center text-santom-blue font-bold text-lg">
                  {test.author.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-santom-dark">{test.author}</p>
                  <p className="text-[10px] text-santom-secondaryText font-mono uppercase tracking-widest">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
