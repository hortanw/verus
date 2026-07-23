import { motion } from "framer-motion";

const cases = [
  { tag: "E-commerce", title: "Crescimento de 412% em receita", metric: "+412%", sub: "Receita em 6 meses", desc: "Reestruturação completa de tráfego pago e funil de remarketing." },
  { tag: "SaaS B2B", title: "Custo por lead reduzido em 68%", metric: "-68%", sub: "CPL", desc: "Automação de qualificação com IA e otimização de campanhas." },
  { tag: "Educação", title: "8x ROI em campanhas de captação", metric: "8x", sub: "ROAS", desc: "Estratégia integrada de conteúdo, mídia paga e nutrição." },
  { tag: "Serviços", title: "Atendimento 24/7 com IA", metric: "92%", sub: "Taxa de resposta", desc: "Bot de WhatsApp com IA generativa e handoff inteligente." },
];

export function Results() {
  return (
    <section id="resultados" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Resultados</div>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight">
              Cases que <span className="text-gradient">comprovam o método</span>.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            Empresas reais, números reais. Estes são alguns dos resultados que entregamos.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-5">
          {cases.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-surface/60 backdrop-blur p-8 md:p-10 hover:border-primary/40 transition shadow-card"
            >
              <div className="absolute -bottom-20 -right-20 size-60 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative">
                <span className="inline-block text-xs uppercase tracking-wider text-primary border border-primary/30 rounded-full px-3 py-1">{c.tag}</span>
                <div className="mt-8 flex items-baseline gap-3">
                  <span className="font-display text-5xl md:text-6xl font-bold text-gradient">{c.metric}</span>
                  <span className="text-sm uppercase tracking-wider text-muted-foreground">{c.sub}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-muted-foreground text-sm">{c.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
