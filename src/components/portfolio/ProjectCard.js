const ProjectCard = ({ project }) => {
  // Destructuring based on your exact JSON structure
  const { title, projectcategory, projectsFields } = project;
  const fields = projectsFields;

  return (
    <div className="bg-[#0b1329] text-amber-50 border border-[#1e293b] rounded-lg overflow-hidden group hover:border-ip-primary transition-all">
      {/* Image */}
      <div className="h-48 overflow-hidden">
        <img
          src={fields.projectImage?.node?.sourceUrl || "/placeholder.jpg"}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="flex flex-wrap gap-2 mb-3">
          {projectcategory.nodes.map((cat) => (
            <span
              key={cat.slug}
              className="text-[10px] uppercase bg-[#1e293b] text-ip-primary px-2 py-1 rounded"
            >
              {cat.name}
            </span>
          ))}
        </div>

        <h3 className="text-xl font-bold !text-white mb-2">{title}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {fields.projectDescription}
        </p>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#1e293b]">
          <span className="text-xs text-gray-500 italic">
            Client: {fields.projectClient}
          </span>
          <a
            href={fields.projectLink?.url}
            className="text-ip-primary text-sm font-semibold hover:underline"
            target="_blank"
          >
            Details →
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
