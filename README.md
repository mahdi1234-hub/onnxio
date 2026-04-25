# ONNX.io — AI Marketing Image Agent

An end-to-end AI agent chat UI that generates high-quality SEO marketing images. Powered by **Cerebras Llama 3.1 8B** for intelligent conversation and **Stable Diffusion** via ONNX for image generation.

## Features

- **AI Chat Agent** — Conversational AI powered by Cerebras Llama 3.1 8B that understands marketing and SEO context
- **Image Generation** — High-quality marketing images generated via Stable Diffusion (ONNX-powered)
- **Inline Preview** — Generated images appear directly in the chat conversation
- **SVG Download** — Every generated image can be downloaded as SVG for scalable use
- **Luxury UI** — Glassmorphism cards with flashlight hover effects, warm earthy palette

## Tech Stack

- **Next.js 16** — App Router with TypeScript
- **Cerebras AI** — Llama 3.1 8B for the conversational agent
- **Stable Diffusion ONNX** — Open-source image generation
- **Tailwind CSS** — Utility-first styling
- **Lucide React** — Icon library

## Getting Started

```bash
npm install
cp .env.example .env.local
# Add your CEREBRAS_API_KEY to .env.local
npm run dev
```

## Environment Variables

| Variable | Description |
|---|---|
| `CEREBRAS_API_KEY` | Your Cerebras AI API key |

## License

MIT
