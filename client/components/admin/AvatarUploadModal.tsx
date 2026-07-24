"use client";

import { useEffect, useRef, useState } from "react";
import Modal from "./Modal";
import { api, ApiError, type UserInfo } from "@/lib/api";
import { dataUrlToFile, fileToDataUrl } from "@/lib/avatar";

type Props = {
  open: boolean;
  onClose: () => void;
  currentAvatarUrl: string | null;
  fallbackInitial: string;
  onSaved: (user: UserInfo) => void;
  /** Mirrors the picked-but-unsaved preview into persistent storage (or clears it). */
  onPendingChange: (dataUrl: string | null) => void;
};

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB (matches backend)

export default function AvatarUploadModal({
  open, onClose, currentAvatarUrl, fallbackInitial, onSaved, onPendingChange,
}: Props) {
  const [preview, setPreview] = useState<string | null>(currentAvatarUrl);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setPreview(currentAvatarUrl);
      setFile(null);
      setError(null);
    }
  }, [open, currentAvatarUrl]);

  async function onPick(picked: File | undefined) {
    if (!picked) return;
    setError(null);
    if (!picked.type.startsWith("image/")) {
      setError("Choose an image file (jpg, png, webp).");
      return;
    }
    if (picked.size > MAX_BYTES) {
      setError("Image too large — keep it under 5 MB.");
      return;
    }
    try {
      const dataUrl = await fileToDataUrl(picked);
      setPreview(dataUrl);
      setFile(picked);
      onPendingChange(dataUrl);
    } catch {
      setError("Could not read the file.");
    }
  }

  async function onSave() {
    setError(null);
    setSaving(true);
    try {
      let updated: UserInfo;
      if (file) {
        updated = await api.uploadAvatar(file);
      } else if (preview && preview.startsWith("data:")) {
        // Picked before a page refresh — the File object is gone, but the data URL survived.
        updated = await api.uploadAvatar(await dataUrlToFile(preview));
      } else if (!preview && currentAvatarUrl) {
        updated = await api.removeAvatar();
      } else {
        onClose();
        return;
      }
      onPendingChange(null);
      onSaved(updated);
      onClose();
    } catch (err) {
      setError(err instanceof ApiError ? err.body.message || "Upload failed" : "Network error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Profile photo">
      <div className="flex flex-col items-center gap-6">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="Preview" className="size-32 rounded-full object-cover shadow-card" />
        ) : (
          <span className="grid size-32 place-items-center rounded-full bg-ink text-3xl font-bold text-cream">
            {fallbackInitial}
          </span>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => onPick(e.target.files?.[0])}
        />

        <div className="flex w-full flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="h-11 flex-1 rounded-full bg-ink text-sm font-semibold text-cream transition-transform hover:scale-[1.01] active:scale-[0.99]"
          >
            {preview ? "Change photo" : "Upload photo"}
          </button>
          {preview && (
            <button
              type="button"
              onClick={() => { setPreview(null); setFile(null); onPendingChange(null); }}
              className="h-11 rounded-full border border-ink/15 px-4 text-sm font-semibold text-ink-soft transition-colors hover:border-coral hover:text-coral"
            >
              Remove
            </button>
          )}
        </div>

        {error && (
          <p role="alert" className="text-xs font-semibold text-coral">{error}</p>
        )}

        <p className="text-center text-[11px] text-ink-soft">
          JPEG, PNG or WebP · up to 5 MB. Stored on Cloudflare R2.
        </p>

        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          className="h-12 w-full rounded-full bg-primary text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save"}
        </button>
      </div>
    </Modal>
  );
}
