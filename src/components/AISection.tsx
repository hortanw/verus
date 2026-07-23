import { motion } from "framer-motion";
import { MessageSquare, Bot, GitBranch, Database, Sparkles, Cpu, Zap, Network } from "lucide-react";

const features = [
  { icon: MessageSquare, title: "IA para atendimento", text: "Chatbots que entendem contexto e qualificam leads em tempo real." },
  { icon: Bot, title: "Automação de WhatsApp", text: "Conversas automáticas com personalização e handoff humano inteligente." },
  { icon: GitBranch, title: "Funis automatizados", text: "Jornadas completas com triggers, segmentação e nutrição inteligente." },
  { icon: Database, title: "CRM automatizado", text: "Pipeline atualizado em tempo real com IA que prioriza oportunidades." },
  { icon: Sparkles, title: "IA para vendas", text: "Modelos preditivos que indicam o melhor momento e abordagem de cada lead." },
  { icon: Network, title: "Integrações inteligentes", text: "Conectamos seus sistemas: ERP, CRM, ads, planilhas e plataformas." },
];

export function AISection() {
  return (
    <section id="ia" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-surface" />
      <div className="absolute inset-0 grid-pattern opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[800px] rounded-full bg-primary/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
            <Cpu className="size-3.5" />
            Inteligência artificial aplicada
          </div>
          <h2 className="mt-6 font-display text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight">
            Sua operação rodando <span className="text-gradient">com inteligência</span>, mesmo enquanto você dorme.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Implementamos sistemas de IA e automação que substituem tarefas manuais por
            processos inteligentes — atendimento, qualificação, vendas e gestão.
          </p>
        </div>

        {/* AI orchestration diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mt-20 mx-auto max-w-4xl"
        >
          <div className="relative rounded-3xl border border-primary/20 bg-surface/80 backdrop-blur-xl p-12 shadow-elegant overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
            <div className="relative flex items-center justify-center">
              <div className="relative size-32 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow animate-glow">
                <Cpu className="size-12 text-primary-foreground" />
              </div>
              {[Bot, MessageSquare, Database, Zap, Network, GitBranch].map((Icon, i) => {
                const angle = (i / 6) * Math.PI * 2;
                const x = Math.cos(angle) * 180;
                const y = Math.sin(angle) * 100;
                return (
                  <div
                    key={i}
                    className="absolute size-14 rounded-2xl border border-primary/30 bg-background/80 backdrop-blur flex items-center justify-center text-primary animate-float"
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                      animationDelay: `${i * 0.5}s`,
                    }}
                  >
                    <Icon className="size-6" />
                  </div>
                );
              })}
            </div>
            <p className="relative text-center mt-8 text-sm text-muted-foreground">
              Ecossistema integrado: dados, IA e automação trabalhando como um único organismo.
            </p>
          </div>
        </motion.div>

        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="rounded-2xl border border-border bg-surface/60 backdrop-blur p-6 hover:border-primary/40 transition shadow-card"
            >
              <div className="size-10 rounded-lg bg-primary/10 ring-1 ring-primary/30 flex items-center justify-center text-primary">
                <f.icon className="size-5" />
              </div>
              <h3 className="mt-4 font-display font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
