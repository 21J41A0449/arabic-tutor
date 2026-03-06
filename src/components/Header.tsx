import { BookOpen, Menu, X, Home, Pen, Bot, GraduationCap } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const bottomTabs = [
    { to: "/", label: "Home", icon: Home },
    { to: "/alphabet", label: "Letters", icon: Pen },
    { to: "/quran", label: "Quran", icon: BookOpen },
    { to: "/ai-tutor", label: "AI Tutor", icon: Bot },
    { to: "/lessons", label: "Course", icon: GraduationCap },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 section-navy">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Quran Arabi <span className="text-[hsl(42,85%,58%)]">Seekhein</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {[
              { to: "/", label: "Home" },
              { to: "/alphabet", label: "Letters" },
              { to: "/vocabulary", label: "Words" },
              { to: "/sentences", label: "Sentences" },
              { to: "/quran", label: "Quran", highlight: true },
              { to: "/ai-tutor", label: "AI Tutor", highlight: true },
              { to: "/lessons", label: "Course" },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${item.highlight
                    ? "text-[hsl(42,85%,58%)] hover:bg-white/10"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button className="md:hidden p-2 text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden border-t border-white/10 bg-[hsl(220,50%,18%)] p-4 space-y-1">
            {[
              { to: "/", label: "Home" },
              { to: "/alphabet", label: "Letters" },
              { to: "/vocabulary", label: "Words" },
              { to: "/sentences", label: "Sentences" },
              { to: "/quran", label: "Quran" },
              { to: "/ai-tutor", label: "AI Tutor" },
              { to: "/lessons", label: "Course" },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="block px-4 py-2.5 rounded-xl text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[hsl(220,50%,15%)] border-t border-white/10 flex items-center justify-around"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {bottomTabs.map((tab) => {
          const isActive = location.pathname === tab.to;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.to}
              to={tab.to}
              className={`flex flex-col items-center justify-center gap-0.5 py-2 px-3 min-w-[64px] min-h-[56px] transition-colors ${
                isActive
                  ? "text-[hsl(42,85%,58%)]"
                  : "text-white/50 hover:text-white/80"
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 1.5} />
              <span className={`text-[10px] font-medium ${isActive ? "font-bold" : ""}`}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );
};

export default Header;
