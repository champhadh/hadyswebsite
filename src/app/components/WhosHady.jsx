"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

const slides = [
  {
    title: "I love cooking food",
    cols: 6,
    photos: Array.from(
      { length: 30 },
      (_, i) => `/images/foodimg/food${i + 1}.jpg`
    ),
  },
  {
    title: "Fitness & Nature",
    cols: 3,
    photos: Array.from(
      { length: 6 },
      (_, i) => `/images/fitnessimg/fitness${i + 1}.jpg`
    ),
  },
  {
    title: "Fashion",
    cols: 3,
    portrait: true,
    photos: [1, 2, 4, 5, 6, 7, 8, 9, 10].map(
      (n) => `/images/fashionimg/fit${n}.jpg`
    ),
  },
];

const WhosHady = () => {
  const [index, setIndex] = useState(0);
  const [pausedUntil, setPausedUntil] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const touchStartX = useRef(null);
  const didSwipe = useRef(false);

  const goTo = useCallback((next) => {
    setIndex(((next % slides.length) + slides.length) % slides.length);
    setPausedUntil(Date.now() + 8000);
  }, []);

  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const lightboxPrev = useCallback(() => {
    setLightbox((current) => {
      if (!current) return null;
      const photos = slides[current.slideIndex].photos;
      return {
        ...current,
        photoIndex: (current.photoIndex - 1 + photos.length) % photos.length,
      };
    });
  }, []);

  const lightboxNext = useCallback(() => {
    setLightbox((current) => {
      if (!current) return null;
      const photos = slides[current.slideIndex].photos;
      return {
        ...current,
        photoIndex: (current.photoIndex + 1) % photos.length,
      };
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (lightbox || Date.now() < pausedUntil) return;
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [pausedUntil, lightbox]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") lightboxPrev();
      if (e.key === "ArrowRight") lightboxNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, closeLightbox, lightboxPrev, lightboxNext]);

  const onPointerDown = (e) => {
    touchStartX.current = e.clientX ?? e.touches?.[0]?.clientX ?? null;
    didSwipe.current = false;
  };

  const onPointerUp = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.clientX ?? e.changedTouches?.[0]?.clientX ?? null;
    if (endX === null) return;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    didSwipe.current = true;
    if (delta < 0) next();
    else prev();
  };

  const openPhoto = (e, photoIndex) => {
    e.stopPropagation();
    if (didSwipe.current) return;
    setLightbox({ slideIndex: index, photoIndex });
    setPausedUntil(Date.now() + 8000);
  };

  const slide = slides[index];
  const lightboxPhoto =
    lightbox && slides[lightbox.slideIndex].photos[lightbox.photoIndex];
  const lightboxCount =
    lightbox && slides[lightbox.slideIndex].photos.length;

  return (
    <section className="mb-20 lg:mb-0">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-white">Who&apos;s Hady?</h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="h-8 w-8 rounded-full border border-white/20 text-hacker-muted hover:text-white hover:border-white/40 transition-colors"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="h-8 w-8 rounded-full border border-white/20 text-hacker-muted hover:text-white hover:border-white/40 transition-colors"
          >
            ›
          </button>
        </div>
      </div>

      <div
        className="relative select-none"
        onMouseDown={onPointerDown}
        onMouseUp={onPointerUp}
        onTouchStart={onPointerDown}
        onTouchEnd={onPointerUp}
      >
        <div
          key={slide.title}
          className={`grid gap-1.5 animate-[fade-up_0.45s_ease-out] ${
            slide.cols === 6 ? "grid-cols-6" : "grid-cols-3"
          }`}
        >
          {slide.photos.map((src, i) => (
            <button
              key={`${slide.title}-${i}`}
              type="button"
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              onClick={(e) => openPhoto(e, i)}
              aria-label={`Open ${slide.title} photo ${i + 1}`}
              className={`relative overflow-hidden border border-white/10 bg-white/5 cursor-pointer transition-transform hover:scale-[1.02] hover:border-white/30 ${
                slide.cols === 6 ? "rounded-md" : "rounded-xl"
              } ${slide.portrait ? "aspect-[3/4]" : "aspect-square"}`}
            >
              <Image
                src={src}
                alt={`${slide.title} photo ${i + 1}`}
                fill
                sizes={
                  slide.cols === 6
                    ? "(max-width: 768px) 16vw, 70px"
                    : "(max-width: 768px) 33vw, 180px"
                }
                className={`object-cover ${
                  slide.portrait ? "object-top" : "object-center"
                }`}
                unoptimized
                draggable={false}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mt-4">
          <p className="font-mono text-sm text-hacker-muted">{slide.title}</p>
          <p className="font-mono text-xs text-hacker-muted">
            {index + 1} / {slides.length}
          </p>
        </div>

        <div className="flex gap-2 mt-3">
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${s.title}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index
                  ? "w-6 bg-white"
                  : "w-1.5 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {lightbox && lightboxPhoto && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              lightboxPrev();
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 z-10 h-10 w-10 rounded-full border border-white/20 bg-black/40 text-white hover:bg-white/10"
          >
            ‹
          </button>

          <div
            className="relative max-w-[min(90vw,900px)] max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo"
              className="absolute top-2 right-2 z-10 h-9 w-9 rounded-full border border-white/25 bg-black/60 text-white text-sm hover:bg-black/80"
            >
              ✕
            </button>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightboxPhoto}
              alt={`${slides[lightbox.slideIndex].title} photo ${
                lightbox.photoIndex + 1
              }`}
              className="max-h-[85vh] max-w-full w-auto h-auto object-contain rounded-lg block"
            />

            <p className="mt-3 text-center font-mono text-xs text-hacker-muted">
              {lightbox.photoIndex + 1} / {lightboxCount}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              lightboxNext();
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 z-10 h-10 w-10 rounded-full border border-white/20 bg-black/40 text-white hover:bg-white/10"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
};

export default WhosHady;
