import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from './ui/Button';
import { Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  "Menos residuos de plástico",
  "Reducción de costes logísticos",
  "Agua de alta calidad siempre disponible",
  "Botellas personalizadas con la imagen del negocio",
  "Experiencia premium para el cliente"
];

export function HomeB2B() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.h-b2b-content *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.h-b2b-content', start: 'top 80%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 lg:py-32 px-6 bg-[#EAF8F8]/50 border-t border-santom-border overflow-hidden relative">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-santom-accent/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto h-b2b-content">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight leading-tight">
              Una nueva forma de servir agua en hostelería
            </h2>
            <p className="text-lg md:text-xl text-santom-secondaryText text-balance">
              Cada vez más restaurantes, cafeterías y negocios de hostelería están cambiando el modelo tradicional de botellas de plástico por un sistema de agua premium más sostenible y elegante.
            </p>
            
            <div className="p-6 bg-white rounded-2xl border border-santom-border shadow-sm">
              <p className="text-base text-santom-dark leading-relaxed">
                El sistema permite ofrecer agua purificada y de alta calidad en botellas personalizadas del propio establecimiento. Esto mejora la experiencia del cliente, reduce residuos y aporta un valor diferencial a la marca del negocio.
              </p>
            </div>

            <p className="text-xs font-mono font-bold uppercase tracking-wider text-santom-blue/60 pt-4">
              Soluciones desarrolladas dentro del ecosistema tecnológico de RUFUS.
            </p>

            <div className="pt-6 flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="primary" href="/productos#profesional" className="w-full sm:w-auto text-base">
                Descubrir soluciones para hostelería
              </Button>
              <Button size="lg" variant="outline" href="#contacto" className="w-full sm:w-auto text-base">
                Solicitar información
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-soft border border-santom-border">
               <h3 className="text-2xl font-serif text-santom-dark mb-8 tracking-tight">
                 Beneficios para tu negocio
               </h3>
               <ul className="space-y-5">
                 {benefits.map((ben, i) => (
                   <li key={i} className="flex gap-4 items-start">
                     <Check className="text-santom-accent flex-shrink-0 mt-0.5" size={24} strokeWidth={2.5} />
                     <span className="text-lg text-santom-dark font-medium">{ben}</span>
                   </li>
                 ))}
               </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
