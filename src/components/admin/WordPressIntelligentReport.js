"use client";
import { useState, useEffect } from "react";
import { getWordPressSummary } from "@/lib/wp-audit-helper";

export default function WordPressIntelligentReport() {
  const [data, setData] = useState(null);
  const [recentPosts, setRecentPosts] = useState([]);
  const [recentPages, setRecentPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const WP_API_URL = process.env.NEXT_PUBLIC_WORDPRESS_URL;

  useEffect(() => {
    async function load() {
      if (!WP_API_URL) {
        setError("Missing NEXT_PUBLIC_WORDPRESS_API_URL in .env.local");
        setLoading(false);
        return;
      }

      try {
        console.log("DEBUG: Starting fetch from:", WP_API_URL);
        const summaryResult = await getWordPressSummary(WP_API_URL);

        // THIS IS THE CRITICAL LINE FOR DEBUGGING
        console.log("DEBUG: Summary Result Received:", summaryResult);

        if (summaryResult.error) {
          setError(summaryResult.error);
        } else {
          setData(summaryResult);
        }

        // Fetching recent posts for the lists
        const [postsRes, pagesRes] = await Promise.all([
          fetch(`${WP_API_URL}/wp-json/wp/v2/posts?per_page=5`),
          fetch(`${WP_API_URL}/wp-json/wp/v2/pages?per_page=5`),
        ]);

        if (postsRes.ok) setRecentPosts(await postsRes.json());
        if (pagesRes.ok) setRecentPages(await pagesRes.json());
      } catch (err) {
        console.error("DEBUG: Catch error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [WP_API_URL]);

  if (loading)
    return (
      <div className="p-10 text-white text-center">Loading telemetry...</div>
    );
  if (error)
    return (
      <div className="p-10 bg-red-950/40 border border-red-500 rounded-2xl m-6 text-red-400">
        Error: {error}
      </div>
    );

  return (
    <div className="p-8 bg-[#0b1329] min-h-screen text-white">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-blue-400">
          WordPress Intelligence
        </h1>

        {/* The Summary Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-[#1e293b] p-6 rounded-2xl border border-[#334155]">
            <span className="text-gray-400 text-sm">Total Posts</span>
            <div className="text-4xl font-extrabold text-blue-400 mt-2">
              {data?.postCount || 0}
            </div>
          </div>
          <div className="bg-[#1e293b] p-6 rounded-2xl border border-[#334155]">
            <span className="text-gray-400 text-sm">Total Pages</span>
            <div className="text-4xl font-extrabold text-green-400 mt-2">
              {data?.pageCount || 0}
            </div>
          </div>
        </div>

        {/* List of all types */}
        <div className="bg-[#1e293b] rounded-2xl border border-[#334155] p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">All Types Inventory</h2>
          <div className="space-y-2">
            {data?.stats?.map((item) => (
              <div
                key={item.name}
                className="flex justify-between border-b border-[#334155] pb-2"
              >
                <span>{item.name}</span>
                <span className="font-bold text-blue-400">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
