// Адаптивные изображения.
import { Box } from '@mui/material';

export default function ProductImage({ image, alt, hero = false, sizes = '(min-width: 900px) 350px, 90vw', sx = {} }) {
  const base = `${import.meta.env.BASE_URL}images/`;
  const srcSet = (name, ext, widths) => widths.map(w => `${base}${name}-${w}.${ext} ${w}w`).join(', ');
  return <picture>
    {hero && <source media="(max-width: 767px)" type="image/webp" srcSet={srcSet('hero-roses-square', 'webp', [480, 720])} sizes="90vw" />}
    <source type="image/webp" srcSet={srcSet(image, 'webp', [400, 800, 1200])} sizes={sizes} />
    <Box component="img" src={`${base}${image}-800.jpg`} srcSet={srcSet(image, 'jpg', [400, 800, 1200])} sizes={sizes} alt={alt} loading={hero ? 'eager' : 'lazy'} sx={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', ...sx }} />
  </picture>;
}
