/* One illustration set: 64x64, single-weight hand-drawn line, soft gold wash. Colour follows `color`. */
(() => {
const A = {
  masks:'<path class="w" d="M8 12c8 4 17 4 25 0 1 16-3 28-12 30C12 40 7 28 8 12z"/><path d="M14 22q3-3 6 0M25 22q3-3 6 0M15 30q6 7 13 0"/><path d="M36 22c7 3 14 3 20 0 1 16-3 27-11 29-6-1-10-5-12-11M41 32q2 2 5 0M49 32q2 2 4 0M42 43q4-5 9 0"/>',
  spotlight:'<path class="w" d="M26 24L8 56h44L38 20z"/><path d="M22 14l14-8 9 15-14 8zM29 25L12 56M41 19l13 37M10 56h46"/>',
  ticket:'<path class="w" d="M7 20h50v8a5 5 0 000 10v8H7v-8a5 5 0 000-10z"/><path d="M41 22v4m0 5v4m0 5v4M22 27l3 5 6 1-4 4 1 6-6-3-5 3 1-6-4-4 6-1z"/>',
  ukulele:'<path class="w" d="M19 33c-7 2-12 8-10 14s8 11 15 9 6-7 9-10 9-3 9-10-8-10-13-7-5 3-10 4z"/><path d="M31 33L50 14M46 10l8 8 4-4-8-8zM20 43l5 5"/><circle cx="27" cy="39" r="4"/>',
  clapper:'<path class="w" d="M9 26h46v28H9z"/><path d="M9 26l-2-10 44-9 2 10zM17 14l8 8M29 11l8 8M41 9l8 8M16 38h30M16 46h20"/>',
  megaphone:'<path class="w" d="M10 27v12l10 1 26 12V12L20 26z"/><path d="M20 26v14M22 41l4 15h8l-4-12M52 24q5 8 0 17M57 19q9 13 0 28"/>',
  reel:'<circle class="w" cx="30" cy="30" r="23"/><circle cx="30" cy="30" r="4"/><circle cx="30" cy="17" r="6"/><circle cx="43" cy="30" r="6"/><circle cx="30" cy="43" r="6"/><circle cx="17" cy="30" r="6"/><path d="M30 53c10 3 18 2 27-2"/>',
  rosette:'<circle class="w" cx="32" cy="24" r="16"/><circle cx="32" cy="24" r="9"/><path d="M24 38l-8 19 8-3 4 7 6-20M40 38l8 19-8-3-4 7-4-20M32 19v10"/>',
  diary:'<path class="w" d="M15 8h35v48H15a5 5 0 01-5-5V13a5 5 0 015-5z"/><path d="M18 8v48M25 20h18M25 28h18M25 36h11M42 8v18l-4-4-4 4V8"/>',
  script:'<path class="w" d="M12 7h30l9 9v41H12z"/><path d="M42 7v9h9M19 23h23M19 31h23M19 39h14M57 29L37 52l-6 3 2-7 20-22z"/>',
  pin:'<path class="w" d="M32 6c-10 0-17 7-17 17 0 12 17 27 17 27s17-15 17-27c0-10-7-17-17-17z"/><circle cx="32" cy="23" r="6"/><path d="M14 56q18 7 36 0"/>',
  chart:'<path class="w" d="M13 41h8v13h-8zM28 32h8v22h-8zM43 21h8v33h-8z"/><path d="M7 7v48h51M13 29l14-9 8 4 17-15M43 8h10v10"/>',
  kurta:'<path class="w" d="M24 17l-13 9 5 10 6-3-4 25h28l-4-25 6 3 5-10-13-9q-8 6-16 0z"/><path d="M32 22v14M32 17v-4c6-1 5-9 0-9-3 0-4 2-4 3"/>',
  gift:'<path class="w" d="M11 27h42v29H11z"/><path d="M8 19h48v8H8zM32 19v37M32 19c-4-12-17-10-13-3 2 3 8 3 13 3zM32 19c4-12 17-10 13-3-2 3-8 3-13 3z"/>',
  laptop:'<path class="w" d="M13 13h38v29H13z"/><path d="M5 49h54l-6-7H11zM22 23l-5 5 5 5M42 23l5 5-5 5M35 20l-6 16"/>',
  clap:'<path class="w" d="M20 30l-6-9c-2-4 3-6 5-3l9 12-7-18c-1-4 4-5 5-2l8 18-2-15c0-4 5-4 6 0l5 24c2 12-5 20-14 20-8 0-12-5-19-17-2-4 2-6 5-3z"/><path d="M47 10l4-6M52 17l7-3M42 7V3"/>',
  rose:'<path class="w" d="M20 17c0 13 5 18 12 18s12-5 12-18l-7 6-5-12-5 12z"/><path d="M32 35v23M32 48c-8 1-13-3-14-8 8-1 12 2 14 8zM32 44c6 0 11-4 12-8-7-1-11 2-12 8z"/>',
  star:'<path class="s" d="M32 6l8 17 18 2-13 13 4 19-17-10-17 10 4-19L6 25l18-2z"/>',
  spark:'<path class="s" d="M32 8q3 21 24 24-21 3-24 24-3-21-24-24 21-3 24-24z"/>',
  tick:'<path d="M12 34l13 14 28-33"/>'
};
window.ART = (name, cls = "") => `<svg class="art-i ${cls}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${A[name] || A.spark}</svg>`;
})();
