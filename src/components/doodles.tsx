/** Small hand-made shapes taken from the app: the icon's star and the empty photo slot's cloud. */

export function Star({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2.2l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"
        fill="currentColor"
        stroke="rgb(25 24 20 / 0.18)"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1.5c.8 5.6 4.9 9.7 10.5 10.5-5.6.8-9.7 4.9-10.5 10.5C11.2 16.9 7.1 12.8 1.5 12 7.1 11.2 11.2 7.1 12 1.5z" fill="currentColor" />
    </svg>
  );
}

export function Cloud({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 32" aria-hidden="true">
      <path
        d="M14 31a11 11 0 010-22 15 15 0 0128-3 11 11 0 0110 7 9 9 0 01-2 18z"
        fill="currentColor"
      />
    </svg>
  );
}

/** The rolling hills under every empty photo slot in the app. */
export function Hills({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 70C430 10 870 120 1440 40V160H0z" fill="#cadf8c" />
      <path d="M0 115C460 60 900 150 1440 90V160H0z" fill="#8fa332" />
    </svg>
  );
}

export function Squiggle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 24"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M3 15C40 7 150 5 197 12" stroke="currentColor" strokeWidth="14" strokeLinecap="round" />
    </svg>
  );
}
