// "use client"; // Required for useEffect and useState in App Router
// import React, { useState, useEffect } from "react";
// import Link from "next/link";

// const Hero = () => {
//   const roles = ["Developer", "Designer", "Photographer"];
//   const [roleIndex, setRoleIndex] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setRoleIndex((prev) => (prev + 1) % roles.length);
//     }, 3000); // Changes every 3 seconds
//     return () => clearInterval(timer);
//   }, [roles.length]);

//   return (
//     <section
//       id="hero"
//       className="relative w-full h-[100vh] flex items-center justify-start overflow-hidden"
//     >
//       {/* 1. Background Image with Dark Overlay */}
//       <div className="absolute inset-0 z-0">
//         <img
//           src="/assets/img/hero-bg.jpg"
//           alt="Background"
//           className="w-full h-full object-cover"
//         />
//         {/* Overlay: This makes the text pop. Adjust opacity (bg-black/60) to your liking */}
//         <div className="absolute inset-0 bg-black/25"></div>
//       </div>

//       <div className="container mx-auto px-6 relative z-10">
//         <div className="flex flex-col">
//           <h2 className="text-ip-primary text-lg font-medium tracking-[0.2em] uppercase mb-4">
//             Welcome to my world
//           </h2>

//           {/* 2. Main Heading with the Dynamic Role */}
//           <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
//             Hi, I'm <span className="text-ip-primary">Alex Smith</span>
//             <br />
//             <span className="text-2xl md:text-4xl font-light text-[#e7e9f5] mt-2 block">
//               &lt; {roles[roleIndex]} /&gt;
//             </span>
//           </h1>

//           <p className="text-lg md:text-xl text-[#e7e9f5] max-w-2xl mb-10 leading-relaxed">
//             Building digital experiences that blend code, aesthetics, and
//             vision.
//           </p>

//           {/* CTA Buttons */}
//           <div className="flex flex-col sm:flex-row gap-4">
//             <Link
//               href="#portfolio"
//               className="px-8 py-3 bg-ip-primary text-white rounded-md font-medium hover:bg-opacity-90 transition-all shadow-lg shadow-ip-primary/20"
//             >
//               View My Work
//             </Link>
//             <Link
//               href="#contact"
//               className="px-8 py-3 border border-[#2c2f3f] text-white rounded-md font-medium hover:bg-[#212431] transition-all"
//             >
//               Contact Me
//             </Link>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Scroll Indicator */}
//       <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-[#a8a9b3]">
//         <i className="bi bi-chevron-down text-2xl"></i>
//       </div>
//     </section>
//   );
// };

// export default Hero;
"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

const Hero = ({ data }) => {
  const [roleIndex, setRoleIndex] = useState(0);

  // Handle the rotation logic
  useEffect(() => {
    if (data?.roles && data.roles.length > 0) {
      const timer = setInterval(() => {
        setRoleIndex((prev) => (prev + 1) % data.roles.length);
      }, 3000);
      return () => clearInterval(timer);
    }
  }, [data?.roles]);

  if (!data) return <div className="h-screen bg-[#040b14]" />;

  const { title, subtitle, backgroundImage, roles } = data;

  return (
    <section
      id="hero"
      className="relative w-full h-[100vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image from WP */}
      <div className="absolute inset-0 z-0">
        <img
          src={backgroundImage || "/assets/img/fallback.jpg"}
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="flex flex-col items-center">
          <h2 className="text-ip-primary text-lg font-medium tracking-[0.2em] uppercase mb-4">
            Welcome to my world
          </h2>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
            {title}
            <br />
            <span className="text-2xl md:text-4xl font-light text-[#a8a9b3] mt-2 block">
              {/* Display the current role from the array we created */}
              &lt; {roles[roleIndex]} /&gt;
            </span>
          </h1>

          <p className="text-lg md:text-xl text-[#a8a9b3] max-w-2xl mb-10 leading-relaxed">
            {subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#portfolio"
              className="px-8 py-3 bg-ip-primary text-white rounded-md font-medium hover:bg-opacity-90 transition-all"
            >
              View My Work
            </Link>
            <Link
              href="#contact"
              className="px-8 py-3 border border-[#2c2f3f] text-white rounded-md font-medium hover:bg-[#212431] transition-all"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-[#a8a9b3]">
        <i className="bi bi-chevron-down text-2xl"></i>
      </div>
    </section>
  );
};

export default Hero;
