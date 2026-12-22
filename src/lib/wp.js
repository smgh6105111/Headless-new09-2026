// src/lib/wp.js

const API_URL = process.env.NEXT_PUBLIC_WORDPRESS_URL
  ? `${process.env.NEXT_PUBLIC_WORDPRESS_URL}/graphql`
  : "http://localhost:10022/graphql"; // Fallback for local dev

export const wpClient = {
  async request(query, variables = {}) {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables,
      }),
      // Optional: disable cache during dev so you see ACF changes instantly
      cache: "no-store",
    });

    const json = await res.json();

    if (json.errors) {
      console.error("GraphQL Error:", json.errors);
      throw new Error("Failed to fetch API");
    }

    return json.data;
  },
};
