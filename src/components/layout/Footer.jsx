import { ArrowRight, Mail, Compass } from "lucide-react";
import Container from "../common/Container";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-[#E3D8B8] bg-[#0B1F33] py-14 text-[#F5F1E8]">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C9A35A] text-[#0B1F33]">
                <Compass size={18} />
              </span>
              <span className="text-lg font-semibold tracking-[0.2em]">
                THE BUSINESS WAYFINDER
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#F5F1E8]/75">
              A placeholder foundation for a refined business consultancy
              experience.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#C9A35A]">
              Quick links
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F5F1E8]/80">
              <li>
                <Link to="/about" className="transition hover:text-[#F5F1E8]">
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="transition hover:text-[#F5F1E8]"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/insights"
                  className="transition hover:text-[#F5F1E8]"
                >
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-[#F5F1E8]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#C9A35A]">
              Services
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F5F1E8]/80">
              <li>Marketing Strategy</li>
              <li>Branding</li>
              <li>Website Design</li>
              <li>Copywriting</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#C9A35A]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F5F1E8]/80">
              <li className="flex items-center gap-2">
                <Mail size={16} /> hello@wayfinder.example
              </li>
              <li className="flex items-center gap-2">
                <ArrowRight size={16} /> Professional profile
              </li>
              <li className="flex items-center gap-2">
                <ArrowRight size={16} /> Social updates
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-[#F5F1E8]/60">
          © 2026 The Business Wayfinder. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
