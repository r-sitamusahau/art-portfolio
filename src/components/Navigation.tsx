import { Link, useLocation } from "react-router-dom";
import { Menu, X, BookOpen, Brain, Home } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import logo from "@/assets/logo.jpeg";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const NavLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
    <Link
      to={to}
      className={`relative px-4 py-2 text-sm font-medium transition-colors ${
        isActive(to)
          ? "text-secondary"
          : "text-foreground/80 hover:text-secondary"
      } after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:scale-x-0 after:bg-secondary after:transition-transform after:duration-300 hover:after:scale-x-100`}
      onClick={() => setIsOpen(false)}
    >
      {children}
    </Link>
  );

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src={logo} 
              alt="Ruth Sitamusahau's Temple" 
              className="h-10 w-10 rounded-full object-cover ring-2 ring-primary/30"
            />
            <span className="text-2xl font-bold text-gradient">Ruth Sitamusahau's Temple</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center space-x-1 md:flex">
            <NavLink to="/">
              <span className="flex items-center gap-2">
                <Home className="h-4 w-4" />
                Home
              </span>
            </NavLink>
            <NavLink to="/poetry">
              <span className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Poetry
              </span>
            </NavLink>
            <NavLink to="/philosophy">
              <span className="flex items-center gap-2">
                <Brain className="h-4 w-4" />
                Philosophy
              </span>
            </NavLink>
            <NavLink to="/about">About</NavLink>
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button and Theme Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="border-t border-border/40 py-4 md:hidden">
            <div className="flex flex-col space-y-2">
              <NavLink to="/">
                <span className="flex items-center gap-2">
                  <Home className="h-4 w-4" />
                  Home
                </span>
              </NavLink>
              <NavLink to="/poetry">
                <span className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Poetry
                </span>
              </NavLink>
              <NavLink to="/philosophy">
                <span className="flex items-center gap-2">
                  <Brain className="h-4 w-4" />
                  Philosophy
                </span>
              </NavLink>
              <NavLink to="/about">About</NavLink>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
