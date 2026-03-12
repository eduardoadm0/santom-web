import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from './ui/Button';
import { Droplets, CheckSquare, AlertCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const clues = [
  {
    title: 'La cafetera acumula residuos con frecuencia',
    desc: 'Si notas restos blanquecinos, necesidad de descalcificar a menudo o peor sabor en el café, la cal puede estar afectando al equipo.'
  },
  {
    title: 'El agua deja marcas en grifos o mamparas',
    desc: 'Las manchas blancas visibles son una de las señales más comunes de acumulación de minerales en el agua.'
  },
  {
    title: 'El calentador o termo pierde eficiencia',
    desc: 'La cal puede reducir el rendimiento y hacer que algunos equipos necesiten más esfuerzo para funcionar bien.'
  },
  {
    title: 'Electrodomésticos con menor vida útil',
    desc: 'Lavadoras, lavavajillas o cafeteras pueden sufrir desgaste prematuro cuando trabajan constantemente con agua dura.'
  },
  {
    title: 'El agua no se siente igual',
    desc: 'Cambios en sabor, textura o sensación al usar el agua pueden indicar que el sistema no está funcionando de forma óptima.'
  }
];

export function HomeLimescale() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.hl-header *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.hl-header', start: 'top 80%' }
        }
      );

      gsap.fromTo('.hl-card', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.hl-grid', start: 'top 75%' }
        }
      );

      gsap.fromTo('.hl-eval', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: '.hl-eval', start: 'top 85%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 lg:py-32 px-6 bg-[#F8FAFC] relative overflow-hidden border-t border-santom-border">
      <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-b from-white to-transparent opacity-50 pointer-events-none" />
      <div className="absolute top-40 -left-40 w-96 h-96 bg-santom-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="hl-header text-center max-w-4xl mx-auto mb-20 space-y-6">
          <span className="inline-block px-4 py-1.5 rounded-full bg-santom-blue/10 text-santom-blue text-sm font-bold uppercase tracking-wider mb-2">
            Autodiagnóstico del hogar
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight leading-tight">
            ¿Cuánta cal hay realmente en el agua de tu casa?
          </h2>
          <p className="text-lg md:text-xl text-santom-secondaryText text-balance max-w-3xl mx-auto">
            La cal puede acumularse poco a poco sin que lo notes al principio. Con el tiempo, puede afectar al sabor del agua, al rendimiento de tus electrodomésticos y al funcionamiento general de tu sistema.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          <div className="lg:col-span-7 hl-grid flex flex-col gap-4">
            <div className="flex items-center gap-3 mb-4 px-2">
              <AlertCircle size={20} className="text-santom-accent" />
              <h3 className="text-2xl font-serif text-santom-dark">
                Señales que pueden indicar exceso de cal
              </h3>
            </div>
            {clues.map((clue, i) => (
              <div key={i} className="hl-card group bg-white rounded-2xl p-6 border border-santom-border shadow-sm hover:shadow-soft transition-all duration-300 hover:-translate-y-1 flex gap-5 items-start">
                <div className="w-10 h-10 rounded-full bg-santom-light flex items-center justify-center text-santom-blue flex-shrink-0 mt-0.5 group-hover:bg-santom-blue/10 transition-colors">
                  <span className="font-mono text-sm font-bold opacity-50 block leading-none">0{i+1}</span>
                </div>
                <div>
                  <h4 className="text-lg font-bold font-inter text-santom-dark mb-2">
                    {clue.title}
                  </h4>
                  <p className="text-sm text-santom-secondaryText leading-relaxed">
                    {clue.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 flex flex-col justify-start">
            <div className="hl-eval lg:sticky lg:top-32 space-y-8">
              
              <div className="bg-white rounded-[2rem] p-8 shadow-soft border border-santom-border relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-santom-accent/10 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2" />
                
                <h3 className="text-xl md:text-2xl font-serif text-santom-dark tracking-tight mb-6 relative z-10">
                  Si te identificas con 2 o más señales, puede ser buen momento para revisar tu sistema.
                </h3>
                
                <div className="space-y-4 mb-8">
                  {[1, 2, 3].map((_, idx) => (
                    <div key={idx} className="flex gap-4 items-center opacity-40">
                      <div className="w-5 h-5 rounded flex-shrink-0 border-2 border-santom-dark/20 flex items-center justify-center">
                         <div className="w-2.5 h-2.5 bg-santom-dark/0 rounded-sm" />
                      </div>
                      <div className="h-3 bg-santom-dark/10 rounded-full w-full max-w-[180px]" />
                    </div>
                  ))}
                </div>

                <p className="text-sm text-santom-secondaryText leading-relaxed relative z-10 font-medium">
                  Una revisión a tiempo puede ayudarte a mejorar el rendimiento del sistema y evitar problemas mayores.
                </p>
              </div>

              <div className="space-y-6 px-2">
                <div>
                  <h4 className="text-2xl md:text-3xl font-serif text-santom-dark mb-4">
                    Revisar hoy puede ahorrarte problemas mañana
                  </h4>
                  <p className="text-base text-santom-secondaryText leading-relaxed mb-6">
                    Una revisión del descalcificador y del sistema de agua puede ayudarte a detectar acumulación de cal, optimizar el funcionamiento del equipo y prolongar su vida útil.
                  </p>
                  
                  <blockquote className="border-l-2 border-santom-accent pl-4 py-1 mb-6">
                    <p className="text-sm font-mono font-bold text-santom-blue/70 uppercase tracking-widest">
                      Detectarlo a tiempo marca la diferencia.
                    </p>
                  </blockquote>
                </div>

                <div className="pt-6 border-t border-santom-border">
                  <Button size="lg" variant="primary" className="w-full sm:w-auto text-base shadow-sm" href="/servicio-tecnico#formulario-revision">
                    Solicitar revisión gratuita
                  </Button>
                  <div className="bg-santom-light rounded-xl p-4 mt-4 border border-santom-border/50">
                    <p className="text-xs md:text-sm text-santom-dark font-medium leading-relaxed">
                      <span className="text-santom-accent font-bold mr-1">Regalo:</span>
                      Revisamos tu descalcificador y además te invitamos a una experiencia de café con 30 cápsulas Garibaldi de regalo.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
