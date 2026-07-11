import { useEffect, useState, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Container from "../common/Container";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/insights", label: "Blog" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#08131F]/95 backdrop-blur-md shadow-lg"
          : "bg-[#010810]/85"
      }`}
    >
      <Container>
        <nav className="flex items-center justify-between h-[76px]">
          {/* Logo */}
          <Link to="/" className="shrink-0">
            <img
              src="/All/Logo.png"
              alt="Business Wayfinder"
              className="h-14 w-auto lg:h-16"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-10">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative text-[17px] font-semibold transition-colors duration-300 ${
                    isActive
                      ? "text-[#D9A441]"
                      : "text-white hover:text-[#D9A441]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}

                    {isActive && (
                      <span className="absolute left-0 -bottom-3 h-[3px] w-10 rounded-full bg-[#D9A441]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:block">
            <Link
              to="/book"
              className="flex items-center gap-3 rounded-lg border border-[#D9A441] px-6 py-3 text-[#D9A441] transition-all duration-300 hover:bg-[#D9A441] hover:text-[#08131F]"
            >
              <i className="fa-regular fa-compass text-lg"></i>

              <span className="text-[17px] font-medium">
                Book a Free Discovery Call
              </span>
            </Link>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="text-white lg:hidden"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {open && (
          <div className="border-t border-[#D9A441]/30 bg-[#08131F] pb-5 lg:hidden">
            <div className="flex flex-col pt-4">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-2 py-3 text-base ${
                      isActive ? "text-[#D9A441]" : "text-white"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              <Link
                to="/book"
                onClick={() => setOpen(false)}
                className="mt-4 flex items-center justify-center gap-3 rounded-lg border border-[#D9A441] py-3 text-[#D9A441]"
              >
                <i className="fa-regular fa-compass"></i>
                Book a Free Discovery Call
              </Link>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
