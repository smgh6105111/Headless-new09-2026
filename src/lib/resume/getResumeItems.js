const GRAPHQL_QUERY = `
  query GetResumeItems {
    allResume {
      nodes {
        title
        resumeField {
          dateRange
          description
          location
          isEducation
        }
      }
    }
  }
`;

// Helper to format the date string into DD/MM/YYYY (e.g. 17/12/2026)
function formatDateToUK(dateString) {
  if (!dateString) return "";
  try {
    const date = new Date(dateString);
    // Checks if the date is valid
    if (isNaN(date.getTime())) return dateString;

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
  } catch (e) {
    return dateString;
  }
}

export default async function getResumeItems() {
  try {
    const response = await fetch("http://127.0.0.1:10022/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: GRAPHQL_QUERY }),
      next: { revalidate: 60 },
    });

    const json = await response.json();

    if (json.errors) {
      console.error("GraphQL Errors:", json.errors);
      return { education: [], experience: [] };
    }

    const items = json.data.allResume.nodes;

    const education = items
      .filter((item) => item.resumeField.isEducation)
      .map((item) => ({
        title: item.title,
        description: item.resumeField.description.replace(/<[^>]*>?/gm, ""),
        date: formatDateToUK(item.resumeField.dateRange), // Formatted to 17/12/2026
        location: item.resumeField.location,
      }));

    const experience = items
      .filter((item) => !item.resumeField.isEducation)
      .map((item) => ({
        title: item.title,
        description: item.resumeField.description.replace(/<[^>]*>?/gm, ""),
        date: formatDateToUK(item.resumeField.dateRange), // Formatted to 17/12/2026
        location: item.resumeField.location,
      }));

    return { education, experience };
  } catch (error) {
    console.error("Failed to fetch resume items:", error);
    return { education: [], experience: [] };
  }
}
