"use client";

import { useRef } from "react";
import { useGT } from "gt-next/client";
import MovieCard from "./MovieCard";
import type { Movie } from "@/data/movies";

export default function MovieCarousel({
  title,
  movies,
}: {
  title: React.ReactNode;
  movies: Movie[];
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const gt = useGT();

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = dir === "left" ? -600 : 600;
    scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  if (movies.length === 0) return null;

  return (
    <div className="mb-10">
      <h2 className="text-white text-xl font-semibold mb-4 px-4 sm:px-0">
        {title}
      </h2>
      <div className="relative group/carousel">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-0 bottom-8 z-10 w-10 bg-gradient-to-r from-[#141414] to-transparent opacity-0 group-hover/carousel:opacity-100 transition-opacity flex items-center justify-center text-white"
          aria-label={gt("Scroll left")}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory px-4 sm:px-0"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {movies.map((movie) => (
            <div key={movie.id} className="snap-start">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-0 bottom-8 z-10 w-10 bg-gradient-to-l from-[#141414] to-transparent opacity-0 group-hover/carousel:opacity-100 transition-opacity flex items-center justify-center text-white"
          aria-label={gt("Scroll right")}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
