// src/lib/books/getAllBooks.js
const GRAPHQL_ENDPOINT =
  process.env.NEXT_PUBLIC_WORDPRESS_GRAPHQL_ENDPOINT ||
  "http://localhost:10022/graphql";

export async function getAllBooks() {
  try {
    const res = await fetch(GRAPHQL_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `
          {
            allBooks {
              nodes {
                booksFields {
                  fieldGroupName
                  bookTitle
                  bookDescription
                  bookCover {
                    node {
                      sourceUrl
                    }
                  }
                  bookDatebegin
                  bookDateend
                }
              }
            }
          }
        `,
      }),
      // Use 'no-store' during development so local changes reflect instantly,
      // or 'force-cache' / revalidation for production.
      cache: "no-store",
    });

    const { data } = await res.json();
    return data?.allBooks || { nodes: [] };
  } catch (error) {
    console.error("Failed to fetch books for cross-linking:", error);
    return { nodes: [] };
  }
}
