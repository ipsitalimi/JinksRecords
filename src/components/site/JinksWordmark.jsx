/**
 * JinksRecords wordmark — a bespoke vector mark built to echo the JINKS vinyl
 * centre-label: a four-pointed sparkle, the JINKS lettering with an ornate J
 * terminal, a sweeping underline ("swoosh") that tapers from the J to past
 * the S, the widely-spaced RECORDS, and a wireframe globe.
 *
 * The J, swoosh, star and globe are hand-drawn vector; the letterforms sit on
 * the house condensed display face as a faithful base. Scales to its container.
 */
export default function JinksWordmark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 720 420"
      className={className}
      role="img"
      aria-label="Jinks Records"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
    >
      {/* four-pointed star / sparkle above the wordmark */}
      <path d="M360 16 C 362 30, 369 37, 384 40 C 369 43, 362 50, 360 58 C 358 50, 351 43, 336 40 C 351 37, 358 30, 360 16 Z" />

      {/* JINKS */}
      <text
        x="360"
        y="252"
        textAnchor="middle"
        fontFamily="'Anton', 'Arial Narrow', sans-serif"
        fontSize="190"
        letterSpacing="-3"
      >
        JINKS
      </text>

      {/* sweeping underline from the J, tapering past the S */}
      <path d="M146,246 C250,278 432,278 574,232 C432,258 250,258 146,252 Z" />

      {/* ornate J terminal curl */}
      <path
        d="M130,246 C 114,244 104,258 114,270 C 126,280 142,272 140,260"
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
      />

      {/* RECORDS — widely spaced */}
      <text
        x="360"
        y="326"
        textAnchor="middle"
        fontFamily="'Anton', 'Arial Narrow', sans-serif"
        fontSize="32"
        letterSpacing="15"
      >
        RECORDS
      </text>

      {/* wireframe globe */}
      <g transform="translate(360,372)" fill="none" stroke="currentColor" strokeWidth="2.4">
        <circle r="22" />
        <ellipse rx="8.5" ry="22" />
        <ellipse rx="17" ry="22" />
        <line x1="-22" y1="0" x2="22" y2="0" />
        <line x1="-19" y1="-11" x2="19" y2="-11" />
        <line x1="-19" y1="11" x2="19" y2="11" />
      </g>
    </svg>
  );
}