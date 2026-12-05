import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Research", to: "/research" },
  { label: "Home Lab", to: "/lab" },
  { label: "Certifications", to: "/certifications" },
  { label: "Articles", to: "/articles" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-40 border-b border-[#263344] bg-[#080D14]/90 backdrop-blur">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="font-mono text-sm font-bold tracking-wider text-[#E2E8F0] hover:text-[#38BDF8]"
        >
          TM<span className="text-[#38BDF8]">.</span>LAB
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-sm transition-colors",
                  active
                    ? "font-medium text-[#38BDF8]"
                    : "text-[#94A3B8] hover:text-[#E2E8F0]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/contact"
            className="rounded-lg bg-[#38BDF8] px-3.5 py-1.5 text-sm font-medium text-[#080D14] transition-colors hover:bg-[#7DD3FC]"
          >
            Contact
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg border border-[#263344] bg-[#101925] p-2 text-[#E2E8F0] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-nav"
          className="border-t border-[#263344] bg-[#080D14] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "py-1.5 text-sm",
                    active ? "font-medium text-[#38BDF8]" : "text-[#94A3B8]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center rounded-lg bg-[#38BDF8] px-4 py-2 text-sm font-medium text-[#080D14]"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
