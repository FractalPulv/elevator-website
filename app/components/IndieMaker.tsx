// One person at a laptop, lit only by the screen: the whole studio. A plain silhouette
// on purpose, so it reads as "a person" rather than a portrait.
export function IndieMaker() {
  return (
    <div className="indie mt-auto pt-6" aria-hidden="true">
      <svg viewBox="0 0 240 170" className="w-full">
        <defs>
          <radialGradient id="indie-glow">
            <stop offset="0" stopColor="var(--accent)" stopOpacity="0.38" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="indie-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--text-3)" stopOpacity="0.55" />
            <stop offset="1" stopColor="var(--text-3)" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="indie-lid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a3a46" />
            <stop offset="1" stopColor="#212129" />
          </linearGradient>
        </defs>

        {/* the screen's light on the wall */}
        <ellipse cx="120" cy="96" rx="118" ry="72" fill="url(#indie-glow)" />

        {/* the person: head, then shoulders and arms reaching for the keyboard */}
        <circle cx="120" cy="52" r="21" fill="url(#indie-body)" />
        <path
          d="M72 150 C74 108 92 86 120 86 C148 86 166 108 168 150 Z"
          fill="url(#indie-body)"
        />

        {/* the laptop, back towards us: the open lid leans our way, so its top
            edge is the wider one, lit by the screen */}
        <path
          d="M82 106 H158 Q162 106 161.6 110 L157 150 H83 L78.4 110 Q78 106 82 106 Z"
          fill="url(#indie-lid)"
        />
        <path
          d="M82 106.6 H158"
          stroke="var(--accent)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <rect x="114" y="123" width="12" height="12" rx="3.5" fill="var(--accent)" />
        <rect x="81" y="149.5" width="78" height="3.5" rx="1.75" fill="#4a4a57" />

        {/* a mug */}
        <path
          d="M200 139.5 h2.5 a4 4 0 0 1 0 8 h-2.5"
          fill="none"
          stroke="#3a3a46"
          strokeWidth="2.4"
        />
        <path d="M185 135 H201 V149 Q201 153 197 153 H189 Q185 153 185 149 Z" fill="#3a3a46" />

        {/* the desk */}
        <rect x="24" y="153" width="192" height="3" rx="1.5" fill="#2b2b33" />
      </svg>
    </div>
  );
}
