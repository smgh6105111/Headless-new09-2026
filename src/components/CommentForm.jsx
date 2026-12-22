"use client";

import { useState } from "react";

const getCookie = (name) => {
  const cookiePrefix = `; ${name}=`;
  const cookies = `; ${document.cookie}`;
  const parts = cookies.split(cookiePrefix);

  if (parts.length !== 2) return null;

  return decodeURIComponent(parts.pop().split(";").shift());
};

export default function CommentForm({ postId, onCommentAdded }) {
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const content = comment.trim();
    const userToken = getCookie("wp_token");

    setErrorMsg("");

    if (!postId || !Number.isFinite(Number(postId))) {
      setStatus("error");
      setErrorMsg("This post could not be identified. Please reload the page.");
      return;
    }

    if (!userToken) {
      setStatus("error");
      setErrorMsg("Please log in before submitting a comment.");
      return;
    }

    if (!content) {
      setStatus("error");
      setErrorMsg("Please write a comment before submitting.");
      return;
    }

    const baseUrl = process.env.NEXT_PUBLIC_WP_API_URL?.replace(/\/+$/, "");

    if (!baseUrl) {
      setStatus("error");
      setErrorMsg("The WordPress API URL is not configured.");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch(`${baseUrl}/wp/v2/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userToken}`,
        },
        body: JSON.stringify({
          post: Number(postId),
          content,
        }),
      });

      const contentType = response.headers.get("content-type") || "";
      const data = contentType.includes("application/json")
        ? await response.json()
        : null;

      if (!response.ok) {
        throw new Error(
          data?.message || "We couldn't submit your comment. Please try again.",
        );
      }

      // WordPress returns the created comment. Add it to the visible list
      // without reloading the page.
      onCommentAdded?.(data);

      setComment("");
      setStatus(data.status === "approved" ? "success" : "pending");
    } catch (error) {
      setStatus("error");
      setErrorMsg(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  const isLoading = status === "loading";

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Leave a Comment</h3>

      <label htmlFor="comment-content" className="sr-only">
        Your comment
      </label>

      <textarea
        id="comment-content"
        className="min-h-32 w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-50"
        rows={4}
        placeholder="Write your thoughts..."
        value={comment}
        onChange={(event) => {
          setComment(event.target.value);
          if (status === "error") setStatus("idle");
        }}
        disabled={isLoading}
        required
      />

      {status === "success" && (
        <p
          role="status"
          className="rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
        >
          Your comment was posted.
        </p>
      )}

      {status === "pending" && (
        <p
          role="status"
          className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
        >
          Your comment was submitted and is awaiting moderation. It is shown
          here for you, but other visitors may not see it until it is approved.
        </p>
      )}

      {status === "error" && (
        <p
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={isLoading || !comment.trim()}
        className="inline-flex items-center justify-center rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-400"
      >
        {isLoading ? "Posting…" : "Post Comment"}
      </button>
    </form>
  );
}
