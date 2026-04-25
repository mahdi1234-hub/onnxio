import { generateImage } from "@/lib/image-generator";

export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    const { prompt, width = 1024, height = 1024 } = await request.json();

    if (!prompt) {
      return Response.json({ error: "Prompt is required" }, { status: 400 });
    }

    const imageData = await generateImage(prompt, width, height);

    return Response.json({
      image: imageData,
      prompt,
      width,
      height,
    });
  } catch (error) {
    console.error("Image generation error:", error);
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : "Image generation failed",
      },
      { status: 500 }
    );
  }
}
