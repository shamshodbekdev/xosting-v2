"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { BrandSlug } from "@/lib/brand-icons";
import { BrandMark } from "../icons/BrandMark";

type Snippet = { id: string; label: string; slug: BrandSlug; file: string; code: (reply: string) => string };

const SNIPPETS: Snippet[] = [
  {
    id: "python",
    label: "aiogram",
    slug: "python",
    file: "bot.py",
    code: (reply) => `from aiogram import Bot, Dispatcher
from aiogram.filters import CommandStart
from aiogram.types import Message

dp = Dispatcher()

@dp.message(CommandStart())
async def start(message: Message):
    await message.answer("${reply}")

async def main():
    bot = Bot(token=BOT_TOKEN)
    await dp.start_polling(bot)`,
  },
  {
    id: "node",
    label: "Telegraf",
    slug: "nodedotjs",
    file: "bot.js",
    code: (reply) => `import { Telegraf } from "telegraf";

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => ctx.reply("${reply}"));

bot.launch();

process.once("SIGTERM", () => bot.stop("SIGTERM"));`,
  },
  {
    id: "php",
    label: "PHP webhook",
    slug: "php",
    file: "webhook.php",
    code: (reply) => `<?php
$update = json_decode(file_get_contents("php://input"), true);
$chatId = $update["message"]["chat"]["id"];

$api = "https://api.telegram.org/bot" . BOT_TOKEN;
file_get_contents($api . "/sendMessage?" . http_build_query([
    "chat_id" => $chatId,
    "text"    => "${reply}",
]));`,
  },
];

// Minimal highlighter: strings, comments, keywords, decorators, variables, calls
const TOKEN =
  /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(#.*$|\/\/.*$)|(\b(?:from|import|async|def|await|const|new|return|true|null)\b|<\?php)|(@[\w.]+)|(\$\w+)|(\b[A-Za-z_]\w*(?=\())/gm;

function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of code.matchAll(TOKEN)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push(code.slice(last, idx));
    const cls = m[1]
      ? "text-emerald-300"
      : m[2]
        ? "text-white/35 italic"
        : m[3]
          ? "text-violet-300"
          : m[4]
            ? "text-amber-300"
            : m[5]
              ? "text-rose-300"
              : "text-cyan-300";
    out.push(
      <span key={key++} className={cls}>
        {m[0]}
      </span>,
    );
    last = idx + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

export function BotCodeWindow({ reply, tabsLabel, status }: { reply: string; tabsLabel: string; status: string }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const snippet = SNIPPETS[active];

  // Arrow-key navigation between tabs (WAI-ARIA tabs pattern)
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : -1) + SNIPPETS.length) % SNIPPETS.length;
    setActive(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <div className="gradient-border relative overflow-hidden rounded-3xl bg-ink-900/85 shadow-[0_40px_120px_-30px_rgb(38_165_228/0.35)] backdrop-blur-xl">
      <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        <div
          role="tablist"
          aria-label={tabsLabel}
          onKeyDown={onKeyDown}
          className="scrollbar-none ml-1 flex min-w-0 gap-1 overflow-x-auto"
        >
          {SNIPPETS.map((s, i) => (
            <button
              key={s.id}
              id={`${baseId}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`${baseId}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
                i === active ? "bg-white/[0.08] text-white" : "text-white/60 hover:bg-white/[0.04] hover:text-white/75",
              )}
            >
              <BrandMark slug={s.slug} className="h-3.5 w-3.5" />
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        tabIndex={0}
        className="relative"
      >
        <div className="flex items-center justify-between px-5 pt-4 font-mono text-[11px] text-white/35">
          <span>{snippet.file}</span>
          <span className="flex items-center gap-1.5 text-emerald-300/80">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            {status}
          </span>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.pre
            key={snippet.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            // kod gorizontal aylanadi: klaviatura bilan ham aylantirsa bo'lsin
            tabIndex={0}
            className="scrollbar-none min-h-[17rem] overflow-x-auto rounded-b-2xl px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-400/60 pb-12 pt-3 sm:pb-28 font-mono text-[12px] leading-[1.75] text-white/80 sm:text-[13px]"
          >
            <code>{highlight(snippet.code(reply))}</code>
          </motion.pre>
        </AnimatePresence>
      </div>
    </div>
  );
}
