"use client";

import Link from "next/link";
import { T, Var, Num } from "gt-next";
import ContentRatingBadge from "./ContentRatingBadge";
import ListToggle from "./ListToggle";
import type { Movie } from "@/data/movies";

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <div className="group relative flex-shrink-0 w-[200px] sm:w-[220px]">
      <Link href={`/movie/${movie.id}`}>
        <div
          className={`aspect-[2/3] rounded-lg bg-gradient-to-br ${movie.gradient} relative overflow-hidden transition-transform group-hover:scale-105`}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white/80 font-bold text-lg text-center px-4 leading-tight">
              {movie.title}
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
            <T>
              <div className="flex items-center gap-2 text-xs text-neutral-300">
                <span className="text-yellow-400">
                  <Num>{movie.rating}</Num>
                </span>
                <span>
                  <Num>{movie.year}</Num>
                </span>
              </div>
            </T>
          </div>
          <div className="absolute top-2 left-2">
            <ContentRatingBadge rating={movie.contentRating} />
          </div>
        </div>
      </Link>
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <ListToggle movieId={movie.id} />
      </div>
      <div className="mt-2">
        <p className="text-white text-sm font-medium truncate">{movie.title}</p>
        <T>
          <p className="text-neutral-500 text-xs truncate">
            <Var>{movie.genres.join(" / ")}</Var>
          </p>
        </T>
      </div>
    </div>
  );
}
