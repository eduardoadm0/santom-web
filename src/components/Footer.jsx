export function Footer() {
  return (
    <footer className="bg-santom-darker text-white pt-20 pb-10 px-6 rounded-t-[4rem] relative overflow-hidden mt-20">
      {/* Subtle blur accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-santom-accent/30 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Col 1 */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold font-inter text-santom-light">SANTOM</h3>
            <p className="text-white/60 text-sm leading-relaxed text-balance">
              Sostenibilidad, bienestar y tecnología útil para el día a día.
            </p>
          </div>
          
          {/* Col 2 */}
          <div>
            <h4 className="font-semibold text-santom-light mb-6">Navegación</h4>
            <ul className="space-y-3">
              {['Quiénes somos', 'Oportunidad', 'Productos', 'Servicio técnico', 'Contacto'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(/ /g, '-')}`} className="text-sm text-white/60 hover:text-santom-accent transition-colors hover:-translate-y-[1px] inline-block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Col 3 */}
          <div>
            <h4 className="font-semibold text-santom-light mb-6">Soluciones</h4>
            <ul className="space-y-3">
              {[
                { name: 'Tratamiento de agua', id: 'tratamiento-agua' },
                { name: 'Descalcificación', id: 'descalcificacion' },
                { name: 'Limpieza ecológica', id: 'limpieza-ecologica' },
                { name: 'Sistemas de descanso', id: 'sistemas-descanso' },
                { name: 'Café premium', id: 'cafe-premium' }
              ].map((item) => (
                <li key={item.name}>
                  <a href={`/productos#${item.id}`} className="text-sm text-white/60 hover:text-santom-accent transition-colors hover:-translate-y-[1px] inline-block">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Col 4 */}
          <div>
            <h4 className="font-semibold text-santom-light mb-6">Contacto</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-santom-accent">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </span>
                <span>+34 900 000 000</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-santom-accent">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </span>
                <span>info@santom.es</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 text-santom-accent">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                <span>Barcelona, España</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} SANTOM Cultura y Bienestar. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-2 text-santom-accent/80 font-mono text-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-santom-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-santom-accent"></span>
            </span>
            Sistema activo · bienestar en marcha
          </div>
        </div>
      </div>
    </footer>
  );
}
