export function HeroBanner() {
  return (
    <section className="relative overflow-hidden rounded-3xl px-0 py-0">
      <div className="relative w-full h-[220px] md:h-[320px]">
        <img
          src="/hero.png"
          alt="Hero Booky"
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
         
          <div className="mt-8 flex items-center justify-center gap-2">
            <span className="size-2 rounded-full bg-blue-600" />
            <span className="size-2 rounded-full bg-white/70" />
            <span className="size-2 rounded-full bg-white/70" />
          </div>
        </div>
      </div>
    </section>
  )
}
