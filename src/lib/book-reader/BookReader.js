// src/lib/book-reader/index.js
"use client";
import { useState, useEffect, useMemo, useRef } from "react";
import { getBookChapters } from "../../api";
import { parseChapterToBlocks } from "../../utils/parser";
import ChapterContent from "../../lib/book-reader/component-reader/ChapterContent";
import { exportToDocx, exportToPdf } from "../../utils/exporter";
import Link from "next/link";

// 1. ACCEPT the 'book' prop here!
export default function BookReader({ book }) {
  const [chapters, setChapters] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const contentRef = useRef(null);

  useEffect(() => {
    if (!book?.bookTitle) return;

    console.log("BookReader received book prop:", book.bookTitle);

    setLoading(true);
    getBookChapters(book.bookTitle)
      .then((data) => {
        setChapters(data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch Error:", err);
        setLoading(false);
      });
  }, [book?.bookTitle]);

  if (loading) {
    return (
      <div className="bg-[#0b1329] border border-[#1e293b] p-8 rounded-2xl shadow-2xl text-center">
        <div className="animate-pulse text-ip-primary font-mono text-sm">
          Loading Chapters for {book?.bookTitle || "Book"}...
        </div>
      </div>
    );
  }

  if (!chapters || chapters.length === 0) {
    return (
      <div className="bg-[#0b1329] border border-[#1e293b] p-8 rounded-2xl shadow-2xl text-center text-gray-500 text-sm">
        No chapters found for "{book?.bookTitle}". Check your WordPress
        WPGraphQL connection.
      </div>
    );
  }

  const page = chapters[currentPage] || chapters[0];

  const blocks = useMemo(() => {
    if (!page?.chapterContent) return [];
    return parseChapterToBlocks(page.chapterContent);
  }, [page]);

  const toggleSelection = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const handleExportSelected = () => {
    const selectedTexts = blocks
      .filter((block) => selectedIds.includes(block.id))
      .map((block) => block.text)
      .join("\n\n");

    const blob = new Blob([selectedTexts], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `chapter-${page.chapterNumber}-selected.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExport = async (format) => {
    const blocksToExport = selectedIds.map((id) =>
      blocks.find((b) => b.id === id),
    );

    if (blocksToExport.length === 0) {
      alert("Please select at least one paragraph.");
      return;
    }

    if (format === "docx") {
      await exportToDocx(blocksToExport, page.chapterTitle);
    } else if (format === "pdf") {
      await exportToPdf(blocksToExport, page.chapterTitle);
    }
  };

  return (
    <div className="bg-[#0b1329] w-full border border-[#1e293b] p-8 rounded-2xl shadow-2xl relative overflow-hidden max-w-4xl mx-auto my-12">
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-ip-primary/10 rounded-full blur-3xl pointer-events-none" />

      {/* Book Title Banner */}
      <div className="mb-6 pb-4 border-b border-[#1e293b] flex justify-between items-center">
        <div>
          <span className="text-xs font-bold text-ip-primary uppercase tracking-widest bg-ip-primary/10 px-3 py-1 rounded-full">
            Reading Book
          </span>
          <h1 className="text-3xl text-white font-extrabold mt-2">
            {book?.bookTitle}
          </h1>
          {book?.bookDescription && (
            <p className="text-gray-400 text-sm mt-1">{book.bookDescription}</p>
          )}
        </div>
        <span className="text-sm text-gray-400 font-mono">
          Chapter {currentPage + 1} / {chapters.length}
        </span>
      </div>

      {/* Back to Blog Link */}
      <div className="mb-6">
        <Link href="/blog" className="text-ip-primary hover:underline text-sm">
          ← Back to Blog page
        </Link>
      </div>

      {/* Chapter Title & Image */}
      <div className="mb-8">
        {page.chapterImage?.node?.sourceUrl && (
          <div className="mb-6 rounded-lg overflow-hidden border border-[#1e293b]">
            <img
              src={page.chapterImage.node.sourceUrl}
              alt={page.chapterTitle}
              className="w-full h-48 object-cover"
            />
          </div>
        )}
        <span className="text-xs font-mono text-gray-400 block mb-1">
          CHAPTER {page.chapterNumber}
        </span>
        <h2 className="text-2xl text-white font-bold">{page.chapterTitle}</h2>
      </div>

      {/* Search Input */}
      <div className="mb-6">
        <input
          type="text"
          className="w-full bg-[#1e293b] border border-[#334155] rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-ip-primary/50"
          placeholder="Search within chapter..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Content Ref Wrapper */}
      <div ref={contentRef}>
        <ChapterContent
          blocks={blocks}
          searchQuery={searchQuery}
          selectedIds={selectedIds}
          toggleSelection={toggleSelection}
        />
      </div>

      {/* Source Link */}
      {page.chapterLink?.url && (
        <div className="mt-8 pt-4 border-t border-[#1e293b]">
          <a
            href={page.chapterLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-ip-primary hover:underline underline-offset-4"
          >
            View Source: {page.chapterLink.title} →
          </a>
        </div>
      )}

      {/* Selection & Export Action Bar */}
      <div className="mt-8 pt-6 border-t border-[#1e293b] flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-xs text-gray-400">
          {selectedIds.length > 0
            ? `${selectedIds.length} paragraphs selected`
            : "Check paragraphs to export"}
        </div>
        <div className="flex gap-2">
          <button
            disabled={selectedIds.length === 0}
            onClick={() => handleExport("docx")}
            className="px-3 py-2 text-xs bg-blue-600 text-white font-bold rounded-lg disabled:opacity-30 hover:bg-blue-500 transition-all cursor-pointer"
          >
            Export DOCX
          </button>
          <button
            disabled={selectedIds.length === 0}
            onClick={() => handleExport("pdf")}
            className="px-3 py-2 text-xs bg-red-600 text-white font-bold rounded-lg disabled:opacity-30 hover:bg-red-500 transition-all cursor-pointer"
          >
            Export PDF
          </button>
          <button
            disabled={selectedIds.length === 0}
            onClick={handleExportSelected}
            className="px-4 py-2 text-xs bg-ip-primary text-black font-bold rounded-lg disabled:opacity-30 hover:bg-ip-primary/80 transition-all cursor-pointer"
          >
            Export TXT
          </button>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex justify-between items-center mt-6 pt-6 border-t border-[#1e293b]">
        <button
          disabled={currentPage === 0}
          onClick={() => {
            setCurrentPage((p) => p - 1);
            setSelectedIds([]);
          }}
          className="px-4 py-2 text-sm font-medium rounded-lg bg-[#1e293b] text-white hover:bg-ip-primary hover:text-black transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          ← Previous
        </button>

        <span className="text-xs font-mono text-gray-500">
          Page {currentPage + 1} of {chapters.length}
        </span>

        <button
          disabled={currentPage === chapters.length - 1}
          onClick={() => {
            setCurrentPage((p) => p + 1);
            setSelectedIds([]);
          }}
          className="px-4 py-2 text-sm font-medium rounded-lg bg-[#1e293b] text-white hover:bg-ip-primary hover:text-black transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
