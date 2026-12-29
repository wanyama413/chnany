export function Wordmark({ inverse = false, wide = false }) {
  const w = wide ? 1190 : 358;
  const h = wide ? 950 : 474;
  const symbol = wide ? 704 : 358;
  return (
    <svg
      className={wide ? "brand-mark brand-feature move-2" : "brand-mark"}
      viewBox={"0 0 " + w + " " + h}
      width={w}
      height={h}
      role="img"
      aria-label={wide ? "CHNANJ Membership Guidelines" : "CHNANJ"}
    >
      <image
        href="/brand-symbol.png"
        x={(w - symbol) / 2}
        y={wide ? 60 : 0}
        width={symbol}
        height={symbol}
      />
      <text
        x={w / 2}
        y={wide ? 885 : 466}
        fontFamily="avantgarde, sans-serif"
        fontSize={wide ? 124 : 73}
        fontWeight={400}
        textAnchor="middle"
        textLength={wide ? 580 : 305}
        lengthAdjust="spacingAndGlyphs"
        fill={inverse ? "#fff" : "#000"}
      >
        CHNANJ
      </text>
    </svg>
  );
}
