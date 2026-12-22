import React from "react";

export default function ResumeSection({ education, experience }) {
  return (
    <section id="resume" className="py-16 bg-[#040b14] text-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Education Column */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-ip-primary mb-6">
              Education
            </h3>
            {education.length > 0 ? (
              education.map((edu, idx) => (
                <div
                  key={idx}
                  className="relative pl-6 border-l-2 border-ip-primary/30 pb-4"
                >
                  <div className="absolute w-3 h-3 bg-ip-primary rounded-full -left-[7px] top-1" />
                  <span className="text-sm text-gray-400">{edu.date}</span>
                  <h4 className="text-lg font-bold text-white">{edu.title}</h4>
                  <p className="text-sm text-ip-primary/80 mb-2">
                    {edu.location}
                  </p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No education records found.</p>
            )}
          </div>

          {/* Experience Column */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-ip-primary mb-6">
              Experience
            </h3>
            {experience.length > 0 ? (
              experience.map((exp, idx) => (
                <div
                  key={idx}
                  className="relative pl-6 border-l-2 border-ip-primary/30 pb-4"
                >
                  <div className="absolute w-3 h-3 bg-ip-primary rounded-full -left-[7px] top-1" />
                  <span className="text-sm text-gray-400">{exp.date}</span>
                  <h4 className="text-lg font-bold text-white">{exp.title}</h4>
                  <p className="text-sm text-ip-primary/80 mb-2">
                    {exp.location}
                  </p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No experience records found.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
