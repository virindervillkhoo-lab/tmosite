"use client";

import { useState, useEffect, useCallback } from "react";

const testimonials = [
  "Lovely to see Gianna enjoying and learning music & dance. Good job Motley Otters.",
  "My son settled in much faster than we expected and now looks forward to every session.",
  "A wonderful balance of learning and fun.",
  "The team creates such a warm and welcoming environment for children.",
];

const VISIBLE_MS  = 4500;  /* how long each quote is shown */
const FADE_MS     = 380;   /* fade out duration before swapping */

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);

  /* Fade out → swap → fade in */
  const goTo = useCallback((index: number) => {
    setVisible(false);
    setTimeout(() => {
      setCurrent(index);
      setVisible(true);
    }, FADE_MS);
  }, []);

  /* Auto-advance: resets whenever current changes (including user dot clicks) */
  useEffect(() => {
    const id = setTimeout(() => {
      goTo((current + 1) % testimonials.length);
    }, VISIBLE_MS);
    return () => clearTimeout(id);
  }, [current, goTo]);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-t border-soft-sand py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16 items-start">

          {/* Left label column */}
          <div className="flex flex-col gap-3">
            <p
              id="testimonials-heading"
              className="font-sans text-caption font-semibold uppercase tracking-widest text-motley-teal"
            >
              What Parents Are Saying
            </p>
            <h2 className="font-display text-heading font-extrabold text-charcoal">
              Heard From<br />Our Families
            </h2>
          </div>

          {/* Right: quote + dots */}
          <div className="flex flex-col gap-8">

            {/* Quote card */}
            <figure
              className="bg-white rounded-card-lg border border-soft-sand p-8 sm:p-10 flex flex-col gap-5"
              style={{
                opacity: visible ? 1 : 0,
                transition: `opacity ${FADE_MS}ms ease-in-out`,
              }}
            >
              {/* Decorative quote mark */}
              <span
                aria-hidden="true"
                className="font-display text-6xl leading-none text-motley-coral/20 select-none"
              >
                &ldquo;
              </span>

              <blockquote aria-live="polite" aria-atomic="true">
                <p className="font-sans text-body-lg font-medium text-charcoal leading-relaxed">
                  {testimonials[current]}
                </p>
              </blockquote>
            </figure>

            {/* Dot indicators */}
            <div
              role="tablist"
              aria-label="Testimonials"
              className="flex gap-2.5"
            >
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
                      ? "w-6 h-2.5 bg-motley-coral"
                      : "w-2.5 h-2.5 bg-soft-sand hover:bg-soft-sand/80"
                  }`}
                />
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
