import { motion } from "framer-motion";
import {
  TrendingUp,
  Code2,
  Bot,
  Megaphone,
  Palette,
  Workflow,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Tráfego Pago",
    desc: "Campanhas otimizadas em Meta, Google e TikTok com foco em ROI e escala.",
  },
  {
    icon: Code2,
    title: "Criação de Sites",
    desc: "Sites premium, rápidos e otimizados para conversão e SEO técnico.",
  },
  {
    icon: Bot,
    title: "Automações com IA",
    desc: "Agentes inteligentes que atendem, qualificam e vendem 24 horas por dia.",
  },
  {
    icon: Megaphone,
    title: "Marketing Digital",
    desc: "Estratégia 360° com conteúdo, mídia paga, CRM e análise de performance.",
  },
  {
    icon: Palette,
    title: "Branding & Posicionamento",
    desc: "Identidade visual e narrativa de marca para se destacar no digital.",
  },
  {
    icon: Workflow,
    title: "Integrações & Funis",
    desc: "Funis automatizados conectando WhatsApp, CRM, e-mail e plataformas.",
  },
];

export function Services() {
  return (
    <section id="servicos" className="relative py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Serviços</div>
          <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight">
            Soluções completas para <span className="text-gradient">empresas que querem escalar</span>.
          </h2>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="group relative rounded-2xl border border-border bg-surface/60 backdrop-blur p-7 overflow-hidden hover:border-primary/50 transition-all duration-500 hover:-translate-y-1 shadow-card"
            >
              <div className="absolute -top-20 -right-20 size-40 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative flex items-start justify-between">
                <div className="size-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 ring-1 ring-primary/30 flex items-center justify-center text-primary">
                  <s.icon className="size-5" />
                </div>
                <ArrowUpRight className="size-5 text-muted-foreground group-hover:text-primary group-hover:rotate-12 transition-all" />
              </div>
              <h3 className="relative mt-6 font-display font-semibold text-xl">{s.title}</h3>
              <p className="relative mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
