import { FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { TiArrowUp } from "react-icons/ti";

const SOCIAL_LINKS = [
  {
    href: "mailto:jannoelpaed17@gmail.com?subject=Portfolio%20Inquiry",
    label: "Email",
    icon: FiMail,
  },
  {
    href: "https://github.com/paedDev",
    label: "GitHub",
    icon: FaGithub,
  },
  {
    href: "https://www.linkedin.com/in/jan-noel-s-paed-paed-115358347/",
    label: "LinkedIn",
    icon: FaLinkedin,
  },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="w-full border-t border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-20 py-8 flex flex-col md:flex-row items-center justify-between gap-5 text-xs sm:text-sm uppercase tracking-wider text-gray-500 font-medium">
        {/* Copyright Section */}
        <div className="text-center md:text-left">
          <span className="text-gray-900 font-bold">
            &copy; {new Date().getFullYear()}
          </span>
          <span className="mx-2">|</span>
          <span>Jan Noel Sablaon Paed</span>
        </div>

        {/* Quick Links */}
        <div className="flex items-center gap-5">
          {SOCIAL_LINKS.map((link) => {
            const Icon = link.icon;
            const isExternal = link.href.startsWith("http");
            return (
              <a
                key={link.label}
                href={link.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={link.label}
                className="flex items-center gap-1.5 text-gray-500 hover:text-gray-900 transition-colors duration-200"
              >
                <Icon size={15} />
                <span className="text-xs font-semibold">{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* Back to Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          className="group flex items-center gap-2 hover:text-gray-900 transition-colors duration-300 cursor-pointer"
        >
          <span>Back To Top</span>
          <div className="bg-gray-100 p-1.5 rounded-full group-hover:bg-gray-900 group-hover:text-white transition-all duration-300 group-hover:-translate-y-1">
            <TiArrowUp size={18} />
          </div>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
