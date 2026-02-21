"use client";

import { useState, useMemo } from "react";
import { T, Num, Plural } from "gt-next";
import { useGT } from "gt-next/client";
import MovieGrid from "@/components/MovieGrid";
import { searchMovies, movies } from "@/data/movies";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const gt = useGT();

  const genreLabels: Record<string, string> = {
    "Action": gt("Action"),
    "Comedy": gt("Comedy"),
    "Drama": gt("Drama"),
    "Horror": gt("Horror"),
    "Sci-Fi": gt("Sci-Fi"),
    "Thriller": gt("Thriller"),
    "Romance": gt("Romance"),
    "Animation": gt("Animation"),
    "Documentary": gt("Documentary"),
    "Fantasy": gt("Fantasy"),
  };

  const results = useMemo(() => {
    if (query.trim().length === 0) return [];
    return searchMovies(query);
  }, [query]);

  const suggestions = useMemo(() => {
    if (query.trim().length < 2) return [];
    return movies
      .filter((m) => m.title.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 5);
  }, [query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <T>
        <h1 className="text-3xl font-bold text-white mb-8">Search</h1>
      </T>

      {/* Search Input */}
      <div className="relative mb-8 max-w-2xl">
        <div className="relative">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={gt("Search movies, actors, genres...")}
            className="w-full bg-[#1f1f1f] text-white border border-neutral-700 rounded-lg pl-12 pr-4 py-3 text-lg focus:border-[#E50914] focus:outline-none transition-colors placeholder:text-neutral-600"
          />
        </div>

        {/* Autocomplete Dropdown */}
        {suggestions.length > 0 && query.trim().length >= 2 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-[#1f1f1f] border border-neutral-700 rounded-lg overflow-hidden z-20 shadow-xl">
            {suggestions.map((movie) => (
              <button
                key={movie.id}
                onClick={() => setQuery(movie.title)}
                className="w-full text-left px-4 py-3 hover:bg-neutral-800 transition-colors flex items-center gap-3"
              >
                <div
                  className={`w-10 h-14 rounded bg-gradient-to-br ${movie.gradient} flex-shrink-0`}
                />
                <div>
                  <p className="text-white text-sm font-medium">{movie.title}</p>
                  <p className="text-neutral-500 text-xs">
                    {movie.year} &middot; {movie.genres.map(g => genreLabels[g] || g).join(", ")}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results */}
      {query.trim().length > 0 && (
        <>
          <div className="mb-6 text-neutral-400 text-sm">
            <T>
              <Plural
                n={results.length}
                singular={<><Num>{results.length}</Num> result found</>}
                plural={<><Num>{results.length}</Num> results found</>}
              />
            </T>
          </div>
          {results.length > 0 ? (
            <MovieGrid movies={results} />
          ) : (
            <T>
              <div className="text-center py-20">
                <p className="text-neutral-500 text-lg">No results found. Try a different search term.</p>
              </div>
            </T>
          )}
        </>
      )}

      {query.trim().length === 0 && (
        <T>
          <div className="text-center py-20">
            <svg className="mx-auto mb-6 text-neutral-700" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <p className="text-neutral-500 text-lg">Start typing to search for movies, actors, or genres.</p>
          </div>
        </T>
      )}
    </div>
  );
}
