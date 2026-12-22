// src/lib/testimonial/getAllTestimonials.js

const WORDPRESS_URL = "http://localhost:10022/graphql"; // Ensure this matches your Local WP URL

const GET_ALL_TESTIMONIALS = `
  query GetAllTestimonials {
    allTestimonial {
      nodes {
        testimonialFields {
          fieldGroupName
          thePersonSAvatar {
            node {
              sourceUrl
            }
          }
          thePersonSName
          thePersonSRolecompany
          theQuote
        }
      }
    }
  }
`;

export async function getAllTestimonials() {
  try {
    const res = await fetch(WORDPRESS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: GET_ALL_TESTIMONIALS,
      }),
      // This tells Next.js to re-fetch the data when you update WordPress
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      throw new Error("Failed to fetch testimonials from WordPress");
    }

    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return { allTestimonial: { nodes: [] } }; // Return empty array to prevent crash
  }
}
