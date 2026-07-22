"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";
import Modal from "./Modal";

type Props = {
  open: boolean;
  onClose: () => void;
  url: string;
  label: string;
};

export default function QrModal({ open, onClose, url, label }: Props) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    QRCode.toDataURL(url, {
      width: 640,
      margin: 1,
      color: { dark: "#23203a", light: "#ffffff" },
    })
      .then(setDataUrl)
      .catch(() => setDataUrl(null));
  }, [open, url]);

  function download() {
    if (!dataUrl) return;
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `${label.replace(/[^a-z0-9]/gi, "-")}-qr.png`;
    a.click();
  }

  return (
    <Modal open={open} onClose={onClose} title="Your QR code">
      <div className="flex flex-col items-center gap-5">
        <div className="rounded-3xl border border-ink/8 bg-white p-4 shadow-card">
          {dataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={dataUrl} alt="QR code" className="size-56 rounded-xl" />
          ) : (
            <div className="grid size-56 place-items-center text-sm text-ink-soft">Generating…</div>
          )}
        </div>

        <p className="text-sm font-semibold text-ink">{label}</p>

        <button
          type="button"
          onClick={download}
          disabled={!dataUrl}
          className="h-12 w-full rounded-full bg-ink text-sm font-semibold text-cream transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-40"
        >
          Download PNG
        </button>
      </div>
    </Modal>
  );
}
