// Responsive WebP photo. Files live in /public/i as <name>-480.webp and <name>-960.webp
// (the hero is <name>-800.webp and <name>-1600.webp).
type Props = { name: string; alt: string; sizes?: string; eager?: boolean; hero?: boolean; className?: string; w?: number; h?: number };

export default function Pic({ name, alt, sizes = '(max-width: 760px) 50vw, 300px', eager, hero, className, w = 960, h = 960 }: Props) {
  const [s, l] = hero ? [800, 1600] : [480, 960];
  return (
    <img
      src={`/i/${name}-${l}.webp`}
      srcSet={`/i/${name}-${s}.webp ${s}w, /i/${name}-${l}.webp ${hero ? 1536 : l}w`}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      className={className}
    />
  );
}
