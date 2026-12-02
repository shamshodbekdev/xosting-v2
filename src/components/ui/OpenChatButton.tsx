"use client";

import type { ReactNode } from "react";
import { buttonStyles } from "./Button";

/** Event the live chat listens to: lets server-rendered sections open it */
export const OPEN_CHAT_EVENT = "xosting:open-chat";

export function OpenChatButton({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_CHAT_EVENT))}
      className={buttonStyles("secondary", "lg", className)}
    >
      {children}
    </button>
  );
}
