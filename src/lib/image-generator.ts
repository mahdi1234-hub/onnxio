export async function generateImage(
  prompt: string,
  width: number = 1024,
  height: number = 1024
): Promise<string> {
  const enhancedPrompt = encodeURIComponent(prompt);
  const url = `https://image.pollinations.ai/prompt/${enhancedPrompt}?width=${width}&height=${height}&nologo=true&seed=${Date.now()}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Image generation failed: ${response.status}`);
  }

  const blob = await response.blob();
  const arrayBuffer = await blob.arrayBuffer();
  const base64 = Buffer.from(arrayBuffer).toString("base64");
  const mimeType = blob.type || "image/png";
  return `data:${mimeType};base64,${base64}`;
}
