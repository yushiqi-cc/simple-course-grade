import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Sun, Moon, BookOpen } from "lucide-react";

const navLinks = [
  { href: "/", label: "首页" },
  { href: "/grades", label: "成绩" },
  { href: "/about", label: "关于" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="text-lg font-semibold">简绩</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button variant="ghost" size="icon">
          <Sun className="h-5 w-5" />
          <Moon className="h-5 w-5 hidden" />
        </Button>
      </div>
    </header>
  );
}
