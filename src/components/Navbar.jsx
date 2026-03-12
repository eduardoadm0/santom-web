import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';
import { Button } from './ui/Button';
import { Link, useLocation } from 'react-router-dom';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Use hash links if on Home (for scroll sections), or direct links if on other pages.
  const navLinks = [
    { name: 'Quiénes somos', to: '/quienes-somos' },
    { name: 'Productos', to: '/productos' },
    { name: 'Servicio técnico', to: '/servicio-tecnico' },
    { name: 'Oportunidad', to: '/oportunidad' },
  ];

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 flex justify-center pt-4 sm:pt-6 px-4",
      scrolled ? "translate-y-0" : ""
    )}>
      <nav className={cn(
        "flex items-center justify-between px-6 py-3 w-full max-w-6xl rounded-full transition-all duration-500 border",
        scrolled 
          ? "bg-white/80 backdrop-blur-md shadow-soft border-santom-border" 
          : "bg-transparent border-transparent"
      )}>
        {/* Logo */}
        <Link to="/" className="flex-shrink-0 group">
          <span className={cn(
             "text-xl font-bold font-inter tracking-tight transition-colors duration-300",
             scrolled ? "text-santom-dark" : "text-white"
          )}>
            SANTOM
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isRouterLink = link.to.startsWith('/');
            
            return isRouterLink ? (
              <Link 
                key={link.name}
                to={link.to}
                className={cn(
                  "text-sm font-medium transition-all duration-300 hover:-translate-y-[1px]",
                  scrolled ? "text-santom-secondaryText hover:text-santom-accent" : "text-white/80 hover:text-white"
                )}
              >
                {link.name}
              </Link>
            ) : (
              <a 
                key={link.name} 
                href={link.to}
                className={cn(
                  "text-sm font-medium transition-all duration-300 hover:-translate-y-[1px]",
                  scrolled ? "text-santom-secondaryText hover:text-santom-accent" : "text-white/80 hover:text-white"
                )}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center">
          <Button 
            variant={scrolled ? 'primary' : 'outline'} 
            size="sm"
            href={isHome ? '#revision' : '/#revision'}
            className={cn(!scrolled && "bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white hover:text-santom-dark")}
          >
            Solicitar revisión gratuita
          </Button>
        </div>

        {/* Mobile menu button */}
        <button className={cn(
            "md:hidden p-2 transition-colors",
            scrolled ? "text-santom-dark" : "text-white"
          )}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </button>
      </nav>
    </header>
  );
}
