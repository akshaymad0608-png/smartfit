import { motion } from 'framer-motion';
import { ChevronLeft, Flame, Clock, BarChart3, Play, Pause, Heart, Music } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { workouts } from '@/data/workouts';

/** Ring gauge in the forest green of the brand. */
function Ring({ pct, size = 78, stroke = 8, children }: { pct: number; size?: number; stroke?: number; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-line)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--color-primary-600)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct / 100)}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-xs font-bold text-heading">{children}</div>
    </div>
  );
}

/** Rounded handset frame; screens sit inside with the sage wash behind them. */
function Phone({ className = '', children, label }: { className?: string; children: ReactNode; label: string }) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`w-[11.5rem] shrink-0 rounded-[2.1rem] border border-line bg-card p-3 shadow-card ${className}`}
    >
      <div className="mb-2 flex items-center justify-between px-1 text-[10px] font-semibold text-heading" aria-hidden>
        <span>9:41</span>
        <span className="h-1.5 w-8 rounded-full bg-heading/80" />
      </div>
      {children}
    </div>
  );
}

const list = workouts.slice(0, 4);
const lead = workouts[0];

/**
 * Three-screen app preview for the home hero. Workout names, durations and
 * links come from the site's own data; the "Your summary" numbers are a sample
 * day and are labelled that way so nothing reads as a real user's result.
 */
export function HeroPhones() {
  return (
    <div className="relative mx-auto flex max-w-[40rem] items-center justify-center gap-3 py-6 sm:gap-4 lg:justify-end">
      <div className="absolute inset-x-4 inset-y-2 -z-10 rounded-[2.5rem] bg-gradient-to-br from-pale via-surface-muted to-cream opacity-90" />

      {/* Screen 1: active workout. Hidden on small screens to keep the hero light. */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="hidden sm:block"
      >
        <Phone label="Workout screen preview" className="-rotate-2">
          <div className="flex items-center justify-between px-1">
            <ChevronLeft size={16} className="text-heading" aria-hidden />
            <span className="grid h-7 w-7 place-items-center rounded-full bg-surface-muted text-heading">
              <Pause size={12} aria-hidden />
            </span>
          </div>
          <p className="mt-2 px-1 text-lg font-extrabold leading-tight text-heading">Your workout</p>
          <p className="px-1 text-[10px] text-muted">Stay healthy, stay strong</p>
          <div className="mt-3 flex items-start justify-between px-1">
            <div className="space-y-2 pt-1">
              {[BarChart3, Heart, Music].map((Icon, i) => (
                <span key={i} className="grid h-8 w-8 place-items-center rounded-xl bg-surface-muted text-primary">
                  <Icon size={14} aria-hidden />
                </span>
              ))}
            </div>
            <div className="text-right">
              <p className="text-[10px] text-muted">Burned</p>
              <p className="text-sm font-bold text-heading">{lead.calories} kcal</p>
            </div>
          </div>
          <div className="mt-3 rounded-2xl bg-pale p-3 dark:bg-pale">
            <p className="text-[11px] font-bold text-heading">{lead.name}</p>
            <p className="mt-0.5 flex items-center gap-1 text-[10px] text-muted">
              <Clock size={10} aria-hidden /> {lead.durationMin} min · {lead.difficulty}
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-card">
              <div className="h-full w-1/3 rounded-full bg-primary" />
            </div>
            <div className="mt-2 flex items-end justify-between">
              <div>
                <p className="text-[9px] uppercase text-muted">Elapsed</p>
                <p className="text-sm font-bold text-heading">4:30</p>
              </div>
              <div>
                <p className="text-[9px] uppercase text-muted">Sets</p>
                <p className="text-sm font-bold text-heading">2/5</p>
              </div>
            </div>
          </div>
        </Phone>
      </motion.div>

      {/* Screen 2: summary (centre, raised) */}
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="z-10 sm:-mt-6">
        <Phone label="Daily summary preview">
          <div className="flex items-center justify-between px-1">
            <div>
              <p className="text-[9px] uppercase text-muted">Sample day</p>
              <p className="text-lg font-extrabold leading-tight text-heading">Your summary</p>
            </div>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-pale text-primary">
              <Flame size={14} aria-hidden />
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-2xl bg-surface-muted p-3">
            <div>
              <p className="text-[10px] font-semibold text-primary">Great move!</p>
              <p className="text-2xl font-extrabold leading-none text-heading">
                660<span className="ml-1 text-[10px] font-semibold text-muted">/750 cal</span>
              </p>
            </div>
            <Ring pct={75} size={56} stroke={6}>
              75%
            </Ring>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1 px-1 text-center">
            {[
              { Icon: Flame, v: '328', l: 'kcal', c: 'text-accent' },
              { Icon: Clock, v: '16', l: 'min', c: 'text-primary' },
              { Icon: BarChart3, v: '2/5', l: 'sets', c: 'text-secondary' },
            ].map(({ Icon, v, l, c }) => (
              <div key={l}>
                <Icon size={13} className={`mx-auto ${c}`} aria-hidden />
                <p className="text-xs font-bold text-heading">{v}</p>
                <p className="text-[9px] text-muted">{l}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-2xl bg-pale p-3">
            <p className="text-[11px] font-bold leading-snug text-heading">How to mix up your routine for better results</p>
            <Link
              to="/blog"
              aria-label="Read the FitSmart articles"
              className="mt-2 grid h-7 w-7 place-items-center rounded-full bg-primary-700 text-white"
            >
              <Play size={11} aria-hidden />
            </Link>
          </div>
        </Phone>
      </motion.div>

      {/* Screen 3: workout list with real links */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="hidden md:block"
      >
        <Phone label="Workout list preview" className="rotate-2">
          <div className="flex items-center gap-2 px-1">
            <ChevronLeft size={16} className="text-heading" aria-hidden />
            <p className="text-xs font-extrabold text-heading">Pick a workout</p>
          </div>
          <ul className="mt-2 space-y-2">
            {list.map((w) => (
              <li key={w.id} className="rounded-2xl bg-surface-muted p-2.5">
                <p className="truncate text-[11px] font-bold text-heading">{w.name}</p>
                <p className="text-[10px] text-muted">{w.durationMin} minutes</p>
                <Link
                  to={`/workouts/${w.slug}`}
                  className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-primary-700 px-2.5 py-1 text-[10px] font-semibold text-white"
                >
                  <Play size={9} aria-hidden /> Start
                </Link>
              </li>
            ))}
          </ul>
        </Phone>
      </motion.div>
    </div>
  );
}
