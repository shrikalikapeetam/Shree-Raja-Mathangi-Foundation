"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

export type VideoSource =
  | { kind: "file"; url: string }
  | { kind: "youtube"; id: string };

/** Plays an uploaded video or a YouTube link, and pauses when its slide leaves view. */
export default function SlideVideo({
  source,
  poster,
  title,
}: {
  source: VideoSource;
  poster?: string;
  title: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = container.current;
    const track = element?.closest("[data-slider-track]");
    if (!element || !track) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || document.fullscreenElement) return;
        element.querySelector("video")?.pause();
        element
          .querySelector("iframe")
          ?.contentWindow?.postMessage(
            JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
            "https://www.youtube-nocookie.com",
          );
      },
      { root: track, threshold: 0.1 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className="absolute inset-0 bg-black">
      {source.kind === "file" ? (
        <video
          controls
          playsInline
          preload="metadata"
          // Without a poster, ask the browser to show an early frame.
          src={poster ? source.url : `${source.url}#t=0.1`}
          poster={poster}
          aria-label={title}
          className="size-full object-contain"
        />
      ) : playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${source.id}?autoplay=1&rel=0&enablejsapi=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="size-full border-0"
        />
      ) : (
        // YouTube's player only loads once the visitor asks for it.
        <button
          type="button"
          aria-label={`Play video: ${title}`}
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex cursor-pointer items-center justify-center outline-none"
        >
          <Image
            src={poster || `https://i.ytimg.com/vi/${source.id}/hqdefault.jpg`}
            alt=""
            fill
            unoptimized
            className="object-cover"
          />
          <span className="relative flex size-16 items-center justify-center rounded-full bg-foundation-accent text-foundation-white shadow-[var(--shadow-action)] group-focus-visible:ring-4 group-focus-visible:ring-foundation-white">
            <Play aria-hidden="true" className="ml-1 size-7 fill-current" />
          </span>
        </button>
      )}
    </div>
  );
}
