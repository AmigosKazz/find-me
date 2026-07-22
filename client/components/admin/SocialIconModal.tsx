"use client";

import { useEffect, useState } from "react";
import Modal from "./Modal";
import type { NetworkConfig } from "@/lib/social";

type Props = {
  open: boolean;
  network: NetworkConfig | null;
  currentValue: string | undefined;
  onClose: () => void;
  onSave: (id: NetworkConfig["id"], value: string) => void;
  onRemove?: (id: NetworkConfig["id"]) => void;
};

export default function SocialIconModal({
  open, network, currentValue, onClose, onSave, onRemove,
}: Props) {
  const [value, setValue] = useState(currentValue ?? "");

  useEffect(() => {
    setValue(currentValue ?? "");
  }, [currentValue, network?.id]);

  if (!network) return null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const v = value.trim();
    if (!v || !network) return;
    onSave(network.id, v);
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title={`Add ${network.label} icon`}>
      <form onSubmit={submit} className="flex flex-col gap-4">
        <div className="rounded-2xl bg-ink/5 px-4 py-3">
          <label htmlFor={`social-${network.id}`} className="block text-[11px] font-semibold text-ink-soft">
            {network.inputLabel}
            <span className="ml-0.5 text-coral">*</span>
          </label>
          <input
            id={`social-${network.id}`}
            type={network.type}
            value={value}
            autoFocus
            onChange={(e) => setValue(e.target.value)}
            className="w-full bg-transparent text-base font-semibold text-ink outline-none"
          />
        </div>

        <p className="px-1 text-xs text-ink-soft">
          Example: {network.example}
        </p>

        <button
          type="submit"
          disabled={!value.trim()}
          className="h-12 w-full rounded-full bg-primary text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {currentValue ? "Save" : "Add"}
        </button>

        {currentValue && onRemove && (
          <button
            type="button"
            onClick={() => { onRemove(network.id); onClose(); }}
            className="mx-auto text-xs font-semibold text-ink-soft transition-colors hover:text-coral"
          >
            Remove {network.label}
          </button>
        )}
      </form>
    </Modal>
  );
}
