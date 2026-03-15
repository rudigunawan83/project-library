import dayjs from "dayjs"
import { BookOpen, Facebook, Instagram, Linkedin, Music2 } from "lucide-react"

export function AppFooter() {
  return (
    <footer className="mt-12 border-t bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 text-center md:px-6">
        <div className="inline-flex items-center gap-2 text-xl font-semibold">
          <img src="/logo-booky.png" alt="Booky Logo" className="size-6" style={{ width: 24, height: 24 }} />
          Booky
        </div>

        <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground">
          Discover inspiring stories and timeless knowledge, ready to borrow anytime.
          Explore online or visit our nearest library branch.
        </p>

        <div className="mt-6 flex flex-col items-center">
          <p className="text-sm font-medium text-center" id="social-label">Follow on Social Media</p>
          <div
            className="mt-3 flex flex-row gap-2 justify-center items-center"
            aria-labelledby="social-label"
          >
            {[
              { src: "/facebook.png", alt: "Facebook" },
              { src: "/instagram.png", alt: "Instagram" },
              { src: "/linkedin.png", alt: "LinkedIn" },
              { src: "/tiktok.png", alt: "TikTok" },
            ].map((icon, index) => (
              <button
                key={index}
                type="button"
                className="inline-flex items-center justify-center rounded-full border border-[#D1D5DB] bg-white hover:bg-gray-100 transition-colors"
                style={{ width: 40, height: 40, minWidth: 40, minHeight: 40, padding: 0, borderWidth: 1, opacity: 1 }}
                aria-label={icon.alt}
              >
                <img src={icon.src} alt={icon.alt} style={{ width: 24, height: 24 }} />
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">© {dayjs().year()} Booky</p>
      </div>
    </footer>
  )
}
