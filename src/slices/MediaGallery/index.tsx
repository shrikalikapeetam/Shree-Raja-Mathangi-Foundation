import AnimatedSection from "@/components/AnimatedSection";
import ImageLightbox from "@/components/ImageLightbox";
import PrismicMedia, { hasMedia } from "@/components/PrismicMedia";
import { getVideoSource } from "@/lib/video";
import { isFilled, type Content } from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import { PrismicRichText, type SliceComponentProps } from "@prismicio/react";

const sizes =
  "(min-width: 1280px) 395px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

export default function MediaGallery({
  slice,
}: SliceComponentProps<Content.MediaGallerySlice>) {
  const { anchor_id, title, description } = slice.primary;
  const items = slice.primary.media.filter(hasMedia);

  return (
    <AnimatedSection
      id={anchor_id || undefined}
      className="container section-my flex flex-col gap-6 sm:gap-7 md:gap-8 lg:gap-9 xl:gap-10"
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      {(isFilled.richText(title) || isFilled.richText(description)) && (
        <header
          data-reveal="up"
          className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center"
        >
          <div className="text-foundation-ink wrap-anywhere">
            <PrismicRichText field={title} />
          </div>
          <div className="text-foundation-body wrap-anywhere">
            <PrismicRichText field={description} />
          </div>
        </header>
      )}
      {items.length > 0 && (
        <ul
          data-stagger
          className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 md:gap-5 lg:grid-cols-3 xl:gap-6"
        >
          {items.map((item, index) => {
            const label =
              item.caption || item.image.alt || `Gallery item ${index + 1}`;
            const media = (
              <PrismicMedia
                image={item.image}
                video={item.video}
                title={label}
                sizes={sizes}
              />
            );
            return (
              <li key={index} className="min-w-0">
                <figure className="m-0 flex flex-col gap-3">
                  <div className="slice-image relative aspect-[3/2] overflow-hidden rounded-xl bg-legacy-surface md:rounded-2xl">
                    {getVideoSource(item.video) || !isFilled.image(item.image) ? (
                      media
                    ) : (
                      <ImageLightbox
                        title={label}
                        full={
                          <PrismicNextImage
                            field={{
                              ...item.image,
                              alt: item.image.alt || label,
                            }}
                            fallbackAlt=""
                            imgixParams={{ q: 70 }}
                            fill
                            sizes="100vw"
                            className="object-contain"
                          />
                        }
                      >
                        {media}
                      </ImageLightbox>
                    )}
                  </div>
                  {item.caption && (
                    <figcaption className="text-center text-base text-foundation-body wrap-anywhere">
                      {item.caption}
                    </figcaption>
                  )}
                </figure>
              </li>
            );
          })}
        </ul>
      )}
    </AnimatedSection>
  );
}
