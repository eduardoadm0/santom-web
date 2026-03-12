import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from './ui/Button';
import { Coffee, Settings, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function HomeServicePromo() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.h-sp-content *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.h-sp-content', start: 'top 80%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-6 bg-santom-dark relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-full h-[150%] bg-gradient-to-t from-santom-blue/20 to-transparent -translate-y-1/2 opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto bg-white/5 border border-white/10 rounded-[3rem] p-8 md:p-16 lg:p-20 relative z-10 backdrop-blur-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          <div className="h-sp-content space-y-8">
            <h2 className="text-3xl md:text-5xl font-serif text-white tracking-tight leading-tight">
              Revisamos tu descalcificador mientras disfrutas de un café.
            </h2>
            <p className="text-lg text-white/80 text-balance leading-relaxed">
              Nuestro equipo técnico revisa el estado de tu sistema de agua y descalcificador para asegurarse de que todo funciona correctamente.
            </p>
            <p className="text-lg text-white/80 text-balance leading-relaxed">
              Y mientras lo hacemos, queremos invitarte a una experiencia de café con nosotros.
            </p>

            <ul className="space-y-6 pt-4">
               <li className="flex gap-4 items-center">
                 <div className="w-10 h-10 rounded-full bg-santom-accent/20 flex items-center justify-center text-santom-accent flex-shrink-0">
                   <Settings size={18} />
                 </div>
                 <span className="text-base text-white font-medium">Revisión gratuita del descalcificador</span>
               </li>
               <li className="flex gap-4 items-center">
                 <div className="w-10 h-10 rounded-full bg-santom-accent/20 flex items-center justify-center text-santom-accent flex-shrink-0">
                   <Coffee size={18} />
                 </div>
                 <span className="text-base text-white font-medium">30 cápsulas de café Gran Caffè Garibaldi gratis</span>
               </li>
               <li className="flex gap-4 items-center">
                 <div className="w-10 h-10 rounded-full bg-santom-accent/20 flex items-center justify-center text-santom-accent flex-shrink-0">
                   <CheckCircle2 size={18} />
                 </div>
                 <span className="text-base text-white font-medium">Higienización y puesta a punto de tu cafetera sin coste</span>
               </li>
            </ul>
          </div>

          <div className="h-sp-content flex flex-col gap-8 bg-black/20 p-8 md:p-12 rounded-[2rem] border border-white/5">
            <p className="text-xl md:text-2xl font-serif italic text-white/90 leading-relaxed text-balance">
              "Mientras compartimos una taza de café, revisamos tu sistema para asegurarnos de que todo funcione como debe. Una forma cercana y sencilla de cuidar el bienestar de tu hogar."
            </p>

            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="w-full sm:w-auto bg-santom-accent text-santom-dark hover:bg-white text-base" href="/servicio-tecnico#formulario-revision">
                Solicitar revisión gratuita
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-base text-white border-white/20 hover:bg-white/10" href="/servicio-tecnico">
                Ver servicio técnico
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
