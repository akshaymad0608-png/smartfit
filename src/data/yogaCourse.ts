/**
 * Yoga Foundations: a six-session beginner course built only from the nine
 * poses already written up in yogaPoses.ts, so every cue, breath note and
 * caution on the course page comes from one place. Each step names a pose,
 * how long to stay (seconds) and a short breath cue. Session lengths are
 * summed from the steps rather than typed, so the minutes shown can never
 * drift from what the player runs. General beginner guidance, not medical
 * advice.
 */

export interface CourseStep {
  /** id from yogaPoses.ts / YogaPose.tsx */
  pose: string;
  seconds: number;
  /** One line shown under the figure while the timer runs. */
  cue: string;
}

export interface CourseSession {
  id: string;
  title: string;
  focus: string;
  summary: string;
  steps: CourseStep[];
  /** Real clip shown after the session, when one exists. */
  clip?: { src: string; title: string };
}

const s = (pose: string, seconds: number, cue: string): CourseStep => ({ pose, seconds, cue });

export const yogaCourse: CourseSession[] = [
  {
    id: 'settle-and-breathe',
    title: 'Settle and breathe',
    focus: 'Breath and posture',
    summary: 'Learn the slow belly breath, stand tall, fold forward and rest. The easiest session; start here.',
    steps: [
      s('easy', 150, 'Sit tall and breathe slowly through your nose. Let your belly rise on the inhale.'),
      s('mountain', 60, 'Stand with feet hip-width apart, shoulders soft, weight even on both feet.'),
      s('fold', 60, 'Hinge from the hips and let your head hang. Bend your knees as much as you need.'),
      s('mountain', 45, 'Roll up slowly, one vertebra at a time, and stand tall again.'),
      s('child', 90, 'Sit back towards your heels, forehead down, and breathe into your back ribs.'),
      s('easy', 75, 'Sit again, eyes closed, and follow five slow breaths.'),
    ],
  },
  {
    id: 'wake-the-spine',
    title: 'Wake the spine',
    focus: 'Spine mobility',
    summary: 'Cat and cow with the breath, then a gentle downward dog to loosen the back and shoulders.',
    steps: [
      s('child', 60, 'Settle in. Slow breaths, let your back widen as you inhale.'),
      s('cat', 60, 'Exhale: press the floor away and round your spine up.'),
      s('cow', 60, 'Inhale: let the belly drop and lift your chest forward.'),
      s('cat', 60, 'Exhale into Cat again. Keep the movement smooth, not forced.'),
      s('cow', 60, 'Inhale into Cow. Keep your neck long.'),
      s('downdog', 45, 'Tuck your toes and lift your hips. Bend your knees if your back rounds.'),
      s('child', 60, 'Come down and rest. Breathe slowly.'),
      s('mountain', 60, 'Stand up and notice how your back feels.'),
      s('fold', 60, 'Fold forward with soft knees and let your arms hang.'),
      s('easy', 75, 'Sit and finish with slow breathing.'),
    ],
  },
  {
    id: 'stand-and-fold',
    title: 'Stand and fold',
    focus: 'Legs and hamstrings',
    summary: 'Standing and folding poses linked to plank and downward dog. Builds the base for the longer flows.',
    steps: [
      s('mountain', 60, 'Feet hip-width, arms by your sides. Breathe slowly.'),
      s('fold', 60, 'Fold forward from the hips. Keep your knees soft.'),
      s('mountain', 45, 'Rise slowly and reset.'),
      s('fold', 60, 'Fold again and let your head and neck relax.'),
      s('plank', 30, 'Step back to plank. Shoulders over wrists, body in one line. Drop your knees if needed.'),
      s('downdog', 45, 'Lift your hips back and up. Press the floor away.'),
      s('child', 60, 'Rest and breathe.'),
      s('mountain', 60, 'Come back to standing.'),
      s('fold', 60, 'Fold forward once more.'),
      s('plank', 30, 'Plank again, steady and strong, breathing evenly.'),
      s('downdog', 45, 'Back to downward dog. Bend your knees if your hamstrings feel tight.'),
      s('child', 45, 'Rest in child’s pose.'),
    ],
  },
  {
    id: 'strength-and-support',
    title: 'Strength and support',
    focus: 'Core, shoulders and back',
    summary: 'Short plank and cobra rounds balanced by rest. Builds the strength for the full flow.',
    steps: [
      s('child', 60, 'Start resting. Slow, even breaths.'),
      s('cat', 60, 'Exhale into Cat to warm the spine.'),
      s('cow', 60, 'Inhale into Cow.'),
      s('plank', 30, 'Plank with your knees down if you like. Keep your belly gently drawn in.'),
      s('cobra', 30, 'Lower and lift your chest. Keep your elbows bent and shoulders away from your ears.'),
      s('child', 45, 'Rest back into child’s pose.'),
      s('plank', 30, 'Plank again. Breathe steadily.'),
      s('cobra', 30, 'Cobra: lift only as far as feels comfortable for your lower back.'),
      s('downdog', 45, 'Press back into downward dog.'),
      s('child', 60, 'Rest.'),
      s('plank', 30, 'Last plank. Hold your line.'),
      s('cobra', 30, 'Last cobra, lifting gently.'),
      s('downdog', 45, 'Downward dog to lengthen the back.'),
      s('fold', 60, 'Walk to the front of the mat and fold.'),
      s('mountain', 60, 'Stand tall and feel the effort settle.'),
      s('easy', 45, 'Sit and breathe slowly to finish.'),
    ],
  },
  {
    id: 'sunrise-flow',
    title: 'Sunrise flow',
    focus: 'Full flow',
    summary: 'The full Sunrise Vinyasa sequence, linking all nine poses with the breath. Do this after the first four.',
    steps: [
      s('easy', 60, 'Sit and set a slow breath before you begin.'),
      s('child', 60, 'Fold forward and let your back widen.'),
      s('cat', 60, 'Exhale into Cat.'),
      s('cow', 60, 'Inhale into Cow.'),
      s('downdog', 45, 'Tuck your toes and lift into downward dog.'),
      s('plank', 30, 'Shift forward to plank.'),
      s('cobra', 30, 'Lower and lift into cobra.'),
      s('downdog', 45, 'Press back to downward dog.'),
      s('fold', 45, 'Walk to the front of your mat and fold.'),
      s('mountain', 45, 'Rise to mountain and breathe.'),
      s('fold', 45, 'Fold forward again with soft knees.'),
      s('plank', 30, 'Plank. Keep your core engaged.'),
      s('cobra', 30, 'Cobra, lifting only as far as it feels right.'),
      s('downdog', 45, 'Downward dog.'),
      s('child', 60, 'Come down and rest.'),
      s('plank', 30, 'Plank once more.'),
      s('cobra', 30, 'Cobra again.'),
      s('downdog', 45, 'Downward dog. Bend your knees if you need to.'),
      s('fold', 45, 'Walk forward and fold.'),
      s('mountain', 60, 'Stand tall and take three slow breaths.'),
      s('easy', 60, 'Sit and close with calm breathing.'),
    ],
  },
  {
    id: 'calm-close',
    title: 'Calm close',
    focus: 'Stretch and meditation',
    summary: 'A slow session for the end of a day: gentle stretches, then a five-minute seated meditation.',
    clip: { src: '/videos/yoga.mp4', title: 'Seated breathing and meditation' },
    steps: [
      s('child', 90, 'Fold forward and let everything soften.'),
      s('cat', 45, 'Exhale into Cat, slowly.'),
      s('cow', 45, 'Inhale into Cow, slowly.'),
      s('fold', 60, 'Stand and fold forward. Let your arms hang.'),
      s('mountain', 45, 'Rise slowly and stand tall.'),
      s('easy', 315, 'Sit comfortably, close your eyes and follow the breath. When your mind wanders, return to it.'),
    ],
  },
];

export const sessionSeconds = (session: CourseSession) =>
  session.steps.reduce((sum, st) => sum + st.seconds, 0);

export const sessionMinutes = (session: CourseSession) => Math.round(sessionSeconds(session) / 60);

export const courseMinutes = () => yogaCourse.reduce((sum, ses) => sum + sessionMinutes(ses), 0);
