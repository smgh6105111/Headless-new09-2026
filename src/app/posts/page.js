// src/app/posts/page.js
import Link from "next/link";

// Function to fetch all posts via GraphQL
async function getAllPosts() {
  try {
    const rawApiUrl = process.env.NEXT_PUBLIC_WP_API_URL || "";
    const wpBaseUrl = rawApiUrl
      .replace(/\/wp-json\/?$/, "")
      .replace(/\/+$/, "");
    const graphqlUrl = `${wpBaseUrl}/graphql`;

    const res = await fetch(graphqlUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `
          query GetAllPosts {
            posts {
              nodes {
                id
                slug
                title
                excerpt
                date
              }
            }
          }
        `,
      }),
    });

    const json = await res.json();

    if (json?.data?.posts?.nodes) {
      return json.data.posts.nodes;
    }

    console.error("Unexpected GraphQL response structure:", json);
    return [];
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}

export default async function PostsListPage() {
  const posts = await getAllPosts();

  return (
    <main className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-10 text-gray-900">All Posts</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <article
            key={post.id}
            className="border rounded-lg p-5 shadow-sm hover:shadow-md transition"
          >
            <h2 className="mb-3 text-xl font-bold text-blue-600">
              {post.title}
            </h2>
            <p className="mb-4 line-clamp-3 text-sm text-gray-600">
              {post.excerpt}
            </p>
            <Link
              href={`/posts/${post.slug}`}
              className="text-sm font-semibold text-gray-900 hover:underline"
            >
              Read More →
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
