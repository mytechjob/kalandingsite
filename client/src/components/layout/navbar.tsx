import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import logo from "@assets/generated_images/minimalist_abstract_ai_brain_logo.png";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 font-display font-bold text-xl">
            <img src={logo} alt="Knowledge Agents Logo" className="w-8 h-8 rounded-lg" />
            <span>Knowledge Agents</span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/#features"><a className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Features</a></Link>
          <Link href="/pricing"><a className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Pricing</a></Link>
          <Link href="/blog"><a className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Blog</a></Link>
          <div className="flex items-center gap-4 ml-4">
            <Link href="/login">
              <a className="text-sm font-medium hover:text-primary transition-colors">Sign in</a>
            </Link>
            <Link href="/login">
              <Button>Try for Free</Button>
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t bg-background p-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
          <Link href="/#features"><a className="text-sm font-medium" onClick={() => setIsOpen(false)}>Features</a></Link>
          <Link href="/pricing"><a className="text-sm font-medium" onClick={() => setIsOpen(false)}>Pricing</a></Link>
          <Link href="/blog"><a className="text-sm font-medium" onClick={() => setIsOpen(false)}>Blog</a></Link>
          <div className="flex flex-col gap-2 pt-4 border-t">
            <Link href="/login">
              <Button variant="ghost" className="w-full justify-start">Sign in</Button>
            </Link>
            <Link href="/login">
              <Button className="w-full">Try for Free</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
