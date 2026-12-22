import { wpClient } from "../wp";

export async function getPostBySlug(slug) {
  const query = `
    query GetPostBySlug($id: ID!) {
      post(id: $id, idType: SLUG) {
        title
        content
        date
        excerpt
        featuredImage {
          node {
            sourceUrl
          }
        }
        author {
          node {
            name
          }
        }
      }
    }
  `;

  try {
    const response = await wpClient.request(query, { id: slug });
    return response.post;
  } catch (error) {
    console.error("Error fetching post by slug:", error);
    return null;
  }
}
