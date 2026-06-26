import Image from "next/image";

const classes = [
  {
    name: "Phonics & Handwriting",
    description:
      "Helping children develop reading, writing, comprehension and communication skills.",
    days: ["Monday", "Friday"],
    photoLabel: "Phonics & Handwriting class in session",
    src: "/images/specialized/phonics-handwriting.jpg",
  },
  {
    name: "Vedic Maths",
    description:
      "Helping children improve number sense, calculation speed, logical thinking and problem-solving abilities.",
    days: ["Wednesday"],
    photoLabel: "Vedic Maths class in session",
    src: "/images/specialized/vedic-maths.jpg",
  },
];

export default function SpecializedClasses() {
  // Hidden: teachers not yet confirmed — remove this line and restore return below when ready
  return null;
  /* eslint-disable no-unreachable */
  return (
    <section
      id="specialized-classes"
      aria-labelledby="specialized-heading"
      className="border-t border-soft-sand mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

        {/* Header — left column on desktop */}
        <div className="flex flex-col gap-4 lg:col-span-1">
          <p className="font-sans text-caption font-semibold uppercase tracking-widest text-motley-teal">
            Specialized Classes
          </p>
          <span className="self-start bg-soft-sand text-charcoal font-sans text-caption font-semibold px-4 py-1.5 rounded-pill">
            4 – 10 Years
          </span>
          <h2
            id="specialized-heading"
            className="font-display text-heading font-extrabold text-charcoal"
          >
            Building Strong<br />Foundations
          </h2>
          <p className="font-sans text-body text-charcoal leading-relaxed mt-1">
            As children grow, certain skills benefit from focused attention and regular practice. Our specialized classes help children strengthen literacy and numeracy in a structured, engaging environment.
          </p>
          <a
            href="#location-contact"
            className="self-start font-sans text-ui font-semibold px-8 py-3.5 rounded-pill bg-motley-teal text-white hover:opacity-90 transition-opacity duration-150 mt-2"
          >
            Know More
          </a>
        </div>

        {/* Classes — right two columns on desktop */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {classes.map((cls) => (
            <article key={cls.name} className="bg-soft-sand rounded-2xl shadow-sm overflow-hidden flex flex-col sm:flex-row">

              {/* Image thumbnail — stacked on mobile, left column on sm+ */}
              <div className="w-full sm:w-28 shrink-0 h-36 sm:h-full relative">
                <Image src={cls.src} alt={cls.photoLabel} fill className="object-cover" />
              </div>

              {/* Content */}
              <div className="flex flex-col gap-3 p-5 sm:p-6">
                <h3 className="font-sans text-subheading font-bold text-charcoal">{cls.name}</h3>
                <p className="font-sans text-body text-charcoal leading-relaxed">{cls.description}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {cls.days.map((day) => (
                    <span
                      key={day}
                      className="bg-motley-teal/15 text-motley-teal rounded-full px-3 py-1 font-sans text-caption font-semibold"
                    >
                      {day}
                    </span>
                  ))}
                </div>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
