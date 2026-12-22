import React from "react";

const TestimonialCard = ({ avatar, name, role, quote }) => {
  return (
    <div className="relative p-6 rounded-2xl bg-[#0b1329] border border-white/10 shadow-xl transition-all hover:border-ip-primary/50 hover:shadow-ip-primary/10 group">
      {/* Quote Icon Decoration */}
      <div className="absolute top-4 right-6 text-4xl text-ip-primary/20 font-serif opacity-50 group-hover:opacity-100 transition-opacity">
        &ldquo;
      </div>

      <div className="flex flex-col items-start">
        {/* Avatar & Info */}
        <div className="flex items-center mb-4">
          {avatar ? (
            <img
              src={avatar}
              alt={name}
              className="w-12 h-12 rounded-full object-cover border-2 border-ip-primary/30 mr-4"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gray-700 mr-4 flex items-center justify-center text-ip-primary">
              {name.charAt(0)}
            </div>
          )}
          <div>
            <h4 className="text-white! font-bold text-lg leading-tight">
              {name}
            </h4>
            <p className="text-gray-400 text-sm">{role}</p>
          </div>
        </div>

        {/* The Quote */}
        <p className="text-gray-300 italic leading-relaxed text-sm">
          "{quote}"
        </p>
      </div>
    </div>
  );
};

const TestimonialSection = ({ testimonials }) => {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section className="py-16 px-4 bg-[#040b14]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Client <span className="text-ip-primary">Testimonials</span>
          </h2>
          <div className="w-20 h-1 bg-ip-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, index) => {
            const fields = item.testimonialFields;
            return (
              <TestimonialCard
                key={index}
                avatar={fields.thePersonSAvatar?.node?.sourceUrl}
                name={fields.thePersonSName}
                role={fields.thePersonSRolecompany}
                quote={fields.theQuote}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
