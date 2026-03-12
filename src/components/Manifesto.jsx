import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Manifesto() {
  const container = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;
    
    // Split text into words manually since we don't have SplitText
    const text = textRef.current;
    const words = text.innerText.split(' ');
    text.innerHTML = '';
    words.forEach((word) => {
      const span = document.createElement('span');
      // Added a space after the word, but we wrap the word itself in an inner span to animate
      const innerSpan = document.createElement('span');
      innerSpan.innerText = word;
      innerSpan.style.display = 'inline-block';
      innerSpan.style.opacity = '0';
      innerSpan.style.transform = 'translateY(20px)';
      innerSpan.className = 'manifesto-word';
      
      span.appendChild(innerSpan);
      // add trailing space
      span.appendChild(document.createTextNode(' '));
      span.style.display = 'inline-block';
      
      text.appendChild(span);
    });

    const ctx = gsap.context(() => {
      gsap.to('.manifesto-word', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container.current,
          start: 'top 60%',
        }
      });
      
      gsap.fromTo('.manifesto-attr', 
        { opacity: 0, y: 15 },
        {
          opacity: 1, 
          y: 0, 
          duration: 1,
          delay: 0.8, // Wait for most of the text to appear
          ease: 'power3.out',
          scrollTrigger: {
            trigger: container.current,
            start: 'top 60%',
          }
        }
      );
    }, container);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-santom-dark">
      {/* Background Texture */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-luminosity grayscale"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1550684376-efdb6e01c22d?auto=format&fit=crop&q=80&w=2000")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-santom-dark/80 to-santom-dark" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center flex flex-col items-center justify-center">
        <h2 
          ref={textRef}
          className="text-3xl md:text-5xl lg:text-6xl font-serif italic text-santom-light leading-tight mb-12 max-w-4xl"
        >
          No vendemos solo productos. Diseñamos una forma más limpia, cómoda y confiable de vivir el hogar.
        </h2>
        
        <div className="manifesto-attr">
          <div className="h-px w-12 bg-santom-accent/50 mx-auto mb-6"></div>
          <p className="text-santom-accent font-mono uppercase tracking-[0.2em] text-sm md:text-base">
            SANTOM Cultura y Bienestar
          </p>
        </div>
      </div>
    </section>
  );
}
