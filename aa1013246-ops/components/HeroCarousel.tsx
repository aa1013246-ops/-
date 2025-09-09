"use client";
import Image from 'next/image';
import { useEffect, useState } from 'react';

const slides = [
  { src: '/hero1.png', alt: 'Hero 1' },
  { src: '/hero2.jpg', alt: 'Hero 2' },
  { src: '/hero3.jpg', alt: 'Hero 3' }
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="relative w-full h-[200px] sm:h-[360px] md:h-[470px] overflow-hidden">
      {slides.map((s, i) => (
        <div
          key={s.src}
          className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden={i !== index}
        >
          <Image src={s.src} alt={s.alt} fill priority={i === 0} className="object-cover" sizes="100vw" />
        </div>
      ))}
      <div className="absolute bottom-3 inset-x-0 flex items-center justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-2 w-2 rounded-full ${i === index ? 'bg-amber-600' : 'bg-white/70'}`}
          />)
        )}
      </div>
    </section>
  );
}
