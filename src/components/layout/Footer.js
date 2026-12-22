import Link from "next/link";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="bg-[#071022] border-t border-[#1e293b] text-[#a8a9b3] py-12 px-6"
    >
      <div className="container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        {/* Col 1: Brand / About */}
        <div>
          <h3 className="text-white font-bold text-lg mb-3 tracking-wide">
            Headless <span className="text-ip-primary">Portfolio</span>
          </h3>
          <p className="text-sm leading-relaxed">
            A modern, high-performance web experience built with Next.js App
            Router, Tailwind CSS, and WordPress as a Headless CMS.
          </p>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/"
                className="hover:text-ip-primary transition-colors"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                className="hover:text-ip-primary transition-colors"
              >
                Blog Archive
              </Link>
            </li>
            <li>
              <a
                href="#portfolio"
                className="hover:text-ip-primary transition-colors"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-ip-primary transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Col 3: Social Connect */}
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
            Connect
          </h4>
          <div className="flex gap-3">
            <a
              href="https://github.com/smgh6105111"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#0b1329] border border-[#1e293b] flex items-center justify-center text-white hover:border-ip-primary hover:text-ip-primary transition-all"
              aria-label="GitHub"
            >
              <i className="bi bi-github"></i>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#0b1329] border border-[#1e293b] flex items-center justify-center text-white hover:border-ip-primary hover:text-ip-primary transition-all"
              aria-label="LinkedIn"
            >
              <i className="bi bi-linkedin"></i>
            </a>
            <a
              href="mailto:contact@example.com"
              className="w-10 h-10 rounded-full bg-[#0b1329] border border-[#1e293b] flex items-center justify-center text-white hover:border-ip-primary hover:text-ip-primary transition-all"
              aria-label="Email"
            >
              <i className="bi bi-envelope"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Credits */}
      <div className="container mx-auto max-w-6xl pt-6 border-t border-[#1e293b] text-center text-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="copyright">
          <p>
            © <span>Copyright</span>{" "}
            <strong className="px-1 text-white sitename">HeadlessWP</strong>{" "}
            <span>All Rights Reserved</span>
          </p>
        </div>
        <div className="credits text-[#848695]">
          Designed with{" "}
          <a
            href="https://bootstrapmade.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ip-primary underline"
          >
            BootstrapMade
          </a>{" "}
          iPortfolio & Next.js
        </div>
      </div>
    </footer>
  );
};

export default Footer;
