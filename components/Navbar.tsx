import Image from "next/image";
import Link from "next/link";
export default function Navbar() {
  return (
    <header className="h-16 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/favicon.svg"
            alt="PF Learn logo"
            width={32}
            height={32}
            priority
          />
          <span className="text-sm font-bold tracking-wider text-foreground">
            PF<span className="text-primary">LEARN</span>
          </span>
        </Link>
        <nav className="flex items-center gap-7 text-sm text-muted">
          <Link href="/" className="transition hover:text-foreground">
            Home
          </Link>
          <Link href="/#modules" className="transition hover:text-foreground">
            Modules
          </Link>
          <Link href="/#about" className="transition hover:text-foreground">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}