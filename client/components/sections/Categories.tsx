import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Mark from "@/components/ui/Mark";

const cats = [
  { name: "Designers", img: "designer.png", count: "18k pages", bg: "bg-lilac/25", tall: true },
  { name: "Musicians", img: "musicien.png", count: "12k pages", bg: "bg-sky/20" },
  { name: "Photographers", img: "photographer.png", count: "15k pages", bg: "bg-sun/30", tall: true },
  { name: "Coaches", img: "coach.png", count: "8k pages", bg: "bg-mint/20" },
  { name: "Developers", img: "developer.png", count: "21k pages", bg: "bg-ink/5" },
  { name: "Writers", img: "writer.svg", count: "9k pages", bg: "bg-rose/20", tall: true },
  { name: "Streamers", img: "streamer.png", count: "14k pages", bg: "bg-coral/15" },
  { name: "Founders", img: "founder.png", count: "6k pages", bg: "bg-sky/20", tall: true },
  { name: "Chefs", img: "chef.png", count: "5k pages", bg: "bg-sun/30" },
  { name: "Fitness", img: "fitness.png", count: "10k pages", bg: "bg-mint/20", tall: true },
  { name: "Educators", img: "teacher.png", count: "7k pages", bg: "bg-lilac/25" },
  { name: "Filmmakers", img: "film-maker.png", count: "11k pages", bg: "bg-rose/20" },
];

export default function Categories() {
  return (
    <section id="creators" className="px-6 py-20 sm:py-28">
      <SectionHeading
        title={<>Made for every kind<br />of <Mark>maker</Mark>.</>}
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
              <span className="grid size-20 place-items-center overflow-hidden rounded-2xl bg-white/70 p-2 shadow-sm ring-1 ring-ink/5 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <img
                  src={`/image/illustration/${encodeURIComponent(c.img)}`}
                  alt=""
                  loading="lazy"
                  className="size-full object-contain"
                />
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
