export interface Exercise {
  name: string;
  video: string;
  /** Honest caption when the clip shows a variation of the named exercise. */
  note?: string;
}

export interface MuscleGroup {
  key: string;
  label: string;
  /** Primary demo clip — used as the picker card's poster/thumbnail video. */
  video: string;
  image: string;
  /** Every named exercise available for this muscle, primary included. */
  exercises: Exercise[];
}

/**
 * Shared by the standalone Exercises page and the Gym Workout section on
 * /workouts, so both stay in sync from one source instead of two copies
 * drifting apart. Video/image sourced from Mixkit (Stock Video Free
 * License) and Pexels (Pexels License) — both free for commercial use, no
 * attribution required. Each was verified against its own page metadata
 * before downloading, so the clip/photo showing is the exercise it's
 * labelled as, not just a plausible filename.
 *
 * Exercise counts genuinely vary (1 for calves, up to 4 elsewhere) because
 * that's how many distinct, correctly-labelled real clips could actually
 * be found and verified. Clip names were re-checked against the footage itself:
 * the old "Squats with Dumbbells" and "Lunges with Dumbbells" clips both showed a
 * dumbbell shoulder press, so one is now filed under Shoulders as such and the
 * other was dropped; "Squats" is a goblet squat; "Crunches" is a seated leg raise. Calves stays at 1 despite an extensive search
 * (Mixkit, Pexels and Pixabay, under "calf raise", "seated calf raise",
 * "jump rope" and more) — one promising "jump rope" clip turned out, once
 * actually inspected frame by frame, to show a man standing by a punching
 * bag, not jumping rope, so it was rejected rather than used under a
 * label it doesn't match. Padding the list out with a wrong or duplicate
 * clip would be worse than an honest shorter one.
 */
/**
 * Poster frame for a demo clip: public/images/posters/<same path>.jpg, cut from
 * the clip itself so the still always matches the video that plays.
 */
export const posterFor = (video: string) =>
  video.replace('/videos/', '/images/posters/').replace(/\.mp4$/, '.jpg');

/**
 * Clips filmed in portrait. In a 16:9 card they must be letterboxed
 * (object-contain), not cropped, or the lifter's head and feet are cut off.
 */
const PORTRAIT_CLIPS = new Set([
  '/videos/exercises/triceps-dips.mp4',
  '/videos/exercises/hamstrings-leg-curl.mp4',
  '/videos/muscles/triceps.mp4',
  '/videos/muscles/calves.mp4',
]);
export const videoFitClass = (video: string) =>
  PORTRAIT_CLIPS.has(video) ? 'bg-black object-contain' : 'bg-surface-muted object-cover';

export const muscleGroups: MuscleGroup[] = [
  {
    key: 'chest',
    label: 'Chest',
    video: '/videos/muscles/chest.mp4',
    image: '/images/muscles/chest.jpg',
    exercises: [
      { name: 'Chest Press Machine', video: '/videos/muscles/chest.mp4' },
      { name: 'Bench Press', video: '/videos/exercises/chest-bench-press.mp4' },
      { name: 'Cable Fly', video: '/videos/exercises/chest-cable-fly.mp4' },
      { name: 'Push-ups', video: '/videos/exercises/chest-pushups.mp4' },
    ],
  },
  {
    key: 'back',
    label: 'Back',
    video: '/videos/muscles/back.mp4',
    image: '/images/muscles/back.jpg',
    exercises: [
      { name: 'Pull-ups', video: '/videos/muscles/back.mp4' },
      { name: 'Lat Pulldown', video: '/videos/exercises/back-lat-pulldown.mp4' },
      { name: 'Seated Cable Row', video: '/videos/exercises/back-rowing-machine.mp4' },
    ],
  },
  {
    key: 'shoulders',
    label: 'Shoulders',
    video: '/videos/muscles/shoulders.mp4',
    image: '/images/muscles/shoulders.jpg',
    exercises: [
      { name: 'Shoulder Press Machine', video: '/videos/muscles/shoulders.mp4' },
      { name: 'Dumbbell Shoulder Press', video: '/videos/exercises/shoulders-dumbbell-press.mp4' },
      { name: 'Standing Dumbbell Press', video: '/videos/exercises/shoulders-standing-dumbbell-press.mp4' },
    ],
  },
  {
    key: 'biceps',
    label: 'Biceps',
    video: '/videos/muscles/biceps.mp4',
    image: '/images/muscles/biceps.jpg',
    exercises: [
      { name: 'Barbell Curl', video: '/videos/muscles/biceps.mp4' },
      { name: 'Cable Bicep Curl', video: '/videos/exercises/biceps-cable-curl.mp4' },
      { name: 'Dumbbell Bicep Curl', video: '/videos/exercises/biceps-dumbbell-curl.mp4' },
    ],
  },
  {
    key: 'triceps',
    label: 'Triceps',
    video: '/videos/muscles/triceps.mp4',
    image: '/images/muscles/triceps.jpg',
    exercises: [
      { name: 'Cable Tricep Extension', video: '/videos/muscles/triceps.mp4' },
      { name: 'Tricep Dips', video: '/videos/exercises/triceps-dips.mp4' },
    ],
  },
  {
    key: 'abs',
    label: 'Abs',
    video: '/videos/muscles/abs.mp4',
    image: '/images/muscles/abs.jpg',
    exercises: [
      { name: 'Seated Dumbbell Twist', video: '/videos/muscles/abs.mp4' },
      { name: 'Seated Leg Raises', video: '/videos/exercises/abs-crunches.mp4' },
      {
        name: 'Plank',
        video: '/videos/exercises/abs-plank.mp4',
        note: 'This clip shows plank up-downs (moving between forearm and hand plank). The cues below describe the standard static plank.',
      },
    ],
  },
  {
    key: 'quads',
    label: 'Quads',
    video: '/videos/muscles/quads.mp4',
    image: '/images/muscles/quads.jpg',
    exercises: [
      { name: 'Leg Press', video: '/videos/muscles/quads.mp4' },
      { name: 'Goblet Squat', video: '/videos/exercises/quads-squats.mp4' },
      { name: 'Leg Extension', video: '/videos/exercises/quads-leg-extension.mp4' },
    ],
  },
  {
    key: 'hamstrings',
    label: 'Hamstrings',
    video: '/videos/muscles/hamstrings.mp4',
    image: '/images/muscles/hamstrings.jpg',
    exercises: [
      { name: 'Deadlift', video: '/videos/muscles/hamstrings.mp4' },
      { name: 'Leg Curl Machine', video: '/videos/exercises/hamstrings-leg-curl.mp4' },
    ],
  },
  {
    key: 'glutes',
    label: 'Glutes',
    video: '/videos/exercises/glutes-lunges-alt.mp4',
    image: '/images/muscles/glutes.jpg',
    exercises: [
      {
        name: 'Lunges',
        video: '/videos/exercises/glutes-lunges-alt.mp4',
        note: 'This clip shows a twisting lunge flowing into a leg lift, a mobility warm-up. The cues below describe a standard lunge.',
      },
      { name: 'Donkey Kicks', video: '/videos/exercises/glutes-donkey-kicks.mp4' },
    ],
  },
  {
    key: 'calves',
    label: 'Calves',
    video: '/videos/muscles/calves.mp4',
    image: '/images/muscles/calves.jpg',
    exercises: [{ name: 'Calf Raises', video: '/videos/muscles/calves.mp4' }],
  },
];
