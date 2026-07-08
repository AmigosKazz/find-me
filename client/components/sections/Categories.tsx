import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const cats = [
  { name: "Designers", emoji: "🎨", count: "18k pages", bg: "bg-lilac/25", blob: "bg-lilac/50", tall: true },
  { name: "Musicians", emoji: "🎧", count: "12k pages", bg: "bg-sky/20", blob: "bg-sky/45" },
  { name: "Photographers", emoji: "📸", count: "15k pages", bg: "bg-sun/30", blob: "bg-sun/60", tall: true },
  { name: "Coaches", emoji: "🧘", count: "8k pages", bg: "bg-mint/20", blob: "bg-mint/45" },
  { name: "Developers", emoji: "💻", count: "21k pages", bg: "bg-ink/5", blob: "bg-ink/15" },
  { name: "Writers", emoji: "✍️", count: "9k pages", bg: "bg-rose/20", blob: "bg-rose/45", tall: true },
  { name: "Streamers", emoji: "🎮", count: "14k pages", bg: "bg-coral/15", blob: "bg-coral/40" },
  { name: "Founders", emoji: "🚀", count: "6k pages", bg: "bg-sky/20", blob: "bg-sky/45", tall: true },
  { name: "Chefs", emoji: "🍳", count: "5k pages", bg: "bg-sun/30", blob: "bg-sun/60" },
  { name: "Fitness", emoji: "🏋️", count: "10k pages", bg: "bg-mint/20", blob: "bg-mint/45", tall: true },
  { name: "Educators", emoji: "📚", count: "7k pages", bg: "bg-lilac/25", blob: "bg-lilac/50" },
  { name: "Filmmakers", emoji: "🎬", count: "11k pages", bg: "bg-rose/20", blob: "bg-rose/45" },
];

export default function Categories() {
  return (
    <section id="creators" className="px-6 py-28">
      <SectionHeading
        eyebrow="Who's here"
        title={<>Made for every kind<br />of <span className="grad-text">maker.</span></>}
        sub="Whatever you create, there's a corner of Find-Me shaped like you."
      />

      <div className="mx-auto mt-16 max-w-6xl columns-2 gap-4 sm:gap-5 md:columns-3 lg:columns-4">
        {cats.map((c, i) => (
          <Reveal key={c.name} variant="pop" delay={(i % 4) * 70} className="mb-4 break-inside-avoid sm:mb-5">
            <a
              href="#cta"
              className={`group flex flex-col justify-between rounded-[1.8rem] ${c.bg} p-6 shadow-card transition-all duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-2 hover:shadow-soft ${
                c.tall ? "min-h-56" : "min-h-40"
              }`}
            >
              <span
                className={`grid size-14 place-items-center rounded-2xl ${c.blob} text-3xl transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110`}
              >
                {c.emoji}
              </span>
              <div className="mt-6">
                <p className="font-display text-xl font-bold">{c.name}</p>
                <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-ink-soft">
                  {c.count}
                  <span className="translate-x-0 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" aria-hidden>
                    →
                  </span>
                </p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
