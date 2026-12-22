const WORDPRESS_URL = "http://127.0.0.1:10022/graphql";

const GET_SERVICES = `
  query GetServices {
    services(where: { orderby: { field: DATE, order: ASC } }) {
      nodes {
        id
        title
        content
        slug
      }
    }
  }
`;

export async function getAllServices() {
  try {
    const res = await fetch(WORDPRESS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: GET_SERVICES }),
      cache: "no-store", // Or use ISR/revalidate depending on preference
    });

    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error("Error fetching services:", error);
    return { services: { nodes: [] } };
  }
}
