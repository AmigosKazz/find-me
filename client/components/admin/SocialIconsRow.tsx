"use client";

import { useState } from "react";
import type { NetworkConfig, SocialLinks } from "@/lib/social";
import { NETWORKS, POPULAR_IDS } from "./socialNetworks";

type Props = {
  links: SocialLinks;
  onPick: (network: NetworkConfig) => void;
};

export default function SocialIconsRow({ links, onPick }: Props) {
  const [showAll, setShowAll] = useState(false);

  const added = NETWORKS.filter((n) => links[n.id]);
  const popular = NETWORKS.filter((n) => POPULAR_IDS.includes(n.id) && !links[n.id]);
  const rest = NETWORKS.filter((n) => !POPULAR_IDS.includes(n.id) && !links[n.id]);

  const visible = showAll ? [...added, ...popular, ...rest] : [...added, ...popular];

  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
      {visible.map((network) => {
        const isAdded = Boolean(links[network.id]);
        return (
          <button
            key={network.id}
            type="button"
            onClick={() => onPick(network)}
            aria-label={isAdded ? `Edit ${network.label}` : `Add ${network.label}`}
            className={`transition-colors [&>svg]:size-6 ${
              isAdded ? "text-ink" : "text-ink-soft/40 hover:text-ink"
            }`}
          >
            {network.icon}
          </button>
        );
      })}

      {!showAll && rest.length > 0 && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="text-xs font-semibold text-ink-soft transition-colors hover:text-ink"
        >
          Add more
        </button>
      )}
    </div>
  );
}
