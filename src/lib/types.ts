export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  images?: GeneratedImage[];
  timestamp: number;
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  width: number;
  height: number;
}

export interface ChatRequest {
  messages: { role: "user" | "assistant"; content: string }[];
}

export interface ImageRequest {
  prompt: string;
  width?: number;
  height?: number;
}
