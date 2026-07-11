import LogoMark from "@/components/ui/LogoMark";
import { InstagramIcon, FacebookIcon, TikTokIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

const socials = [
  { name: "Instagram", Icon: InstagramIcon, hover: "group-hover:text-[#E1306C]" },
  { name: "Facebook", Icon: FacebookIcon, hover: "group-hover:text-[#1877F2]" },
  { name: "TikTok", Icon: TikTokIcon, hover: "group-hover:text-ink" },
  { name: "LinkedIn", Icon: LinkedInIcon, hover: "group-hover:text-[#0A66C2]" },
];

const cols = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Templates", href: "/#templates" },
      { label: "Pricing", href: "#top" },
      { label: "What's new", href: "#top" },
    ],
  },
  {
    title: "Creators",
    links: [
      { label: "Explore pages", href: "#top" },
      { label: "Success stories", href: "#top" },
      { label: "Community", href: "#top" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "#top" },
      { label: "Careers", href: "#top" },
      { label: "Contact", href: "#top" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#top" },
      { label: "Terms", href: "#top" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/5 px-6 pb-10 pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-14 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <a href="#top" className="group flex items-center gap-1.5 font-logo text-2xl font-bold tracking-tight text-ink">
              <LogoMark className="size-[1.05em] transition-transform duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 group-hover:-rotate-12" />
              find-me
            </a>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Your corner of the internet — built in minutes, remembered for years.
            </p>
            <div className="mt-6 flex gap-2.5">
              {socials.map(({ name, Icon, hover }) => (
                <a
                  key={name}
                  href="#top"
                  aria-label={name}
                  className="group grid size-10 place-items-center rounded-full bg-white text-ink shadow-card transition-transform duration-300 hover:-translate-y-1"
                >
                  <Icon className={`size-[18px] transition-colors ${hover}`} />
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
                    <li key={l.label}>
                      <a href={l.href} className="text-sm text-ink-soft transition-colors hover:text-ink">
                        {l.label}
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
