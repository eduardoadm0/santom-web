import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

export function OppForm() {
  const containerRef = useRef(null);
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.opp-form-content *', 
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.opp-form-content', start: 'top 80%' }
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
    <section ref={containerRef} id="cv-form" className="py-24 px-6 bg-santom-light relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full noise-bg opacity-30 pointer-events-none mix-blend-overlay" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/40 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto opp-form-content relative z-10">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-5xl font-serif text-santom-dark tracking-tight leading-tight">
            Queremos conocerte
          </h2>
          <p className="text-lg text-santom-secondaryText max-w-2xl mx-auto px-4">
            Déjanos tus datos y tu currículum. Nuestro equipo valorará tu perfil y se pondrá en contacto contigo.
          </p>
        </div>

        <div className="bg-white rounded-[3rem] p-8 md:p-14 shadow-soft border border-santom-border relative overflow-hidden">
          
          {status === 'success' ? (
             <div className="flex flex-col items-center justify-center py-16 text-center animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 rounded-full bg-santom-light text-santom-accent flex items-center justify-center mb-8">
                  <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <h3 className="text-3xl font-serif text-santom-dark mb-4">Candidatura enviada</h3>
                <p className="text-lg text-santom-secondaryText mb-10 max-w-sm mx-auto">
                  Gracias por tu interés en nuestra oportunidad. Revisaremos tu CV y contactaremos contigo pronto.
                </p>
                <Button onClick={() => setStatus('idle')} variant="outline">
                  Volver al formulario
                </Button>
             </div>
          ) : (
             <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-santom-dark ml-1">Nombre y apellidos</label>
                <input required type="text" placeholder="Ej. Ana Martínez..." className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-santom-accent/50 focus:border-santom-accent transition-all text-santom-dark placeholder:text-gray-400" />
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
                <input required type="text" placeholder="Ej. Granollers..." className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-santom-accent/50 focus:border-santom-accent transition-all text-santom-dark placeholder:text-gray-400" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-santom-dark ml-1">Disponibilidad</label>
                <select required className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-santom-accent/50 focus:border-santom-accent transition-all text-santom-dark">
                  <option value="" disabled selected>Selecciona tu disponibilidad...</option>
                  <option value="media-jornada">Media jornada</option>
                  <option value="jornada-completa">Jornada completa</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-santom-dark ml-1">Experiencia previa</label>
                <select required className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-santom-accent/50 focus:border-santom-accent transition-all text-santom-dark">
                  <option value="" disabled selected>¿Tienes experiencia comercial?</option>
                  <option value="no-experiencia">Sin experiencia previa</option>
                  <option value="poca-experiencia">Hasta 1 año</option>
                  <option value="experiencia-comercial">Más de 1 año</option>
                </select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-santom-dark ml-1">Mensaje breve (Opcional)</label>
                <textarea rows={3} placeholder="Cuéntanos un poco sobre ti..." className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-santom-accent/50 focus:border-santom-accent transition-all text-santom-dark placeholder:text-gray-400 resize-none"></textarea>
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-santom-dark ml-1">Currículum Vitae</label>
                <div className="w-full h-16 px-4 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50/50 hover:bg-white flex items-center justify-center transition-colors cursor-pointer group">
                   <div className="flex items-center gap-3 text-santom-dark/60 group-hover:text-santom-blue">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                      <span className="text-sm font-medium">Subir archivo CV (PDF)</span>
                   </div>
                   <input required type="file" accept=".pdf" className="hidden" />
                </div>
              </div>

              <div className="md:col-span-2 pt-8 flex flex-col items-center">
                <Button 
                  type="submit" 
                  size="lg" 
                  variant="primary" 
                  className={`w-full md:w-auto min-w-[320px] shadow-soft ${status === 'loading' ? 'opacity-70 pointer-events-none' : ''}`}
                >
                  {status === 'loading' ? 'Procesando...' : 'Enviar currículum'}
                </Button>
                <p className="text-xs text-santom-secondaryText mt-4 font-mono">
                  Tu candidatura será revisada por el equipo de SANTOM.
                </p>
              </div>
            </form>
          )}

        </div>
      </div>
    </section>
  );
}
