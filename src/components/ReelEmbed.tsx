"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

export default function ReelEmbed({ url }: { url: string }) {
  const [processed, setProcessed] = useState(false);

  useEffect(() => {
    function run() {
      window.instgrm!.Embeds.process();
      setProcessed(true);
    }

    if (window.instgrm) {
      run();
      return;
    }

    const existing = document.getElementById("ig-embed-js");
    if (!existing) {
      const s = document.createElement("script");
      s.id = "ig-embed-js";
      s.src = "https://www.instagram.com/embed.js";
      s.async = true;
      s.onload = run;
      document.body.appendChild(s);
    } else {
      const timer = setInterval(() => {
        if (window.instgrm) {
          clearInterval(timer);
          run();
        }
      }, 100);
      return () => clearInterval(timer);
    }
  }, [url]);

  return (
    <div className="w-full h-full overflow-y-auto">
      {!processed && (
        <div className="w-full h-full bg-soft-sand/50 flex items-center justify-center">
          <span className="font-sans text-caption text-charcoal/40 tracking-wide">Loading reel…</span>
        </div>
      )}
      <blockquote
        className="instagram-media"
        data-instgrm-permalink={url}
        data-instgrm-version="14"
        style={{ margin: "0 auto", maxWidth: "100%" }}
      />
    </div>
  );
}
