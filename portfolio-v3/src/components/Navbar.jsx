import { FiBriefcase, FiCode, FiFileText, FiSend } from "react-icons/fi";

const NAV_LINKS = [
  { href: "#works", label: "Projects", icon: FiCode },
  { href: "#experience", label: "Experience", icon: FiBriefcase },
  {
    href: "/Resume_Paed.pdf",
    label: "Resume",
    icon: FiFileText,
    download: "Resume_Paed.pdf",
  },
];

const Navbar = () => {
  return (
    <header className="fixed top-0 inset-x-0 w-full flex justify-center py-3 px-3 z-50">
      <nav
        aria-label="Main Navigation"
        className="bg-white/85 backdrop-blur-md border border-gray-200/80 rounded-full shadow-xl px-2.5 sm:px-4 py-1.5 sm:py-2 flex items-center justify-between gap-1 sm:gap-2 w-full max-w-xs sm:max-w-xl"
      >
        {NAV_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              download={item.download}
              aria-label={item.label}
              title={item.label}
              className="flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 text-xs text-gray-600 transition-colors hover:bg-black rounded-full hover:text-white duration-300"
            >
              <Icon size={14} />
              <span className="hidden sm:inline uppercase font-bold tracking-wider">
                {item.label}
              </span>
            </a>
          );
        })}

        {/* Contact CTA */}
        <a
          href="#contact"
          aria-label="Contact"
          title="Contact"
          className="relative flex items-center justify-center text-xs px-3.5 sm:px-5 py-2 rounded-full text-black border border-black overflow-hidden transition-colors duration-300 hover:text-white group"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-black -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out z-0" />

          <div className="relative z-10 flex items-center gap-2 pointer-events-none">
            <FiSend size={14} />
            <span className="hidden sm:inline uppercase font-bold tracking-wider">
              Contact
            </span>
          </div>
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
