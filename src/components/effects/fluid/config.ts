/** Smoke settings, meant to be tuned by eye. */
export const SIM_RESOLUTION = 128; // velocity grid, shorter side
export const DYE_RESOLUTION = 1024; // color grid, shorter side; higher = sharper edges
// lighter grids for touch screens (tablets; phones get no smoke)
export const TOUCH_SIM_RESOLUTION = 96;
export const TOUCH_DYE_RESOLUTION = 512;
export const VELOCITY_DISSIPATION = 2.0;
export const DENSITY_DISSIPATION = 1.0; // higher = trails fade sooner
export const CURL_STRENGTH = 3;
export const PRESSURE_DECAY = 0.8;
export const PRESSURE_ITERATIONS = 20;

export const SPLAT_RADIUS = 0.0022; // 0.22%
export const SPLAT_FORCE = 6000;
export const SPLAT_DENSITY = 0.3; // color added by one splat
export const MAX_SPLATS_PER_MOVE = 12;

export const MAX_DENSITY = 1.5; // stops a resting pointer from building up a lasting spot
export const DENSITY_GAIN = 1.8; // how quickly thin smoke turns opaque
export const MAX_ALPHA = 0.75; // strongest smoke on white
export const RELIEF = 0.14; // surface lighting; lower = glossier, stronger edges

export const IDLE_MS = 6000; // stop the loop after this long without input
export const STROKE_GAP_MS = 150; // a pause this long starts a new color
export const COLOR_CHANGE_MS = 280; // the color also shifts along a stroke
export const MAX_DEVICE_PIXEL_RATIO = 2;
