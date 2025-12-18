import React, { useState, useEffect } from "react";
import { routes } from "../data/routes";
import Container from "./shared/Container";
import logo from "../assets/images/logo.png";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState("");

  useEffect(() => {
    // Set initial path and listen for changes (Astro ClientRouter compatibility)
    const updatePath = () => {
      const pathname = window.location.pathname;
      setCurrentPath(pathname === "/" ? "/" : pathname.replace(/\/$/, ""));
    };

    updatePath();
    document.addEventListener("astro:after-swap", updatePath);
    return () => document.removeEventListener("astro:after-swap", updatePath);
  }, []);

  const isActive = (path: string) => {
    if (path === "/") {
      return currentPath === "/";
    }
    return currentPath.startsWith(path);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = "unset";
  };

  return (
    <header className="bg-BgPrimary w-full sticky top-0 z-50">
      <Container className="flex items-center justify-between h-20 lg:h-24">
        {/* Logo */}
        <a href="/" className="block" onClick={closeMenu}>
          <img
            src={logo.src}
            alt="MG Industrial Logo"
            className="h-20 w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {routes.map((route) => (
            <div key={route.path} className="group static">
              <a
                href={route.path}
                className={`text-base font-medium transition-colors duration-300 pb-1 border-b-2 relative z-10 block py-2 ${
                  isActive(route.path)
                    ? "border-primary text-primary"
                    : "border-transparent text-white hover:text-primary"
                }`}
              >
                {route.name}
              </a>

              {/* Mega Menu for children */}
              {route.children && (
                <div className="absolute left-0 top-full w-full bg-BgPrimary border-t border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 shadow-xl">
                  <Container className="py-12">
                    <p className="text-primary font-bold text-lg mb-6 border-b border-white/10 pb-2">
                      Categorías de {route.name}
                    </p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-4">
                      {route.children.map((child) => (
                        <li key={child.path}>
                          <a
                            href={child.path}
                            className="text-gray-300 hover:text-primary hover:translate-x-1 transition-all duration-300 flex items-center gap-2 text-sm lg:text-base group/item"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover/item:opacity-100 transition-opacity" />
                            {child.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </Container>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="lg:hidden text-white hover:text-primary focus:outline-none transition-colors"
          aria-label="Toggle menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            ></path>
          </svg>
        </button>
      </Container>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-BgPrimary transform transition-transform duration-300 lg:hidden overflow-y-auto ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-6">
          <button
            onClick={closeMenu}
            className="text-white hover:text-primary focus:outline-none"
            aria-label="Close menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>

        <nav className="flex flex-col items-center gap-6 p-8">
          {routes.map((route) => (
            <div key={route.path} className="w-full text-center">
              <a
                href={route.path}
                onClick={closeMenu}
                className={`text-2xl font-medium block py-2 transition-colors ${
                  isActive(route.path)
                    ? "text-primary"
                    : "text-white hover:text-primary"
                }`}
              >
                {route.name}
              </a>

              {route.children && (
                <ul className="flex flex-col gap-3 mt-4 bg-black/20 rounded-lg p-4">
                  {route.children.map((child) => (
                    <li key={child.path}>
                      <a
                        href={child.path}
                        onClick={closeMenu}
                        className="text-gray-300 hover:text-primary text-lg block py-1"
                      >
                        {child.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
