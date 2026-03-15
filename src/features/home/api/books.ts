import axiosInstance from "../../../../lib/axios"

import type { ApiResponse, BookItem } from "../types"

export async function getBookRecommendations(): Promise<BookItem[]> {
  const response = await axiosInstance.get<ApiResponse<BookItem[]>>("/api/books/recommendation")
  return response.data.data
}
