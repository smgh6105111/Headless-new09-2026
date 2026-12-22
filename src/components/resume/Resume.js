// 1. REMOVED the curly braces because getResumeItems is a 'default' export
import getResumeItems from "../../lib/resume/getResumeItems";

// 2. ADDED 'default' so Next.js can recognize this as the main page component
export default async function ResumePage() {
  // 3. Data fetching works perfectly here because this is a Server Component
  const { education, experience } = await getResumeItems();

  return (
    <section id="resume" className="py-20 px-6 bg-[#040b14] text-white">
      <div className="container mx-auto max-w-6xl">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-3">
            My <span className="text-ip-primary">Resume</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            A comprehensive look at my technical expertise, professional
            background, and authored publications in modern web development.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-white">
          {/* LEFT COLUMN: Summary & Education / Publications */}
          <div className="space-y-10">
            {/* Summary */}
            <div>
              <h3 className="text-2xl font-bold text-ip-primary mb-6 border-b border-[#1e293b] pb-3">
                Summary
              </h3>
              <div className="bg-[#0b1329] border border-[#1e293b] p-6 rounded-xl relative pl-8 border-l-4 border-l-ip-primary shadow-xl">
                <h4 className="text-xl text-white font-semibold mb-2">
                  deamed
                </h4>
                <p className="text-gray-100 italic mb-4">
                  Innovative Headless WordPress & Next.js Developer dedicated to
                  building blazing-fast, scalable web architectures using modern
                  JavaScript and GraphQL.
                </p>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>📍 Remote / Global</li>
                  <li>💻 Stack: Next.js, WordPress, WPGraphQL, Tailwind CSS</li>
                  <li>✉️ contact@example.com</li>
                </ul>
              </div>
            </div>

            {/* Publications (YOUR BOOK!) */}
            <div>
              <h3 className="text-2xl font-bold text-ip-primary mb-6 border-b border-[#1e293b] pb-3">
                Publications & Writing
              </h3>
              <div className="bg-[#0b1329] border border-[#1e293b] p-6 rounded-xl relative pl-8 border-l-4 border-l-ip-primary shadow-xl">
                <span className="text-xs font-bold text-ip-primary uppercase tracking-widest bg-ip-primary/10 px-3 py-1 rounded-full">
                  In Progress / 2026
                </span>
                <h4 className="text-xl text-white font-semibold mt-3 mb-1">
                  The Headless WordPress Journey
                </h4>
                <h5 className="text-sm text-gray-400 mb-3">
                  Author & Technical Writer
                </h5>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Writing a comprehensive, step-by-step guide on decoupling
                  WordPress using Next.js (App Router), ACF blocks, and edge
                  computing. Bridging the gap between traditional CMS and modern
                  Jamstack architectures.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Professional Experience */}
          <div className="space-y-10">
            <div>
              <h3 className="text-2xl font-bold text-ip-primary mb-6 border-b border-[#1e293b] pb-3">
                Professional Experience
              </h3>

              {/* IMPORTANT: We are using the data we fetched! */}
              {experience.map((exp, index) => (
                <div
                  key={index}
                  className="bg-[#0b1329] border border-[#1e293b] p-6 rounded-xl relative pl-8 border-l-4 border-l-ip-primary shadow-xl mb-6"
                >
                  <span className="text-xs font-bold text-ip-primary uppercase tracking-widest bg-ip-primary/10 px-3 py-1 rounded-full">
                    {exp.date}
                  </span>
                  <h4 className="text-xl text-white font-semibold mt-3 mb-1">
                    {exp.title}
                  </h4>
                  <h5 className="text-sm text-gray-400 mb-4">{exp.location}</h5>
                  <ul className="space-y-2 text-sm text-gray-300 list-disc list-inside">
                    {/* Note: If your description is HTML from ACF, 
                        you should use dangerouslySetInnerHTML or a parser here */}
                    <li>{exp.description}</li>
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
