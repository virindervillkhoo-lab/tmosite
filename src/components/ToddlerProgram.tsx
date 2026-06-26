import Image from "next/image";

export default function ToddlerProgram() {
  return (
    <section
      id="toddler-program"
      aria-labelledby="toddler-program-heading"
      className="border-t border-soft-sand"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[85vh]">

        {/* Image — top on mobile, full-height left column on desktop */}
        <div className="min-h-72 lg:min-h-0 border-b lg:border-b-0 lg:border-r border-soft-sand relative">
          <Image src="/images/toddler-program.png" alt="Toddlers exploring and playing at Motley Otters" fill className="object-cover" />
        </div>

        {/* Content — below image on mobile, right column on desktop */}
        <div className="flex flex-col justify-center gap-6 px-6 py-14 sm:px-10 lg:px-16 xl:px-20">

          {/* Header */}
          <div className="flex flex-col gap-2">
            <p className="font-sans text-caption font-semibold uppercase tracking-widest text-motley-coral">
              Toddler Program
            </p>
            <span className="self-start bg-soft-sand text-charcoal font-sans text-caption font-semibold px-4 py-1.5 rounded-pill">
              18 Months – 3 Years
            </span>
            <h2
              id="toddler-program-heading"
              className="font-display text-heading font-extrabold text-charcoal leading-none tracking-tight mt-1"
            >
              Little Steps.<br />Big Discoveries.
            </h2>
          </div>

          {/* Body */}
          <div className="flex flex-col gap-2 max-w-md">
            <p className="font-sans text-body text-charcoal leading-snug">The early years are filled with firsts. First friendships. First routines. First experiences beyond home.</p>
            <p className="font-sans text-body text-charcoal leading-snug">Our toddler program helps young children explore new environments, engage their senses and become comfortable learning alongside others.</p>
            <p className="font-sans text-body text-charcoal leading-snug">Through guided play and sensory experiences, children develop social, emotional and creative skills — while having plenty of fun.</p>
          </div>

          {/* Activities */}
          <div className="flex flex-col gap-2">
            <p className="font-sans text-caption font-semibold uppercase tracking-widest text-charcoal/50">Activities</p>
            <ul className="flex gap-2 flex-wrap">
              <li className="bg-motley-coral/10 text-motley-coral font-sans text-caption font-semibold px-4 py-1.5 rounded-pill">
                Creative &amp; Sensory
              </li>
            </ul>
          </div>

          {/* Schedule */}
          <div className="flex flex-col gap-2">
            <p className="font-sans text-caption font-semibold uppercase tracking-widest text-charcoal/50">Schedule</p>
            <ul className="flex flex-col gap-2">
              <li className="bg-light-aqua/15 rounded-card px-4 py-3 flex gap-3 items-center">
                <span className="font-sans text-ui font-semibold text-charcoal shrink-0">Wednesday</span>
                <span className="font-sans text-ui text-charcoal/60">5:00 PM – 5:50 PM</span>
              </li>
            </ul>
          </div>

          <a
            href="#location-contact"
            className="self-start font-sans text-ui font-semibold px-8 py-3.5 rounded-pill border-2 border-motley-coral text-motley-coral hover:bg-motley-coral hover:text-white transition-colors duration-150"
          >
            Enquire Now
          </a>

        </div>
      </div>
    </section>
  );
}
