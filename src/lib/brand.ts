/**
 * Brand images generated at build time from the ORIGINAL logo file.
 * The original in assets/logos/ is only read, never modified. Astro writes
 * optimized copies (resized, compressed) into the build output.
 */
import { getImage } from 'astro:assets';
import emblem from '../../assets/logos/Luxury RBLS Holdings Emblem.png';

export { emblem };

export async function getBrandImages() {
  const [favicon, appleTouch, social] = await Promise.all([
    getImage({ src: emblem, width: 48, height: 48, format: 'png' }),
    getImage({ src: emblem, width: 180, height: 180, format: 'png' }),
    getImage({ src: emblem, width: 1200, height: 1200, format: 'jpg', quality: 85 }),
  ]);
  return { favicon, appleTouch, social };
}
