export default function Logomark({ size = 44 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/logo-icon.png"
      alt="Crimson Concepts"
      width={size}
      height={size}
      className="rounded-2xl object-cover flex-shrink-0"
      style={{ width: size, height: size }}
    />
  );
}
