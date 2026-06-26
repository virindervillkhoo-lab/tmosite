"use client";

import { useState, useEffect, useCallback } from "react";

const reasons = [
  {
    heading: "Screen-Free Learning",
    body: "Children learn through real experiences, real interactions and hands-on activities — not screens. Every session is built around doing, not watching.",
    iconColor: "text-motley-teal",
    iconBg: "bg-motley-teal/10",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-5 h-5">
        <path d="M12 6.5C10.067 6.5 8.5 8.067 8.5 10S10.067 13.5 12 13.5 15.5 11.933 15.5 10 13.933 6.5 12 6.5z" />
        <path d="M3 19c0-3.314 4.03-6 9-6s9 2.686 9 6" />
        <path d="M4 4l16 16" />
      </svg>
    ),
  },
  {
    heading: "Small Group Sessions",
    body: "Smaller groups allow every child to participate, engage and receive individual attention. No child gets lost in the crowd, and no child gets overlooked.",
    iconColor: "text-motley-coral",
    iconBg: "bg-motley-coral/10",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-5 h-5">
        <circle cx="9" cy="7" r="2.5" />
        <circle cx="15" cy="7" r="2.5" />
        <path d="M3 19c0-2.761 2.686-5 6-5" />
        <path d="M21 19c0-2.761-2.686-5-6-5" />
        <path d="M9 14c1.657 0 3 1.343 3 3v2" />
        <path d="M15 14c-1.657 0-3 1.343-3 3v2" />
      </svg>
    ),
  },
  {
    heading: "A Space to Explore Without Limits",
    body: "We welcome the mess. Sand, water, paint and dough are part of play here every day. Children get to explore freely, without worrying about staying clean or tidy.",
    iconColor: "text-motley-teal",
    iconBg: "bg-motley-teal/10",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-5 h-5">
        <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.847a4.5 4.5 0 003.09 3.09L15.75 12l-2.847.813a4.5 4.5 0 00-3.09 3.09z" />
        <path d="M18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
  },
  {
    heading: "Safe & Nurturing Environment",
    body: "A welcoming space where children feel comfortable, supported and encouraged. Every child is seen, every child belongs, and every child is given room to be themselves.",
    iconColor: "text-motley-coral",
    iconBg: "bg-motley-coral/10",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-5 h-5">
        <path d="M12 21C12 21 4 15.5 4 9a8 8 0 0 1 16 0c0 6.5-8 12-8 12z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
];

const testimonials = [
  "Lovely to see Gianna enjoying and learning music & dance. Good job Motley Otters.",
  "My son settled in much faster than we expected and now looks forward to every session.",
  "A wonderful balance of learning and fun.",
  "The team creates such a warm and welcoming environment for children.",
];

const VISIBLE_MS = 4500;
const FADE_MS = 350;

export default function WhyChooseUs() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const [expanded, setExpanded] = useState(false);

  const goTo = useCallback((index: number) => {
    setVisible(false);
    setTimeout(() => {
      setCurrent(index);
      setVisible(true);
    }, FADE_MS);
  }, []);

  useEffect(() => {
    const id = setTimeout(
      () => goTo((current + 1) % testimonials.length),
      VISIBLE_MS
    );
    return () => clearTimeout(id);
  }, [current, goTo]);

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-heading"
      className="border-t border-soft-sand py-20 md:py-24"
    >
      {/* Cards + testimonials strip share the same container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Why Choose Us cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 lg:items-start">
          <div className="flex flex-col gap-5 lg:col-span-1">
            <div className="flex flex-col gap-3">
              <p className="font-sans text-caption font-semibold uppercase tracking-widest text-motley-teal">
                Why Parents Choose Us
              </p>
              <h2
                id="why-heading"
                className="font-display text-heading font-extrabold text-charcoal"
              >
                Designed For Children.<br />Trusted By Parents.
              </h2>
            </div>
            <div className="flex flex-col gap-4">
              <p className="font-sans text-body text-charcoal leading-relaxed">
                Children aren&rsquo;t just learning here — they&rsquo;re becoming. Every song, every game, every messy art project is quietly shaping how they think, feel and grow.
              </p>
              {expanded && (
                <>
                  <p className="font-sans text-body text-charcoal leading-relaxed">
                    There&rsquo;s no rush from one class to the next. What children need most is time — to explore without an agenda, to create without judgement, to make friends naturally, and to play. That&rsquo;s not wasted time. That&rsquo;s the learning.
                  </p>
                  <p className="font-sans text-body text-charcoal leading-relaxed">
                    At The Motley Otters, kids get to be gloriously messy, endlessly curious, and completely themselves. No race to the finish line — just the joy of getting there.
                  </p>
                </>
              )}
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="self-start flex items-center gap-1 font-sans text-ui font-semibold text-motley-teal hover:text-motley-teal/70 transition-colors duration-150 py-2.5 -mb-2.5"
              >
                {expanded ? "Read Less" : "Read More"}
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`w-3.5 h-3.5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}>
                  <path d="M3 6l5 5 5-5" />
                </svg>
              </button>
            </div>
          </div>

          <ul className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((reason) => (
              <li
                key={reason.heading}
                className="bg-white rounded-card-lg border border-soft-sand p-6 flex flex-col gap-4"
              >
                <div className={`w-10 h-10 rounded-full ${reason.iconBg} ${reason.iconColor} flex items-center justify-center shrink-0`}>
                  {reason.icon}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-sans text-subheading font-bold text-charcoal">{reason.heading}</h3>
                  <p className="font-sans text-body text-charcoal leading-relaxed">{reason.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Testimonials strip — same width as grid, compact single-row band */}
        <div className="mt-10 bg-soft-sand rounded-2xl px-6 sm:px-8 py-4 flex items-center gap-6 sm:gap-8">

          {/* Eyebrow label */}
          <p className="font-sans text-caption font-semibold uppercase tracking-[0.12em] text-motley-teal shrink-0">
            Testimonials
          </p>

          {/* Vertical rule */}
          <div className="w-px h-6 bg-motley-teal/25 shrink-0" />

          {/* Quote — fades in/out, takes remaining width */}
          <div
            aria-live="polite"
            aria-atomic="true"
            className="flex-1 min-w-0"
            style={{
              opacity: visible ? 1 : 0,
              transition: `opacity ${FADE_MS}ms ease-in-out`,
            }}
          >
            <blockquote className="font-sans text-ui italic text-charcoal/70 leading-relaxed truncate">
              {testimonials[current]}
            </blockquote>
          </div>

          {/* Dot indicators */}
          <div role="tablist" aria-label="Testimonials" className="flex gap-2 shrink-0">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === current}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => goTo(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-5 h-2 bg-motley-coral"
                    : "w-2 h-2 bg-charcoal/20 hover:bg-charcoal/35"
                }`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
