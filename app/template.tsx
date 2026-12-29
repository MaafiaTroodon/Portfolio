"use client";

import { motion } from "framer-motion";
import { useReduced } from "@/lib/use-reduced";
import { useEffect, useState } from "react";

let first = true;

/** Between pages, four strokes lift away. Skipped on the first load so nothing delays reading. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReduced();
  const [wipe] = useState(() => !first);
  useEffect(() => {
    first = false;
  }, []);
  return (
    <>
      {children}
      {wipe && !reduce && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[65] grid grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <motion.span key={i} className="-mr-px bg-optic" style={{ originY: i % 2 ? 1 : 0 }} initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1], delay: 0.04 + i * 0.05 }} />
          ))}
        </div>
      )}
    </>
  );
}
