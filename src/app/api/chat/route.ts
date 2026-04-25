import { streamChat } from "@/lib/cerebras";

const CEREBRAS_API_KEY = process.env.CEREBRAS_API_KEY || "";

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    if (!CEREBRAS_API_KEY) {
      return Response.json(
        { error: "CEREBRAS_API_KEY not configured" },
        { status: 500 }
      );
    }

    const stream = await streamChat(messages, CEREBRAS_API_KEY);

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json(
      { error: error instanceof Error ? error.message : "Chat failed" },
      { status: 500 }
    );
  }
}
