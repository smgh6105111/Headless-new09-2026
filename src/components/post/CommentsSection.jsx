// "use client";

// import { useState, useEffect } from "react";

// export default function CommentsSection({ postId }) {
//   // --- 1. State Management ---
//   const [formData, setFormData] = useState({
//     author: "",
//     email: "",
//     content: "",
//   });
//   const [comments, setComments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Error and Loading states for the form submission
//   const [error, setError] = useState(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // --- 2. Fetch Comments on Load ---
//   useEffect(() => {
//     async function fetchComments() {
//       try {
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_WP_API_URL}/wp/v2/comments?post=${postId}&per_page=100`,
//         );
//         const data = await res.json();
//         if (Array.isArray(data)) setComments(data);
//       } catch (err) {
//         console.error("Failed to load comments", err);
//       } finally {
//         setLoading(false);
//       }
//     }
//     if (postId) fetchComments();
//   }, [postId]);

//   // --- 3. Handle Comment Submission ---
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null); // Clear previous errors
//     setIsSubmitting(true); // Disable button and show "Submitting..."

//     try {
//       const response = await fetch("/api/comments", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           post: postId,
//           author_name: formData.author,
//           author_email: formData.email,
//           content: formData.content,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         // Error Handling Logic (The "Book" part)
//         if (response.status === 400) {
//           throw new Error("Please check your email and name fields.");
//         } else if (response.status === 500) {
//           throw new Error(
//             "Server error. Our WordPress instance might be down.",
//           );
//         } else {
//           throw new Error(data.message || "Something went wrong.");
//         }
//       }

//       // Success Path
//       // Add the new comment to the top of the list locally so the UI updates immediately
//       setComments((prev) => [data, ...prev]);

//       // Reset the form
//       setFormData({ author: "", email: "", content: "" });
//       alert("Comment submitted successfully!");
//     } catch (err) {
//       // Catch both our thrown Errors and actual Network/System errors
//       console.error("Detailed Error for Developer:", err);
//       setError(err.message);
//     } finally {
//       // Always turn off the loading state
//       setIsSubmitting(false);
//     }
//   };

//   // --- 4. Render ---
//   return (
//     <div className="mt-12 border-t pt-8">
//       <h3 className="text-2xl font-bold mb-6">Comments</h3>

//       {/* Error Alert Display */}
//       {error && (
//         <div
//           className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4"
//           role="alert"
//         >
//           <strong className="font-bold">Error: </strong>
//           <span className="block sm:inline">{error}</span>
//         </div>
//       )}

//       {/* Comment Form */}
//       <form onSubmit={handleSubmit} className="space-y-4 mb-10">
//         <input
//           type="text"
//           placeholder="Your Name"
//           required
//           className="w-full p-2 border rounded"
//           value={formData.author}
//           onChange={(e) => setFormData({ ...formData, author: e.target.value })}
//         />
//         <input
//           type="email"
//           placeholder="Your Email"
//           required
//           className="w-full rounded border p-2"
//           value={formData.email}
//           onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//         />

//         <textarea
//           placeholder="Your Comment"
//           required
//           rows="4"
//           className="w-full p-2 border rounded"
//           value={formData.content}
//           onChange={(e) =>
//             setFormData({ ...formData, content: e.target.value })
//           }
//         />

//         <button
//           type="submit"
//           disabled={isSubmitting}
//           className={`px-4 py-2 text-white rounded transition-colors ${
//             isSubmitting
//               ? "bg-gray-400 cursor-not-allowed"
//               : "bg-blue-600 hover:bg-blue-700"
//           }`}
//         >
//           {isSubmitting ? "Submitting..." : "Post Comment"}
//         </button>
//       </form>

//       {/* Comments List */}
//       <div className="space-y-6">
//         {loading ? (
//           <p>Loading comments...</p>
//         ) : comments.length === 0 ? (
//           <p>No comments yet. Be the first!</p>
//         ) : (
//           comments.map((comment) => (
//             <div
//               key={comment.id}
//               className="p-4 bg-gray-50 rounded border border-gray-200"
//             >
//               <p className="font-bold text-gray-800">
//                 {comment.author_name || "Anonymous"}
//               </p>
//               <div
//                 className="mt-2 text-gray-600"
//                 dangerouslySetInnerHTML={{ __html: comment.content.rendered }}
//               />
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// }
"use client";

import { useState, useEffect } from "react";

export default function CommentsSection({ postId }) {
  const [formData, setFormData] = useState({
    author: "",
    email: "",
    content: "",
  });
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    async function fetchComments() {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_WP_API_URL}/wp/v2/comments?post=${postId}`,
        );
        const data = await res.json();
        if (Array.isArray(data)) setComments(data);
      } catch (err) {
        console.error("Failed to load comments", err);
      } finally {
        setLoading(false);
      }
    }
    if (postId) fetchComments();
  }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          post: postId,
          author_name: formData.author,
          author_email: formData.email,
          content: formData.content,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 400) {
          throw new Error("Please check your email and name fields.");
        } else if (response.status === 500) {
          throw new Error("Server error. Please try again later.");
        } else {
          throw new Error(data.message || "Something went wrong.");
        }
      }

      setComments((prev) => [data, ...prev]);
      setFormData({ author: "", email: "", content: "" });
      alert("Comment submitted! It will appear after moderation.");
    } catch (err) {
      console.error("Detailed Error:", err);
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mt-12 border-t border-gray-800 pt-8 text-gray-300">
      <h3 className="text-2xl font-bold mb-6 text-white">Comments</h3>

      {/* Error Alert - Dark themed error */}
      {error && (
        <div
          className="bg-red-900/30 border border-red-500 text-red-200 px-4 py-3 rounded mb-4"
          role="alert"
        >
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {/* Comment Form - Dark Theme */}
      <form onSubmit={handleSubmit} className="space-y-4 mb-10">
        <input
          type="text"
          placeholder="Your Name"
          required
          className="w-full p-2 bg-gray-900 border border-gray-700 rounded text-white focus:border-blue-500 focus:outline-none"
          value={formData.author}
          onChange={(e) => setFormData({ ...formData, author: e.target.value })}
        />
        <input
          type="email"
          placeholder="Your Email"
          required
          className="w-full p-2 bg-gray-900 border border-gray-700 rounded text-white focus:border-blue-500 focus:outline-none"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />

        <textarea
          placeholder="Write your comment..."
          required
          rows="4"
          className="w-full p-2 bg-gray-900 border border-gray-700 rounded text-white focus:border-blue-500 focus:outline-none"
          value={formData.content}
          onChange={(e) =>
            setFormData({ ...formData, content: e.target.value })
          }
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className={`px-6 py-2 rounded font-medium transition-all ${
            isSubmitting
              ? "bg-gray-700 text-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-500 text-white"
          }`}
        >
          {isSubmitting ? "Submitting..." : "Post Comment"}
        </button>
      </form>

      {/* Comments List - Dark Theme */}
      <div className="space-y-6">
        {loading ? (
          <p className="text-gray-500">Loading comments...</p>
        ) : comments.length === 0 ? (
          <p className="text-gray-500">No comments yet. Be the first!</p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="p-4 bg-gray-900/50 border border-gray-800 rounded-lg"
            >
              <p className="font-bold text-blue-400">
                {comment.author_name || "Anonymous"}
              </p>
              <div
                className="mt-2 text-gray-400 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: comment.content.rendered }}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
