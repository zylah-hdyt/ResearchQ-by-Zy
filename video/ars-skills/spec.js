// v3 layout: rebuilt after the user's 4 reference Shorts (centered mixed-size captions, tilted real screenshot cards,
// icon chips + connector lines, icon lists that build word by word, huge headline + black label). Times = real VO (vo_phr.js).
// Engine: video/engine/shorts (bash video/engine/shorts/build.sh video/ars-skills). Phone frames: ids 12, 13.
(function(){
const g = 'grid';
const S = [
 { start: 0, end: 4.22, bg: g, glow: '#F28C28', out: 'blur', els: [
   { type: 'cap', chunks: [0], y: 170 },
   { type: 'title', text: 'Riset', at: wt('riset'), y: 420, size: 240, weight: 800, sfx: 'impact-bass-1', sfxGain: -12 },
   { type: 'label', text: 'dan ini GRATIS!', at: wt('dan', 2), y: 720, size: 68 },
   { type: 'seg', x1: 540, y1: 1090, x2: 190, y2: 960, at: 0.25 }, { type: 'seg', x1: 540, y1: 1090, x2: 890, y2: 960, at: 0.32 },
   { type: 'seg', x1: 540, y1: 1090, x2: 170, y2: 1250, at: 0.39 }, { type: 'seg', x1: 540, y1: 1090, x2: 910, y2: 1250, at: 0.46 },
   { type: 'chip', icon: 'search', x: 190, y: 960, d: 132, at: 0.3, fly: [-520, -620] }, { type: 'chip', icon: 'pencil', x: 890, y: 960, d: 132, at: 0.37, fly: [520, -620] },
   { type: 'chip', icon: 'eye', x: 170, y: 1250, d: 132, at: 0.44, fly: [-520, 620] }, { type: 'chip', icon: 'workflow', x: 910, y: 1250, d: 132, at: 0.51, fly: [520, 620] },
   { type: 'chip', icon: 'mark-github', x: 540, y: 1090, d: 260, at: 0.05, k: 0.62 },
   { type: 'mascot', pose: 'n_present', at: 0.3 } ] },

 { start: 4.22, end: 6.4, glow: '#3B82F6', els: [
   { type: 'title', text: 'Namanya', at: 4.22, y: 300, size: 80, weight: 500 },
   { type: 'title', text: 'Academic\nResearch Skills', at: wt('Academic'), y: 410, size: 124, weight: 800, lh: 1.0, anim: 'track' },
   { type: 'chip', icon: 'book', x: 540, y: 900, d: 200, at: 4.45 },
   { type: 'line', x: 540, y1: 1000, y2: 1490, at: 4.6 },
   { type: 'chip', icon: 'mark-github', x: 540, y: 1720, d: 470, at: 4.7, k: 0.6 } ] },

 { start: 6.4, end: 9.15, bg: 'dots', glow: '#F5B400', out: 'blur', els: [
   { type: 'cap', chunks: [5], y: 330 },
   { type: 'star', x: 150, y: 545, size: 160, at: 6.75, burstAt: 7.8 },
   { type: 'count', to: 61.1, suffix: 'K', decimals: 0, text: '61.1K', at: 6.8, dur: 1.0, x: 615, y: 430, size: 230 },
   { type: 'cap', chunks: [7], y: 710 },
   { type: 'img', src: 'assets/crop_stars.png', x: 540, y: 940, w: 1000, rx: 18, ry: -12, at: 7.3, from: 'left' },
   { type: 'chip', icon: 'mark-github', x: 540, y: 1250, d: 180, at: wt('GitHub'), k: 0.56 } ] },

 { start: 9.15, end: 14.44, els: [
   { type: 'img', src: 'assets/crop_about.png', x: 540, y: 200, w: 760, rx: 12, ry: 12, at: 9.15 },
   { type: 'title', text: 'Alurnya', at: 9.3, y: 620, size: 72, weight: 600, anim: 'track' },
   { type: 'list', x: 330, y: 760, gap: 118, size: 70, items: [
     { at: wt('riset', 9), icon: 'search', text: 'Riset' }, { at: wt('nulis'), icon: 'pencil', text: 'Nulis' },
     { at: wt('review'), icon: 'eye', text: 'Review' }, { at: wt('revisi'), icon: 'sync', text: 'Revisi' },
     { at: wt('finalisasi'), icon: 'check-circle', text: 'Finalisasi', bold: 1 } ] } ] },

 { start: 14.44, end: 15.62, bg: g, out: 'blur', els: [
   { type: 'cap', chunks: [12], y: 250 },
   { type: 'title', text: '5 Skill', at: wt('lima'), y: 340, size: 230, weight: 800 },
   { type: 'img', src: 'assets/cap04_features.png', x: 540, y: 700, w: 840, rx: 16, ry: -12, at: 14.5 } ] },

 { start: 15.62, end: 21.34, bg: 'dots', els: [
   { type: 'title', text: '5 Skill', at: 15.62, y: 170, size: 110, weight: 800, noanim: 1 },
   { type: 'list', x: 170, y: 380, gap: 196, size: 64, chip: 1, items: [
     { at: wt('Deep'), icon: 'search', text: 'Deep Research', sub: '13 agen riset mendalam' },
     { at: wt('Academic', 16), icon: 'file-code', text: 'Academic Paper', sub: '12 agen penulisan paper' },
     { at: wt('Reviewer'), icon: 'eye', text: 'Reviewer', sub: '7 agen review paper' },
     { at: wt('Pipeline'), icon: 'workflow', text: 'Pipeline', sub: '10 tahap, riset sampai final' },
     { at: wt('SR-Screener'), icon: 'filter', text: 'SR-Screener', sub: 'screening systematic review' } ] } ] },

 { start: 21.34, end: 23.75, bg: g, els: [
   { type: 'cap', chunks: [16, 17], y: 260 },
   { type: 'list', x: 250, y: 560, gap: 190, size: 104, items: [
     { at: wt('autopilot'), icon: 'x-circle', text: 'Autopilot', cross: 1 },
     { at: wt('copilot'), icon: 'check-circle', text: 'Copilot', bold: 1 } ] },
   { type: 'mascot', pose: 'n_idea', at: 21.5 } ] },

 { start: 23.75, end: 27.42, glow: '#8B5CF6', els: [
   { type: 'img', src: 'assets/cap07_copilot_quote.png', x: 540, y: 220, w: 860, rx: 14, ry: 10, at: 23.8, from: 'right' },
   { type: 'cap', chunks: [18, 19], y: 760, size: 62, big: 92 },
   { type: 'mascot', pose: 'n_idea', at: 21.5 } ] },

 { start: 27.42, end: 28.7, bg: g, out: 'blur', els: [
   { type: 'title', text: 'Cara dapetinnya', at: 27.42, y: 620, size: 84, weight: 500 },
   { type: 'title', text: 'Gampang', at: wt('gampang'), y: 730, size: 210, weight: 800 } ] },

 { start: 28.7, end: 32.6, els: [
   { type: 'cap', chunks: [21, 22, 23], y: 330 },
   { type: 'search', y: 720, w: 960, query: 'Academic Research Skills GitHub', t0: wt('Academic', 30), t1: 32.15, at: 28.8 },
   { type: 'img', src: 'assets/crop_name.png', x: 540, y: 940, w: 800, rx: 10, ry: 0, at: 32.2 } ] },

 { start: 32.6, end: 34.55, bg: 'dots', out: 'blur', els: [
   { type: 'cap', chunks: [24], y: 330 },
   { type: 'list', x: 320, y: 640, gap: 190, size: 104, items: [
     { at: wt('HP'), icon: 'device-mobile', text: 'HP', bold: 1 }, { at: wt('Laptop'), icon: 'device-desktop', text: 'Laptop', bold: 1 } ] } ] },

 { start: 34.55, end: 40.29, glow: '#F28C28', els: [
   { type: 'cap', chunks: [25, 26, 27, 28, 29], y: 180 },
   { type: 'phone', id: 12, x: 540, y: 470, w: 500, ry: -9, at: 34.55 } ] },

 { start: 40.29, end: 45.79, els: [
   { type: 'cap', chunks: [30, 31, 32, 33, 34, 35], y: 180 },
   { type: 'phone', id: 13, x: 540, y: 470, w: 500, ry: 9, at: 40.29 } ] },

 { start: 45.79, end: 48.6, out: 'blur', els: [
   { type: 'cap', chunks: [36], y: 220 },
   { type: 'list', x: 200, y: 400, gap: 150, size: 84, items: [ { at: wt('berbayar'), icon: 'x-circle', text: 'Claude berbayar', cross: 1 } ] },
   { type: 'img', src: 'assets/cap08_setup_free_skills.png', x: 540, y: 640, w: 880, rx: 14, ry: -10, at: 45.9, from: 'left' } ] },

 { start: 48.6, end: 50.46, bg: g, glow: '#22C55E', out: 'blur', els: [
   { type: 'title', text: 'Akun\nGratis', at: wt('Akun', 48), y: 520, size: 200, weight: 800, lh: 0.95 },
   { type: 'label', text: 'juga bisa!', at: wt('juga', 49), y: 960, size: 72 } ] },

 { start: 50.46, end: 58.7, bg: 'dots', glow: ['#3B82F6', '#F28C28'], els: [
   { type: 'cap', chunks: [39, 40], y: 200 },
   { type: 'chip', icon: 'bookmark', x: 370, y: 560, d: 190, at: wt('Save', 50) },
   { type: 'title', text: 'Save', at: wt('Save', 50), y: 680, size: 52, weight: 700, x: 370, noanim: 0 },
   { type: 'chip', icon: 'plus', x: 710, y: 560, d: 190, at: wt('follow', 51) },
   { type: 'title', text: 'Follow', at: wt('follow', 51), y: 680, size: 52, weight: 700, x: 710 },
   { type: 'cap', chunks: [41, 42], y: 830, size: 58, big: 96 },
   { type: 'title', text: '@researchq.id', at: 55.7, y: 1060, size: 84, weight: 800, anim: 'track' },
   { type: 'chip', img: '../assets/logos/tiktok.png', x: 380, y: 1250, d: 140, at: 55.85, k: 0.58 },
   { type: 'chip', img: '../assets/logos/youtube.png', x: 540, y: 1250, d: 140, at: 55.97, k: 0.58 },
   { type: 'chip', img: '../assets/logos/instagram.png', x: 700, y: 1250, d: 140, at: 56.09, k: 0.58 },
   { type: 'mascot', pose: 'n_wink', at: 50.6 } ] }
];
window.SPEC = { fps: 30, total: 58.7, watermark: '@researchq.id', cropTop: 165, phoneW: 560, scenes: S,
  // phone clips (user's own screen recordings, local only): scene id -> clips
  clips: { 12: [['assets/rec/rec2.mp4', 1.2, 3.4], ['assets/rec/rec2.mp4', 9.0, 12.6]],
           13: [['assets/rec/rec3.mp4', 0.3, 3.5], ['assets/rec/rec3.mp4', 10.0, 12.4]] } };
})();
