// components/Hero.js
//
// KEY NEXT.JS DIFFERENCE:
//   <img> is replaced with Next.js <Image> for automatic optimisation.
//   The illustration intentionally overflows to the right (.hero__image img
//   has width: 130% in CSS), so we set width/height to the natural SVG
//   dimensions and let CSS control the visual size.

import Image from 'next/image';

export default function Hero() {
  return (
    <section className="hero">

      {/* Left: headline, subtitle, CTA */}
      <div className="hero__content">
        <h1 className="hero__title">More than just shorter links</h1>
        <p className="hero__subtitle">
          Build your brand&apos;s recognition and get detailed insights on how
          your links are performing.
        </p>
        <button className="btn-cyan hero__cta">Get Started</button>
      </div>

      {/* Right: illustration — overflows right edge intentionally (see CSS) */}
      <div className="hero__image">
        <Image
          src="/images/illustration-working.svg"
          alt="Person working at a computer"
          width={733}
          height={482}
          priority   // above the fold — load immediately
        />
      </div>

    </section>
  );
}
