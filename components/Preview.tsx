"use client";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import type { Project } from "@/data/projects";

export default function Preview({ project: p }: { project: Project }) {
  const photos = [
    { src: p.image, alt: p.imageAlt, label: p.title },
    ...p.photos,
  ];
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  const active = photos[index];
  const [direction, setDirection] = useState(1);
  function advance(step: number) {
    setDirection(step);
    setIndex((i) => (i + step + photos.length) % photos.length);
  }
  function keys(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      advance(e.key === "ArrowRight" ? 1 : -1);
    }
  }
  const controls = (
    <div className="deck-controls">
      <button
        aria-label={"Previous " + p.title + " photo"}
        onClick={() => advance(-1)}
      >
        <ArrowLeft size={19} />
      </button>
      <span aria-live="polite">
        {index + 1} / {photos.length}
      </span>
      <button
        aria-label={"Next " + p.title + " photo"}
        onClick={() => advance(1)}
      >
        <ArrowRight size={19} />
      </button>
    </div>
  );
  return (
    <div
      className="album"
      role="group"
      aria-label={p.title + " screenshots"}
      onKeyDown={keys}
    >
      <div className="stack">
        {[...photos].map((_, depth) => {
          const n = (index + depth) % photos.length,
            photo = photos[n];
          return (
            <motion.figure
              key={photo.src}
              className="print"
              aria-hidden={depth > 0}
              style={{ zIndex: photos.length - depth, touchAction: "pan-y" }}
              initial={false}
              animate={{
                rotate:
                  depth === 0
                    ? p.slug === "alphasignal"
                      ? -3
                      : 2
                    : depth === 1
                      ? 6 * direction
                      : -7 * direction,
                scale: 1 - depth * 0.036,
                x: 0,
                y: depth * 2,
              }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 270, damping: 26 }
              }
              drag={depth === 0 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.68}
              dragSnapToOrigin
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 44)
                  advance(info.offset.x < 0 ? 1 : -1);
              }}
            >
              <Image
                width={1440}
                height={960}
                src={photo.src}
                alt={photo.alt}
                draggable={false}
                loading={depth ? "lazy" : undefined}
                sizes="(max-width:930px) 82vw, 46vw"
              />
              <figcaption>
                {photo.label}
                <span>0{n + 1}</span>
              </figcaption>
            </motion.figure>
          );
        })}
      </div>
      <div className="album-tools">
        <span className="drag-note" aria-hidden="true">
          <svg
            viewBox="0 0 55 28"
            width="46"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M53 24Q21 29 6 4m-2 14L5 3l14 4" />
          </svg>
          Drag to flip
        </span>
        {controls}
        <button
          aria-label={"Enlarge " + p.title + " screenshot"}
          onClick={() => dialog.current?.showModal()}
        >
          <Expand size={17} />
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-label={p.title + " photo viewer"}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <Image
            src={active.src}
            width={1440}
            height={960}
            alt={active.alt}
            sizes="94vw"
          />
          <div className="album-tools">
            <span>{active.label}</span>
            {controls}
            <button
              aria-label="Close photo viewer"
              onClick={() => dialog.current?.close()}
            >
              <X size={22} />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
