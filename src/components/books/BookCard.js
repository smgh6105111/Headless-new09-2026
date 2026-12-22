import React from "react";
import { BookOpen, ArrowRight } from "lucide-react";

const BookCard = ({ book, onClick }) => {
  return (
    <div
      onClick={() => onClick(book)}
      className="group cursor-pointer bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-800 hover:-translate-y-2"
    >
      {/* Book Cover Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-slate-200 dark:bg-slate-800">
        {book.coverImage ? (
          <img
            src={book.coverImage}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen className="w-12 h-12 text-slate-400" />
          </div>
        )}

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content Section */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white truncate">
          {book.title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 min-h-[40px]">
          {book.description}
        </p>

        <div className="mt-4 flex items-center text-blue-600 dark:text-blue-400 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Read Book <ArrowRight className="ml-1 w-4 h-4" />
        </div>
      </div>
    </div>
  );
};

export default BookCard;
