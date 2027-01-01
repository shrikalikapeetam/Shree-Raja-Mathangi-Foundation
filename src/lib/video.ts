import { asLink, type LinkField } from "@prismicio/client";
import type { VideoSource } from "@/components/SlideVideo";

/** Accepts an uploaded media file, a direct video URL, or any common YouTube URL. */
export function getVideoSource(
  field: LinkField | null | undefined,
): VideoSource | null {
  if (!field || field.link_type === "Document") return null;
  const url = asLink(field);
  if (!url || !URL.canParse(url)) return null;
  const { hostname, pathname, searchParams } = new URL(url);
  const host = hostname.replace(/^(www|m)\./, "");

  let id: string | null | undefined;
  if (host === "youtu.be") id = pathname.split("/")[1];
  else if (host === "youtube.com" || host === "youtube-nocookie.com")
    id =
      searchParams.get("v") ||
      pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];
  if (id && /^[\w-]{11}$/.test(id)) return { kind: "youtube", id };

  return /\.(mp4|webm|mov|m4v)$/i.test(pathname) ? { kind: "file", url } : null;
}
