export default function Logomark({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <circle cx="22" cy="22" r="20" stroke="#ece4d8" strokeWidth="1.5" />
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (360 / 8) * i;
        return (
          <path
            key={i}
            d="M22 22 L22 5 A17 17 0 0 1 33.4 9.6 Z"
            fill={i % 2 === 0 ? "#a4293a" : "#cead77"}
            opacity={i % 2 === 0 ? 0.9 : 0.55}
            transform={`rotate(${angle} 22 22) scale(0.62)`}
            style={{ transformOrigin: "22px 22px" }}
          />
        );
      })}
      <circle cx="22" cy="22" r="20" fill="none" stroke="#a4293a" strokeWidth="1.5" />
    </svg>
  );
}
