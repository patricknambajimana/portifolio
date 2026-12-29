const diamond = (cx: number, cy: number, r: number) =>
  `M${cx} ${cy - r}L${cx + r} ${cy}L${cx} ${cy + r}L${cx - r} ${cy}Z`;

const corners = (r: number) =>
  [0, 80].flatMap((x) => [0, 80].map((y) => diamond(x, y, r))).join("");

/** Nested diamonds after imigongo, the geometric relief painting of eastern Rwanda. */
export default function Imigongo({ id, className }: { id: string; className: string }) {
  return (
    <svg aria-hidden="true" className={`block w-full ${className}`}>
      <defs>
        <pattern id={id} width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="#0f6b4c" />
          <path d={corners(31)} fill="#041d16" />
          <path d={corners(20)} fill="#86cdf7" />
          <path d={corners(9)} fill="#041d16" />
          <path d={diamond(40, 40, 40)} fill="#041d16" />
          <path d={diamond(40, 40, 31)} fill="#ffce45" />
          <path d={diamond(40, 40, 22)} fill="#0f6b4c" />
          <path d={diamond(40, 40, 13)} fill="#f1f8f4" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
