// src/lib/book-reader/utils/parser.js

export const parseChapterToBlocks = (rawContent) => {
  if (!rawContent || typeof rawContent !== "string") return [];

  // 1. Trim whitespace from start/end to prevent "ghost" blocks at top/bottom
  const trimmedContent = rawContent.trim();

  // 2. Try to detect if it's HTML (contains tags)
  const isHtml = /<[a-z][\s\S]*>/i.test(trimmedContent);

  if (isHtml) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(trimmedContent, "text/html");
    const elements = doc.body.children;

    // Convert HTML elements to our block format
    return Array.from(elements)
      .map((el, index) => ({
        id: `html-${index}`,
        text: el.innerHTML, // Keep innerHTML to preserve bold/italic from WP
        isHtml: true,
      }))
      .filter((block) => block.text.trim().length > 0); // Remove empty blocks
  } else {
    // 3. FALLBACK: It's plain text.
    // Split by double newlines to simulate paragraphs
    const paragraphs = trimmedContent
      .split(/\n\s*\n/) // Split by one or more empty lines
      .map((p) => p.trim())
      .filter((p) => p.length > 0); // IMPORTANT: Remove empty strings

    return paragraphs.map((p, index) => ({
      id: `text-${index}`,
      text: p,
      isHtml: false,
    }));
  }
};
