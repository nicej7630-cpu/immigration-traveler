// Site settings. The folder path is "/" locally and "/immigration-traveler/" on GitHub Pages.
export const SITE_BASE: string = import.meta.env.BASE_URL;
// True for the free public build (no server). Sign-in and dashboard pages are paused in that build.
export const STATIC_SITE: boolean = import.meta.env.VITE_STATIC_SITE === "true";
