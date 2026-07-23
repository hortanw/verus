import { Instagram, Mail } from "lucide-react";

const footerDescription =
  "Assessoria de crescimento digital. Marketing, automações e inteligência artificial para empresas que querem escalar com previsibilidade.";

export function Footer() {
  return (
    <footer className="relative pt-24 overflow-hidden border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="font-display font-bold text-2xl tracking-tight">VERUS</div>
            <p className="mt-4 text-muted-foreground max-w-md">{footerDescription}</p>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">
              Navegação
            </div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <a className="hover:text-foreground transition" href="#sobre">
                  Sobre
                </a>
              </li>
              <li>
                <a className="hover:text-foreground transition" href="#servicos">
                  Serviços
                </a>
              </li>
              <li>
                <a className="hover:text-foreground transition" href="#ia">
                  IA & Automações
                </a>
              </li>
              <li>
                <a className="hover:text-foreground transition" href="#resultados">
                  Resultados
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">
              Contato
            </div>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="size-4" />
                assessoriaveruss@gmail.com
              </li>
            </ul>
            <div className="mt-5 flex gap-2">
              <a
                href="https://www.instagram.com/assessoriaverus/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir perfil do Instagram da Verus"
                className="size-10 rounded-full border border-border bg-surface flex items-center justify-center hover:border-primary hover:text-primary transition"
              >
                <Instagram className="size-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between text-xs text-muted-foreground py-8 border-t border-border/40">
          <span>© {new Date().getFullYear()} Verus Assessoria. Todos os direitos reservados.</span>
          <span>Crescimento com inteligência.</span>
        </div>
      </div>

      {/* Big background wordmark */}
      <div className="relative -mt-4 select-none pointer-events-none">
        <div className="font-display font-bold text-[22vw] leading-none text-center bg-gradient-to-b from-primary/20 to-transparent bg-clip-text text-transparent">
          VERUS
        </div>
      </div>
    </footer>
  );
}
