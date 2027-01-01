"use client";

import { Children, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const arrowClass =
  "absolute top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-foundation-white/90 text-foundation-ink shadow-[var(--shadow-action-subtle)] transition-colors outline-none hover:bg-foundation-white focus-visible:ring-3 focus-visible:ring-foundation-ink/60";

/** Native scroll-snap slider: swipe, trackpad and arrow keys work without extra JS. */
export default function MediaSlider({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const slides = Children.toArray(children);

  const goTo = (index: number) => {
    const element = track.current;
    if (!element) return;
    const next = (index + slides.length) % slides.length;
    element.scrollTo({ left: next * element.clientWidth });
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="relative">
        <div
          ref={track}
          data-slider-track
          tabIndex={0}
          role="group"
          aria-label={`${label} slides`}
          onScroll={({ currentTarget }) =>
            setActive(
              Math.round(currentTarget.scrollLeft / currentTarget.clientWidth),
            )
          }
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-xl outline-none [scrollbar-width:none] focus-visible:ring-3 focus-visible:ring-foundation-ink/60 motion-safe:scroll-smooth md:rounded-2xl [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              className="w-full shrink-0 snap-start snap-always"
            >
              {slide}
            </div>
          ))}
        </div>
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => goTo(active - 1)}
          className={cn(arrowClass, "left-3")}
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => goTo(active + 1)}
          className={cn(arrowClass, "right-3")}
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>
      <div className="mt-3 flex flex-wrap justify-center">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Show slide ${index + 1}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => goTo(index)}
            className="group flex h-6 min-w-6 items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-foundation-ink/60"
          >
            <span
              className={cn(
                "h-2 rounded-full transition-all motion-reduce:transition-none",
                index === active
                  ? "w-5 bg-foundation-accent"
                  : "w-2 bg-foundation-gold group-hover:bg-foundation-accent",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
