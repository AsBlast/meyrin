import type { Album } from '../../types/schemas';

export function Picture({ image, sizes }: { image: NonNullable<Album['image']>; sizes: string }) {
  const set = (ext: string) =>
    image.widths.map((w) => `${image.base}-${w}.${ext} ${w}w`).join(', ');
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`${image.base}-${image.widths[0]}.jpg`}
        srcSet={set('jpg')}
        sizes={sizes}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}
