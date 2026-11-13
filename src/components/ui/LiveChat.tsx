"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Headset, MessageCircle, SendHorizontal, ShieldCheck, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { TelegramIcon } from "../icons/Telegram";
import { Button } from "./Button";

type Message = { id: number; from: "agent" | "user"; text: string; time: string };

const timeNow = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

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

export function LiveChat() {
  const t = useTranslations("Chat");
  const ids = { name: useId(), phone: useId(), nameErr: useId(), phoneErr: useId(), panel: useId() };

  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"form" | "chat">("form");
  const [name, setName] = useState("");
  const [phoneDigits, setPhoneDigits] = useState("");
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean }>({});
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);

  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => (step === "form" ? nameRef : inputRef).current?.focus(), 250);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(focusTimer);
    };
  }, [open, step]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const push = (from: Message["from"], text: string) =>
    setMessages((m) => [...m, { id: nextId.current++, from, text, time: timeNow() }]);

  const agentReply = (text: string, delay = 1200) => {
    setTyping(true);
    timers.current.push(
      window.setTimeout(() => {
        setTyping(false);
        push("agent", text);
      }, delay),
    );
  };

  const startChat = (e: FormEvent) => {
    e.preventDefault();
    const next = { name: name.trim().length < 2, phone: phoneDigits.length !== 9 };
    setErrors(next);
    if (next.name || next.phone) return;
    setStep("chat");
    push("agent", t("greeting"));
    agentReply(t("welcome", { name: name.trim() }), 900);
  };

  const send = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    push("user", text);
    setDraft("");
    // UI only: no backend yet, so acknowledge the first message automatically
    if (!messages.some((m) => m.from === "user")) {
      agentReply(t("autoReply", { phone: `+998 ${formatPhone(phoneDigits)}` }), 1500);
    }
  };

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
            className="fixed inset-x-3 bottom-24 z-[60] flex max-h-[min(640px,calc(100dvh-8rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900/95 shadow-[0_30px_100px_-20px_rgb(0_0_0/0.8),0_0_0_1px_rgb(255_255_255/0.03)] backdrop-blur-2xl sm:inset-x-auto sm:right-6 sm:w-[380px]"
          >
            {/* Header */}
            <div className="relative overflow-hidden border-b border-white/[0.06] px-5 py-4">
              <div aria-hidden="true" className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-brand-500/30 blur-3xl" />
              <div className="relative flex items-center gap-3">
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-glow text-white shadow-lg shadow-brand-500/30">
                  <Headset className="h-5 w-5" aria-hidden="true" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-ink-900 bg-emerald-400" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-white">{t("title")}</p>
                  <p className="truncate text-xs text-white/50">{t("online")}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t("close")}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/[0.08] hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {step === "form" ? (
                <motion.form
                  key="form"
                  onSubmit={startChat}
                  noValidate
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col gap-4 overflow-y-auto p-5"
                >
                  <div className="rounded-2xl rounded-tl-md border border-white/[0.06] bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-white/80">
                    {t("greeting")}
                  </div>

                  <div>
                    <label htmlFor={ids.name} className="mb-1.5 block text-xs font-medium text-white/60">
                      {t("nameLabel")}
                    </label>
                    <input
                      ref={nameRef}
                      id={ids.name}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((er) => ({ ...er, name: false }));
                      }}
                      autoComplete="name"
                      placeholder={t("namePlaceholder")}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? ids.nameErr : undefined}
                      className={cn(
                        "h-12 w-full rounded-xl border bg-white/[0.03] px-4 text-[15px] text-white placeholder:text-white/30 transition-colors focus:bg-white/[0.05] focus:outline-none",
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
                    <label htmlFor={ids.phone} className="mb-1.5 block text-xs font-medium text-white/60">
                      {t("phoneLabel")}
                    </label>
                    <div
                      className={cn(
                        "flex h-12 items-center rounded-xl border bg-white/[0.03] transition-colors focus-within:bg-white/[0.05]",
                        errors.phone ? "border-red-400/60" : "border-white/10 focus-within:border-brand-400/60",
                      )}
                    >
                      <span className="border-r border-white/10 px-3.5 text-[15px] text-white/60">+998</span>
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
                        className="h-full min-w-0 flex-1 bg-transparent px-3.5 text-[15px] tabular-nums text-white placeholder:text-white/30 focus:outline-none"
                      />
                    </div>
                    {errors.phone && (
                      <p id={ids.phoneErr} className="mt-1.5 text-xs text-red-300">
                        {t("phoneError")}
                      </p>
                    )}
                  </div>

                  <Button type="submit" className="mt-1 h-12 w-full rounded-xl">
                    {t("start")}
                    <ArrowRight className="h-4 w-4" />
                  </Button>

                  <p className="flex items-start gap-2 text-xs leading-relaxed text-white/40">
                    <ShieldCheck className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {t("privacy")}
                  </p>

                  <a
                    href={SITE.support.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/[0.06] py-2.5 text-sm text-white/60 transition-colors hover:border-white/15 hover:text-white"
                  >
                    <TelegramIcon className="h-4 w-4 text-[#2AABEE]" />
                    {t("telegram")}
                  </a>
                </motion.form>
              ) : (
                <motion.div
                  key="chat"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex min-h-0 flex-1 flex-col"
                >
                  <div
                    ref={listRef}
                    role="log"
                    aria-live="polite"
                    className="scrollbar-none flex min-h-[320px] flex-1 flex-col gap-3 overflow-y-auto p-5"
                  >
                    {messages.map((m) => (
                      <motion.div
                        key={m.id}
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.25 }}
                        className={cn("flex max-w-[85%] flex-col gap-1", m.from === "user" ? "self-end items-end" : "self-start")}
                      >
                        <span className="sr-only">{m.from === "user" ? t("you") : t("agent")}:</span>
                        <div
                          className={cn(
                            "whitespace-pre-wrap break-words px-4 py-2.5 text-sm leading-relaxed",
                            m.from === "user"
                              ? "rounded-2xl rounded-br-md bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-md shadow-brand-600/20"
                              : "rounded-2xl rounded-tl-md border border-white/[0.06] bg-white/[0.05] text-white/85",
                          )}
                        >
                          {m.text}
                        </div>
                        <span className="px-1 text-[10px] text-white/30">{m.time}</span>
                      </motion.div>
                    ))}
                    {typing && (
                      <div className="flex w-fit items-center gap-1 rounded-2xl rounded-tl-md border border-white/[0.06] bg-white/[0.05] px-4 py-3.5" aria-hidden="true">
                        {[0, 1, 2].map((d) => (
                          <motion.span
                            key={d}
                            className="h-1.5 w-1.5 rounded-full bg-white/50"
                            animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                            transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <form onSubmit={send} className="flex items-center gap-2 border-t border-white/[0.06] p-3">
                    <input
                      ref={inputRef}
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder={t("inputPlaceholder")}
                      aria-label={t("inputPlaceholder")}
                      maxLength={1000}
                      className="h-11 min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 text-[15px] text-white placeholder:text-white/30 transition-colors focus:border-brand-400/60 focus:outline-none"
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
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={open ? ids.panel : undefined}
        aria-label={open ? t("close") : t("open")}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-4 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 text-white shadow-[0_10px_40px_-6px_rgb(59_130_246/0.8),inset_0_1px_0_rgb(255_255_255/0.3)] sm:bottom-6 sm:right-6"
      >
        {!open && <span aria-hidden="true" className="absolute inset-0 animate-ping-slow rounded-full bg-brand-500" />}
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
      </motion.button>
    </>
  );
}
