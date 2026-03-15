
import { Navbar } from "@/components/layout/Navbar";
import { AppFooter } from "@/components/layout/Footer";
import { HeroBanner } from "@/features/home/components/HeroBanner";
import { CategoryList } from "@/features/home/components/CategoryList";
import { BookRecommendation } from "@/features/home/components/BookRecommendation";
import { PopularAuthors } from "@/features/home/components/PopularAuthors";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 md:px-6">
        <div className="mt-8">
          <HeroBanner />
        </div>
        <div className="mt-8">
          <CategoryList />
        </div>
        <div className="mt-10">
          <BookRecommendation />
        </div>
        <div className="mt-10">
          <PopularAuthors />
        </div>
      </main>
      <AppFooter />
    </div>
  );
}
