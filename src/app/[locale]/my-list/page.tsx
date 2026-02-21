"use client";

import { T, Num, Plural } from "gt-next";
import MovieGrid from "@/components/MovieGrid";
import { movies } from "@/data/movies";
import { useMyList } from "@/hooks/useMyList";

export default function MyListPage() {
  const { list } = useMyList();
  const myMovies = movies.filter((m) => list.includes(m.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <T>
        <h1 className="text-3xl font-bold text-white mb-2">My List</h1>
        <p className="text-neutral-400 mb-8">
          <Plural
            n={myMovies.length}
            singular={<><Num>{myMovies.length}</Num> title saved</>}
            plural={<><Num>{myMovies.length}</Num> titles saved</>}
          />
        </p>
      </T>

      {myMovies.length > 0 ? (
        <MovieGrid movies={myMovies} />
      ) : (
        <T>
          <div className="text-center py-20">
            <svg className="mx-auto mb-6 text-neutral-700" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
            </svg>
            <p className="text-neutral-500 text-lg mb-2">Your list is empty</p>
            <p className="text-neutral-600 text-sm">
              Browse movies and add them to your list to watch later.
            </p>
          </div>
        </T>
      )}
    </div>
  );
}
