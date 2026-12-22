"use client";
import { useState } from "react";
import BookLibrary from "../../components/books/BookLibrary";
import BookReader from "../../lib/book-reader/BookReader"; // Your existing reader

const MOCK_BOOKS = [
  {
    id: 1,
    title: "Headless WordPress Journey",
    description: "A deep dive into Next.js, GraphQL, and the future of WP.",
    coverImage:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400",
    chapterTitle: "The Beginning",
    // ... other data
  },
  {
    id: 2,
    title: "Next.js & Tailwind Mastery",
    description: "Building beautiful, performant web interfaces.",
    coverImage:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400",
    chapterTitle: "Layouts",
  },
];

export default function LibraryPage() {
  const [activeBook, setActiveBook] = useState(null);

  // If a book is clicked, show the Reader. If not, show the Library.
  if (activeBook) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950">
        <button
          onClick={() => setActiveBook(null)}
          className="m-4 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg"
        >
          ← Back to Library
        </button>
        <BookReader book={activeBook} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <BookLibrary
        books={MOCK_BOOKS}
        onSelectBook={(book) => setActiveBook(book)}
      />
    </div>
  );
}
