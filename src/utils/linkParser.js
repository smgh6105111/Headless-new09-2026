// src/utils/linkParser.js
import React from "react";

/**
 * Replaces specific keywords in text with clickable links/buttons
 * @param {string} text - The blog post content
 * @param {function} onBookClick - Function to trigger opening the book reader
 */
export const parseContentWithBookLinks = (text, onBookClick) => {
  if (!text) return text;

  // Define keywords you want to target and their corresponding book IDs/actions
  // In the future, this can be managed via WordPress metadata!
  const keywords = [
    { term: "Nextjs", bookTitle: "Nextjs" },
    { term: "Tailwind", bookTitle: "Tailwind Mastery" },
  ];

  // For a robust implementation, we can use regex to find and replace keywords
  // Let's create a regex pattern matching any of the terms
  const pattern = new RegExp(
    `(${keywords.map((k) => k.term).join("|")})`,
    "gi",
  );

  // Split the text by the keywords
  const parts = text.split(pattern);

  return parts.map((part, index) => {
    const matchedKeyword = keywords.find(
      (k) => k.term.toLowerCase() === part.toLowerCase(),
    );

    if (matchedKeyword) {
      return (
        <button
          key={index}
          onClick={() => onBookClick(isMatch.bookTitle)}
          className="text-blue-600 dark:text-blue-400 font-semibold underline decoration-dotted underline-offset-4 hover:text-blue-800 dark:hover:text-blue-300 transition-colors mx-1 inline-flex items-center gap-1"
          title={`Read more about this in our book: ${matchedKeyword.title}`}
        >
          {part} 📚
        </button>
      );
    }

    return part;
  });
};
