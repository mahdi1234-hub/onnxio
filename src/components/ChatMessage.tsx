"use client";

import { useRef, useEffect, useCallback } from "react";
import { Sparkles, User } from "lucide-react";
import type { ChatMessage as ChatMessageType } from "@/lib/types";
import ImagePreview from "./ImagePreview";

function FlashlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }, []);

  return (
    <div
      ref={cardRef}
      className={`card-flashlight ${className}`}
      onMouseMove={handleMouseMove}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}

function formatContent(content: string): string {
  return content
    .replace(/\[IMAGE_PROMPT\][\s\S]*?\[\/IMAGE_PROMPT\]/g, "")
    .trim();
}

export default function ChatMessage({
  message,
  isGeneratingImage,
}: {
  message: ChatMessageType;
  isGeneratingImage?: boolean;
}) {
  const isUser = message.role === "user";
  const displayContent = formatContent(message.content);

  return (
    <div
      className={`flex gap-3 animate-fade-in-up ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser
            ? "bg-[#2C2824] text-[#F2EFEA]"
            : "bg-gradient-to-br from-[#C48C56] to-[#A06B3A] text-white"
        }`}
      >
        {isUser ? <User size={14} /> : <Sparkles size={14} />}
      </div>

      <div className={`max-w-[75%] ${isUser ? "items-end" : "items-start"}`}>
        <FlashlightCard
          className={`px-5 py-3.5 ${
            isUser
              ? "bg-[#2C2824]/90 text-[#F2EFEA] backdrop-blur-xl"
              : "bg-white/60"
          }`}
        >
          {displayContent && (
            <p
              className="text-sm leading-relaxed whitespace-pre-wrap"
              style={{ fontFamily: "var(--font-geist-sans)" }}
            >
              {displayContent}
            </p>
          )}
        </FlashlightCard>

        {isGeneratingImage && (
          <div className="mt-3 flex items-center gap-2 text-xs text-[#C48C56]">
            <div className="relative w-5 h-5">
              <Sparkles size={14} className="animate-pulse" />
              <div className="sonar-ring" />
            </div>
            <span style={{ fontFamily: "var(--font-geist-sans)" }}>
              Generating image...
            </span>
          </div>
        )}

        {message.images?.map((image) => (
          <ImagePreview key={image.id} image={image} />
        ))}

        <span
          className={`block mt-1.5 text-[10px] opacity-30 ${isUser ? "text-right" : "text-left"}`}
          style={{ fontFamily: "var(--font-geist-sans)" }}
        >
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
    </div>
  );
}
