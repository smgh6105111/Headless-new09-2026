"use client";

import { BlogContentParser } from "./BlogContentParser";

export default function BlogContentClientWrapper({ htmlContent, onBookClick }) {
  return (
    <div className="blog-content-wrapper">
      <BlogContentParser htmlContent={htmlContent} onBookClick={onBookClick} />
    </div>
  );
}
