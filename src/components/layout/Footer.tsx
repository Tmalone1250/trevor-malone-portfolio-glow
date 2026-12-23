import { Link } from "react-router-dom";
import { CONTACT_INFO } from "@/content/contact";

export function Footer() {
  return (
    <footer className="border-t border-[#263344] bg-[#080D14] py-12">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 md:grid-cols-3">
        <div>
          <div className="font-mono text-sm font-bold tracking-wider text-[#E2E8F0]">
            TM<span className="text-[#38BDF8]">.</span>LAB
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
            Trevor Malone — Software developer and corporate security professional pursuing network engineering, defensive AI, and cybersecurity research.
          </p>
        </div>

        <div>
          <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-[#E2E8F0]">
            Navigation
          </h3>
          <ul className="space-y-2 text-sm text-[#94A3B8]">
            <li><Link to="/about" className="hover:text-[#38BDF8]">About</Link></li>
            <li><Link to="/projects" className="hover:text-[#38BDF8]">Projects</Link></li>
            <li><Link to="/research" className="hover:text-[#38BDF8]">Research</Link></li>
            <li><Link to="/lab" className="hover:text-[#38BDF8]">Home Lab</Link></li>
            <li><Link to="/systems-admin" className="hover:text-[#38BDF8]">Systems Admin</Link></li>
            <li><Link to="/certifications" className="hover:text-[#38BDF8]">Certifications</Link></li>
            <li><Link to="/articles" className="hover:text-[#38BDF8]">Articles</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-[#E2E8F0]">
            Contact
          </h3>
          <ul className="space-y-2 text-sm text-[#94A3B8]">
            <li>
              <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-[#38BDF8]">
                {CONTACT_INFO.email}
              </a>
            </li>
            <li>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#38BDF8]"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#38BDF8]"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-[#263344] px-6 pt-6 text-xs text-[#94A3B8]">
        © {new Date().getFullYear()} Trevor Malone. Static architecture — no tracking or backend services.
      </div>
    </footer>
  );
}
