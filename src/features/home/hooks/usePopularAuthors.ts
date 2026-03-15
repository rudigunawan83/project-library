"use client"

import { useQuery } from "@tanstack/react-query"

import { getPopularAuthors } from "../api/authors"

export function usePopularAuthors() {
  return useQuery({
    queryKey: ["authors", "popular"],
    queryFn: getPopularAuthors,
  })
}
