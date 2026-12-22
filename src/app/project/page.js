"use client";

import { useState, useEffect } from "react";
import { wpClient as client } from "@/lib/wp";
import ProjectCard from "@/components/portfolio/ProjectCard";

// Fetcher function inside or imported
async function getAllProjects() {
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

export default function PortfolioPage() {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [categories, setCategories] = useState([{ name: "All", slug: "all" }]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const data = await getAllProjects();
      setProjects(data);
      setFilteredProjects(data);

      // Extract unique categories safely using slugs
      const categoryMap = new Map();
      categoryMap.set("all", { name: "All", slug: "all" });

      data.forEach((p) => {
        p.projectcategory?.nodes?.forEach((cat) => {
          if (!categoryMap.has(cat.slug)) {
            categoryMap.set(cat.slug, { name: cat.name, slug: cat.slug });
          }
        });
      });

      setCategories(Array.from(categoryMap.values()));
      setLoading(false);
    }
    fetchData();
  }, []);

  // Filter handler using slugs
  const handleFilter = (slug) => {
    setActiveCategory(slug);
    if (slug === "all") {
      setFilteredProjects(projects);
    } else {
      const filtered = projects.filter((p) =>
        p.projectcategory?.nodes?.some((cat) => cat.slug === slug),
      );
      setFilteredProjects(filtered);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32">
        <div className="text-ip-primary animate-pulse text-lg font-medium">
          Loading Portfolio...
        </div>
      </div>
    );
  }

  return (
    <section id="portfolio" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-3">
            My <span className="text-ip-primary">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Explore my latest works, side projects, and professional client
            deliverables built with modern web technologies.
          </p>
        </div>

        {/* iPortfolio Style Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => handleFilter(cat.slug)}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                activeCategory === cat.slug
                  ? "bg-ip-primary text-black shadow-xl shadow-ip-primary/80"
                  : "bg-[#0b1329] text-gray-400 border border-[#1e293b] hover:border-ip-primary hover:text-white"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-[#0b1329] border border-[#1e293b] rounded-xl max-w-md mx-auto">
            <p className="text-gray-400">No projects found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
