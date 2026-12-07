"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";

const STORAGE_KEY = "watercolor-visitor-name";
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

// 從 localStorage 讀取稱呼；伺服器端回傳 undefined 代表「還不知道」
function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY);
}
function getServerSnapshot() {
  return undefined;
}

function saveName(name: string | null) {
  if (name) localStorage.setItem(STORAGE_KEY, name);
  else localStorage.removeItem(STORAGE_KEY);
  listeners.forEach((l) => l());
}

export default function VisitorWelcome() {
  const name = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [editing, setEditing] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const [draft, setDraft] = useState("");

  const showPrompt = editing || (name === null && !skipped);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = draft.trim();
    if (!value) return;
    saveName(value);
    setEditing(false);
  }

  function openEditor() {
    setDraft(name ?? "");
    setEditing(true);
  }

  return (
    <>
      {/* 首頁上的歡迎語 */}
      <div className="mb-8 min-h-7">
        {name ? (
          <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-lg tracking-[0.2em]">
            <span>
              歡迎光臨，<span className="text-seal">{name}</span>。
            </span>
            <button
              type="button"
              onClick={openEditor}
              className="font-display text-sm italic tracking-[0.1em] text-sepia underline decoration-sepia/40 underline-offset-4 hover:text-seal"
            >
              不是你？更換稱呼
            </button>
          </p>
        ) : (
          <p className="font-display text-sm italic tracking-[0.3em] text-sepia">— Watercolour Illustration, since 2026</p>
        )}
      </div>

      {/* 輸入稱呼的視窗 */}
      {showPrompt && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-title"
          className="fixed inset-0 z-[100] grid place-items-center bg-[#2e2822]/35 p-6 backdrop-blur-[2px]"
        >
          <form onSubmit={handleSubmit} className="sheet relative w-full max-w-md -rotate-[0.6deg] px-10 pb-10 pt-12">
            <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-2" />
            <p className="mb-2 font-display text-sm italic tracking-[0.25em] text-sepia">Welcome to the atelier</p>
            <h2 id="welcome-title" className="mb-4 text-2xl tracking-[0.25em]">
              初次見面
            </h2>
            <p className="mb-8 text-sm leading-7 text-ink/75">在走進畫室之前，請留下你的稱呼，讓我們好好招呼你。</p>

            <label htmlFor="visitor-name" className="mb-2 block text-xs tracking-[0.25em] text-sepia">
              你的稱呼
            </label>
            <input
              id="visitor-name"
              autoFocus
              maxLength={20}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="例如：小雨"
              className="mb-10 w-full border-b border-ink/40 bg-transparent pb-2 text-xl tracking-[0.15em] outline-none placeholder:text-ink/30 focus:border-seal"
            />

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => (editing ? setEditing(false) : setSkipped(true))}
                className="text-sm tracking-[0.2em] text-sepia hover:text-ink"
              >
                {editing ? "取消" : "先逛逛"}
              </button>
              <button
                type="submit"
                disabled={!draft.trim()}
                className="bg-ink px-7 py-3 text-sm tracking-[0.25em] text-paper transition-colors hover:bg-seal disabled:cursor-not-allowed disabled:opacity-40"
              >
                進入畫室
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
