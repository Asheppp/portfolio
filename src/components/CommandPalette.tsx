"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Copy, CornerDownLeft, Hash, Search } from "lucide-react";
import { Toast, copyText, useToast } from "./Toast";

export const OPEN_PALETTE_EVENT = "ihsan:open-palette";

type PaletteProject = { slug: string; title: string; categoryLabel: string };

type Item = {
  id: string;
  group: "Projects" | "Sections" | "Actions";
  label: string;
  hint?: string;
  href?: string;
  action?: "copy-email";
};

const sections = [
  { label: "About", href: "/#about" },
  { label: "Selected Work", href: "/#portfolio" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills & Tools", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export function CommandPalette({ projects, email }: { projects: PaletteProject[]; email: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const { message, show } = useToast();

  const close = useCallback(() => {
    setOpen(false);
    returnFocus.current?.focus();
  }, []);

  useEffect(() => {
    const openPalette = () => {
      returnFocus.current = document.activeElement as HTMLElement | null;
      setQuery("");
      setActive(0);
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) close();
        else openPalette();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, openPalette);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, openPalette);
    };
  }, [open, close]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const items = useMemo<Item[]>(() => {
    const list: Item[] = [
      ...projects.map((p) => ({
        id: `p-${p.slug}`,
        group: "Projects" as const,
        label: p.title,
        hint: p.categoryLabel,
        href: `/projects/${p.slug}`,
      })),
      ...sections.map((s) => ({
        id: `s-${s.href}`,
        group: "Sections" as const,
        label: s.label,
        href: s.href,
      })),
    ];
    if (email) {
      list.push({
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: email,
        action: "copy-email",
      });
    }
    return list;
  }, [projects, email]);

  const runItem = useCallback(
    async (item: Item | undefined) => {
      if (!item) return;
      if (item.href) {
        setOpen(false);
        router.push(item.href);
        return;
      }
      if (item.action === "copy-email" && email) {
        close();
        if (await copyText(email)) show("Email copied");
      }
    },
    [close, email, router, show]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => `${i.label} ${i.hint ?? ""} ${i.group}`.toLowerCase().includes(q));
  }, [items, query]);

  const safeActive = filtered.length ? Math.min(active, filtered.length - 1) : 0;

  useEffect(() => {
    if (!open || !filtered[safeActive]) return;
    const activeEl = document.getElementById(`palette-${filtered[safeActive].id}`);
    activeEl?.scrollIntoView?.({ block: "nearest" });
  }, [open, safeActive, filtered]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      void runItem(filtered[safeActive]);
    } else if (e.key === "Tab") {
      // Keep focus inside the dialog: the input is the only tabbable element.
      e.preventDefault();
    }
  };

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" onClick={close} aria-hidden="true" />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            onKeyDown={onKeyDown}
            className="relative w-full max-w-[560px] overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_24px_60px_rgba(17,17,17,0.12)]"
          >
            <div className="flex items-center gap-3 border-b border-line px-5">
              <Search size={18} className="text-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                placeholder="Search projects, sections…"
                aria-label="Search projects and sections"
                className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-muted"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={filtered[safeActive] ? `palette-${filtered[safeActive].id}` : undefined}
                aria-autocomplete="list"
              />
              <kbd className="rounded-md border border-line px-1.5 py-0.5 text-[11px] text-muted">Esc</kbd>
            </div>

            <ul id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-4 py-8 text-center text-sm text-muted">No results</li>}
              {filtered.map((item, i) => {
                const header = item.group !== filtered[i - 1]?.group ? item.group : null;
                const Icon = item.group === "Projects" ? ArrowUpRight : item.group === "Sections" ? Hash : Copy;
                return (
                  <li key={item.id} role="presentation">
                    {header && <p className="section-label px-3 pb-1 pt-3 text-[11px]!">{header}</p>}
                    <div
                      id={`palette-${item.id}`}
                      role="option"
                      aria-selected={i === safeActive}
                      onMouseMove={() => setActive(i)}
                      onClick={() => void runItem(item)}
                      className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm ${
                        i === safeActive ? "bg-soft text-ink" : "text-ink/80"
                      }`}
                    >
                      <Icon size={16} className="shrink-0 text-muted" aria-hidden="true" />
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.hint && (
                        <span
                          className={`hidden truncate text-xs sm:block ${
                            i === safeActive ? "text-ink/65" : "text-muted"
                          }`}
                        >
                          {item.hint}
                        </span>
                      )}
                      {i === safeActive && <CornerDownLeft size={14} className="text-muted" aria-hidden="true" />}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
      <Toast message={message} />
    </>
  );
}
