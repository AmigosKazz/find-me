import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { photos } from "@/lib/assets";

type Bubble = {
  quote: string;
  name: string;
  role: string;
  reaction: string;
  color: string;
  avatar?: string;
  initials?: string;
  avatarBg?: string;
  pos: string;
  depth: string;
  delay: number;
};

const bubbles: Bubble[] = [
  {
    quote: "Replaced my whole website with a Find-Me in one evening. Clients think I hired an agency.",
    name: "Amara O.",
    role: "Brand designer",
    reaction: "🤯",
    color: "bg-white",
    avatar: photos.portrait,
    pos: "left-[2%] top-[6%] max-w-72",
    depth: "animate-float",
    delay: 0,
  },
  {
    quote: "My booking went from DMs chaos to fully automatic. I literally woke up to 3 paid sessions.",
    name: "Jules K.",
    role: "Photography coach",
    reaction: "💸",
    color: "bg-sun/70",
    initials: "JK",
    avatarBg: "bg-ink text-cream",
    pos: "right-[4%] top-[0%] max-w-72",
    depth: "animate-float-rot",
    delay: 1.2,
  },
  {
    quote: "the music block >>> everything else. my EP lives right on my page now 🎧",
    name: "Nia S.",
    role: "Producer",
    reaction: "🔥",
    color: "bg-sky/25",
    initials: "NS",
    avatarBg: "bg-sky text-white",
    pos: "left-[14%] top-[44%] max-w-64",
    depth: "animate-float",
    delay: 2,
  },
  {
    quote: "I've tried every link-in-bio tool. This is the first one that feels like MY site.",
    name: "Tomás R.",
    role: "Filmmaker",
    reaction: "❤️",
    color: "bg-white",
    initials: "TR",
    avatarBg: "bg-coral text-white",
    pos: "right-[16%] top-[38%] max-w-72",
    depth: "animate-float-rot",
    delay: 0.6,
  },
  {
    quote: "Put my resume + portfolio on one page. Recruiter replied: 'coolest CV I've seen this year.'",
    name: "Priya M.",
    role: "Product designer",
    reaction: "🏆",
    color: "bg-mint/25",
    initials: "PM",
    avatarBg: "bg-mint text-ink",
    pos: "left-[4%] bottom-[2%] max-w-72",
    depth: "animate-float",
    delay: 1.6,
  },
  {
    quote: "sold 40 preset packs the first week. from a LINK. in my BIO.",
    name: "Dre W.",
    role: "Photographer",
    reaction: "🛒",
    color: "bg-rose/25",
    initials: "DW",
    avatarBg: "bg-rose text-white",
    pos: "right-[6%] bottom-[4%] max-w-64",
    depth: "animate-float-rot",
    delay: 2.4,
  },
];

function BubbleCard({ b }: { b: Bubble }) {
  return (
    <figure
      className={`group relative rounded-3xl rounded-bl-lg ${b.color} p-5 shadow-card transition-shadow duration-500 hover:shadow-soft`}
    >
      <blockquote className="text-sm font-medium leading-relaxed">{b.quote}</blockquote>
      <figcaption className="mt-4 flex items-center gap-2.5">
        {b.avatar ? (
          <img src={b.avatar} alt="" className="size-8 rounded-full object-cover ring-2 ring-white" />
        ) : (
          <span className={`grid size-8 place-items-center rounded-full text-[10px] font-extrabold ${b.avatarBg}`}>
            {b.initials}
          </span>
        )}
        <div className="text-xs">
          <p className="font-bold">{b.name}</p>
          <p className="text-ink-soft">{b.role}</p>
        </div>
      </figcaption>
      <span
        aria-hidden
        className="absolute -right-2 -top-2 grid size-9 scale-0 place-items-center rounded-full bg-white text-base shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-100"
      >
        {b.reaction}
      </span>
    </figure>
  );
}

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden px-6 py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/3 size-[30rem] rounded-full bg-sky/15 blur-3xl animate-blob" />
        <div className="absolute right-[10%] bottom-0 size-[24rem] rounded-full bg-rose/20 blur-3xl animate-blob" style={{ animationDelay: "-7s" }} />
      </div>

      <SectionHeading
        eyebrow="Word on the street"
        title={<>People <span className="grad-text">talk.</span></>}
        sub="Hover a bubble — they react."
      />

      {/* floating canvas on lg+ */}
      <div className="relative mx-auto mt-10 hidden h-[560px] max-w-6xl lg:block">
        {bubbles.map((b, i) => (
          <Reveal key={b.name} variant="pop" delay={i * 110} className={`absolute ${b.pos}`}>
            <div className={b.depth} style={{ animationDelay: `${b.delay}s`, animationDuration: `${7 + (i % 3)}s` }}>
              <BubbleCard b={b} />
            </div>
          </Reveal>
        ))}
      </div>

      {/* stacked on small screens */}
      <div className="mx-auto mt-14 grid max-w-xl gap-4 sm:grid-cols-2 lg:hidden">
        {bubbles.map((b, i) => (
          <Reveal key={b.name} variant="pop" delay={(i % 2) * 100}>
            <BubbleCard b={b} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
