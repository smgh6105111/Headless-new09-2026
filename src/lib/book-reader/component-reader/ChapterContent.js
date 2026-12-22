// src/lib/book-reader/components/ChapterContent.js
import React, { useMemo } from "react";

export default function ChapterContent({
  blocks,
  searchQuery,
  selectedIds,
  toggleSelection,
}) {
  // Helper to highlight text within HTML strings safely
  const getHighlightedText = (htmlString, query) => {
    if (!query.trim()) return htmlString;

    const regex = new RegExp(
      `(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
      "gi",
    );
    const parts = htmlString.split(/(<[^>]+>)/g);

    return parts
      .map((part) => {
        if (part.startsWith("<")) return part;

        // FIX: Instead of a Tailwind class, use a standard CSS inline style.
        // html2canvas understands "yellow" perfectly.
        return part.replace(
          regex,
          '<mark style="background-color: yellow; color: black;">$1</mark>',
        );
      })
      .join("");
  };

  // Filter blocks based on whether the text matches the query
  const filteredBlocks = useMemo(() => {
    if (!searchQuery.trim()) return blocks;

    return blocks.filter((block) =>
      block.text.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [blocks, searchQuery]);

  return (
    <div className="space-y-4">
      {filteredBlocks.length > 0 ? (
        filteredBlocks.map((block) => (
          <div key={block.id} className="group flex items-start gap-3">
            {/* Checkbox */}
            <input
              type="checkbox"
              checked={selectedIds.includes(block.id)}
              onChange={() => toggleSelection(block.id)}
              className="mt-1 h-4 w-4 rounded border-gray-300 text-ip-primary focus:ring-ip-primary cursor-pointer"
            />

            {/* Content with Highlighting */}
            <div
              className={`text-gray-300 leading-relaxed transition-colors ${
                selectedIds.includes(block.id) ? "text-white" : ""
              }`}
              dangerouslySetInnerHTML={{
                __html: getHighlightedText(block.text, searchQuery),
              }}
            />
          </div>
        ))
      ) : (
        <div className="text-center py-10 text-gray-500 text-sm italic">
          No matching paragraphs found...
        </div>
      )}
    </div>
  );
}
