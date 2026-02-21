"use client";

import { useState, useEffect, useCallback } from "react";

export function useMyList() {
  const [list, setList] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("myList");
    if (saved) {
      try {
        setList(JSON.parse(saved));
      } catch {
        setList([]);
      }
    }
  }, []);

  const toggle = useCallback((id: string) => {
    setList((prev) => {
      const next = prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id];
      localStorage.setItem("myList", JSON.stringify(next));
      return next;
    });
  }, []);

  const isInList = useCallback(
    (id: string) => list.includes(id),
    [list]
  );

  return { list, toggle, isInList };
}
