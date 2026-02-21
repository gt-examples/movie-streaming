import { T } from "gt-next";
import HeroSection from "@/components/HeroSection";
import MovieCarousel from "@/components/MovieCarousel";
import { movies, genres, getMoviesByGenre } from "@/data/movies";

export default function HomePage() {
  const featured = movies[0];
  const topRated = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 10);
  const newReleases = [...movies].sort((a, b) => b.year - a.year || new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()).slice(0, 10);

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
            title={row.genre}
            movies={row.movies}
          />
        ))}
      </div>
    </div>
  );
}
