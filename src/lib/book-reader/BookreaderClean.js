"use client";
import { useState, useEffect } from "react";

export default function BookReader() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const WP_API_URL = process.env.NEXT_PUBLIC_WORDPRESS_URL;

  useEffect(() => {
    async function fetchBooks() {
      if (!WP_API_URL) {
        setError("API URL is missing. Please check .env.local");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        // We fetch with _embed to get featured images and author info
        const response = await fetch(
          `${WP_API_URL}/wp-json/wp/v2/posts?_embed&per_page=10`,
        );

        if (!response.ok) throw new Error(`WP Error: ${response.status}`);

        const data = await response.json();

        // Transform the WP data into a cleaner "Book" object format
        // This makes it easier to pass to a PDF/DOCX generator later
        const formattedBooks = data.map((item) => ({
          id: item.id,
          title: item.title.rendered,
          content: item.content.rendered,
          excerpt: item.excerpt.rendered,
          date: item.date,
          image: item._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null,
          author: item._embedded?.["author"]?.[0]?.name || "Unknown Author",
        }));

        setBooks(formattedBooks);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, [WP_API_URL]);

  // Function placeholder for your future PDF/DOCX feature
  const handleDownload = (book) => {
    console.log("Preparing to download:", book.title);
    alert(`Feature coming soon: Downloading ${book.title} as PDF/DOCX`);
    // This is where we will call our PDF library later
  };

  if (loading)
    return (
      <div className="p-10 text-white text-center">Loading Library...</div>
    );
  if (error)
    return (
      <div className="p-10 text-red-500 text-center font-bold">{error}</div>
    );

  return (
    <div className="p-8 bg-[#0b1329] min-h-screen text-white">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-blue-400">Digital Library</h1>
        <span className="text-sm text-gray-400">
          {books.length} Books Available
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {books.map((book) => (
          <div
            key={book.id}
            className="bg-[#1e293b] rounded-2xl overflow-hidden border border-[#334155] flex flex-col"
          >
            {/* Book Cover */}
            <div className="h-48 bg-[#0f172a] overflow-hidden">
              {book.image ? (
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-600">
                  No Cover
                </div>
              )}
            </div>

            {/* Book Details */}
            <div className="p-5 flex-grow">
              <h2 className="text-xl font-bold mb-2 text-white">
                {book.title}
              </h2>
              <p className="text-gray-400 text-xs mb-3">
                By {book.author} • {new Date(book.date).toLocaleDateString()}
              </p>
              <div
                className="text-gray-300 text-sm line-clamp-3 mb-4"
                dangerouslySetInnerHTML={{ __html: book.excerpt }}
              />
            </div>

            {/* Action Buttons */}
            <div className="p-5 pt-0 flex gap-2">
              <button
                onClick={() => handleDownload(book)}
                className="flex-1 bg-blue-600 hover:bg-blue-500 text-white text-sm py-2 rounded-lg transition-colors font-medium"
              >
                Download PDF
              </button>
              <button className="px-4 bg-[#334155] hover:bg-[#475569] text-white text-sm py-2 rounded-lg transition-colors">
                Read Online
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
