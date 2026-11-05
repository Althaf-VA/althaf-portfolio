import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "./Icons.tsx";

const links = [
  { href: "#about", id: "about", label: "About" },
  { href: "#resume", id: "resume", label: "Resume" },
  { href: "#projects", id: "projects", label: "Projects" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const marker = window.scrollY + 140;
      let current = "";
      for (const link of links) {
        const section = document.getElementById(link.id);
        if (section && section.offsetTop <= marker) current = link.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open ? "bg-neutral-950/80 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-screen-lg items-center justify-between px-4 py-3 lg:px-0">
        <a href="#hero" className="text-sm font-semibold tracking-wide text-white">
          MA
        </a>
        <nav className="hidden gap-x-8 sm:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-orange-400 ${
                active === link.id ? "text-orange-400" : "text-neutral-200"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-md bg-orange-500 text-white shadow-md sm:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="flex flex-col gap-1 px-4 pb-4 sm:hidden" aria-label="Mobile">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="rounded-md px-3 py-3 text-base font-medium text-white hover:bg-white/5"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
