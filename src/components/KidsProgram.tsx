import Image from "next/image";

const activities = [
  {
    pillar: "Create",
    items: ["Art & Craft", "Storytime / Phonics", "Music"],
    bg: "bg-motley-coral/10",
    badgeClasses: "bg-motley-coral text-white",
  },
  {
    pillar: "Think",
    items: ["Mystery & Discovery", "LEGO", "STEM"],
    bg: "bg-motley-teal/10",
    badgeClasses: "bg-motley-teal text-white",
  },
  {
    pillar: "Move",
    items: ["Gymnastics / Fitness", "Dance"],
    bg: "bg-sunshine-yellow/15",
    badgeClasses: "bg-sunshine-yellow text-charcoal",
  },
];

const jrDays = [
  { day: "Mon", theme: "Move",   themeColor: "text-charcoal" },
  { day: "Wed", theme: "Create", themeColor: "text-motley-coral" },
  { day: "Fri", theme: "Think",  themeColor: "text-motley-teal" },
];

const srDays = [
  { day: "Mon", theme: "Move",   themeColor: "text-charcoal" },
  { day: "Wed", theme: "Create", themeColor: "text-motley-coral" },
  { day: "Fri", theme: "Think",  themeColor: "text-motley-teal" },
];

export default function KidsProgram() {
  return (
    <section
      id="create-think-move"
      aria-labelledby="ctm-heading"
      className="border-t border-soft-sand"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[85vh]">

        {/* Content — left on desktop, below image on mobile */}
        <div className="flex flex-col justify-center gap-8 px-6 py-16 sm:px-10 lg:px-16 xl:px-20">

          <div className="flex flex-col gap-3">
            <p className="font-sans text-caption font-semibold uppercase tracking-widest text-motley-teal">
              Kids Program
            </p>
            <div className="flex gap-2 flex-wrap">
              <span className="bg-soft-sand text-charcoal font-sans text-caption font-semibold px-4 py-1.5 rounded-pill">
                Jr · 3–4 Years
              </span>
              <span className="bg-soft-sand text-charcoal font-sans text-caption font-semibold px-4 py-1.5 rounded-pill">
                Sr · 4–6 Years
              </span>
            </div>
            <h2
              id="ctm-heading"
              className="font-display text-heading font-extrabold text-charcoal leading-none tracking-tight mt-1"
            >
              Learning Beyond<br />The Classroom
            </h2>
            <p className="font-sans text-body text-charcoal leading-relaxed max-w-md pt-1">
              Children learn best when they're actively involved. Our signature enrichment program introduces a wide range of experiences that encourage children to build, create, perform, experiment, move and discover.
            </p>
          </div>

          {/* Activities grid — shared across Jr and Sr */}
          <div className="grid grid-cols-3 gap-3 py-6 border-t border-soft-sand border-b">
            {activities.map((col) => (
              <div key={col.pillar} className={`flex flex-col gap-3 rounded-card p-4 ${col.bg}`}>
                <span className={`self-start font-sans text-caption font-bold uppercase tracking-widest px-3 py-1 rounded-pill ${col.badgeClasses}`}>
                  {col.pillar}
                </span>
                <ul className="flex flex-col gap-1.5">
                  {col.items.map((item) => (
                    <li key={item} className="font-sans text-ui text-charcoal leading-snug">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Schedule — Jr and Sr side by side */}
          <div className="flex flex-col gap-3">
            <p className="font-sans text-caption font-semibold uppercase tracking-widest text-charcoal/50">Schedule</p>
            <div className="grid grid-cols-2 gap-3">

              {/* Jr */}
              <div className="flex flex-col gap-2">
                <p className="font-sans text-caption text-charcoal">
                  <span className="font-bold">Jr</span>
                  <span className="text-charcoal/50"> · 3–4 yrs · 4:00–4:50 PM</span>
                </p>
                <ul className="flex flex-col gap-1.5">
                  {jrDays.map(({ day, theme, themeColor }) => (
                    <li key={day} className="bg-soft-sand/60 rounded-card px-3 py-2.5 flex gap-2 items-center">
                      <span className="font-sans text-ui font-semibold text-charcoal shrink-0 w-9">{day}</span>
                      <span className={`font-sans text-ui font-semibold ${themeColor}`}>{theme}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sr */}
              <div className="flex flex-col gap-2">
                <p className="font-sans text-caption text-charcoal">
                  <span className="font-bold">Sr</span>
                  <span className="text-charcoal/50"> · 4–6 yrs · 4:00–4:50 PM & 5:00–5:50 PM</span>
                </p>
                <ul className="flex flex-col gap-1.5">
                  {srDays.map(({ day, theme, themeColor }) => (
                    <li key={day} className="bg-soft-sand/60 rounded-card px-3 py-2.5 flex gap-2 items-center">
                      <span className="font-sans text-ui font-semibold text-charcoal shrink-0 w-9">{day}</span>
                      <span className={`font-sans text-ui font-semibold ${themeColor}`}>{theme}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

          <a
            href="#location-contact"
            className="self-start font-sans text-ui font-semibold px-8 py-3.5 rounded-pill border-2 border-motley-teal text-motley-teal hover:bg-motley-teal hover:text-white transition-colors duration-150"
          >
            Book A Trial
          </a>
        </div>

        {/* Image — top on mobile, full-height right column on desktop */}
        <div className="order-first lg:order-last min-h-72 lg:min-h-0 border-b lg:border-b-0 lg:border-l border-soft-sand relative">
          <Image src="/images/kids-program.png" alt="Kids engaged in the Motley Otters program" fill className="object-cover" />
        </div>

      </div>
    </section>
  );
}
