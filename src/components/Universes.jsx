import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, XCircle, TrendingUp, ShieldCheck, Clock, Droplets, HeartPulse } from 'lucide-react';
import { Button } from './ui/Button';

gsap.registerPlugin(ScrollTrigger);

export function Universes() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Intro animations
      gsap.fromTo('.uni-intro *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.uni-intro', start: 'top 80%' }
        }
      );

      // Card 1 Progress Bars
      gsap.fromTo('.progress-bar-fill',
        { width: '0%' },
        {
          width: (i, el) => el.getAttribute('data-width'),
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.card-1', start: 'top 70%' }
        }
      );

      // Card 2 Dashboard items
      gsap.fromTo('.dash-item',
        { scale: 0.8, opacity: 0, y: 15 },
        {
          scale: 1, opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'back.out(1.2)',
          scrollTrigger: { trigger: '.card-2', start: 'top 70%' }
        }
      );

      // Card 3 Comparison
      gsap.fromTo('.compare-item',
        { x: (i, el) => el.classList.contains('comp-left') ? -20 : 20, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out',
          scrollTrigger: { trigger: '.card-3', start: 'top 70%' }
        }
      );
      
      // Cards entrance
      gsap.fromTo('.uni-card', 
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 60%' }
        }
      );

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="universo" className="py-24 lg:py-32 px-6 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">
        <div className="uni-intro text-center max-w-3xl mx-auto mb-20 space-y-6">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight leading-tight">
            Tres maneras de entrar en el <span className="italic block md:inline text-santom-blue">universo SANTOM</span>
          </h2>
          <p className="text-lg text-santom-secondaryText text-balance">
            Descubre una marca que conecta productos útiles, soporte técnico real y una oportunidad de crecimiento.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Card 1: OPORTUNIDAD DE TRABAJO */}
          <div className="uni-card card-1 bg-white rounded-[2.5rem] p-8 shadow-sm border border-santom-border hover:shadow-soft transition-shadow flex flex-col">
            <div className="mb-6 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-santom-light flex items-center justify-center text-santom-accent mb-6">
                <TrendingUp size={28} />
              </div>
              <h3 className="text-2xl font-bold font-inter text-santom-dark leading-snug">
                Convierte el bienestar en una oportunidad
              </h3>
              <p className="text-sm text-santom-secondaryText leading-relaxed">
                Si te gusta recomendar soluciones que mejoran la vida diaria, SANTOM te ofrece una vía comercial con altas comisiones, acompañamiento y productos con sentido.
              </p>
            </div>

            {/* F4 Progress Bars */}
            <div className="space-y-4 mb-8 bg-gray-50/80 border border-gray-100 rounded-3xl p-6">
              {[
                { label: 'Potencial de comisión', val: '92%', color: 'from-santom-accent to-santom-blue' },
                { label: 'Flexibilidad comercial', val: '86%', color: 'from-santom-blue to-[#38bdf8]' },
                { label: 'Valor del producto', val: '94%', color: 'from-[#38bdf8] to-santom-accent' }
              ].map((bar, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-xs font-mono font-medium text-santom-dark">
                    <span>{bar.label}</span>
                    <span>{bar.val}</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`progress-bar-fill h-full rounded-full bg-gradient-to-r ${bar.color}`}
                      data-width={bar.val}
                    />
                  </div>
                </div>
              ))}
            </div>

            <ul className="space-y-3 mb-8 mt-auto">
              {['Modelo de recomendación', 'Portfolio fácil de explicar', 'Ingresos con apoyo comercial'].map((b, i) => (
                <li key={i} className="flex gap-3 text-sm text-santom-secondaryText">
                  <CheckCircle2 size={18} className="text-santom-accent flex-shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <Button variant="outline" className="w-full" href="#oportunidad">
              Conocer oportunidad
            </Button>
          </div>


          {/* Card 2: PRODUCTOS */}
          <div className="uni-card card-2 bg-santom-dark rounded-[2.5rem] p-8 shadow-sm flex flex-col relative overflow-hidden text-white border border-santom-dark/50">
            {/* Glow bg */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-santom-accent/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            
            <div className="mb-6 space-y-4 relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-santom-light mb-6 backdrop-blur-sm border border-white/10">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-2xl font-bold font-inter leading-snug">
                Productos orientados a tecnología y bienestar
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                SANTOM integra soluciones sostenibles para el agua, descalcificación, limpieza, descanso y café premium italiano.
              </p>
            </div>

            {/* F7 Dashboard */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-8 relative z-10 backdrop-blur-md">
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { icon: Droplets, val: '5+', label: 'Soluciones' },
                  { icon: HeartPulse, val: 'Vida', label: 'Saludable' }
                ].map((stat, i) => (
                  <div key={i} className="dash-item bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col gap-2 shadow-inner">
                    <stat.icon size={20} className="text-santom-accent" />
                    <div>
                      <div className="text-xl font-bold font-mono text-white">{stat.val}</div>
                      <div className="text-[10px] text-white/50 uppercase tracking-widest">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-wrap gap-2">
                ={['Purificadores', 'Antical', 'Limpieza', 'Descanso', 'Café'].map((chip, i) => (
                  <span key={i} className="dash-item text-[11px] font-mono px-3 py-1.5 rounded-full bg-white/10 text-santom-light border border-white/5">
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <Button variant="primary" className="w-full mt-auto relative z-10" href="#productos">
              Explorar soluciones
            </Button>
          </div>


          {/* Card 3: SERVICIO TÉCNICO */}
          <div className="uni-card card-3 bg-white rounded-[2.5rem] p-8 shadow-sm border border-santom-border hover:shadow-soft transition-shadow flex flex-col">
            <div className="mb-6 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-santom-blue/10 flex items-center justify-center text-santom-blue mb-6">
                <Clock size={28} />
              </div>
              <h3 className="text-2xl font-bold font-inter text-santom-dark leading-snug">
                Un servicio técnico que sí aporta tranquilidad
              </h3>
              <p className="text-sm text-santom-secondaryText leading-relaxed">
                Revisamos sistemas para mantener su rendimiento porque el acompañamiento real, transparente y directo sigue tras la venta.
              </p>
            </div>

            {/* F9 Comparador */}
            <div className="flex bg-gray-50/80 border border-gray-100 rounded-3xl p-1.5 mb-6 relative overflow-hidden">
              <div className="w-1/2 p-4 border-r border-santom-border/50">
                <h4 className="text-xs font-mono font-bold text-gray-500 mb-4 uppercase tracking-wider">Sin revisión</h4>
                <ul className="space-y-4">
                  {['Más cal', 'Menor eficacia', 'Averías'].map((t, i) => (
                    <li key={i} className="compare-item comp-left flex gap-2 text-[12px] text-gray-500 leading-tight items-start">
                      <XCircle size={14} className="text-red-300 flex-shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="w-1/2 p-4 bg-santom-light/40 rounded-[1.25rem] shadow-sm">
                <h4 className="text-xs font-mono font-bold text-santom-blue mb-4 uppercase tracking-wider">Con SANTOM</h4>
                <ul className="space-y-4">
                  {['Diagnóstico', 'Prevención', 'Regalo: café'].map((t, i) => (
                    <li key={i} className="compare-item flex gap-2 text-[12px] text-santom-dark font-medium leading-tight items-start">
                      <CheckCircle2 size={14} className="text-santom-accent flex-shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="text-xs text-santom-secondaryText mb-8 mt-auto">
              Revisamos descalcificadores y purificadores (ósmosis) para asegurar un rendimiento óptimo de por vida.
            </p>

            <Button variant="secondary" className="w-full" href="#revision">
              Solicitar revisión
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}
