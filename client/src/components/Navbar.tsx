import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { FileText, Eye } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2 hover-elevate p-2 rounded-md">
              <FileText className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">CV Generator</span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex space-x-2">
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
            </div>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}