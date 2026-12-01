// Click-through prototypes shown in a project's workspace canvas.
// Each step is one exported screen from Figma (public/img/<slug>/...).
export interface Step {
  label: string;
  title: string;
  text: string;
  img: string;
  alt: string;
}

export const prototypes: Record<string, { caption: string; steps: Step[] }> = {
  'smart-home': {
    caption: 'Creating a scene, in three taps',
    steps: [
      {
        label: 'Suggested',
        title: 'Start from a template',
        text: 'Ready-made scenes like Morning routine or Goodnight let people start quickly instead of building from scratch.',
        img: '/img/smart-home/scene-1-suggested.png',
        alt: 'Create new scene screen listing suggested scenes: Morning routine, Arriving home, Goodnight, and a Custom option.',
      },
      {
        label: 'Trigger',
        title: 'Pick what starts it',
        text: 'A short menu of triggers (schedule, location, device state, manual) with an example under each, so nobody has to guess.',
        img: '/img/smart-home/scene-2-trigger.png',
        alt: 'Add trigger sheet with Schedule, Change of location, Device state change and Manual trigger options.',
      },
      {
        label: 'Action',
        title: 'Decide what happens',
        text: 'Actions read like simple logic: when this happens, do that. Devices, other scenes, delays and notifications all live here.',
        img: '/img/smart-home/scene-3-action.png',
        alt: 'Add action sheet with Device, Activate a scene, Set delay and Send notification options.',
      },
    ],
  },
};
