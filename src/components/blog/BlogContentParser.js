"use client";
import parse from "html-react-parser";

const BOOK_LINKS_CONFIG = [
  { term: "Nextjs", bookTitle: "Next.js" },
  { term: "Tailwind", bookTitle: "Tailwind" },
];

export function BlogContentParser({ htmlContent, onBookClick }) {
  const options = {
    replace: (domNode) => {
      if (domNode.type === "text") {
        let text = domNode.data;

        // Check if this text node contains ANY of our terms
        const matchingConfig = BOOK_LINKS_CONFIG.find((config) =>
          new RegExp(config.term, "i").test(text),
        );

        if (matchingConfig) {
          // Create a regex from all terms to split the text correctly
          const combinedRegex = new RegExp(
            `(${BOOK_LINKS_CONFIG.map((c) => c.term).join("|")})`,
            "gi",
          );
          const parts = text.split(combinedRegex);

          return (
            <span>
              {parts.map((part, index) => {
                // IMPORTANT: We find the specific config for THIS part
                const currentMatch = BOOK_LINKS_CONFIG.find(
                  (c) => c.term.toLowerCase() === part.toLowerCase(),
                );

                if (currentMatch) {
                  return (
                    <button
                      key={index}
                      type="button"
                      // We use currentMatch here so it's locked to this specific part
                      onClick={() => onBookClick(currentMatch.bookTitle)}
                      className="text-ip-primary font-bold hover:underline decoration-dotted underline-offset-4 mx-1 inline-flex items-center cursor-pointer"
                    >
                      {part} 📖
                    </button>
                  );
                }
                return part;
              })}
            </span>
          );
        }
      }
    },
  };

  return <>{parse(htmlContent, options)}</>;
}
