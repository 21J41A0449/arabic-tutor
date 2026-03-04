import { BookOpen, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <BookOpen className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold">
            क़ुरआन अरबी <span className="text-accent">सीखें</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            होम
          </Link>
          <Link to="/alphabet" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            वर्णमाला
          </Link>
          <Link to="/vocabulary" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            शब्दावली
          </Link>
          <Link to="/lessons" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            पाठ
          </Link>
        </nav>

        <button
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen && (
        <nav className="md:hidden border-t bg-background p-4 space-y-3">
          <Link to="/" className="block text-sm font-medium" onClick={() => setIsOpen(false)}>होम</Link>
          <Link to="/alphabet" className="block text-sm font-medium" onClick={() => setIsOpen(false)}>वर्णमाला</Link>
          <Link to="/vocabulary" className="block text-sm font-medium" onClick={() => setIsOpen(false)}>शब्दावली</Link>
          <Link to="/lessons" className="block text-sm font-medium" onClick={() => setIsOpen(false)}>पाठ</Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
