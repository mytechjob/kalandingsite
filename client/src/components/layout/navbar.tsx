import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import logoLight from "@assets/logo-light-v2-nospace_1764743176367.png";
import logoDark from "@assets/logo-dark-v2-nospace_1764743176368.png";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { setTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 font-display font-bold text-xl">
            <img 
              src={logoLight} 
              alt="Knowledge Agents Logo" 
              className="h-11 w-auto dark:hidden" 
            />
            <img 
              src={logoDark} 
              alt="Knowledge Agents Logo" 
              className="h-11 w-auto hidden dark:block" 
            />
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/#features"><a className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Features</a></Link>
          <Link href="/pricing"><a className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Pricing</a></Link>
          <Link href="/blog"><a className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Blog</a></Link>
          
          <div className="flex items-center gap-4 ml-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                  <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                  <span className="sr-only">Toggle theme</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  Light
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  Dark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  System
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/login">
              <a className="text-sm font-medium hover:text-primary transition-colors">Sign in</a>
            </Link>
            <Link href="/login">
              <Button>Try for Free</Button>
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                  <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                  <span className="sr-only">Toggle theme</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  Light
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  Dark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  System
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          <button className="p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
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
