import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

/**
 * Uses Gemini to intelligently convert arbitrary HTML/Rich Text into clean Markdown.
 * This is superior to regex because it handles nested lists, tables, and messy inline styles better.
 */
export const convertHtmlToMarkdown = async (htmlContent: string): Promise<string> => {
  if (!htmlContent.trim()) return "";

  try {
    const ai = getClient();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are a strict data converter. Convert the following HTML/Rich Text content into clean, standard Markdown (CommonMark).
      
      Rules:
      1. Preserve headers (h1-h6).
      2. Preserve lists (ordered and unordered).
      3. Preserve bold, italic, and strikethrough.
      4. Preserve tables.
      5. Preserve links and images.
      6. Remove unnecessary div/span classes or inline styles; focus on the structure.
      7. Do not wrap the output in markdown code blocks (like \`\`\`markdown). Just return the raw markdown text.
      
      Input HTML:
      ${htmlContent}`,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error converting HTML to MD:", error);
    throw error;
  }
};
