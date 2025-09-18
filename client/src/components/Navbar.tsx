import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { FileText, Eye, Menu, X } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2 hover-elevate p-2 rounded-md">
              <FileText className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">CV Generator</span>
            </Link>
          </div>

          {/* Desktop links */}
          <div className="hidden sm:flex items-center space-x-4">
            <Button
              variant={location === "/" ? "default" : "ghost"}
              size="sm"
              asChild
              data-testid="link-generator"
            >
              <Link href="/">
                <FileText className="h-4 w-4 mr-2" />
                Generator
              </Link>
            </Button>
            <Button
              variant={location === "/preview" ? "default" : "ghost"}
              size="sm"
              asChild
              data-testid="link-preview"
            >
              <Link href="/preview">
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Link>
            </Button>
            <ThemeToggle />
          </div>

          {/* Mobile hamburger */}
          <div className="sm:hidden flex items-center space-x-2">
            <ThemeToggle />
            <button
              className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="sm:hidden bg-background border-t border-gray-200 dark:border-gray-700 px-4 py-2 space-y-2">
          <Button
            variant={location === "/" ? "default" : "ghost"}
            size="sm"
            asChild
            className="w-full"
            onClick={() => setMenuOpen(false)}
          >
            <Link href="/">
              Generator
            </Link>
          </Button>
          <Button
            variant={location === "/preview" ? "default" : "ghost"}
            size="sm"
            asChild
            className="w-full"
            onClick={() => setMenuOpen(false)}
          >
            <Link href="/preview">
              Preview
            </Link>
          </Button>
        </div>
      )}
    </nav>
  );
}
