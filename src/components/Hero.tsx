import Image from "next/image";

const ctaButtons = [
  {
    label: "Toddler Program",
    href: "#toddler-program",
    className: "bg-motley-coral text-white",
  },
  {
    label: "Kids Program",
    href: "#create-think-move",
    className: "bg-motley-teal text-white",
  },
];

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="bg-warm-cream flex flex-col md:flex-row md:h-[100svh]"
    >
      {/* Image — top on mobile (58svh), 60% right column on desktop */}
      <div className="order-first md:order-last md:w-[60%] h-[58svh] md:h-full shrink-0 relative">
        <Image src="/images/hero.jpg" alt="Children at Motley Otters learning and exploring" fill className="object-cover" />
      </div>

      {/* Content — below image on mobile, 40% left column on desktop */}
      <div className="order-last md:order-first md:w-[40%] shrink-0 flex flex-col justify-center gap-7 px-6 py-12 sm:px-10 md:px-12 lg:px-16">

        {/* Headline */}
        <h1
          id="hero-heading"
          className="font-display text-display font-extrabold text-charcoal leading-none tracking-tight"
        >
          Where Curious<br />
          Minds Find<br />
          Their Spark
        </h1>

        {/* Subheading + age badge */}
        <div className="flex flex-col gap-3">
          <p className="font-sans text-body-lg text-charcoal leading-relaxed max-w-sm">
            Joyful enrichment programs designed for toddlers and young children to learn, explore and grow through meaningful experiences.
          </p>

          {/* Age range — soft warm pill, not prose */}
          <span className="self-start bg-soft-sand text-charcoal font-sans text-caption font-semibold px-4 py-1.5 rounded-pill">
            Ages 16 months – 10 years
          </span>
        </div>

        {/* CTA buttons — coral solid, teal solid, charcoal outlined */}
        <nav aria-label="Program links" className="flex flex-col sm:flex-row flex-wrap gap-3">
          {ctaButtons.map((btn) => (
            <a
              key={btn.label}
              href={btn.href}
              className={`font-sans text-ui font-semibold px-6 py-3 rounded-pill text-center hover:opacity-90 transition-opacity duration-150 ${btn.className}`}
            >
              {btn.label}
            </a>
          ))}
        </nav>

      </div>
    </section>
  );
}
