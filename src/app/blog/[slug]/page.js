// src/app/blog/[slug]/page.js
import { getPostBySlug } from "@/lib/blog/getPostBySlug";
import { getAllBooks } from "../../../lib/books/getAllBooks"; // Adjust import to your actual book fetcher
import PostClientView from "@/components/blog/PostClientView";

export default async function PostDetailsPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  // Fetch both the post and all books from WordPress GraphQL
  const post = await getPostBySlug(slug);
  const allBooksData = await getAllBooks(); // Your GraphQL query for books

  if (!post) {
    return (
      <div className="min-h-screen bg-[#040b14] text-white flex items-center justify-center">
        <h1 className="text-2xl">Post not found!</h1>
      </div>
    );
  }

  return <PostClientView post={post} allBooks={allBooksData?.nodes || []} />;
}
