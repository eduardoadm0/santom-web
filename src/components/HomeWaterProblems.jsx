import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from './ui/Button';

gsap.registerPlugin(ScrollTrigger);

const problems = [
  {
    num: '01',
    title: 'Cal acumulada',
    desc: 'La acumulación de cal puede dañar electrodomésticos, grifos y tuberías.'
  },
  {
    num: '02',
    title: 'Electrodomésticos menos eficientes',
    desc: 'Lavadoras, cafeteras o calentadores pueden perder rendimiento.'
  },
  {
    num: '03',
    title: 'Mayor consumo energético',
    desc: 'Los sistemas con cal trabajan más y consumen más energía.'
  },
  {
    num: '04',
    title: 'Peor experiencia al beber agua',
    desc: 'El sabor, olor o sensación del agua pueden verse afectados.'
  }
];

export function HomeWaterProblems() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.h-wp-header *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.h-wp-header', start: 'top 80%' }
        }
      );

      gsap.fromTo('.h-wp-card', 
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.h-wp-grid', start: 'top 75%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 lg:py-32 px-6 bg-white relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-santom-blue/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="h-wp-header text-center max-w-4xl mx-auto mb-16 space-y-6">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight leading-tight">
            ¿Por qué el agua de tu casa puede no estar funcionando como debería?
          </h2>
          <p className="text-lg md:text-xl text-santom-secondaryText text-balance">
            Muchos hogares conviven con problemas de agua sin saberlo. El exceso de cal, los sistemas sin mantenimiento o la falta de tratamiento adecuado pueden afectar tanto al consumo como al funcionamiento de los equipos del hogar.
          </p>
        </div>

        <div className="h-wp-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {problems.map((prob, i) => (
            <div key={i} className="h-wp-card bg-[#F8FAFC] border border-santom-border rounded-[2rem] p-8 hover:shadow-soft hover:-translate-y-1 transition-all duration-300">
              <span className="text-4xl font-mono font-bold text-santom-accent/30 block mb-6">
                {prob.num}
              </span>
              <h3 className="text-xl font-bold font-inter text-santom-dark mb-3">
                {prob.title}
              </h3>
              <p className="text-sm text-santom-secondaryText leading-relaxed">
                {prob.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="h-wp-header max-w-2xl mx-auto text-center border-t border-santom-border pt-12">
          <p className="text-lg font-medium text-santom-dark mb-8">
            Una revisión del sistema puede ayudarte a detectar estos problemas y mejorar el rendimiento del agua en tu hogar.
          </p>
          <Button size="lg" variant="primary" href="/servicio-tecnico#formulario-revision">
            Solicitar revisión gratuita
          </Button>
        </div>

      </div>
    </section>
  );
}
