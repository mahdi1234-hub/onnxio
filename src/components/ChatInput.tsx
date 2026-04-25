"use client";

import { useState, useRef, useEffect } from "react";
import { Send, ImagePlus } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = "auto";
      ta.style.height = `${Math.min(ta.scrollHeight, 150)}px`;
    }
  }, [input]);

  const handleSubmit = () => {
    const trimmed = input.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const quickPrompts = [
    "Generate a hero banner for a tech startup",
    "Create a product showcase image for luxury watches",
    "Design a social media post for organic skincare",
  ];

  return (
    <div className="w-full">
      {input.length === 0 && !disabled && (
        <div className="flex gap-2 mb-3 overflow-x-auto pb-1 custom-scrollbar">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => setInput(prompt)}
              className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full border border-[#2C2824]/10 text-[#2C2824]/60 hover:border-[#C48C56]/40 hover:text-[#C48C56] hover:bg-[#C48C56]/5 transition-all duration-200"
              style={{ fontFamily: "var(--font-geist-sans)" }}
            >
              <ImagePlus size={11} />
              {prompt}
            </button>
          ))}
        </div>
      )}

      <div className="card-flashlight !rounded-2xl !bg-white/70 !backdrop-blur-xl !border-black/[0.06] shadow-lg shadow-black/[0.03]">
        <div className="relative z-10 flex items-end gap-2 p-3">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe the marketing image you need..."
            disabled={disabled}
            rows={1}
            className="flex-1 resize-none bg-transparent outline-none text-sm text-[#2C2824] placeholder:text-[#2C2824]/30 leading-relaxed max-h-[150px] py-1"
            style={{ fontFamily: "var(--font-geist-sans)" }}
          />
          <button
            onClick={handleSubmit}
            disabled={!input.trim() || disabled}
            className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center bg-[#2C2824] text-[#F2EFEA] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#2C2824]/80 transition-all duration-200 active:scale-95"
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
