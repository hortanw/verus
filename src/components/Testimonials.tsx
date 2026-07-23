import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const items = [
  { name: "Rafael Andrade", role: "CEO, Nexora", text: "A Verus reestruturou nosso funil e dobrou o faturamento em quatro meses. Time excepcional." },
  { name: "Camila Souza", role: "Diretora de Marketing, Lumen", text: "As automações com IA mudaram a forma como atendemos. Hoje convertemos no piloto automático." },
  { name: "Diego Martins", role: "Founder, OrbitTech", text: "Profissionalismo absurdo. Estratégia, execução e tecnologia em outro nível." },
];

export function Testimonials() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Depoimentos</div>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight">
            O que dizem <span className="text-gradient">nossos clientes</span>.
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {items.map((t, i) => (
            <motion.blockquote
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative rounded-2xl border border-border bg-surface/60 backdrop-blur p-7 shadow-card"
            >
              <Quote className="size-7 text-primary/60" />
              <p className="mt-4 text-foreground/90 leading-relaxed">"{t.text}"</p>
              <footer className="mt-6 pt-6 border-t border-border/60">
                <div className="font-display font-semibold">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.role}</div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
