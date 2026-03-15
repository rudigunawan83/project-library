export interface BookItem {
  id: string | number
  title: string
  coverUrl: string
  authorName: string
  rating: number
  category?: string | null
}

export interface PopularAuthorItem {
  id: string | number;
  name: string;
  bio?: string | null;
  bookCount: number;
  accumulatedScore: number;
}

export interface ApiResponse<T> {
  success: boolean
  message?: string
  data: T
}
