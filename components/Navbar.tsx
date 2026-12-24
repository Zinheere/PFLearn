export default function Navbar() {
  return (
    <header className="h-16 border-b border-white/10 px-8 flex items-center justify-between">
      <a href="/" className="font-bold text-lg tracking-tight">
        AVIATION<span className="text-sky-400">ACADEMY</span>
      </a>
      <nav className="flex gap-6 text-sm text-slate-400">
        <a href="/" className="hover:text-white">Home</a>
        <a href="#modules" className="hover:text-white">Modules</a>
        <a href="#about" className="hover:text-white">About</a>
      </nav>
    </header>
  );
}