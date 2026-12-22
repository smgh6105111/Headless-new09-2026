"use client";

import { useState } from "react";

export default function CommentsSection({ postId, initialComments = [] }) {
  // 1. Ensure we initialize state with the comments we fetched on the server
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setIsSubmitting(true);

    try {
      // Use the same logic as the server to find the base URL
      const rawApiUrl = process.env.NEXT_PUBLIC_WP_API_URL || "";
      const wpBaseUrl = rawApiUrl
        .replace(/\/wp-json\/?$/, "")
        .replace(/\/+$/, "");

      const res = await fetch(`${wpBaseUrl}/wp-json/wp/v2/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          post: postId, // This must be the numeric databaseId
          content: newComment,
        }),
      });

      if (!res.ok) throw new Error("Failed to post comment");

      const data = await res.json();

      // 2. Add the new comment to the top of the local state immediately
      // The REST API returns the newly created comment object
      setComments((prev) => [data, ...prev]);
      setNewComment("");
    } catch (error) {
      console.error("Error submitting comment:", error);
      alert(
        "Failed to post comment. Make sure you are logged in to WordPress.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mt-10">
      {/* The Counter */}
      <h3 className="mb-6 text-2xl font-bold text-gray-900">
        Comments ({comments.length})
      </h3>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mb-10">
        <textarea
          className="w-full rounded-md border p-3 text-gray-900 focus:ring-2 focus:ring-blue-500"
          rows="4"
          placeholder="Leave a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          required
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 rounded bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 disabled:bg-gray-400"
        >
          {isSubmitting ? "Posting..." : "Post Comment"}
        </button>
      </form>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.length === 0 ? (
          <p className="text-gray-500">No comments yet. Be the first!</p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="rounded-lg bg-gray-50 p-4 shadow-sm"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-bold text-blue-600">
                  {/* REST API returns 'author_name' or 'author_discussions_api_link' */}
                  {comment.author_name || "Anonymous"}
                </span>
                <span className="text-xs text-gray-400">
                  {new Date(comment.date).toLocaleDateString()}
                </span>
              </div>
              <p className="text-gray-700">
                {comment.content.rendered || comment.content}
              </p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
