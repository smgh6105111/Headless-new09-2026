import { wpClient as client } from "../wp";

export async function getAllProjects() {
  const query = `
    query GetAllProjects {
      allProjects {
        nodes {
          id
          title
          slug
          projectcategory {
            nodes {
              name
              slug
            }
          }
          projectsFields {
            projectClient
            projectDescription
            projectImage {
              node {
                sourceUrl
              }
            }
            projectLink {
              title
              url
            }
          }
        }
      }
    }
  `;

  try {
    const response = await client.request(query);
    return response.allProjects.nodes;
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
}
