import { Check, Clock, Play } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '@/components/layout/PageHero';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { PageTransition } from '@/components/motion/PageTransition';
import { Seo } from '@/seo/Seo';
import { breadcrumbSchema } from '@/seo/schema';
import { CoursePlayer } from '@/features/yoga/CoursePlayer';
import { courseMinutes, sessionMinutes, yogaCourse } from '@/data/yogaCourse';
import { yogaPoses } from '@/data/yogaPoses';

const KEY = 'fitsmart-yoga-course';

function readDone(): string[] {
  try {
    const v = JSON.parse(window.localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export default function YogaCourse() {
  const [done, setDone] = useState<string[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const playerRef = useRef<HTMLDivElement>(null);

  useEffect(() => setDone(readDone()), []);

  const markDone = useCallback((id: string) => {
    setDone((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        window.localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* storage blocked: the session still plays, it just is not remembered */
      }
      return next;
    });
  }, []);

  const open = (id: string) => {
    setOpenId(id);
    window.setTimeout(() => playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  const session = yogaCourse.find((s) => s.id === openId);

  return (
    <PageTransition>
      <Seo
        title="Free Yoga Course for Beginners: 6 Guided Sessions"
        description={`A free beginner yoga course: ${yogaCourse.length} follow-along sessions, ${courseMinutes()} minutes in total, with every pose explained. No sign-up, no equipment but a mat.`}
        path="/yoga-course"
        keywords={['yoga course for beginners', 'free yoga course', 'beginner yoga sequence', 'yoga at home', 'follow along yoga']}
        schema={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Yoga course', path: '/yoga-course' },
        ])}
      />

      <PageHero
        eyebrow="Yoga Foundations"
        title="A free yoga course, one session at a time"
        subtitle={`${yogaCourse.length} guided sessions, ${courseMinutes()} minutes in total. Each pose has a timer, a breath cue and a safety note. All you need is a mat.`}
        crumbs={[{ label: 'Yoga course' }]}
      />

      <Section>
        <div ref={playerRef} className="scroll-mt-24">
          {session ? (
            <CoursePlayer key={session.id} session={session} onClose={() => setOpenId(null)} onComplete={markDone} />
          ) : (
            <p className="rounded-2xl border border-line bg-card p-5 text-sm text-body">
              Pick a session below to start. Do them in order; the first four build up to the full Sunrise flow. Press
              Start, follow the figure and the cue, and use the arrows to repeat or skip a pose.
            </p>
          )}
        </div>

        <div className="mt-12">
          <SectionHeader
            eyebrow="The course"
            title="Six sessions, easiest first"
            subtitle="Aim for three a week. Your finished sessions are remembered on this device only."
            align="left"
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {yogaCourse.map((s, i) => {
              const finished = done.includes(s.id);
              return (
                <Reveal key={s.id}>
                  <Card className="flex h-full flex-col p-5">
                    <div className="flex h-full flex-col">
                      <p className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-primary">
                        <span>Session {i + 1}</span>
                        {finished && (
                          <span className="inline-flex items-center gap-1 text-secondary">
                            <Check size={14} aria-hidden /> Done
                          </span>
                        )}
                      </p>
                      <h3 className="mt-1 text-xl font-bold text-heading">{s.title}</h3>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                        <Clock size={14} aria-hidden /> {sessionMinutes(s)} min · {s.focus}
                      </p>
                      <p className="mt-3 text-sm text-body">{s.summary}</p>
                      <p className="mt-3 text-xs text-muted">
                        {s.steps.length} poses{s.clip ? ' · ends with a short video' : ''}
                      </p>
                      <Button
                        className="mt-auto self-start"
                        variant={finished ? 'outline' : 'primary'}
                        size="sm"
                        onClick={() => open(s.id)}
                        leftIcon={<Play size={14} />}
                      >
                        {finished ? 'Do it again' : 'Start session'}
                      </Button>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      <Section muted>
        <SectionHeader
          eyebrow="Before you begin"
          title="Practise safely"
          align="left"
          subtitle="This is general beginner guidance, not medical advice."
        />
        <ul className="mt-6 max-w-3xl space-y-3 text-body">
          <li>Move only as far as feels comfortable. Pain is a signal to ease off or skip the pose.</li>
          <li>Bend your knees in folds and downward dog if your back or hamstrings feel tight.</li>
          <li>Use a folded blanket under your knees or hips, and a block or cushion to make poses easier.</li>
          <li>
            If you are pregnant, injured or managing a health condition, ask your doctor which poses suit you before
            you start.
          </li>
        </ul>
        <p className="mt-8 text-sm text-body">
          Want every pose written out step by step? Read the {yogaPoses.length} pose guides on the{' '}
          <Link to="/workouts/sunrise-vinyasa-flow" className="font-semibold text-primary hover:underline">
            Sunrise Vinyasa Flow
          </Link>{' '}
          page, or browse all{' '}
          <Link to="/workouts" className="font-semibold text-primary hover:underline">
            workouts
          </Link>
          .
        </p>
      </Section>
    </PageTransition>
  );
}
