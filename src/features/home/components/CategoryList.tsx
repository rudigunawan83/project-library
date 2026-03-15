"use client"

import { useDispatch, useSelector } from "react-redux"

import { cn } from "@/lib/utils"
import type { AppDispatch, RootState } from "@/store/store"
import { setCategory } from "@/store/slices/uiSlice"


import { useEffect, useState, useRef } from "react"
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || ""

const ICONS = ["📚", "🪄", "🪴", "💰", "🔬", "🎓", "📖", "🧠", "🌱", "🧬", "📈", "🧳", "🧩", "📝", "📔"]

type Category = {
  id: number
  name: string
}

export function CategoryList() {
  const dispatch = useDispatch<AppDispatch>()
  const activeCategory = useSelector((state: RootState) => state.ui.category)

  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [startIdx, setStartIdx] = useState(0)
  const visibleCount = 6
  const sliderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetch(`${API_BASE_URL}/api/categories`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch categories")
        return res.json()
      })
      .then((data) => {
        setCategories(data?.data?.categories || [])
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message || "Failed to fetch categories")
        setLoading(false)
      })
  }, [])

  const handlePrev = () => {
    setStartIdx((prev) => Math.max(prev - 1, 0))
    sliderRef.current?.scrollBy({ left: -180, behavior: "smooth" })
  }
  const handleNext = () => {
    setStartIdx((prev) => Math.min(prev + 1, categories.length - visibleCount))
    sliderRef.current?.scrollBy({ left: 180, behavior: "smooth" })
  }

  if (loading) {
    return (
      <section className="flex items-center gap-2">
        <button className="rounded-full bg-white border p-2 text-xl" disabled>◀</button>
        <div className="flex gap-3 overflow-hidden w-full">
          {Array.from({ length: visibleCount }).map((_, i) => (
            <div key={i} className="h-20 w-32 animate-pulse rounded-xl bg-muted" />
          ))}
        </div>
        <button className="rounded-full bg-white border p-2 text-xl" disabled>▶</button>
      </section>
    )
  }

  if (error) {
    return (
      <section className="py-4">
        <div className="rounded-xl border bg-white p-4 text-center">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      </section>
    )
  }

  const canPrev = startIdx > 0
  const canNext = startIdx + visibleCount < categories.length

  return (
    <section
      className="flex items-center justify-center"
      style={{ width: 1200, height: 130, opacity: 1, position: 'relative' }}
    >
      {/* Arrow kiri */}
      <button
        className="rounded-full bg-white border p-2 disabled:opacity-40 flex items-center justify-center z-10"
        style={{ width: 36, height: 36, position: 'absolute', left: -28, top: '50%', transform: 'translateY(-50%)' }}
        onClick={handlePrev}
        disabled={!canPrev}
        aria-label="Previous categories"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M13 16L8 10L13 4" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Slider */}
      <div
        className="flex overflow-hidden h-full gap-3 flex-1 justify-center"
        ref={sliderRef}
        style={{ minWidth: 0 }}
      >
        {categories.slice(startIdx, startIdx + visibleCount).map((category, idx) => {
          const isActive = activeCategory === category.name
          const icon = ICONS[(startIdx + idx) % ICONS.length]
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => dispatch(setCategory(isActive ? null : category.name))}
              className={cn(
                "transition-all hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-center border bg-white text-left",
                isActive && "border-primary bg-primary/5"
              )}
              style={{
                width: 186.67,
                height: 130,
                opacity: 1,
                gap: 12,
                borderRadius: 16,
                padding: 12,
              }}
            >
              <div className="mb-2 inline-flex h-9 w-full items-center justify-center rounded-lg bg-blue-100 text-lg">
                {icon}
              </div>
              <p className="text-xs font-medium text-foreground truncate">{category.name}</p>
            </button>
          )
        })}
      </div>

      {/* Arrow kanan */}
      <button
        className="rounded-full bg-white border p-2 disabled:opacity-40 flex items-center justify-center z-10"
        style={{ width: 36, height: 36, position: 'absolute', right: -28, top: '50%', transform: 'translateY(-50%)' }}
        onClick={handleNext}
        disabled={!canNext}
        aria-label="Next categories"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 4L12 10L7 16" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </section>
  )
}
