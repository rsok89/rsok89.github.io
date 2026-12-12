import React, { useEffect, useRef, useState } from 'react';

interface RevealSectionProps {
  id?: string;
  className?: string;
  immediatelyVisible?: boolean;
  children: React.ReactNode;
}

export const RevealSection: React.FC<RevealSectionProps> = ({
  id,
  className = '',
  immediatelyVisible = false,
  children,
}) => {
  const [isVisible, setIsVisible] = useState(immediatelyVisible);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (immediatelyVisible) {
      setIsVisible(true);
      return;
    }

    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediatelyVisible]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`reveal-section ${isVisible ? 'reveal-section--visible' : ''} ${className}`.trim()}
    >
      {children}
    </section>
  );
};
