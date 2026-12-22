const WP_API_URL = process.env.NEXT_PUBLIC_WP_API_URL;

export async function getCommentsByPostId(postId) {
  if (!WP_API_URL) return [];

  const apiUrl = WP_API_URL.replace(/\/+$/, "");
  // Endpoint: /wp-json/wp/v2/comments?post=123
  const url = `${apiUrl}/wp/v2/comments?post=${postId}`;

  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) return [];
    return await response.json();
  } catch (error) {
    console.error("Error fetching comments:", error);
    return [];
  }
}
