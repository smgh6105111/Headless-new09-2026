import React from "react";
import BookCard from "./BookCard";

export default function BookLibrary({ books = [], onSelectBook }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">
          My Library
        </h1>
        <p className="text-slate-500 mt-2">
          Explore my journey through headless WordPress development.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {books.map((book) => (
          <BookCard key={book.id} book={book} onClick={onSelectBook} />
        ))}
      </div>
    </div>
  );
}
