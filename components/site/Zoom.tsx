"use client";

import { X } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

/** Opens an image or PDF full screen in a native dialog (focus trap and Escape come free). */
export function Zoom({ src, alt, title, pdf, children, className }: { src: string; alt: string; title: string; pdf?: boolean; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const show = () => {
    setOpen(true);
    ref.current?.showModal();
    document.body.style.overflow = "hidden";
  };
  return (
    <>
      <button type="button" onClick={show} className={className} aria-haspopup="dialog" aria-label={typeof children === "string" ? undefined : `Enlarge: ${title}`}>
        {children}
      </button>
      <dialog
        ref={ref}
        aria-label={title}
        onClose={() => {
          setOpen(false);
          document.body.style.overflow = "";
        }}
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        className="m-auto max-h-[94dvh] w-[min(96vw,100rem)] max-w-none overflow-visible bg-transparent p-0 text-chalk"
      >
        {open && (
          <div className="flex max-h-[94dvh] flex-col">
            <div className="flex items-center justify-between gap-4 pb-3">
              <p className="font-semibold">{title}</p>
              <button type="button" onClick={() => ref.current?.close()} className="flex h-11 w-11 shrink-0 items-center justify-center bg-optic text-ink" aria-label="Close">
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
            {pdf ? (
              <>
                <iframe src={`${src}#view=FitH`} title={title} className="h-[78dvh] w-full bg-white" />
                <a href={src} target="_blank" rel="noopener" className="link mt-2 self-start">
                  Open the PDF in a new tab
                </a>
              </>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- natural size, shown on demand
              <img src={src} alt={alt} className="mx-auto min-h-0 max-w-full object-contain" style={{ maxHeight: "84dvh" }} />
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
