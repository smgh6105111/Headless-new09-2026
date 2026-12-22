// src/lib/api.js

const WP_URL = "http://localhost:10022/graphql"; // Use your Local WP GraphQL URL

/**
 * A reusable function to fetch data from your WordPress GraphQL endpoint.
 * @param {string} query - The GraphQL query string.
 * @returns {Promise<any>} - The parsed JSON data.
 */
export async function fetchGraphQL(query) {
  try {
    const response = await fetch(WP_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
      }),
    });

    const json = await response.json();

    if (json.errors) {
      console.error("GraphQL Errors:", json.errors);
      throw new Error("Failed to fetch data from WordPress.");
    }

    return json.data;
  } catch (error) {
    console.error("Fetch error:", error);
    throw error;
  }
}
