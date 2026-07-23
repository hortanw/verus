import { motion } from "framer-motion";
import { Brain, Target, Zap } from "lucide-react";

export function About() {
  return (
    <section id="sobre" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Sobre a Verus</div>
            <h2 className="mt-4 font-display text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight">
              Onde estratégia encontra <span className="text-gradient">inteligência artificial</span>.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Somos uma assessoria especializada em crescimento digital. Unimos criatividade,
              dados e tecnologia para construir operações de marketing escaláveis, previsíveis
              e com performance superior ao mercado.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Nosso diferencial está em transformar processos manuais em sistemas inteligentes —
              do primeiro clique até a conversão final, tudo conectado por automação e IA.
            </p>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                icon: Target,
                title: "Estratégia orientada a dados",
                text: "Cada decisão é validada por métricas reais e modelos preditivos.",
              },
              {
                icon: Brain,
                title: "Inteligência artificial aplicada",
                text: "IA generativa e modelos preditivos integrados ao seu funil de vendas.",
              },
              {
                icon: Zap,
                title: "Performance e escala",
                text: "Operações otimizadas para crescer sem perder controle nem margem.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative rounded-2xl border border-border bg-surface/60 backdrop-blur p-6 hover:border-primary/40 transition shadow-card"
              >
                <div className="flex gap-4">
                  <div className="size-11 shrink-0 rounded-xl bg-primary/10 ring-1 ring-primary/30 flex items-center justify-center text-primary group-hover:bg-primary/20 transition">
                    <item.icon className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
