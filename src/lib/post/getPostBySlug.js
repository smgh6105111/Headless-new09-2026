const WP_API_URL = process.env.NEXT_PUBLIC_WP_API_URL;

export async function getPostBySlug(slug) {
  if (!WP_API_URL) {
    throw new Error("NEXT_PUBLIC_WP_API_URL is not defined");
  }

  const apiUrl = WP_API_URL.replace(/\/+$/, "");
  const url = `${apiUrl}/wp/v2/posts?slug=${encodeURIComponent(slug)}`;

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    console.error("Failed to fetch post:", response.status, url);
    return null;
  }

  const posts = await response.json();

  if (!Array.isArray(posts) || posts.length === 0) {
    return null;
  }

  return posts[0];
}
