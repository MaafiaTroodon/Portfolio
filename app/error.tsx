"use client";

import { useEffect } from "react";
import { site } from "@/lib/content";

/** Shown inside the normal menu and footer when a page breaks. */
export default function PageError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <section data-tone="ink" className="flex min-h-[100svh] flex-col justify-end bg-ink pb-16 pt-32 text-chalk">
      <div className="wrap">
        <h1 className="display d-xl">
          Let<span className="text-optic">.</span>
        </h1>
        <p className="lead mt-6 max-w-[30rem]">Something clipped the net and this page didn’t load. Play the point again.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button type="button" onClick={reset} className="btn-optic">
            Try again
          </button>
          {/* A full page load, in case the app itself is what broke. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="link">Back to the start</a>
          <a href={`mailto:${site.email}`} className="link">Email me</a>
        </div>
      </div>
    </section>
  );
}
