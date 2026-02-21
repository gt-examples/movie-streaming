import { T } from "gt-next";
import { getGT } from "gt-next/server";
import HeroSection from "@/components/HeroSection";
import MovieCarousel from "@/components/MovieCarousel";
import { movies, genres, getMoviesByGenre } from "@/data/movies";

export default async function HomePage() {
  const gt = await getGT();
  const featured = movies[0];
  const topRated = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 10);
  const newReleases = [...movies].sort((a, b) => b.year - a.year || new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()).slice(0, 10);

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

  const genreRows = genres
    .map((genre) => ({ genre, movies: getMoviesByGenre(genre) }))
    .filter((row) => row.movies.length >= 3)
    .slice(0, 4);

  return (
    <div>
      <HeroSection movie={featured} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <MovieCarousel title={<T>Top Rated</T>} movies={topRated} />
        <MovieCarousel title={<T>New Releases</T>} movies={newReleases} />
        {genreRows.map((row) => (
          <MovieCarousel
            key={row.genre}
            title={genreLabels[row.genre] || row.genre}
            movies={row.movies}
          />
        ))}
      </div>
    </div>
  );
}
