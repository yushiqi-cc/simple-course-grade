import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="container flex flex-col items-center justify-between gap-4 px-4 py-6 md:flex-row md:px-6">
        <p className="text-sm text-muted-foreground">
          © {currentYear} 简绩. 保留所有权利.
        </p>
        <nav className="flex items-center gap-6">
          <Link
            href="/changelog"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            更新日志
          </Link>
        </nav>
      </div>
    </footer>
  );
}
