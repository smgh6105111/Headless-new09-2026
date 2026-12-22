import CodeBlock from "@/components/CodeBlock";

const WP_GRAPHQL_URL = "http://localhost:10022/graphql";

async function getPost(slug) {
  const response = await fetch(WP_GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `
        query GetPostBySlug($slug: ID!) {
          post(id: $slug, idType: SLUG) {
            id
            title
            slug
            content
            acfPosts {
              fieldGroupName
              codeSnippet
            }
          }
        }
      `,
      variables: { slug: slug },
    }),
    // This ensures Next.js fetches fresh data when you rebuild
    next: { revalidate: 60 },
  });

  const json = await response.json();
  return json.data?.post || null;
}

// Note the { params } argument here!
export default async function Page({ params }) {
  // We "await" params because in newer Next.js versions they are a Promise
  const { slug } = await params;

  // We use the slug from the URL to fetch the specific post
  const post = await getPost(slug);

  if (!post) {
    return <main>Post not found.</main>;
  }

  return (
    <main className="max-w-4xl mx-auto py-10 px-4">
      <h1 className="text-4xl font-bold mb-8">{post.title}</h1>

      {/* Render the ACF Code Snippet if it exists */}
      {post.acfPosts?.codeSnippet && (
        <CodeBlock
          code={post.acfPosts.codeSnippet}
          language="javascript"
          filename="snippet.js"
        />
      )}

      {/* You can also render the main post content here later */}
    </main>
  );
}
