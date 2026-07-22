"use client";

import { useState } from "react";
import Modal from "./Modal";
import { api, ApiError, type UserInfo } from "@/lib/api";

const TITLE_MAX = 30;
const BIO_MAX = 160;

type Props = {
  open: boolean;
  onClose: () => void;
  user: UserInfo;
  onSaved: (user: UserInfo) => void;
};

export default function TitleBioModal({ open, onClose, user, onSaved }: Props) {
  const [title, setTitle] = useState(user.displayName ?? `@${user.username}`);
  const [bio, setBio] = useState(user.bio ?? "");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const updated = await api.updateProfile({
        displayName: title.trim() || null,
        bio: bio.trim() || null,
      });
      onSaved(updated);
      onClose();
    } catch (err) {
      setError(err instanceof ApiError ? err.body.message || "Save failed" : "Network error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Title and bio">
      <form onSubmit={onSave} className="flex flex-col gap-4">
        <div className="rounded-2xl bg-ink/5 px-4 py-3">
          <label htmlFor="title" className="block text-[11px] font-semibold text-ink-soft">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            maxLength={TITLE_MAX}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-ink outline-none"
          />
          <div className="mt-1 text-right text-[11px] text-ink-soft">
            {title.length} / {TITLE_MAX}
          </div>
        </div>

        <div className="rounded-2xl bg-ink/5 px-4 py-3">
          <label htmlFor="bio" className="block text-[11px] font-semibold text-ink-soft">Bio</label>
          <textarea
            id="bio"
            rows={4}
            value={bio}
            maxLength={BIO_MAX}
            onChange={(e) => setBio(e.target.value)}
            className="w-full resize-y bg-transparent text-sm font-medium text-ink outline-none"
          />
          <div className="mt-1 text-right text-[11px] text-ink-soft">
            {bio.length} / {BIO_MAX}
          </div>
        </div>

        {error && (
          <p role="alert" className="text-xs font-semibold text-coral">{error}</p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="h-12 w-full rounded-full bg-primary text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save"}
        </button>
      </form>
    </Modal>
  );
}
