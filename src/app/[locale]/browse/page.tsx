"use client";

import { useState, useMemo } from "react";
import { T, Num, Plural } from "gt-next";
import { useGT } from "gt-next/client";
import MovieGrid from "@/components/MovieGrid";
import { movies, genres } from "@/data/movies";

const years = [2024, 2023];
const ratings = ["All", "8+", "7+", "6+"];

export default function BrowsePage() {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");
  const [selectedRating, setSelectedRating] = useState("All");
  const [sortBy, setSortBy] = useState<"rating" | "year" | "title">("rating");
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

  const filtered = useMemo(() => {
    let result = [...movies];
    if (selectedGenre !== "All") {
      result = result.filter((m) => m.genres.includes(selectedGenre));
    }
    if (selectedYear !== "All") {
      result = result.filter((m) => m.year === parseInt(selectedYear));
    }
    if (selectedRating !== "All") {
      const min = parseFloat(selectedRating.replace("+", ""));
      result = result.filter((m) => m.rating >= min);
    }
    result.sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "year") return b.year - a.year;
      return a.title.localeCompare(b.title);
    });
    return result;
  }, [selectedGenre, selectedYear, selectedRating, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <T>
        <h1 className="text-3xl font-bold text-white mb-8">Browse Movies</h1>
      </T>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-8">
        <div>
          <T>
            <label className="block text-neutral-400 text-xs mb-1">Genre</label>
          </T>
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="bg-[#1f1f1f] text-white border border-neutral-700 rounded px-3 py-2 text-sm focus:border-[#E50914] focus:outline-none"
          >
            <option value="All">{gt("All Genres")}</option>
            {genres.map((g) => (
              <option key={g} value={g}>{genreLabels[g] || g}</option>
            ))}
          </select>
        </div>
        <div>
          <T>
            <label className="block text-neutral-400 text-xs mb-1">Year</label>
          </T>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="bg-[#1f1f1f] text-white border border-neutral-700 rounded px-3 py-2 text-sm focus:border-[#E50914] focus:outline-none"
          >
            <option value="All">{gt("All Years")}</option>
            {years.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
        <div>
          <T>
            <label className="block text-neutral-400 text-xs mb-1">Rating</label>
          </T>
          <select
            value={selectedRating}
            onChange={(e) => setSelectedRating(e.target.value)}
            className="bg-[#1f1f1f] text-white border border-neutral-700 rounded px-3 py-2 text-sm focus:border-[#E50914] focus:outline-none"
          >
            {ratings.map((r) => (
              <option key={r} value={r}>{r === "All" ? gt("All Ratings") : r}</option>
            ))}
          </select>
        </div>
        <div>
          <T>
            <label className="block text-neutral-400 text-xs mb-1">Sort By</label>
          </T>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "rating" | "year" | "title")}
            className="bg-[#1f1f1f] text-white border border-neutral-700 rounded px-3 py-2 text-sm focus:border-[#E50914] focus:outline-none"
          >
            <T>
              <option value="rating">Top Rated</option>
              <option value="year">Newest</option>
              <option value="title">A-Z</option>
            </T>
          </select>
        </div>
      </div>

      {/* Results count */}
      <div className="mb-6 text-neutral-400 text-sm">
        <T>
          <Plural
            n={filtered.length}
            singular={<><Num>{filtered.length}</Num> movie found</>}
            plural={<><Num>{filtered.length}</Num> movies found</>}
          />
        </T>
      </div>

      {filtered.length > 0 ? (
        <MovieGrid movies={filtered} />
      ) : (
        <T>
          <div className="text-center py-20">
            <p className="text-neutral-500 text-lg">No movies match your filters. Try adjusting your selection.</p>
          </div>
        </T>
      )}
    </div>
  );
}
