import { useState, useEffect } from "react";

export function Navigation() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "team", label: "Meet the Team" },
    { id: "what-we-do", label: "What We Do" },
    { id: "metrics", label: "Metrics" },
    { id: "accomplishments", label: "Accomplishments" },
    { id: "responsibilities", label: "Responsibilities" },
    { id: "initiatives", label: "Initiatives" },
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const offset = 80;
    const offsetTop = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: offsetTop, behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((i) => i.id);
      const y = window.scrollY + 100;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const h = el.offsetHeight;
        if (y >= top && y < top + h) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 backdrop-blur-sm shadow-md"
      style={{ backgroundColor: "var(--rich-purple)" }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        {/* 🟣 Removed “TEAM PORTAL” heading completely */}
        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`px-4 py-2 rounded-lg transition-all focus:outline-none focus-visible:ring-2`}
              style={
                activeSection === item.id
                  ? {
                      backgroundColor: "#ffffff",
                      color: "black",
                      boxShadow: "0 2px 8px rgba(0,0,0,.15)",
                    }
                  : {
                      color: "#ffffff",
                      backgroundColor: "transparent",
                    }
              }
              onMouseEnter={(e) => {
                if (activeSection !== item.id)
                  (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.15)");
              }}
              onMouseLeave={(e) => {
                if (activeSection !== item.id)
                  (e.currentTarget.style.backgroundColor = "transparent");
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2 focus:outline-none focus-visible:ring-2"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-4 pb-2 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="block w-full text-left px-4 py-3 rounded-lg transition-all"
              style={
                activeSection === item.id
                  ? { backgroundColor: "#ffffff", color: "black", boxShadow: "0 2px 8px rgba(0,0,0,.15)" }
                  : { color: "#ffffff", backgroundColor: "transparent" }
              }
              onMouseEnter={(e) => {
                if (activeSection !== item.id)
                  (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.15)");
              }}
              onMouseLeave={(e) => {
                if (activeSection !== item.id)
                  (e.currentTarget.style.backgroundColor = "transparent");
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
