import { T, Var, Num, DateTime, Plural } from "gt-next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getMovieById, movies } from "@/data/movies";
import ContentRatingBadge from "@/components/ContentRatingBadge";
import MovieCarousel from "@/components/MovieCarousel";
import ListToggleClient from "./ListToggleClient";

export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movie = getMovieById(id);
  if (!movie) notFound();

  const similar = movie.similarIds
    .map((sid) => movies.find((m) => m.id === sid))
    .filter(Boolean) as typeof movies;

  return (
    <div>
      {/* Hero / Trailer Placeholder */}
      <div className={`relative h-[60vh] min-h-[400px] bg-gradient-to-br ${movie.gradient}`}>
        <img
          src={movie.backdrop}
          alt={movie.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/50 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center hover:bg-white/30 transition-colors">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
        <T>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-neutral-400 text-sm">
            Trailer Placeholder
          </div>
        </T>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left: Info */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <ContentRatingBadge rating={movie.contentRating} />
              <T>
                <span className="text-yellow-400 font-semibold">
                  <Num>{movie.rating}</Num>/10
                </span>
              </T>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              {movie.title}
            </h1>
            <T>
              <div className="flex flex-wrap items-center gap-4 text-neutral-400 text-sm mb-6">
                <span>
                  <Num>{movie.year}</Num>
                </span>
                <span>
                  <Num>{movie.runtime}</Num> min
                </span>
                <span>
                  Released: <DateTime>{new Date(movie.releaseDate)}</DateTime>
                </span>
              </div>
            </T>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-6">
              {movie.genres.map((genre) => (
                <Link
                  key={genre}
                  href="/browse"
                  className="px-3 py-1 bg-neutral-800 text-neutral-300 text-sm rounded-full hover:bg-neutral-700 transition-colors"
                >
                  {genre}
                </Link>
              ))}
            </div>

            {/* Synopsis */}
            <T>
              <h2 className="text-white text-xl font-semibold mb-3">Synopsis</h2>
              <p className="text-neutral-300 leading-relaxed mb-8">
                <Var>{movie.synopsis}</Var>
              </p>
            </T>

            {/* Seasons */}
            {movie.seasons && (
              <div className="mb-8">
                <T>
                  <p className="text-neutral-400">
                    <Plural
                      n={movie.seasons}
                      singular={<><Num>{movie.seasons}</Num> season available</>}
                      plural={<><Num>{movie.seasons}</Num> seasons available</>}
                    />
                  </p>
                </T>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-4 mb-12">
              <ListToggleClient movieId={movie.id} />
            </div>

            {/* Cast */}
            <T>
              <h2 className="text-white text-xl font-semibold mb-4">Cast</h2>
            </T>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
              {movie.cast.map((name) => (
                <div
                  key={name}
                  className="bg-neutral-900 rounded-lg p-4 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-neutral-800 mx-auto mb-3 flex items-center justify-center text-neutral-600 text-xl font-bold">
                    {name.charAt(0)}
                  </div>
                  <p className="text-white text-sm font-medium">{name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Similar Titles */}
        {similar.length > 0 && (
          <MovieCarousel
            title={<T>Similar Titles</T>}
            movies={similar}
          />
        )}
      </div>
    </div>
  );
}
