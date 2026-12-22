export default function Stamp() {
  return (
    <svg
      className="postmark"
      aria-hidden="true"
      viewBox="0 0 216 130"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="149" cy="65" r="59" />
      <circle cx="149" cy="65" r="55" strokeWidth=".8" />
      <circle cx="149" cy="65" r="36" strokeDasharray="2 3" />
      <g fill="currentColor" stroke="none" textAnchor="middle">
        <text x="149" y="58" fontSize="19" fontWeight="bold" letterSpacing="2">
          PUNE
        </text>
        <text x="149" y="77" fontSize="12">
          INDIA
        </text>
        <text x="149" y="94" fontSize="13">
          ✦
        </text>
        <text x="149" y="25" fontSize="10" letterSpacing="3">
          PICT
        </text>
        <text x="149" y="114" fontSize="10" letterSpacing="2">
          2027
        </text>
      </g>
      <path d="M120 64h57M113 42q35-29 71 0M114 89q35 30 70 0" />
      {[41, 51, 61, 71, 81].map((y) => (
        <path key={y} d={`M2 ${y}c38-19 64 21 105 0`} />
      ))}
    </svg>
  );
}
