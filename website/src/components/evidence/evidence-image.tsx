"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useRef } from "react";

type Props = { path: string; alt: string; caption: string; width: number; height: number };

export function EvidenceImage({ path, alt, caption, width, height }: Props) {
  const lightbox = useRef<HTMLDialogElement>(null);
  return <figure className="evidence-image">
    <button type="button" className="evidence-thumbnail" onClick={() => lightbox.current?.showModal()} aria-label={"Enlarge " + alt}>
      <Image src={path} alt={alt} width={width} height={height} unoptimized />
    </button>
    <figcaption>{caption}</figcaption>
    <dialog ref={lightbox} className="search-dialog image-dialog" aria-label={alt}>
      <button type="button" className="icon-btn" onClick={() => lightbox.current?.close()} aria-label="Close image"><X size={20} /></button>
      <Image src={path} alt={alt} width={width} height={height} loading="lazy" unoptimized />
    </dialog>
  </figure>;
}
