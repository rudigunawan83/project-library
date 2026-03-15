"use client"

import { useQuery } from "@tanstack/react-query"

import { getBookRecommendations } from "../api/books"

export function useBookRecommendation() {
  return useQuery({
    queryKey: ["books", "recommendation"],
    queryFn: getBookRecommendations,
  })
}
