
import { useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "Projects", href: "#works" },
    { name: "Arts", href: "#project" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black text-white p-5">

      <nav className="flex justify-start items-center">

        {/* Desktop menu */}
        <ul className="hidden md:flex justify-start gap-10">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="hover:text-red-700 transition duration-300"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col items-start gap-6 mt-5 pb-4">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="hover:text-red-700 transition duration-300"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      )}

    </header>
  );
}

export default Header;
