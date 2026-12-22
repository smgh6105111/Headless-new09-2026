import Link from "next/link";
import Image from "next/image";

const BlogCard = ({ post }) => {
  const { slug, title, excerpt, date, featuredImage, author } = post;

  // Format the date nicely
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="bg-[#0b1329] border border-[#1e293b] rounded-xl overflow-hidden flex flex-col hover:border-ip-primary transition-all duration-300 group">
      {/* Featured Image */}
      <div className="relative h-48 w-full bg-[#1e293b] overflow-hidden">
        {featuredImage?.node?.sourceUrl ? (
          <img
            src={featuredImage.node.sourceUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#a8a9b3] text-sm">
            No Image
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-4 text-xs text-[#a8a9b3] mb-3">
          <span>{formattedDate}</span>
          <span>•</span>
          <span>{author?.node?.name || "Admin"}</span>
        </div>

        <Link href={`/blog/${slug}`}>
          <h2 className="text-xl font-bold text-white group-hover:text-ip-primary transition-colors mb-3 line-clamp-2">
            {title}
          </h2>
        </Link>

        {/* WP excerpts often contain HTML tags like <p>, so we use dangerouslySetInnerHTML or strip them */}
        <div
          className="text-[#a8a9b3] text-sm line-clamp-3 mb-6 flex-grow"
          dangerouslySetInnerHTML={{ __html: excerpt }}
        />

        <Link
          href={`/blog/${slug}`}
          className="inline-flex items-center gap-2 text-ip-primary font-medium text-sm hover:underline mt-auto"
        >
          Read More <i className="bi bi-arrow-right"></i>
        </Link>
      </div>
    </article>
  );
};

export default BlogCard;
