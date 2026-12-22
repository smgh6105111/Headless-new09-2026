"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import BlogContentClientWrapper from "./BlogContentClientWrapper";
import BookReader from "@/lib/book-reader/BookReader";

export default function PostClientView({ post, allBooks }) {
  // 1. State is named 'activeBook'
  const [activeBook, setActiveBook] = useState(null);

  // 2. Fixed: Use 'activeBook' inside useEffect
  useEffect(() => {
    if (activeBook) {
      console.log(
        "Step 4: State updated! Current activeBook is:",
        activeBook.bookTitle,
      );
    }
  }, [activeBook]);

  // 3. Fixed: Changed parameter name to 'clickedBookTitle' to match the function call
  const handleOpenBook = (clickedBookTitle) => {
    console.log("Step 1: Clicked book title ->", clickedBookTitle);

    // Find the book in the allBooks array
    const matchedBook = allBooks?.find(
      (b) => b.booksFields.bookTitle === clickedBookTitle,
    );

    if (matchedBook) {
      console.log(
        "Step 3: Book found! Setting activeBook to:",
        matchedBook.booksFields.bookTitle,
      );
      // Set the state to the ACF fields of that book
      setActiveBook(matchedBook.booksFields);
    } else {
      console.error(
        `Step 2: Could not find a book with title: ${clickedBookTitle}`,
      );
    }
  };

  // 4. IF a book is active, show the Reader mode
  if (activeBook) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950">
        <button
          onClick={() => setActiveBook(null)} // Closes the reader
          className="fixed top-4 left-4 z-50 bg-black/50 text-white px-4 py-2 rounded-full backdrop-blur-md hover:bg-black/70 transition-all"
        >
          ← Back to Post
        </button>
        {/* Pass the ACF fields to your BookReader component */}
        <BookReader book={activeBook} />
      </div>
    );
  }

  // 5. OTHERWISE, show the normal Blog Post view
  return (
    <main className="min-h-screen bg-[#040b14] text-white pt-24 pb-16 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="text-ip-primary hover:underline text-sm"
          >
            ← Back to all posts
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* LEFT COLUMN: Main Content */}
          <div className="flex-grow lg:w-2/3">
            <header className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                {post.title}
              </h1>
            </header>

            {/* Featured Image */}
            {post.featuredImage?.node?.sourceUrl && (
              <div className="relative w-full h-[450px] mb-10">
                <Image
                  src={post.featuredImage.node.sourceUrl}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-cover rounded-xl shadow-lg"
                  priority
                />
              </div>
            )}

            {/* Post Body with Smart Book Links */}
            <div className="prose prose-invert prose-ip max-w-none prose-headings:text-white prose-p:text-[#a8a9b3] prose-img:rounded-xl">
              <BlogContentClientWrapper
                htmlContent={post.content}
                onBookClick={handleOpenBook}
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Sidebar */}
          <aside className="lg:w-1/3 w-full sticky top-28 space-y-6">
            <div className="bg-[#0b1329] border border-[#1e293b] p-6 rounded-xl shadow-xl">
              <h3 className="text-ip-primary text-sm uppercase tracking-widest font-bold pb-4 mb-4 border-b border-[#1e293b]">
                Post Information
              </h3>

              <ul className="space-y-4 text-sm">
                <li>
                  <strong className="text-white block mb-1">Author:</strong>
                  <span className="text-[#a8a9b3]">
                    {post.author?.node?.name || "Admin"}
                  </span>
                </li>
                <li>
                  <strong className="text-white block mb-1">
                    Published Date:
                  </strong>
                  <span className="text-[#a8a9b3]">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </li>
                <li>
                  <strong className="text-white block mb-1">Category:</strong>
                  <span className="text-[#a8a9b3]">Headless WP / Blog</span>
                </li>
                <li>
                  <strong className="text-white block mb-1">Status:</strong>
                  <span className="text-emerald-400 font-medium">
                    Published
                  </span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
