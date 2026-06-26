import Image from "next/image";

type Pillar = {
  id: string;
  name: string;
  description: string;
  src: string;
  otterBg: string;
  badgeClasses: string;
};

const pillars: Pillar[] = [
  {
    id: "create",
    name: "Create",
    description:
      "Through art, music and storytelling, children learn to express themselves and bring their ideas to life.",
    src: "/images/philosophy/otter-create.png",
    otterBg:    "bg-motley-coral/10",
    badgeClasses: "bg-motley-coral text-white",
  },
  {
    id: "think",
    name: "Think",
    description:
      "Through exploration, discovery and hands-on experiences, children learn to question, experiment and understand the world around them.",
    src: "/images/philosophy/otter-think.png",
    otterBg:    "bg-motley-teal/10",
    badgeClasses: "bg-motley-teal text-white",
  },
  {
    id: "move",
    name: "Move",
    description:
      "Through movement, fitness and active play, children develop coordination, resilience and confidence in their own abilities.",
    src: "/images/philosophy/otter-move.png",
    otterBg:    "bg-sunshine-yellow/15",
    badgeClasses: "bg-sunshine-yellow text-charcoal",
  },
];

function PillarCard({ pillar }: { pillar: Pillar }) {
  return (
    <article className="bg-white rounded-card-lg border border-soft-sand p-6 sm:p-8 flex flex-col gap-5">

      {/* Otter character image */}
      <div className={`w-full aspect-[4/3] rounded-2xl ${pillar.otterBg} relative overflow-hidden shrink-0`}>
        <Image src={pillar.src} alt={`${pillar.name} otter character`} fill className="object-contain" />
      </div>

      {/* Pillar name — accessible colored pill */}
      <span
        className={`self-start font-sans text-caption font-bold uppercase tracking-widest px-4 py-1.5 rounded-pill ${pillar.badgeClasses}`}
      >
        {pillar.name}
      </span>

      {/* Description */}
      <p className="font-sans text-body text-charcoal leading-relaxed">
        {pillar.description}
      </p>

    </article>
  );
}

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="border-t border-soft-sand mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28"
    >
      {/* Section header */}
      <div className="max-w-2xl mb-12 md:mb-16">
        <p className="font-sans text-caption font-semibold uppercase tracking-widest text-motley-teal mb-3">
          The Motley Otters Way
        </p>
        <h2
          id="philosophy-heading"
          className="font-display text-heading font-extrabold text-charcoal mb-5"
        >
          Childhood Should Be Full Of Wonder
        </h2>
        <p className="font-sans text-body text-charcoal leading-relaxed">
          We believe children learn best when they're creating, exploring and moving.
          That's why every Motley Otters program is built around three simple pillars
          that support balanced childhood development.
        </p>
      </div>

      {/* Pillar cards — 3 columns on desktop, stacked on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pillars.map((pillar) => (
          <PillarCard key={pillar.id} pillar={pillar} />
        ))}
      </div>
    </section>
  );
}
