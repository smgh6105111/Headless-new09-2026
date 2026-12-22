// src/lib/book-reader/api.js
import { fetchGraphQL } from "@/lib/api";

export const BOOK_QUERY = `
  query GetBookChapters {
    allBook(where: { orderby: { field: DATE, order: ASC } }) {
      nodes {
        bookreadersection {
          chapterNumber
          chapterTitle
          chapterContent
          chapterImage { node { sourceUrl } }
          chapterLink { url title }
        }
      }
    }
  }
`;

export const getBookChapters = async () => {
  const data = await fetchGraphQL(BOOK_QUERY);
  // We check if the data structure is actually correct here
  if (data?.allBook?.nodes) {
    return data.allBook.nodes.map((n) => n.bookreadersection).filter(Boolean);
  }
  return [];
};
