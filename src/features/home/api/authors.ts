import axiosInstance from "../../../../lib/axios"

import type { ApiResponse, PopularAuthorItem } from "../types"

export async function getPopularAuthors(): Promise<PopularAuthorItem[]> {
  const response = await axiosInstance.get("/api/authors/popular?limit=5");
  // API returns { data: { authors: [...] } }
  return response.data.data.authors.slice(0, 5);
}
