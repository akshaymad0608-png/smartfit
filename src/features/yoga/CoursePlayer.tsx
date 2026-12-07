import { Check, ChevronLeft, ChevronRight, Pause, Play, RotateCcw, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { YogaPose } from '@/components/illustrations/YogaPose';
import { yogaPoses } from '@/data/yogaPoses';
import { sessionMinutes, sessionSeconds, type CourseSession } from '@/data/yogaCourse';

const mmss = (total: number) => {
  const m = Math.floor(total / 60);
  const s = Math.max(0, total % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
};

interface Props {
  session: CourseSession;
  onClose: () => void;
  onComplete: (id: string) => void;
}

/**
 * Follow-along player: shows one pose at a time with a countdown, a breath cue
 * and next/previous controls. It plays no audio and needs no network, so it
 * works offline once the page is loaded.
 */
export function CoursePlayer({ session, onClose, onComplete }: Props) {
  const [index, setIndex] = useState(0);
  const [left, setLeft] = useState(session.steps[0].seconds);
  const [playing, setPlaying] = useState(false);
  const [done, setDone] = useState(false);
  const doneRef = useRef(false);

  const step = session.steps[index];
  const pose = useMemo(() => yogaPoses.find((p) => p.id === step.pose), [step.pose]);
  const total = sessionSeconds(session);
  const elapsedBefore = useMemo(
    () => session.steps.slice(0, index).reduce((n, st) => n + st.seconds, 0),
    [session.steps, index],
  );
  const elapsed = elapsedBefore + (step.seconds - left);

  const goTo = useCallback(
    (i: number) => {
      const next = Math.min(Math.max(i, 0), session.steps.length - 1);
      setIndex(next);
      setLeft(session.steps[next].seconds);
    },
    [session.steps],
  );

  const finish = useCallback(() => {
    setPlaying(false);
    setDone(true);
    if (!doneRef.current) {
      doneRef.current = true;
      onComplete(session.id);
    }
  }, [onComplete, session.id]);

  // One-second tick while playing; moves to the next pose at zero.
  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setLeft((l) => (l > 1 ? l - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [playing]);

  useEffect(() => {
    if (left !== 0 || !playing) return;
    if (index >= session.steps.length - 1) finish();
    else goTo(index + 1);
  }, [left, playing, index, session.steps.length, goTo, finish]);

  // Space toggles play/pause unless a control has focus.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || done) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'BUTTON' || tag === 'A' || tag === 'INPUT') return;
      e.preventDefault();
      setPlaying((p) => !p);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [done]);

  const restart = () => {
    doneRef.current = false;
    setDone(false);
    goTo(0);
    setPlaying(false);
  };

  return (
    <Card className="overflow-hidden p-0" aria-label={`${session.title} follow-along`}>
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {session.focus} · {sessionMinutes(session)} min
          </p>
          <h2 className="text-lg font-extrabold text-heading">{session.title}</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close the player"
          className="grid h-10 w-10 place-items-center rounded-full border border-line text-body hover:text-primary"
        >
          <X size={18} aria-hidden />
        </button>
      </div>

      {done ? (
        <div className="px-5 py-12 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-pale text-primary">
            <Check size={26} aria-hidden />
          </span>
          <h3 className="mt-4 text-2xl font-extrabold text-heading">Session complete</h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Sit for a moment before you stand up. We saved this session as done on this device.
          </p>
          {session.clip && (
            <div className="mx-auto mt-6 max-w-lg overflow-hidden rounded-2xl border border-line">
              <video
                src={session.clip.src}
                controls
                playsInline
                preload="none"
                className="aspect-video w-full bg-black"
                aria-label={session.clip.title}
              />
              <p className="p-3 text-sm font-semibold text-heading">{session.clip.title}</p>
            </div>
          )}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button variant="outline" onClick={restart} leftIcon={<RotateCcw size={16} />}>
              Do it again
            </Button>
            <Button onClick={onClose}>Back to the course</Button>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 p-5 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="overflow-hidden rounded-2xl bg-surface-muted">
              <YogaPose pose={step.pose} className="aspect-[8/5] w-full" />
            </div>
            <div
              className="mt-4 h-2 overflow-hidden rounded-full bg-surface-muted"
              role="progressbar"
              aria-label="Session progress"
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={elapsed}
            >
              <div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${(elapsed / total) * 100}%` }} />
            </div>
            <p className="mt-1 flex justify-between text-xs text-muted">
              <span>{mmss(elapsed)}</span>
              <span>{mmss(total)}</span>
            </p>
          </div>

          <div className="flex flex-col">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Pose {index + 1} of {session.steps.length}
              {pose ? ` · ${pose.sanskrit}` : ''}
            </p>
            <h3 className="mt-1 text-2xl font-extrabold text-heading">{pose?.name ?? step.pose}</h3>
            <p className="mt-1 text-5xl font-extrabold tabular-nums text-primary" aria-hidden>
              {mmss(left)}
            </p>
            <p className="sr-only" role="timer">
              {left} seconds left
            </p>
            <p className="mt-3 text-body" aria-live="polite">
              {step.cue}
            </p>
            {pose && (
              <p className="mt-3 text-xs text-muted">
                <strong className="text-heading">Take care:</strong> {pose.caution}
              </p>
            )}
            <div className="mt-auto flex items-center gap-2 pt-5">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                disabled={index === 0}
                aria-label="Previous pose"
                className="grid h-11 w-11 place-items-center rounded-full border border-line text-heading hover:text-primary disabled:opacity-40"
              >
                <ChevronLeft size={18} aria-hidden />
              </button>
              <Button
                onClick={() => setPlaying((p) => !p)}
                leftIcon={playing ? <Pause size={16} /> : <Play size={16} />}
                className="flex-1"
              >
                {playing ? 'Pause' : index === 0 && left === step.seconds ? 'Start' : 'Resume'}
              </Button>
              <button
                type="button"
                onClick={() => (index >= session.steps.length - 1 ? finish() : goTo(index + 1))}
                aria-label={index >= session.steps.length - 1 ? 'Finish the session' : 'Next pose'}
                className="grid h-11 w-11 place-items-center rounded-full border border-line text-heading hover:text-primary"
              >
                <ChevronRight size={18} aria-hidden />
              </button>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
