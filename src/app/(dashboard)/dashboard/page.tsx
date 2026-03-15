import { BookRecommendation } from "@/features/home/components/BookRecommendation"
import { CategoryList } from "@/features/home/components/CategoryList"
import { HeroBanner } from "@/features/home/components/HeroBanner"
import { PopularAuthors } from "@/features/home/components/PopularAuthors"

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <HeroBanner />
      <CategoryList />
      <BookRecommendation />
      <PopularAuthors />
    </div>
  )
}
