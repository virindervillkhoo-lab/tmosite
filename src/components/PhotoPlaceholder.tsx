function CameraIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

export default function PhotoPlaceholder({ label }: { label: string }) {
  return (
    <div className="w-full h-full bg-soft-sand flex flex-col items-center justify-center gap-3">
      <div className="rounded-2xl bg-warm-cream/60 p-5 flex flex-col items-center gap-3">
        <CameraIcon className="w-7 h-7 text-charcoal/30" />
        <p className="font-sans text-caption text-charcoal/35 tracking-wide">
          Photo: {label}
        </p>
      </div>
    </div>
  );
}
