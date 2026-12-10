"use client";

import Link from "next/link";
import { useId } from "react";

const firstW = "M11 21L19.5 40L27.5 23L35.5 40L44 21";
const secondW = "M20 25L28.5 44L36.5 27L44.5 44L53 25";

export function Mark({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <mask id={`${id}-a`} maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
          <rect width="64" height="64" fill="white" />
          <path d="M20 25L28.5 44M36.5 27L44.5 44" stroke="black" strokeWidth="7" />
        </mask>
        <mask id={`${id}-b`} maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
          <rect width="64" height="64" fill="white" />
          <path d="M27.5 23L35.5 40" stroke="black" strokeWidth="7" />
        </mask>
      </defs>
      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="2.2" />
      <g stroke="currentColor" strokeWidth="4.2" strokeLinecap="butt" strokeLinejoin="round">
        <path d={firstW} mask={`url(#${id}-a)`} />
        <path d={secondW} mask={`url(#${id}-b)`} />
        <path d="M8 21H14M41 21H47M17 25H23M50 25H56" strokeWidth="2.4" />
      </g>
    </svg>
  );
}
export default function Brand() {
  return (
    <Link href="/" className="brand brand-icon" aria-label="Wellspring and Watershed home">
      <Mark />
    </Link>
  );
}
