import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { HeroPhones } from '@/features/home/HeroPhones';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary-200/40 blur-3xl dark:bg-primary-600/20" aria-hidden />
      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-secondary-100/60 blur-3xl dark:bg-secondary-500/15" aria-hidden />

      <Container className="relative py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 flex items-center gap-3"
            >
              <div>
                <p className="text-xs text-muted">100% free, no sign-up needed</p>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="text-hero font-extrabold text-heading"
            >
              Smarter fitness.
              <br />
              <span className="text-gradient">Better health.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-6 max-w-xl text-body-lg text-body"
            >
              Guided workouts, science-backed nutrition, precise health calculators and an AI coach —
              everything you need to train smarter and feel better, in one clean platform.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Button as="link" to="/programs" size="lg" rightIcon={<ArrowRight size={18} />}>
                Start your journey
              </Button>
              <Button as="link" to="/ai-coach" size="lg" variant="outline" leftIcon={<Play size={16} />}>
                Try the AI Coach
              </Button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 text-sm text-muted"
            >
              100% free · No sign-up · Start with no equipment
            </motion.p>
          </div>

          <HeroPhones />
        </div>
      </Container>
    </section>
  );
}
