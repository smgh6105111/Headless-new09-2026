import { getAllServices } from "@/lib/services/getAllServices";
import { Code, Globe, Server, Cpu, Layout, ShieldCheck } from "lucide-react"; // Optional icons if using lucide-react

// Fallback icons array to cycle through if you don't store icons in WP
const icons = [
  <Code />,
  <Globe />,
  <Server />,
  <Cpu />,
  <Layout />,
  <ShieldCheck />,
];

export default async function ServicesSection() {
  const data = await getAllServices();
  const services = data?.services?.nodes || [];

  return (
    <section id="services" className="py-20 bg-[#040b14] text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Title */}
        <div className="mb-16">
          <h2 className="text-3xl  font-bold tracking-tight inline-block pb-2 border-b-2 border-ip-primary">
            Services
          </h2>
          <p className="text-gray-400 mt-3 text-sm">
            What I offer as a developer, architect, and technical writer.
          </p>
        </div>

        {/* Services Grid */}
        {services.length === 0 ? (
          <div className="text-center py-12 bg-[#0b1329] rounded-2xl border border-white/10">
            <p className="text-gray-400">No services added yet in WordPress.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="group bg-[#0b1329] text-gray-400! border border-white/30! rounded-2xl p-8 transition-all duration-300 hover:border-ip-primary/50 hover:shadow-[0_0_30px_rgba(20,140,250,0.15)] hover:-translate-y-1"
              >
                {/* Icon Box */}
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-ip-primary/30 bg-ip-primary/10 text-ip-primary transition-transform group-hover:scale-110">
                  {icons[index % icons.length]}
                </div>

                {/* Service Title */}
                <h3 className="text-xl font-semibold mb-3 text-white! group-hover:text-ip-primary transition-colors">
                  {service.title}
                </h3>

                {/* Service Description (Rendered from WP Editor) */}
                <div
                  className="text-gray-400 text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: service.content }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
