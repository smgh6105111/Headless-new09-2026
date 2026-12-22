// import { getAllPosts } from "@/lib/blog/getAllPosts";
// import BlogCard from "@/components/blog/BlogCard";
// import Link from "next/link";

// export default async function BlogPage() {
//   const posts = await getAllPosts();

//   return (
//     <div className="min-h-screen bg-[#040b14] text-white pt-24 pb-16 px-6">
//       <div className="container mx-auto max-w-6xl">
//         {/* Header section */}
//         <div className="mb-12 border-b border-[#1e293b] pb-6">
//           <Link
//             href="/"
//             className="text-ip-primary text-sm hover:underline mb-2 inline-block"
//           >
//             ← Back to Home
//           </Link>
//           <h1 className="text-4xl font-bold tracking-tight">My Blog</h1>
//           <p className="text-[#a8a9b3] mt-2">
//             Thoughts, learnings, and headless WordPress journeys.
//           </p>
//         </div>

//         {/* Posts Grid */}
//         {posts.length === 0 ? (
//           <div className="text-center py-20 text-[#a8a9b3]">
//             <p className="text-lg">No blog posts found.</p>
//             <p className="text-sm mt-2">
//               Make sure you have published posts in your local WordPress
//               backend!
//             </p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {posts.map((post) => (
//               <BlogCard key={post.id} post={post} />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
"use client";

import { useState, useEffect } from "react";
import { getAllPosts } from "@/lib/blog/getAllPosts";
import BlogCard from "@/components/blog/BlogCard";
import Link from "next/link";

// We define a wrapper component to handle the client-side state
// while keeping the initial fetch efficient.
function BlogContent() {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [categories, setCategories] = useState([{ name: "All", slug: "all" }]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const data = await getAllPosts();
      setPosts(data);
      setFilteredPosts(data);

      // Extract unique categories from all posts
      const categoryMap = new Map();
      categoryMap.set("all", { name: "All", slug: "all" });

      data.forEach((post) => {
        post.categories?.nodes?.forEach((cat) => {
          if (!categoryMap.has(cat.slug)) {
            categoryMap.set(cat.slug, { name: cat.name, slug: cat.slug });
          }
        });
      });

      setCategories(Array.from(categoryMap.values()));
      setLoading(false);
    }
    fetchData();
  }, []);

  const handleFilter = (slug) => {
    setActiveCategory(slug);
    if (slug === "all") {
      setFilteredPosts(posts);
    } else {
      const filtered = posts.filter((post) =>
        post.categories?.nodes?.some((cat) => cat.slug === slug),
      );
      setFilteredPosts(filtered);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32">
        <div className="text-ip-primary animate-pulse text-lg font-medium">
          Loading Posts...
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Category Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => handleFilter(cat.slug)}
            className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
              activeCategory === cat.slug
                ? "bg-white text-black shadow-[0_0_20px_rgba(var(--ip-primary-rgb),0.5)]"
                : "bg-[#0b1329] text-gray-400 border border-[#1e293b] hover:border-ip-primary hover:text-white"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Posts Grid */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-20 text-[#a8a9b3]">
          <p className="text-lg">No posts found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </>
  );
}

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#040b14] text-white pt-24 pb-16 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header section */}
        <div className="mb-12 border-b border-[#1e293b] pb-6">
          <Link
            href="/"
            className="text-ip-primary text-sm hover:underline mb-2 inline-block"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">My Blog</h1>
          <p className="text-[#a8a9b3] mt-2">
            Thoughts, learnings, and headless WordPress journeys.
          </p>
        </div>

        <BlogContent />
      </div>
    </div>
  );
}
