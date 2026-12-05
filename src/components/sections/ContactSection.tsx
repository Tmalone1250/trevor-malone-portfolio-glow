import { motion } from 'framer-motion';
import { AnimatedGroup } from '@/components/ui/animated-group';
import { TextEffect } from '@/components/ui/text-effect';
import { Button } from '@/components/ui/button';
export function ContactSection() {
  return <section id="contact" className="py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <TextEffect per="word" as="h2" className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8" preset="blur">
            Let's Work Together
          </TextEffect>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to bring your ideas to life? I'd love to hear about your project and discuss how we can collaborate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <AnimatedGroup preset="blur-slide">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Get In Touch</h3>
              <div className="space-y-6">
                <motion.div className="flex items-center gap-4 p-4 rounded-lg border bg-background" whileHover={{
                scale: 1.02
              }} transition={{
                type: "spring",
                stiffness: 300,
                damping: 20
              }}>
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold">@</span>
                  </div>
                  <div>
                    <div className="font-medium">Email</div>
                    <a href="mailto:malonetrevor12@gmail.com" className="text-muted-foreground hover:text-primary">malonetrevor12@gmail.com</a>
                  </div>
                </motion.div>

                <motion.div className="flex items-center gap-4 p-4 rounded-lg border bg-background" whileHover={{
                scale: 1.02
              }} transition={{
                type: "spring",
                stiffness: 300,
                damping: 20
              }}>
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold">in</span>
                  </div>
                  <div>
                    <div className="font-medium">LinkedIn</div>
                    <a href="https://www.linkedin.com/in/trevor-malone-dev/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">linkedin.com/in/trevor-malone-dev</a>
                  </div>
                </motion.div>

                <motion.div className="flex items-center gap-4 p-4 rounded-lg border bg-background" whileHover={{
                scale: 1.02
              }} transition={{
                type: "spring",
                stiffness: 300,
                damping: 20
              }}>
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold">📍</span>
                  </div>
                  <div>
                    <div className="font-medium">Location</div>
                    <div className="text-muted-foreground">Austin, Tx., USA</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </AnimatedGroup>

          <AnimatedGroup preset="blur-slide">
            <div className="bg-background rounded-2xl border p-8">
              <h3 className="text-2xl font-semibold mb-6">Connect</h3>
              <p className="text-muted-foreground mb-6">
                The fastest way to reach me is by email or LinkedIn. I'll respond as soon as I can.
              </p>
              <div className="space-y-4">
                <Button size="lg" className="w-full" asChild>
                  <a href="mailto:malonetrevor12@gmail.com">Email Me</a>
                </Button>
                <Button size="lg" variant="outline" className="w-full" asChild>
                  <a href="https://www.linkedin.com/in/trevor-malone-dev/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </Button>
                <Button size="lg" variant="outline" className="w-full" asChild>
                  <a href="https://github.com/Tmalone1250" target="_blank" rel="noopener noreferrer">GitHub</a>
                </Button>
              </div>
            </div>
          </AnimatedGroup>
        </div>
      </div>
    </section>;
}