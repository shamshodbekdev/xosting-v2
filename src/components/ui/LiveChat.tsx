"use client";

import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowRight, Headset, Loader2, MessageCircle, RotateCcw, SendHorizontal, ShieldCheck, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { TelegramIcon } from "../icons/Telegram";
import { Button } from "./Button";
import { OPEN_CHAT_EVENT } from "./OpenChatButton";

/**
 * Website chat, answered by operators in admin.xosting.net -> Live chat.
 *
 * "Online" is shown only while an operator has the admin panel open with chat switched on
 * (support-service keeps a presence heartbeat). Offline, visitors can still leave a message:
 * it is stored, operators are alerted, and the answer shows up here later.
 */

const API = `${SITE.apiUrl}/api/v1/support/chat/public`;
const STORAGE_KEY = "xosting-chat";
const STATUS_POLL_MS = 30_000;
const OPEN_POLL_MS = 3_000;
const CLOSED_POLL_MS = 15_000;

type ServerMessage = { id: string; author: "visitor" | "staff"; staff_name: string; body: string; created_at: string };
type Pending = { localId: number; body: string; state: "sending" | "failed" };
type Stored = { id: string; token: string; phone: string; seen: number };
type Notice = "delivered" | "savedOffline" | "sendError" | "rateLimited" | null;

/** Formats the 9 local digits as "(90) 123-45-67" */
const formatPhone = (digits: string) => {
  const d = digits.slice(0, 9);
  let out = "";
  if (d.length > 0) out += `(${d.slice(0, 2)}`;
  if (d.length > 2) out += `) ${d.slice(2, 5)}`;
  if (d.length > 5) out += `-${d.slice(5, 7)}`;
  if (d.length > 7) out += `-${d.slice(7, 9)}`;
  return out;
};

const timeOf = (iso: string) => {
  const d = new Date(iso);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

function loadStored(): Stored | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Stored) : null;
    return parsed?.id && parsed.token ? parsed : null;
  } catch {
    return null;
  }
}

/** How many operator replies the visitor has already seen (kept across reloads) */
function readSeen(): number {
  return loadStored()?.seen ?? 0;
}

function markSeen(count: number) {
  const stored = loadStored();
  if (stored && stored.seen !== count) saveStored({ ...stored, seen: count });
}

function saveStored(value: Stored | null) {
  try {
    if (value) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* private mode: the chat still works until the page is closed */
  }
}

class HttpError extends Error {
  constructor(public status: number) {
    super(`HTTP ${status}`);
  }
}

async function request<T>(path: string, init: RequestInit & { token?: string } = {}): Promise<T> {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (init.body) headers["Content-Type"] = "application/json";
  if (init.token) headers["X-Chat-Token"] = init.token;
  const res = await fetch(`${API}${path}`, { ...init, headers });
  if (!res.ok) throw new HttpError(res.status);
  return (await res.json()) as T;
}

export function LiveChat() {
  const t = useTranslations("Chat");
  const locale = useLocale();
  const ids = { name: useId(), phone: useId(), message: useId(), nameErr: useId(), phoneErr: useId(), messageErr: useId(), panel: useId() };

  const [open, setOpen] = useState(false);
  const [online, setOnline] = useState<boolean | null>(null);
  const [session, setSession] = useState<Stored | null>(null);
  const [messages, setMessages] = useState<ServerMessage[]>([]);
  const [pending, setPending] = useState<Pending[]>([]);
  const [closed, setClosed] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [unread, setUnread] = useState(0);

  const [name, setName] = useState("");
  const [phoneDigits, setPhoneDigits] = useState("");
  const [question, setQuestion] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean; message?: boolean }>({});
  const [starting, setStarting] = useState(false);
  const [draft, setDraft] = useState("");

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const nextLocalId = useRef(1);
  const openRef = useRef(open);
  const messagesRef = useRef(messages);
  useEffect(() => {
    openRef.current = open;
    messagesRef.current = messages;
  });

  // A conversation started earlier on this browser continues
  useEffect(() => {
    const restore = window.setTimeout(() => setSession(loadStored()), 0);
    return () => window.clearTimeout(restore);
  }, []);

  // Is anyone online? (only while the tab is visible)
  useEffect(() => {
    let stopped = false;
    const poll = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const body = await request<{ online: boolean }>("/status");
        if (!stopped) setOnline(body.online);
      } catch {
        /* keep the last known state */
      }
    };
    const first = window.setTimeout(poll, 1500);
    const timer = window.setInterval(poll, STATUS_POLL_MS);
    document.addEventListener("visibilitychange", poll);
    return () => {
      stopped = true;
      window.clearTimeout(first);
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", poll);
    };
  }, []);

  // New messages of the conversation
  const fetchMessages = useCallback(async (current: Stored) => {
    const last = messagesRef.current.at(-1)?.created_at;
    try {
      const body = await request<{ status: "open" | "closed"; online: boolean; messages: ServerMessage[] }>(
        `/sessions/${current.id}${last ? `?after=${encodeURIComponent(last)}` : ""}`,
        { token: current.token },
      );
      setOnline(body.online);
      setClosed(body.status === "closed");
      if (body.messages.length) {
        setMessages((prev) => {
          const known = new Set(prev.map((m) => m.id));
          const merged = [...prev, ...body.messages.filter((m) => !known.has(m.id))];
          const replies = merged.filter((m) => m.author === "staff").length;
          if (openRef.current) markSeen(replies);
          setUnread(openRef.current ? 0 : Math.max(0, replies - readSeen()));
          return merged;
        });
      }
    } catch (error) {
      if (error instanceof HttpError && error.status === 404) {
        // the conversation was removed: start over
        saveStored(null);
        setSession(null);
        setMessages([]);
      }
    }
  }, []);

  useEffect(() => {
    if (!session) return;
    const tick = () => document.visibilityState === "visible" && fetchMessages(session);
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, open ? OPEN_POLL_MS : CLOSED_POLL_MS);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, [session, open, fetchMessages]);

  // Opening the panel marks replies as read
  const toggle = useCallback((value?: boolean) => {
    setOpen((was) => {
      const next = value ?? !was;
      if (next) {
        setUnread(0);
        markSeen(messagesRef.current.filter((m) => m.author === "staff").length);
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const onOpen = () => toggle(true);
    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, [toggle]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => (session ? inputRef : nameRef).current?.focus(), 250);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(focusTimer);
    };
  }, [open, session]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, pending, notice, open]);

  const startChat = async (e: FormEvent) => {
    e.preventDefault();
    const next = { name: name.trim().length < 2, phone: phoneDigits.length !== 9, message: !question.trim() };
    setErrors(next);
    if (next.name || next.phone || next.message) return;
    setStarting(true);
    setNotice(null);
    try {
      const body = await request<{ id: string; token: string; online: boolean; messages: ServerMessage[] }>("/sessions", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          phone: `+998${phoneDigits}`,
          message: question.trim(),
          locale,
          page: window.location.pathname,
          website: honeypot,
        }),
      });
      const stored = { id: body.id, token: body.token, phone: `+998 ${formatPhone(phoneDigits)}`, seen: 0 };
      saveStored(stored);
      setMessages(body.messages);
      setOnline(body.online);
      setClosed(false);
      setSession(stored);
      setQuestion("");
      setNotice(body.online ? "delivered" : "savedOffline");
    } catch (error) {
      setNotice(error instanceof HttpError && error.status === 429 ? "rateLimited" : "sendError");
    } finally {
      setStarting(false);
    }
  };

  const deliver = async (body: string, localId: number) => {
    if (!session) return;
    setPending((p) => p.map((m) => (m.localId === localId ? { ...m, state: "sending" } : m)));
    try {
      const message = await request<ServerMessage>(`/sessions/${session.id}/messages`, {
        method: "POST",
        token: session.token,
        body: JSON.stringify({ body }),
      });
      setPending((p) => p.filter((m) => m.localId !== localId));
      setMessages((prev) => (prev.some((m) => m.id === message.id) ? prev : [...prev, message]));
      setClosed(false);
      setNotice(online ? null : "savedOffline");
    } catch (error) {
      setPending((p) => p.map((m) => (m.localId === localId ? { ...m, state: "failed" } : m)));
      setNotice(error instanceof HttpError && error.status === 429 ? "rateLimited" : "sendError");
      if (error instanceof HttpError && error.status === 404) {
        saveStored(null);
        setSession(null);
      }
    }
  };

  const send = (e?: FormEvent) => {
    e?.preventDefault();
    const body = draft.trim();
    if (!body) return;
    const localId = nextLocalId.current++;
    setPending((p) => [...p, { localId, body, state: "sending" }]);
    setDraft("");
    deliver(body, localId);
  };

  const newConversation = () => {
    saveStored(null);
    setSession(null);
    setMessages([]);
    setPending([]);
    setNotice(null);
    setClosed(false);
  };

  const statusLine = online ? t("online") : t("offline");
  const lastStaff = [...messages].reverse().find((m) => m.author === "staff");

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            id={ids.panel}
            role="dialog"
            aria-modal="false"
            aria-label={t("title")}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-3 bottom-24 z-[60] flex max-h-[min(660px,calc(100dvh-8rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900/95 shadow-[0_30px_100px_-20px_rgb(0_0_0/0.8),0_0_0_1px_rgb(255_255_255/0.03)] backdrop-blur-2xl sm:inset-x-auto sm:right-6 sm:w-[390px]"
          >
            {/* Header */}
            <div className="relative overflow-hidden border-b border-white/[0.06] px-5 py-4">
              <div aria-hidden="true" className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-brand-500/30 blur-3xl" />
              <div className="relative flex items-center gap-3">
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-glow text-white shadow-lg shadow-brand-500/30">
                  <Headset className="h-5 w-5" aria-hidden="true" />
                  <span
                    className={cn(
                      "absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-ink-900",
                      online ? "bg-emerald-400" : "bg-slate-500",
                    )}
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-white">{t("title")}</p>
                  <p className={cn("truncate text-xs", online ? "text-emerald-300/90" : "text-white/60")}>
                    {online === null ? " " : lastStaff && online ? `${lastStaff.staff_name} · ${statusLine}` : statusLine}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t("close")}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/[0.08] hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {!session ? (
              <form onSubmit={startChat} noValidate className="flex flex-col gap-4 overflow-y-auto p-5">
                <div className="rounded-2xl rounded-tl-md border border-white/[0.06] bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-white/85">
                  {online ? t("introOnline") : t("introOffline")}
                </div>

                <div>
                  <label htmlFor={ids.name} className="mb-1.5 block text-xs font-medium text-white/70">
                    {t("nameLabel")}
                  </label>
                  <input
                    ref={nameRef}
                    id={ids.name}
                    value={name}
                    maxLength={80}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((er) => ({ ...er, name: false }));
                    }}
                    autoComplete="name"
                    placeholder={t("namePlaceholder")}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? ids.nameErr : undefined}
                    className={cn(
                      "h-12 w-full rounded-xl border bg-white/[0.03] px-4 text-[15px] text-white placeholder:text-white/45 transition-colors focus:bg-white/[0.05] focus:outline-none",
                      errors.name ? "border-red-400/60" : "border-white/10 focus:border-brand-400/60",
                    )}
                  />
                  {errors.name && (
                    <p id={ids.nameErr} className="mt-1.5 text-xs text-red-300">
                      {t("nameError")}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor={ids.phone} className="mb-1.5 block text-xs font-medium text-white/70">
                    {t("phoneLabel")}
                  </label>
                  <div
                    className={cn(
                      "flex h-12 items-center rounded-xl border bg-white/[0.03] transition-colors focus-within:bg-white/[0.05]",
                      errors.phone ? "border-red-400/60" : "border-white/10 focus-within:border-brand-400/60",
                    )}
                  >
                    <span className="border-r border-white/10 px-3.5 text-[15px] text-white/70">+998</span>
                    <input
                      id={ids.phone}
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      value={formatPhone(phoneDigits)}
                      onChange={(e) => {
                        let digits = e.target.value.replace(/\D/g, "");
                        if (digits.startsWith("998") && digits.length > 9) digits = digits.slice(3);
                        setPhoneDigits(digits.slice(0, 9));
                        if (errors.phone) setErrors((er) => ({ ...er, phone: false }));
                      }}
                      placeholder="(90) 123-45-67"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? ids.phoneErr : undefined}
                      className="h-full min-w-0 flex-1 bg-transparent px-3.5 text-[15px] tabular-nums text-white placeholder:text-white/45 focus:outline-none"
                    />
                  </div>
                  {errors.phone && (
                    <p id={ids.phoneErr} className="mt-1.5 text-xs text-red-300">
                      {t("phoneError")}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor={ids.message} className="mb-1.5 block text-xs font-medium text-white/70">
                    {t("messageLabel")}
                  </label>
                  <textarea
                    id={ids.message}
                    value={question}
                    rows={3}
                    maxLength={2000}
                    onChange={(e) => {
                      setQuestion(e.target.value);
                      if (errors.message) setErrors((er) => ({ ...er, message: false }));
                    }}
                    placeholder={t("messagePlaceholder")}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? ids.messageErr : undefined}
                    className={cn(
                      "w-full resize-none rounded-xl border bg-white/[0.03] px-4 py-3 text-[15px] text-white placeholder:text-white/45 transition-colors focus:bg-white/[0.05] focus:outline-none",
                      errors.message ? "border-red-400/60" : "border-white/10 focus:border-brand-400/60",
                    )}
                  />
                  {errors.message && (
                    <p id={ids.messageErr} className="mt-1.5 text-xs text-red-300">
                      {t("messageError")}
                    </p>
                  )}
                </div>

                {/* Hidden from people; bots fill it in */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="absolute -left-[9999px] h-px w-px opacity-0"
                  name="website"
                />

                {notice && (notice === "sendError" || notice === "rateLimited") && (
                  <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    {t(notice)}
                  </p>
                )}

                <Button type="submit" className="mt-1 h-12 w-full rounded-xl" disabled={starting}>
                  {starting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  {starting ? t("sending") : t("start")}
                  {!starting && <ArrowRight className="h-4 w-4" />}
                </Button>

                <p className="flex items-start gap-2 text-xs leading-relaxed text-white/60">
                  <ShieldCheck className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {t("privacy")}{" "}
                    <Link href="/privacy" className="underline underline-offset-2 hover:text-white">
                      {t("privacyLink")}
                    </Link>
                  </span>
                </p>

                <a
                  href={SITE.support.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/[0.06] py-3 text-sm text-white/70 transition-colors hover:border-white/15 hover:text-white"
                >
                  <TelegramIcon className="h-4 w-4 text-[#2AABEE]" />
                  {t("telegram")}
                </a>
              </form>
            ) : (
              <div className="flex min-h-0 flex-1 flex-col">
                <div
                  ref={listRef}
                  role="log"
                  aria-live="polite"
                  className="scrollbar-none flex min-h-[320px] flex-1 flex-col gap-3 overflow-y-auto p-5"
                >
                  {messages.map((m) => (
                    <div key={m.id} className={cn("flex max-w-[85%] flex-col gap-1", m.author === "visitor" ? "items-end self-end" : "self-start")}>
                      <span className="sr-only">{m.author === "visitor" ? t("you") : m.staff_name || t("agent")}:</span>
                      <div
                        className={cn(
                          "whitespace-pre-wrap break-words px-4 py-2.5 text-sm leading-relaxed",
                          m.author === "visitor"
                            ? "rounded-2xl rounded-br-md bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-md shadow-brand-600/20"
                            : "rounded-2xl rounded-tl-md border border-white/[0.06] bg-white/[0.05] text-white/90",
                        )}
                      >
                        {m.body}
                      </div>
                      <span className="px-1 text-[11px] text-white/50">
                        {m.author === "staff" ? `${m.staff_name || t("agent")} · ` : ""}
                        {timeOf(m.created_at)}
                      </span>
                    </div>
                  ))}

                  {pending.map((m) => (
                    <div key={`p${m.localId}`} className="flex max-w-[85%] flex-col items-end gap-1 self-end">
                      <div
                        className={cn(
                          "whitespace-pre-wrap break-words rounded-2xl rounded-br-md px-4 py-2.5 text-sm leading-relaxed text-white",
                          m.state === "failed" ? "border border-red-400/40 bg-red-500/15" : "bg-brand-600/60",
                        )}
                      >
                        {m.body}
                      </div>
                      {m.state === "failed" ? (
                        <button
                          type="button"
                          onClick={() => deliver(m.body, m.localId)}
                          className="inline-flex items-center gap-1 px-1 text-[11px] text-red-300 hover:text-red-200"
                        >
                          <RotateCcw className="h-3 w-3" />
                          {t("retry")}
                        </button>
                      ) : (
                        <span className="px-1 text-[11px] text-white/50">{t("sending")}</span>
                      )}
                    </div>
                  ))}

                  {notice && (
                    <p
                      role={notice === "sendError" || notice === "rateLimited" ? "alert" : "status"}
                      className={cn(
                        "mx-auto max-w-[95%] rounded-xl px-3 py-2 text-center text-xs leading-relaxed",
                        notice === "sendError" || notice === "rateLimited" ? "bg-red-500/10 text-red-200" : "bg-white/[0.04] text-white/70",
                      )}
                    >
                      {notice === "savedOffline" ? t("savedOffline", { phone: session.phone }) : t(notice)}
                    </p>
                  )}
                  {closed && <p className="mx-auto max-w-[95%] text-center text-xs text-white/60">{t("closed")}</p>}
                </div>

                <form onSubmit={send} className="flex items-end gap-2 border-t border-white/[0.06] p-3">
                  <textarea
                    ref={inputRef}
                    value={draft}
                    rows={1}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        send();
                      }
                    }}
                    placeholder={t("inputPlaceholder")}
                    aria-label={t("inputPlaceholder")}
                    maxLength={2000}
                    className="max-h-32 min-h-11 min-w-0 flex-1 resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-[15px] text-white placeholder:text-white/45 transition-colors focus:border-brand-400/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!draft.trim()}
                    aria-label={t("send")}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-brand-400 to-brand-600 text-white shadow-md shadow-brand-600/30 transition-all hover:brightness-110 active:scale-95 disabled:opacity-40 disabled:shadow-none"
                  >
                    <SendHorizontal className="h-4 w-4" />
                  </button>
                </form>
                <button
                  type="button"
                  onClick={newConversation}
                  className="border-t border-white/[0.06] py-2.5 text-xs text-white/60 transition-colors hover:text-white"
                >
                  {t("newChat")}
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => toggle()}
        aria-expanded={open}
        aria-controls={open ? ids.panel : undefined}
        aria-label={open ? t("close") : unread ? `${t("open")} — ${t("unread", { count: unread })}` : t("open")}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-4 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 text-white shadow-[0_10px_40px_-6px_rgb(59_130_246/0.8),inset_0_1px_0_rgb(255_255_255/0.3)] sm:bottom-6 sm:right-6"
      >
        {!open && unread > 0 && <span aria-hidden="true" className="absolute inset-0 animate-ping-slow rounded-full bg-brand-500" />}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "close" : "open"}
            initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2 }}
            className="relative"
          >
            {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
          </motion.span>
        </AnimatePresence>
        {!open && unread > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-semibold text-white ring-2 ring-ink-950">
            {unread}
          </span>
        )}
        {!open && unread === 0 && online && (
          <span aria-hidden="true" className="absolute right-0.5 top-0.5 h-3.5 w-3.5 rounded-full border-2 border-brand-600 bg-emerald-400" />
        )}
      </motion.button>
    </>
  );
}
