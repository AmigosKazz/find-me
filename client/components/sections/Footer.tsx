const cols = [
  { title: "Product", links: ["Features", "Templates", "Pricing", "What's new"] },
  { title: "Creators", links: ["Explore pages", "Success stories", "Community"] },
  { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms"] },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/5 px-6 pb-10 pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-14 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <a href="#top" className="group flex items-center gap-1.5 font-display text-2xl font-extrabold tracking-tight">
              <span className="inline-block text-coral transition-transform duration-500 group-hover:rotate-180">✳</span>
              find-me
            </a>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Your corner of the internet — built in minutes, remembered for years.
            </p>
            <div className="mt-6 flex gap-2.5">
              {["🐦", "📸", "🎥", "💼"].map((s, i) => (
                <a
                  key={i}
                  href="#top"
                  aria-label="Social link"
                  className="grid size-10 place-items-center rounded-full bg-white shadow-card transition-transform duration-300 hover:-translate-y-1"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="font-display text-sm font-bold">{c.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#top" className="text-sm text-ink-soft transition-colors hover:text-ink">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-ink/5 pt-8 text-xs font-semibold text-ink-soft sm:flex-row">
          <p>© 2026 Find-Me. All rights reserved.</p>
          <p>
            Made with <span className="text-coral">♥</span> somewhere on the internet
          </p>
        </div>
      </div>
    </footer>
  );
}
