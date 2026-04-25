"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Sparkles } from "lucide-react";
import type { ChatMessage as ChatMessageType, GeneratedImage } from "@/lib/types";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

function TypingIndicator() {
  return (
    <div className="flex gap-3 animate-fade-in-up">
      <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-[#C48C56] to-[#A06B3A] text-white">
        <Sparkles size={14} />
      </div>
      <div className="card-flashlight px-5 py-4 bg-white/60">
        <div className="relative z-10 flex gap-1.5">
          <div className="typing-dot w-2 h-2 rounded-full bg-[#C48C56]" />
          <div className="typing-dot w-2 h-2 rounded-full bg-[#C48C56]" />
          <div className="typing-dot w-2 h-2 rounded-full bg-[#C48C56]" />
        </div>
      </div>
    </div>
  );
}

export default function ChatUI() {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [generatingImageForId, setGeneratingImageForId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  const extractImagePrompt = (content: string): string | null => {
    const match = content.match(
      /\[IMAGE_PROMPT\]([\s\S]*?)\[\/IMAGE_PROMPT\]/
    );
    return match ? match[1].trim() : null;
  };

  const generateImage = async (
    prompt: string,
    messageId: string
  ): Promise<void> => {
    setGeneratingImageForId(messageId);
    try {
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, width: 1024, height: 1024 }),
      });

      if (!response.ok) throw new Error("Image generation failed");

      const data = await response.json();
      const newImage: GeneratedImage = {
        id: `img-${Date.now()}`,
        url: data.image,
        prompt,
        width: data.width,
        height: data.height,
      };

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageId
            ? { ...msg, images: [...(msg.images || []), newImage] }
            : msg
        )
      );
    } catch (error) {
      console.error("Image generation failed:", error);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageId
            ? {
                ...msg,
                content:
                  msg.content +
                  "\n\n⚠ Image generation encountered an issue. Please try again.",
              }
            : msg
        )
      );
    } finally {
      setGeneratingImageForId(null);
    }
  };

  const handleSend = async (content: string) => {
    const userMessage: ChatMessageType = {
      id: `msg-${Date.now()}`,
      role: "user",
      content,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    const assistantId = `msg-${Date.now() + 1}`;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`Chat API error: ${response.status}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullContent = "";
      let assistantAdded = false;

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6);
              if (data === "[DONE]") continue;

              try {
                const parsed = JSON.parse(data);
                const delta = parsed.choices?.[0]?.delta?.content;
                if (delta) {
                  fullContent += delta;

                  if (!assistantAdded) {
                    assistantAdded = true;
                    setMessages((prev) => [
                      ...prev,
                      {
                        id: assistantId,
                        role: "assistant",
                        content: fullContent,
                        timestamp: Date.now(),
                      },
                    ]);
                    setIsLoading(false);
                  } else {
                    setMessages((prev) =>
                      prev.map((msg) =>
                        msg.id === assistantId
                          ? { ...msg, content: fullContent }
                          : msg
                      )
                    );
                  }
                }
              } catch {
                // skip malformed chunks
              }
            }
          }
        }
      }

      const imagePrompt = extractImagePrompt(fullContent);
      if (imagePrompt) {
        generateImage(imagePrompt, assistantId);
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: "assistant",
          content:
            "I apologize, but I encountered a connection issue. Please try again.",
          timestamp: Date.now(),
        },
      ]);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="flex-shrink-0 border-b border-black/5 bg-white/30 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C48C56] to-[#A06B3A] flex items-center justify-center text-white shadow-lg shadow-[#C48C56]/20">
                <Sparkles size={18} />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-[#F2EFEA]" />
            </div>
            <div>
              <h1
                className="text-lg font-light tracking-tight"
                style={{ fontFamily: "var(--font-plus-jakarta)" }}
              >
                ONNX.io
              </h1>
              <p
                className="text-[10px] text-[#2C2824]/40 tracking-wide uppercase"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                AI Marketing Agent • Stable Diffusion ONNX
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative inline-flex text-[#C48C56]">
              <div className="w-2 h-2 rounded-full bg-[#C48C56]" />
              <div className="sonar-ring !border-[#C48C56]/40" />
            </div>
            <span
              className="text-xs text-[#2C2824]/40"
              style={{ fontFamily: "var(--font-geist-sans)" }}
            >
              Llama 3.1 8B
            </span>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto custom-scrollbar"
      >
        <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center animate-fade-in-up">
              <div className="relative mb-8">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#C48C56] to-[#A06B3A] flex items-center justify-center text-white shadow-xl shadow-[#C48C56]/20">
                  <Sparkles size={32} />
                </div>
                <div className="absolute inset-0 rounded-2xl sonar-ring !border-[#C48C56]/20" />
              </div>
              <h2
                className="text-3xl md:text-4xl tracking-tight font-light mb-4"
                style={{ fontFamily: "var(--font-plus-jakarta)" }}
              >
                What shall we create?
              </h2>
              <p
                className="text-sm text-[#2C2824]/50 max-w-md leading-relaxed"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                Describe your marketing vision. I&apos;ll generate stunning,
                SEO-optimized images using Stable Diffusion — directly in our
                conversation.
              </p>
              <div className="flex items-center gap-3 mt-8 text-xs text-[#2C2824]/30">
                <div className="w-8 h-[1px] bg-[#2C2824]/10" />
                <span style={{ fontFamily: "var(--font-geist-sans)" }}>
                  Powered by Cerebras Llama 3.1 &amp; ONNX Runtime
                </span>
                <div className="w-8 h-[1px] bg-[#2C2824]/10" />
              </div>
            </div>
          )}

          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              isGeneratingImage={generatingImageForId === message.id}
            />
          ))}

          {isLoading && <TypingIndicator />}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="flex-shrink-0 border-t border-black/5 bg-white/20 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <ChatInput
            onSend={handleSend}
            disabled={isLoading}
          />
          <p
            className="text-center text-[10px] text-[#2C2824]/25 mt-2"
            style={{ fontFamily: "var(--font-geist-sans)" }}
          >
            Images generated via Stable Diffusion ONNX • Downloadable as SVG
          </p>
        </div>
      </div>
    </div>
  );
}
