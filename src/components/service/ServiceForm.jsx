import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

export function ServiceForm() {
  const containerRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle, loading, success

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.form-content *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.form-content', start: 'top 80%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <section ref={containerRef} id="formulario-revision" className="py-24 px-6 bg-santom-light relative">
      <div className="absolute top-0 right-0 w-80 h-80 bg-santom-accent/10 rounded-full blur-[80px]" />

      <div className="max-w-4xl mx-auto form-content relative z-10">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight leading-tight">
            Solicita tu revisión gratuita
          </h2>
          <p className="text-lg text-santom-secondaryText max-w-2xl mx-auto">
            Nuestro equipo técnico revisará tu sistema y te ayudará a asegurarte de que todo funciona correctamente.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-soft border border-santom-border relative overflow-hidden">
          
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-2 bg-santom-accent/10 text-santom-blue text-sm font-semibold rounded-full mt-2">
              ☕ Solicita tu revisión gratuita y recibe nuestras cápsulas de café Garibaldi.
            </span>
          </div>

          {status === 'success' ? (
             <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 rounded-full bg-santom-light text-santom-accent flex items-center justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <h3 className="text-2xl font-serif text-santom-dark mb-4">¡Solicitud recibida!</h3>
                <p className="text-santom-secondaryText mb-8">
                  Un técnico de SANTOM se pondrá en contacto contigo pronto para agendar la visita.
                </p>
                <Button onClick={() => setStatus('idle')} variant="outline">
                  Enviar otra solicitud
                </Button>
             </div>
          ) : (
             <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-santom-dark ml-1">Nombre y apellidos</label>
                <input required type="text" placeholder="Tu nombre..." className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-santom-accent/50 focus:border-santom-accent transition-all text-santom-dark placeholder:text-gray-400" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-santom-dark ml-1">Teléfono</label>
                <input required type="tel" placeholder="Tu teléfono..." className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-santom-accent/50 focus:border-santom-accent transition-all text-santom-dark placeholder:text-gray-400" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-santom-dark ml-1">Email</label>
                <input required type="email" placeholder="Tu correo electrónico..." className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-santom-accent/50 focus:border-santom-accent transition-all text-santom-dark placeholder:text-gray-400" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-santom-dark ml-1">Ciudad</label>
                <input required type="text" placeholder="Tu localidad..." className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-santom-accent/50 focus:border-santom-accent transition-all text-santom-dark placeholder:text-gray-400" />
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-santom-dark ml-1">Equipo que desea revisar</label>
                <select required className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-santom-accent/50 focus:border-santom-accent transition-all text-santom-dark">
                  <option value="" disabled selected>Selecciona una opción...</option>
                  <option value="descalcificador">Descalcificador doméstico</option>
                  <option value="osmosis">Sistema de ósmosis (purificador)</option>
                  <option value="cafetera">Cafetera a revisar (por promoción extra)</option>
                  <option value="otro">Otro equipo del hogar</option>
                </select>
              </div>

              <div className="md:col-span-2 pt-6 flex justify-center">
                <Button 
                  type="submit" 
                  size="lg" 
                  variant="primary" 
                  className={`w-full md:w-auto min-w-[280px] ${status === 'loading' ? 'opacity-70 pointer-events-none' : ''}`}
                >
                  {status === 'loading' ? 'Enviando solicitud...' : 'Solicitar revisión gratuita'}
                </Button>
              </div>
            </form>
          )}

        </div>
      </div>
    </section>
  );
}
