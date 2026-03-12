import { useEffect, useRef } from 'react';
import { Button } from './ui/Button';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const container = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      // Initial state
      gsap.set('.hero-title-line', { y: 50, opacity: 0 });
      gsap.set('.hero-subtitle', { y: 20, opacity: 0 });
      gsap.set('.hero-buttons', { y: 20, opacity: 0 });
      gsap.set('.hero-badge', { y: 15, opacity: 0 });

      tl.to('.hero-title-line', {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.2
      })
      .to('.hero-subtitle', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.5')
      .to('.hero-buttons', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.6')
      .to('.hero-badge', {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
      }, '-=0.4');

      // Parallax text and bg on scroll
      gsap.to('.hero-bg', {
        y: '20%',
        ease: 'none',
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }, container);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative h-[100dvh] min-h-[600px] w-full overflow-hidden flex items-end pb-24 lg:pb-32">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div 
          className="hero-bg absolute inset-[-10%] bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-santom-dark via-santom-dark/60 to-santom-dark/20 mix-blend-multiply" />
        <div className="absolute inset-0 bg-santom-blue/20 mix-blend-overlay" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12">
        {/* Content in lower left */}
        <div className="col-span-1 lg:col-span-8 space-y-8">
          
          <h1 className="text-white flex flex-col gap-2">
            <span className="hero-title-line text-3xl md:text-5xl lg:text-6xl font-sans font-bold tracking-tight text-white/90">
              SANTOM convierte el bienestar del hogar en
            </span>
            <span className="hero-title-line text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] font-serif italic text-santom-light tracking-tight pr-4">
              confianza.
            </span>
          </h1>

          <div className="hero-subtitle max-w-2xl space-y-4 pt-4">
            <p className="text-lg md:text-xl text-santom-light font-medium leading-relaxed">
              Soluciones sostenibles para agua, limpieza, descanso, café premium y un servicio técnico que acompaña de verdad.
            </p>
            <p className="text-sm font-mono text-santom-accent/80 tracking-wide uppercase">
              Más de 10 años de experiencia y miles de clientes atendidos con foco en ahorro, bienestar y atención profesional.
            </p>
          </div>

          <div className="hero-buttons flex flex-wrap items-center gap-4 pt-6">
            <Button size="lg" href="#revision">Solicitar revisión gratuita</Button>
            <Button variant="outline" size="lg" href="#soluciones">Explorar soluciones</Button>
            <a href="#mediamarkt" className="text-white/80 hover:text-white underline underline-offset-4 text-sm font-medium transition-colors ml-4 hover:-translate-y-[1px]">
              Comprar en MediaMarkt
            </a>
          </div>

          <div className="flex flex-wrap gap-3 pt-8 pb-4">
            {['Agua y bienestar', 'Servicio técnico profesional', 'Oportunidad con comisiones'].map((badge, i) => (
              <div key={i} className="hero-badge px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-soft">
                <span className="text-xs font-mono text-white/90 uppercase tracking-widest">{badge}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
