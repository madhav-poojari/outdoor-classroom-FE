// True when the visitor asked their system for less motion; animations are skipped then.
export const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
