import Link from "next/link"
import { Star } from "lucide-react"

import { Card } from "@/components/ui/card"

import type { BookItem } from "../types"

interface BookCardProps {
  book: BookItem
}

export function BookCard({ book }: BookCardProps) {
  return (
    <Link href={`/books/${book.id}`} className="block">
      <Card className="overflow-hidden rounded-xl bg-white p-0 transition-all hover:-translate-y-0.5 hover:shadow-lg">
        <div className="aspect-[3/4] w-full overflow-hidden bg-muted">
          {book.coverImage ? (
            <img
              src={book.coverImage}
              alt={book.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              No Cover
            </div>
          )}
        </div>

        <div className="space-y-1 p-3">
          <h3 className="line-clamp-1 text-sm font-semibold">{book.title}</h3>
          {book.author?.name ? (
            <p className="line-clamp-1 text-xs text-muted-foreground">{book.author.name}</p>
          ) : (
            <p className="line-clamp-1 text-xs text-muted-foreground">{book.authorName}</p>
          )}
          <p className="mt-1 inline-flex items-center gap-1 text-xs text-foreground">
            <Star className="size-3 fill-amber-400 text-amber-400" />
            {book.rating.toFixed(1)}
          </p>
        </div>
      </Card>
    </Link>
  )
}
