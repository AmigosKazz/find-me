"use client";

import type { NetworkConfig, SocialLinks } from "@/lib/social";
import { NETWORKS } from "./socialNetworks";

type Props = {
  links: SocialLinks;
  onPick: (network: NetworkConfig) => void;
};

export default function SocialIconsRow({ links, onPick }: Props) {
  return (
    <div className="mt-2.5 flex items-center gap-1.5">
      {NETWORKS.map((network) => {
        const added = Boolean(links[network.id]);
        return (
          <button
            key={network.id}
            type="button"
            onClick={() => onPick(network)}
            aria-label={added ? `Edit ${network.label}` : `Add ${network.label}`}
            className={`relative grid size-8 place-items-center rounded-full transition-colors ${
              added
                ? "bg-ink text-cream"
                : "bg-ink/[0.06] text-ink-soft hover:bg-ink/10 hover:text-ink"
            }`}
          >
            <span className="[&>svg]:size-4">{network.icon}</span>
            {!added && (
              <span className="pointer-events-none absolute -right-0.5 -top-0.5 grid size-3.5 place-items-center rounded-full border-2 border-cream bg-ink text-[9px] font-bold leading-none text-cream">
                +
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
