"use client";

import { type ComponentProps, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export function FocusedHeading({ className, ...props }: ComponentProps<"h1">) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return <h1 ref={headingRef} tabIndex={-1} className={cn("outline-none", className)} {...props} />;
}
