"use client";

import type { RefObject } from "react";

type CustomCursorProps = {
  dotRef: RefObject<HTMLDivElement | null>;
  ringRef: RefObject<HTMLDivElement | null>;
};

export function CustomCursor({ dotRef, ringRef }: CustomCursorProps) {
  return (
    <>
      <div ref={dotRef} className="cursor-dot" id="cursorDot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" id="cursorRing" aria-hidden="true" />
    </>
  );
}
