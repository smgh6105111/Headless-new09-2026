import { getPostBySlug } from "@/lib/post/getPostBySlug";
import CommentsSection from "@/components/post/CommentsSection";

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return (
      <main className="mx-auto max-w-4xl p-8">
        <h1 className="text-3xl font-bold text-gray-900">Post not found</h1>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <article>
        <h1
          className="text-4xl font-bold text-gray-900"
          dangerouslySetInnerHTML={{ __html: post.title?.rendered || "" }}
        />

        <p className="mt-3 text-sm text-gray-500">
          {new Date(post.date).toLocaleDateString()}
        </p>

        <div
          className="prose mt-8 max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content?.rendered || "" }}
        />
      </article>

      {/* We pass the numeric post.id to the component */}
      <CommentsSection postId={post.id} />
    </main>
  );
}
