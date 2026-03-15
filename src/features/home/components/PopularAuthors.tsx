"use client"

// import { BookOpen } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

import { usePopularAuthors } from "../hooks/usePopularAuthors"

export function PopularAuthors() {
  const popularAuthorsQuery = usePopularAuthors()

  return (
    <section
      className="space-y-4 border-t pt-8 flex flex-col items-center"
      style={{ width: 1200, height: 113, opacity: 1 }}
    >
      <h2 className="text-2xl font-bold w-full text-left">Popular Authors</h2>

      {popularAuthorsQuery.isPending && (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-20 animate-pulse rounded-xl bg-muted" />
          ))}
        </div>
      )}

      {popularAuthorsQuery.isError && (
        <div className="rounded-xl border bg-white p-4">
          <p className="text-sm text-destructive">Failed to load popular authors.</p>
          <Button
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={() => popularAuthorsQuery.refetch()}
          >
            Try again
          </Button>
        </div>
      )}

      {!popularAuthorsQuery.isPending &&
        !popularAuthorsQuery.isError &&
        (popularAuthorsQuery.data?.length ?? 0) === 0 && (
          <div className="rounded-xl border bg-white p-6 text-center text-sm text-muted-foreground">
            No popular authors available right now.
          </div>
        )}

      {!popularAuthorsQuery.isPending &&
        !popularAuthorsQuery.isError &&
        (popularAuthorsQuery.data?.length ?? 0) > 0 && (
          <div
            className="flex justify-start items-center pb-2"
            style={{ gap: 20, width: 1200, height: 113 }}
          >
            {popularAuthorsQuery.data?.slice(0, 4).map((author) => (
              <article
                key={author.id}
                className="min-w-[260px] max-w-[260px] h-[97px] flex items-center rounded-2xl border bg-white px-6 py-4 transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <Avatar>
                    <img src="/author.png" alt={author.name} className="object-cover w-full h-full" />
                  </Avatar>

                  <div>
                    <p className="text-sm font-semibold">{author.name}</p>
                    <p className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <img src="/flag.png" alt="flag" className="inline-block w-3 h-3" />
                      {author.bookCount} books
                    </p>
                  </div>
                </div>
                {/* bio removed as requested */}
              </article>
            ))}
          </div>
        )}
    </section>
  )
}
