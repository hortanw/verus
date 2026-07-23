import { Link } from "@tanstack/react-router";
import logo from "@/assets/verus-logo.png";

const links = [
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "IA & Automações", href: "#ia" },
  { label: "Resultados", href: "#resultados" },
  { label: "Contato", href: "#contato" },
];

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/60 border-b border-border/40">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="size-9 rounded-lg bg-primary/10 ring-1 ring-primary/30 flex items-center justify-center group-hover:bg-primary/20 transition">
            <img src={logo} alt="Verus" className="size-6 [filter:brightness(0)_saturate(100%)_invert(78%)_sepia(60%)_saturate(450%)_hue-rotate(85deg)]" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">VERUS</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contato"
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:shadow-glow transition-shadow"
        >
          Falar com Especialista
        </a>
      </div>
    </header>
  );
}
