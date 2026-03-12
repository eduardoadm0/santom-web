import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AboutManifesto() {
  const container = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;
    
    // Split text into words manually
    const text = textRef.current;
    const words = text.innerText.split(' ');
    text.innerHTML = '';
    words.forEach((word) => {
      const span = document.createElement('span');
      const innerSpan = document.createElement('span');
      innerSpan.innerText = word;
      innerSpan.style.display = 'inline-block';
      innerSpan.style.opacity = '0';
      innerSpan.style.transform = 'translateY(20px)';
      innerSpan.className = 'about-manifesto-word';
      
      span.appendChild(innerSpan);
      span.appendChild(document.createTextNode(' '));
      span.style.display = 'inline-block';
      
      text.appendChild(span);
    });

    const ctx = gsap.context(() => {
      gsap.to('.about-manifesto-word', {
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
      
      gsap.fromTo('.about-manifesto-attr', 
        { opacity: 0, y: 15 },
        {
          opacity: 1, 
          y: 0, 
          duration: 1,
          delay: 0.6,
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
    <section ref={container} className="relative h-screen min-h-[500px] flex items-center justify-center overflow-hidden bg-white mt-12 mb-12">
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center flex flex-col items-center justify-center">
        <h2 
          ref={textRef}
          className="text-4xl md:text-5xl lg:text-7xl font-serif italic text-santom-dark leading-[1.1] mb-12 max-w-4xl tracking-tight"
        >
          El bienestar del hogar empieza por cuidar lo esencial.
        </h2>
        
        <div className="about-manifesto-attr pt-6 uppercase">
          <p className="text-santom-blue font-mono tracking-[0.25em] text-sm md:text-base font-semibold">
            SANTOM Cultura y Bienestar
          </p>
        </div>
      </div>
    </section>
  );
}
