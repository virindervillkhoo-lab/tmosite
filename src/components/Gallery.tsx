"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ReelEmbed from "./ReelEmbed";

function ChevronLeft() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-4 h-4">
      <path d="M13 16l-5-6 5-6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-4 h-4">
      <path d="M7 4l5 6-5 6" />
    </svg>
  );
}

type ImageItem = { src: string; label: string };
type ReelItem  = { url: string };

const images: ImageItem[] = [
  { src: "/images/gallery/photo-1.jpg", label: "Motley Otters class photo 1" },
  { src: "/images/gallery/photo-2.jpg", label: "Motley Otters class photo 2" },
  { src: "/images/gallery/photo-3.jpg", label: "Motley Otters class photo 3" },
  { src: "/images/gallery/photo-4.jpg", label: "Motley Otters class photo 4" },
  { src: "/images/gallery/photo-5.jpg", label: "Motley Otters class photo 5" },
];

// ─── PASTE INSTAGRAM REEL URLS HERE ──────────────────────────────────────────
// Replace each "https://www.instagram.com/reel/PLACEHOLDER/" with the real URL.
// Add or remove objects to match the number of reels you have.
const reels: ReelItem[] = [
  { url: "https://www.instagram.com/reel/PLACEHOLDER_1/" },
  { url: "https://www.instagram.com/reel/PLACEHOLDER_2/" },
  { url: "https://www.instagram.com/reel/PLACEHOLDER_3/" },
  { url: "https://www.instagram.com/reel/PLACEHOLDER_4/" },
  { url: "https://www.instagram.com/reel/PLACEHOLDER_5/" },
  { url: "https://www.instagram.com/reel/PLACEHOLDER_6/" },
];
// ─────────────────────────────────────────────────────────────────────────────

type Tab = "images" | "reels";

export default function Gallery() {
  // Tab switcher hidden — activeTab hardcoded to "images" until Reels URLs are ready.
  // To re-enable: restore useState<Tab>("images") here and uncomment the tablist below.
  const activeTab: Tab = "images";
  const [page, setPage]           = useState(0);
  const [perPage, setPerPage]     = useState(3);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = (matches: boolean) => {
      setPerPage(matches ? 1 : 3);
      setPage(0);
    };
    update(mq.matches);
    const handler = (e: MediaQueryListEvent) => update(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const items      = activeTab === "images" ? images : reels;
  const totalPages = Math.ceil(items.length / perPage);
  const pageItems  = items.slice(page * perPage, (page + 1) * perPage);

  const arrowClass =
    "w-10 h-10 shrink-0 rounded-full bg-soft-sand text-charcoal flex items-center justify-center " +
    "hover:bg-motley-teal hover:text-white transition-colors duration-150 " +
    "disabled:opacity-30 disabled:cursor-not-allowed";

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-t border-soft-sand mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28"
    >
      {/* Header */}
      {/* Tab switcher removed — re-enable by restoring the tablist div below and the activeTab state above. */}
      <div className="flex flex-col gap-2 mb-10">
        <p className="font-sans text-caption font-semibold uppercase tracking-widest text-motley-teal">
          A Peek Inside
        </p>
        <h2
          id="gallery-heading"
          className="font-display text-heading font-extrabold text-charcoal"
        >
          Moments At Motley Otters
        </h2>
      </div>

      {/* TAB SWITCHER — hidden until Reels URLs are ready. To re-enable:
          1. Restore useState<Tab>("images") for activeTab above.
          2. Uncomment this block.
      <div
        role="tablist"
        aria-label="Gallery type"
        className="flex gap-2 bg-soft-sand/50 rounded-pill p-1 self-start sm:self-auto shrink-0"
      >
        {(["images", "reels"] as Tab[]).map((tab) => (
          <button
            key={tab}
            role="tab"
            type="button"
            aria-selected={activeTab === tab}
            onClick={() => switchTab(tab)}
            className={`font-sans text-ui font-semibold px-5 py-2 rounded-pill transition-colors duration-150 capitalize ${
              activeTab === tab
                ? "bg-motley-teal text-white"
                : "text-charcoal/60 hover:text-charcoal"
            }`}
          >
            {tab === "images" ? "Photos" : "Reels"}
          </button>
        ))}
      </div>
      */}

      {/* Arrow + items row */}
      <div className="flex items-center gap-3 sm:gap-5">

        <button
          type="button"
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={page === 0}
          aria-label="Previous"
          className={arrowClass}
        >
          <ChevronLeft />
        </button>

        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {activeTab === "images"
            ? (pageItems as ImageItem[]).map((item) => (
                <div key={item.src} className="aspect-[4/3] rounded-2xl overflow-hidden relative">
                  <Image src={item.src} alt={item.label} fill className="object-cover" />
                </div>
              ))
            : (pageItems as ReelItem[]).map((item) => (
                <div key={item.url} className="h-64 sm:h-72 rounded-2xl overflow-hidden">
                  <ReelEmbed url={item.url} />
                </div>
              ))
          }
        </div>

        <button
          type="button"
          onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
          disabled={page >= totalPages - 1}
          aria-label="Next"
          className={arrowClass}
        >
          <ChevronRight />
        </button>

      </div>

      {/* Page counter */}
      <p className="font-sans text-caption text-charcoal/40 text-center mt-6 tabular-nums">
        {page + 1} / {totalPages}
      </p>

    </section>
  );
}
