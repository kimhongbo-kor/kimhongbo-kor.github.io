'use strict';
const paths = {
  phone: '<path d="M7.9 3H4.5a1.7 1.7 0 0 0-1.7 1.9 18.8 18.8 0 0 0 16.3 16.3 1.7 1.7 0 0 0 1.9-1.7v-3.4a1.6 1.6 0 0 0-1.4-1.6l-3.5-.8a1.6 1.6 0 0 0-1.5.4l-1.7 1.7a15.1 15.1 0 0 1-4.7-4.7l1.7-1.7a1.6 1.6 0 0 0 .4-1.5l-.8-3.5A1.6 1.6 0 0 0 7.9 3Z"/>',
  snow: '<path d="M12 1v22m-3-20 3 3 3-3M9 21l3-3 3 3M2.5 6.5l19 11M2.5 17.5l19-11M2.8 10.1l4.1-1.2-1.1-4.1m15.4 9.1-4.1 1.2 1.1 4.1M2.8 13.9l4.1 1.2-1.1 4.1m15.4-9.1-4.1-1.2 1.1-4.1"/>',
  compare: '<rect x="2" y="4.2" width="8" height="15.6" rx="1.8"/><rect x="14" y="4.2" width="8" height="15.6" rx="1.8"/>',
  users: '<circle cx="9" cy="7.4" r="3.5"/><path d="M2.5 20v-1.5A4.5 4.5 0 0 1 7 14h4a4.5 4.5 0 0 1 4.5 4.5V20M16 4.1a3.5 3.5 0 0 1 0 6.6m2 3.6a4.5 4.5 0 0 1 3.5 4.4V20"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M7.5 3v4m9-4v4M3 10h18M7.5 14h.2m4.1 0h.2m4.1 0h.2m-8.8 3.5h.2m4.1 0h.2"/>',
  clock: '<circle cx="12" cy="12" r="9.3"/><path d="M12 6.6v5.6l3.7 2.1"/>',
  book: '<path d="M2 4.5q5.5-1.4 10 1.7 4.5-3.1 10-1.7V19q-5.5-1.4-10 1.7Q7.5 17.6 2 19ZM12 6.2v14.5"/>',
  close: '<path d="m5.5 5.5 13 13m0-13-13 13"/>',
  tick: '<path stroke-width="3" d="m4.7 12 5 5 9.6-10"/>',
  refresh: '<path d="M3 11a9 9 0 1 1 2.5 7M3 4v7h7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>'
};
const icon = (name, size=20) => '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + paths[name] + '</svg>';
