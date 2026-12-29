"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

// Logos that carry their own background fill the tile with it.
const own: Record<string, string> = { myworship: "bg-[#0a022c] p-0", "butchers-block": "bg-white p-[3%]", headstart: "bg-white p-[5%]" };

/** An employer's real logo on a tile. Every file is a vector, so it stays sharp at any size. If it fails to load, the name stands in. */
export function Logo({ src, org, className, style }: { src: string; org: string; className?: string; style?: CSSProperties }) {
  const [broken, setBroken] = useState(false);
  const [bg, pad] = (own[src.replace(/.*\/|\.svg/g, "")] ?? "bg-white p-[11%]").split(" ");
  return (
    <span style={style} className={cn("relative block shrink-0 overflow-hidden", bg, className)}>
      {broken ? (
        <span className="absolute inset-0 flex items-center justify-center bg-white p-1.5 text-center text-[0.8rem] font-semibold leading-tight text-ink">{org}</span>
      ) : (
        <Image src={src} alt={`${org} logo`} fill unoptimized onError={() => setBroken(true)} className={cn("object-contain", pad)} />
      )}
    </span>
  );
}
