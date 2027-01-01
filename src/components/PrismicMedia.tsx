import {
  asImageSrc,
  isFilled,
  type ImageField,
  type LinkField,
} from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import SlideVideo from "@/components/SlideVideo";
import { getVideoSource } from "@/lib/video";

export type MediaItem = { image: ImageField; video?: LinkField | null };

export const hasMedia = ({ image, video }: MediaItem) =>
  isFilled.image(image) || getVideoSource(video) !== null;

/** Fills its positioned parent with a video, or an image when no video is set. */
export default function PrismicMedia({
  image,
  video,
  title,
  sizes,
}: MediaItem & { title: string; sizes: string }) {
  const source = getVideoSource(video);
  if (source) {
    return (
      <SlideVideo
        source={source}
        poster={
          asImageSrc(image, { w: 1200, h: 800, fit: "crop", q: 50 }) ??
          undefined
        }
        title={image.alt || title}
      />
    );
  }
  if (!isFilled.image(image)) return null;
  return (
    <PrismicNextImage
      field={{ ...image, alt: image.alt || title }}
      fallbackAlt=""
      imgixParams={{ q: 40 }}
      fill
      sizes={sizes}
      className="object-cover"
    />
  );
}
