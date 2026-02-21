"use client";

import Link from "next/link";
import { T, Var, Num, DateTime } from "gt-next";
import ContentRatingBadge from "./ContentRatingBadge";
import ListToggle from "./ListToggle";
import type { Movie } from "@/data/movies";

export default function HeroSection({ movie }: { movie: Movie }) {
  return (
    <div className={`relative h-[70vh] min-h-[500px] bg-gradient-to-br ${movie.gradient}`}>
      <img
        src={movie.backdrop}
        alt={movie.title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/90 to-transparent" />
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end pb-16">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <ContentRatingBadge rating={movie.contentRating} />
            <T>
              <span className="text-neutral-400 text-sm">
                <Num>{movie.year}</Num> &middot; <Num>{movie.runtime}</Num> min
              </span>
            </T>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            {movie.title}
          </h1>
          <T>
            <p className="text-neutral-300 text-lg mb-2 line-clamp-3">
              <Var>{movie.synopsis}</Var>
            </p>
            <p className="text-neutral-500 text-sm mb-6">
              Released: <DateTime>{new Date(movie.releaseDate)}</DateTime>
            </p>
          </T>
          <div className="flex items-center gap-4">
            <Link
              href={`/movie/${movie.id}`}
              className="bg-[#E50914] hover:bg-[#b5070f] text-white font-semibold px-8 py-3 rounded-md transition-colors flex items-center gap-2"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
              <T>View Details</T>
            </Link>
            <ListToggle movieId={movie.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
