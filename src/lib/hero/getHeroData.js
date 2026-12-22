import { wpClient } from "../wp";

export async function getHeroData() {
  const query = `
    query GetHeroData {
      pages {
        nodes {
          heroSection {
            heroBackgroundImage {
              node {
                sourceUrl
              }
            }
            heroSubtitle
            heroTitle
            roleName
          }
        }
      }
    }
  `;

  try {
    const response = await wpClient.request(query);
    // Based on your response, the data is inside pages -> nodes[0] -> heroSection
    const section = response.pages.nodes[0].heroSection;

    // We "massage" the data here so the component is easy to use
    return {
      title: section.heroTitle || "Hello",
      subtitle: section.heroSubtitle || "",
      backgroundImage: section.heroBackgroundImage?.node?.sourceUrl || null,
      // Convert "dev,design,photo" string into ["dev", "design", "photo"] array
      roles: section.roleName ? section.roleName.split(",") : [],
    };
  } catch (error) {
    console.error("Error fetching Hero data:", error);
    return null;
  }
}
