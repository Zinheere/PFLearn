"use client";
import { useState } from "react";

export default function ZoomImage({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}
        className="block max-w-sm cursor-zoom-in">
        <img src={src} alt={alt} className="rounded-xl shadow-lg max-h-128" />
      </button>
      {open && (
        <button type="button" onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/50 p-4">
          <img src={src} alt={alt} className="m-0 max-h-full max-w-full rounded-xl" />
        </button>
      )}
    </>
  );
}