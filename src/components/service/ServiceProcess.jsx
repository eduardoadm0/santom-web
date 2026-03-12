import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: '01',
    title: 'Solicitas la revisión',
    desc: 'Completas el formulario para agendar la revisión gratuita.'
  },
  {
    num: '02',
    title: 'Técnico asignado',
    desc: 'Un técnico especializado programa la visita a tu hogar.'
  },
  {
    num: '03',
    title: 'Revisión en hogar',
    desc: 'Se realiza la revisión técnica del equipo en tu domicilio.'
  },
  {
    num: '04',
    title: 'Detalle premium',
    desc: 'Recibes asesoramiento y la promoción de café gratuita.'
  }
];

export function ServiceProcess() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Line drawing animation
      gsap.fromTo('.serv-tm-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.serv-tm-container',
            start: 'top 60%',
          }
        }
      );

      // Steps reveal
      gsap.fromTo('.serv-tm-step',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.serv-tm-container',
            start: 'top 60%',
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-santom-dark relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-santom-accent/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-5xl font-serif text-white tracking-tight text-center mb-24">
          Cómo funciona el servicio
        </h2>

        <div className="serv-tm-container relative mt-16">
          {/* Timeline Line (Desktop only) */}
          <div className="hidden lg:block absolute top-[28px] left-[5%] right-[5%] h-[2px] bg-white/10 origin-left">
            <div className="serv-tm-line h-full w-full bg-santom-accent origin-left" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative">
            {steps.map((step, i) => (
              <div key={i} className="serv-tm-step flex flex-col items-center text-center lg:items-start lg:text-left group relative">
                {/* Node */}
                <div className="w-14 h-14 rounded-full bg-[#111A2D] border-2 border-white/20 flex items-center justify-center text-santom-accent font-mono font-bold text-lg mb-8 relative z-10 transition-colors duration-300 group-hover:border-santom-accent group-hover:bg-santom-accent/10">
                  {step.num}
                </div>
                
                <h3 className="text-xl font-bold font-inter text-white mb-3 tracking-tight">
                  {step.title}
                </h3>
                
                <p className="text-sm text-white/70 leading-relaxed max-w-[280px]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
