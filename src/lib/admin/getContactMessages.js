const WORDPRESS_URL = "http://127.0.0.1:10022/graphql"; // Use 127.0.0.1 to be safe

const GET_CONTACT_MESSAGES = `
  query GetContactMessages {
    contactMessages(where: { orderby: { field: DATE, order: DESC } }) {
      nodes {
        id
        title
        content
        date
      }
    }
  }
`;
export async function getContactMessages() {
  // Create an AbortController to stop the fetch if it takes too long
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout

  try {
    console.log("--- Starting Fetch to:", WORDPRESS_URL, "---");

    const res = await fetch(WORDPRESS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: GET_CONTACT_MESSAGES }),
      cache: "no-store",
      signal: controller.signal, // Attach the timeout signal
    });

    clearTimeout(timeoutId); // Clear timeout if fetch succeeds

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const json = await res.json();
    console.log("RAW JSON FROM WP:", JSON.stringify(json, null, 2));

    if (json.errors) {
      console.error("GraphQL Errors:", JSON.stringify(json.errors, null, 2));
      return { contactMessages: { nodes: [] } };
    }

    console.log("--- Fetch Successful! ---");
    return json.data;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === "AbortError") {
      console.error(
        "!!! FETCH TIMEOUT: The WordPress server took too long to respond (over 5s) !!!",
      );
    } else {
      console.error("!!! FETCH FAILED:", error.message);
    }
    return { contactMessages: { nodes: [] } };
  }
}
