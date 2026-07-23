import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section id="contato" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[2rem] border border-primary/30 p-12 md:p-20 text-center shadow-elegant"
        >
          <div className="absolute inset-0 bg-gradient-surface" />
          <div className="absolute inset-0 grid-pattern opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 size-[500px] rounded-full bg-primary/20 blur-[120px] animate-glow" />

          <div className="relative">
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
              Seu negócio está preparado para <br className="hidden md:block" />
              <span className="text-gradient">crescer com inteligência artificial?</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Agende uma reunião estratégica gratuita e descubra como a Verus pode transformar
              o seu próximo trimestre.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 justify-center">
              <a
                href="https://wa.me/5531994050063"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-4 font-medium hover:shadow-glow transition-all"
              >
                Agendar Reunião
                <ArrowRight className="size-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="mailto:assessoriaveruss@gmail.com?subject=Contato%20via%20site&body=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20conversa%20sobre%20solu%C3%A7%C3%B5es%20de%20IA%20para%20o%20meu%20neg%C3%B3cio."
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/50 backdrop-blur px-8 py-4 font-medium hover:bg-surface transition"
              >
                Enviar e-mail
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
