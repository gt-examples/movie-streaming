"use client";

import { T } from "gt-next";
import { useMyList } from "@/hooks/useMyList";

export default function ListToggleClient({ movieId }: { movieId: string }) {
  const { isInList, toggle } = useMyList();
  const inList = isInList(movieId);

  return (
    <button
      onClick={() => toggle(movieId)}
      className={`px-6 py-3 rounded-md font-semibold transition-colors flex items-center gap-2 ${
        inList
          ? "bg-neutral-700 text-white hover:bg-neutral-600"
          : "bg-[#E50914] text-white hover:bg-[#b5070f]"
      }`}
    >
      {inList ? (
        <>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 6L9 17l-5-5" />
          </svg>
          <T>In My List</T>
        </>
      ) : (
        <>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <T>Add to My List</T>
        </>
      )}
    </button>
  );
}
