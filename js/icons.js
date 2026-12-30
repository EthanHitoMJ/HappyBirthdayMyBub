const ICON_PATHS = {
  ribbonBow: `
    <path d="M12 11.2c-2.6-3.9-7-4.8-7.8-2.1-.6 2.1 2.2 3.8 7.8 2.1Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M12 11.2c2.6-3.9 7-4.8 7.8-2.1.6 2.1-2.2 3.8-7.8 2.1Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="12" cy="11.4" r="2.1" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="1.8"/>
    <path d="M10.4 13.1 7.6 19.5M13.6 13.1l2.8 6.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  `,
  envelopeHeart: `
    <rect x="3" y="5.5" width="18" height="13" rx="3" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.8"/>
    <path d="M4.2 7.2 12 13l7.8-5.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12 15.6c-1.5-1.1-2.5-2-2.5-3.1a1.4 1.4 0 0 1 2.5-.8 1.4 1.4 0 0 1 2.5.8c0 1.1-1 2-2.5 3.1Z" fill="currentColor" fill-opacity="0.4" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
  `,
  candleFlame: `
    <path d="M12 3.2c1.7 2.1 2.5 3.6 2.5 4.9a2.5 2.5 0 1 1-5 0c0-1.3.8-2.8 2.5-4.9Z" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
    <rect x="9.2" y="12.2" width="5.6" height="8.6" rx="1.6" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.8"/>
    <path d="M9.4 15.8h5.2M7 20.8h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  `,
  fireworkStar: `
    <circle cx="12" cy="12" r="2.2" fill="currentColor" fill-opacity="0.36" stroke="currentColor" stroke-width="1.7"/>
    <path d="M12 3.2v3.6M12 17.2v3.6M3.2 12h3.6M17.2 12h3.6M5.8 5.8l2.5 2.5M15.7 15.7l2.5 2.5M18.2 5.8l-2.5 2.5M8.3 15.7l-2.5 2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  `,
  musicNote: `
    <path d="M9.5 16.8V6.4l9-1.9v10.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M9.5 9.8l9-1.9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="7.2" cy="17.2" r="2.4" fill="currentColor" fill-opacity="0.26" stroke="currentColor" stroke-width="1.8"/>
    <circle cx="16.2" cy="15.4" r="2.4" fill="currentColor" fill-opacity="0.26" stroke="currentColor" stroke-width="1.8"/>
  `,
  musicOff: `
    <path d="M9.5 12.6V6.4l9-1.9v7.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="7.2" cy="17.2" r="2.3" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.8"/>
    <circle cx="16.2" cy="15.4" r="2.3" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.8"/>
    <path d="M4.2 4.2 19.8 19.8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
  `,
  moonNight: `
    <path d="M18.6 14.7A7.2 7.2 0 0 1 9.3 5.4a7.4 7.4 0 1 0 9.3 9.3Z" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M16.5 4.8v2.8M15.1 6.2h2.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  `,
  sunTwilight: `
    <circle cx="12" cy="12" r="4" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-width="1.8"/>
    <path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6 18 18M18 6l-1.4 1.4M7.4 16.6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  `,
  hugHeart: `
    <path d="M12 19.4s-6.8-4.1-6.8-8.8a3.8 3.8 0 0 1 6.8-2.3 3.8 3.8 0 0 1 6.8 2.3c0 4.7-6.8 8.8-6.8 8.8Z" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M12 14.9s-2.9-1.8-2.9-3.9a1.7 1.7 0 0 1 2.9-1.1 1.7 1.7 0 0 1 2.9 1.1c0 2.1-2.9 3.9-2.9 3.9Z" fill="currentColor" fill-opacity="0.4"/>
  `,
  replayFlame: `
    <path d="M5.4 10.2A7 7 0 1 1 6.8 17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M4.5 6.8v3.9h3.9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12 8.7c1.2 1.5 1.8 2.5 1.8 3.5a1.8 1.8 0 1 1-3.6 0c0-1 .6-2 1.8-3.5Z" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  `,
  rotateLeft: `
    <path d="M7.5 8.5A7.2 7.2 0 1 1 5.4 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M6.4 5.2 6.8 9l3.8-.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  `,
  rotateRight: `
    <path d="M16.5 8.5A7.2 7.2 0 1 0 18.6 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M17.6 5.2 17.2 9l-3.8-.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  `,
};

export const ICON_NAMES = Object.freeze(Object.keys(ICON_PATHS));

export function renderIconMarkup(name, options = {}) {
  if (!Object.hasOwn(ICON_PATHS, name)) {
    throw new Error(`Unknown icon: ${name}`);
  }
  const size = Number.isFinite(options.size) ? options.size : 20;
  const className = options.className ? `ico ${options.className}` : 'ico';
  return `<svg class="${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">${ICON_PATHS[name]}</svg>`;
}

export function createIconElement(name, options = {}) {
  const markup = renderIconMarkup(name, options);
  const template = document.createElement('template');
  template.innerHTML = markup.trim();
  return template.content.firstElementChild;
}
