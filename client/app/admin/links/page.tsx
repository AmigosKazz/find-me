"use client";

import { useEffect, useState } from "react";
import AddContentModal from "@/components/admin/AddContentModal";
import AvatarUploadModal from "@/components/admin/AvatarUploadModal";
import LinkCard from "@/components/admin/LinkCard";
import SocialIconModal from "@/components/admin/SocialIconModal";
import SocialIconsRow from "@/components/admin/SocialIconsRow";
import TitleBioModal from "@/components/admin/TitleBioModal";
import PhonePreview from "@/components/admin/design/PhonePreview";
import { useAdmin } from "../AdminContext";
import { api, type LinkItem } from "@/lib/api";
import type { NetworkConfig } from "@/lib/social";

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export default function LinksPage() {
  const { user, setUser } = useAdmin();
  const avatar = user.avatarUrl;
  const [bioOpen, setBioOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const socialLinks = user.socials ?? {};
  const [socialNetwork, setSocialNetwork] = useState<NetworkConfig | null>(null);
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [addLinkOpen, setAddLinkOpen] = useState(false);
  const [editLink, setEditLink] = useState<LinkItem | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  useEffect(() => {
    api.links.list().then(setLinks).catch(() => setLinks([]));
  }, []);

  function saveSocials(next: Record<string, string>) {
    api.updateProfile({ socials: next }).then(setUser).catch(() => {});
  }

  function onDrop(target: number) {
    if (dragIndex === null || dragIndex === target) {
      setDragIndex(null);
      return;
    }
    const next = [...links];
    const [moved] = next.splice(dragIndex, 1);
    next.splice(target, 0, moved);
    setLinks(next);
    setDragIndex(null);
    api.links.reorder(next.map((l) => l.id)).then(setLinks).catch(() => {});
  }

  function upsertLink(saved: LinkItem) {
    setLinks((prev) => {
      const exists = prev.some((l) => l.id === saved.id);
      return exists ? prev.map((l) => (l.id === saved.id ? saved : l)) : [...prev, saved];
    });
  }

  function openAdd() {
    setEditLink(null);
    setAddLinkOpen(true);
  }
  function openEdit(link: LinkItem) {
    setEditLink(link);
    setAddLinkOpen(true);
  }

  const title = user.displayName || `@${user.username}`;
  const initial = (user.displayName || user.username).charAt(0).toUpperCase();

  const previewLinks = links
    .filter((l) => l.active)
    .map((l) => ({ id: l.id, title: l.title, url: l.url, type: l.type, data: l.data }));

  return (
    <div className="flex h-full flex-col lg:flex-row lg:overflow-hidden">
      {/* Left: profile + links editor (scrolls) */}
      <div className="flex flex-1 flex-col items-center gap-8 overflow-y-auto px-8 py-12">
      <div className="w-full max-w-xl">
        <div className="flex items-start gap-5">
          <button
            type="button"
            onClick={() => setAvatarOpen(true)}
            aria-label="Change profile photo"
            className="group relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-full bg-ink/5 text-xl font-bold text-ink-soft transition-colors hover:bg-ink/10"
          >
            {avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatar} alt="" className="absolute inset-0 size-full object-cover" />
            ) : (
              initial
            )}
            <span className="absolute inset-0 grid place-items-center bg-ink/50 opacity-0 transition-opacity group-hover:opacity-100">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
                <circle cx="12" cy="13" r="3.5" />
              </svg>
            </span>
          </button>
          <div className="min-w-0 flex-1 pt-0.5">
            <button
              type="button"
              onClick={() => setBioOpen(true)}
              className="block text-left font-display text-lg font-bold leading-tight transition-colors hover:text-primary"
            >
              {title}
            </button>
            <button
              type="button"
              onClick={() => setBioOpen(true)}
              className={`mt-1 block text-left text-xs font-medium transition-colors hover:text-primary ${
                user.bio ? "text-ink-soft" : "text-ink-soft/70"
              }`}
            >
              {user.bio || "Add bio"}
            </button>
            <SocialIconsRow links={socialLinks} onPick={(n) => setSocialNetwork(n)} />
          </div>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-coral text-sm font-semibold text-white shadow-pop transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99]"
        >
          <PlusIcon />
          Add content
        </button>

        {links.length > 0 && (
          <div className="mt-6 flex flex-col gap-3">
            {links.map((link, i) => (
              <div
                key={link.id}
                draggable
                onDragStart={() => setDragIndex(i)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => onDrop(i)}
                onDragEnd={() => setDragIndex(null)}
                className={`cursor-grab transition-opacity active:cursor-grabbing ${
                  dragIndex === i ? "opacity-40" : ""
                }`}
              >
                <LinkCard
                  link={link}
                  onEdit={openEdit}
                  onChanged={upsertLink}
                  onDeleted={(id) => setLinks((prev) => prev.filter((l) => l.id !== id))}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {links.length === 0 && (
        <div className="mt-16 flex flex-col items-center text-center">
          <p className="max-w-sm font-display text-lg font-bold leading-snug">
            Show the world who you are.
          </p>
          <p className="mt-1 max-w-sm text-sm text-ink-soft">
            Add your first link, gallery or booking to get started.
          </p>
        </div>
      )}
      </div>

      {/* Right: live preview — stays pinned while the left scrolls */}
      <div className="hidden shrink-0 border-l border-ink/10 bg-cream-2/40 lg:flex lg:w-[460px]">
        <div className="flex h-full w-full items-center justify-center px-6 py-8">
          <PhonePreview
            user={user}
            theme={user.theme}
            profileType={user.profileType}
            links={previewLinks}
          />
        </div>
      </div>

      <AddContentModal
        open={addLinkOpen}
        onClose={() => setAddLinkOpen(false)}
        editLink={editLink}
        onSaved={upsertLink}
      />

      <TitleBioModal
        open={bioOpen}
        onClose={() => setBioOpen(false)}
        user={user}
        onSaved={(updated) => setUser(updated)}
      />

      <AvatarUploadModal
        open={avatarOpen}
        onClose={() => setAvatarOpen(false)}
        currentAvatarUrl={avatar}
        fallbackInitial={initial}
        onSaved={setUser}
      />

      <SocialIconModal
        open={socialNetwork !== null}
        network={socialNetwork}
        currentValue={socialNetwork ? socialLinks[socialNetwork.id] : undefined}
        onClose={() => setSocialNetwork(null)}
        onSave={(id, value) => saveSocials({ ...socialLinks, [id]: value })}
        onRemove={(id) => {
          const next = { ...socialLinks };
          delete next[id];
          saveSocials(next);
        }}
      />
    </div>
  );
}
