"use client";

import { useGT } from "gt-next/client";
import { useMyList } from "@/hooks/useMyList";

export default function ListToggle({ movieId }: { movieId: string }) {
  const { isInList, toggle } = useMyList();
  const inList = isInList(movieId);
  const gt = useGT();

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(movieId);
      }}
      className={`p-1.5 rounded-full transition-colors ${
        inList
          ? "bg-[#E50914] text-white"
          : "bg-black/60 text-neutral-300 hover:text-white"
      }`}
      aria-label={inList ? gt("Remove from list") : gt("Add to list")}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill={inList ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
        {inList ? (
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        ) : (
          <path d="M12 5l0 14M5 12l14 0" />
        )}
      </svg>
    </button>
  );
}
