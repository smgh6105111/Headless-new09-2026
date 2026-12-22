// import { wpClient } from "../wp";

// export async function getAllPosts() {
//   const query = `
//     query GetAllPosts {
//       posts(first: 10, where: { orderby: { field: DATE, order: DESC } }) {
//         nodes {
//           id
//           slug
//           title
//           excerpt
//           date
//           featuredImage {
//             node {
//               sourceUrl
//             }
//           }
//           author {
//             node {
//               name
//             }
//           }
//         }
//       }
//     }
//   `;

//   try {
//     const response = await wpClient.request(query);
//     return response.posts.nodes;
//   } catch (error) {
//     console.error("Error fetching blog posts:", error);
//     return [];
//   }
// }
import { wpClient } from "../wp";

export async function getAllPosts() {
  const query = `
    query GetAllPosts {
      posts(first: 10, where: { orderby: { field: DATE, order: DESC } }) {
        nodes {
          id
          slug
          title
          excerpt
          date
          categories {
            nodes {
              name
              slug
            }
          }
          featuredImage {
            node {
              sourceUrl
            }
          }
          author {
            node {
              name
            }
          }
        }
      }
    }
  `;

  try {
    const response = await wpClient.request(query);
    return response.posts.nodes;
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    return [];
  }
}
