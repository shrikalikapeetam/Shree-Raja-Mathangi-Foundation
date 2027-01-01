"use client";

import type { ReactNode } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";

/** Opens the uncropped image in a dialog; `full` is only mounted while open. */
export default function ImageLightbox({
  children,
  full,
  title,
}: {
  children: ReactNode;
  full: ReactNode;
  title: string;
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label={`Enlarge image: ${title}`}
        className="absolute inset-0 cursor-zoom-in rounded-[inherit] outline-none focus-visible:ring-4 focus-visible:ring-foundation-ink/60 focus-visible:ring-inset"
      >
        {children}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[70] bg-black/85" />
        <Dialog.Popup className="fixed inset-4 z-[71] flex flex-col gap-3 outline-none sm:inset-8">
          <Dialog.Close
            aria-label="Close image"
            className="flex size-11 shrink-0 items-center justify-center self-end rounded-full bg-foundation-white text-foundation-ink outline-none focus-visible:ring-3 focus-visible:ring-foundation-gold"
          >
            <X aria-hidden="true" className="size-5" />
          </Dialog.Close>
          <div className="relative min-h-0 flex-1">{full}</div>
          <Dialog.Title className="text-center font-sans text-base font-medium text-white">
            {title}
          </Dialog.Title>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
