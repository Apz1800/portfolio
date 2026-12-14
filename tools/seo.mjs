// Regenerates the text-only copy of the projects (for Google and screen readers) from the PROJETS list.
// Run from the repo root after editing PROJETS:  node tools/seo.mjs
import fs from 'fs';
const f = 'index.html';
let h = fs.readFileSync(f, 'utf8');
const src = h.slice(h.indexOf('const PROJETS=['), h.indexOf('];', h.indexOf('const PROJETS=[')) + 2);
const PROJETS = new Function(src.replace('const PROJETS=', 'return ') )();
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
let out = '<!--SEO-->\n<main id="seo" class="sr-only">\n<h1>Adrien Puetzer · Portfolio</h1>\n'
 + '<p>Portfolio of Adrien Puetzer, BSc Immersive Technologies student at HSLU (Lucerne University of Applied Sciences and Arts), graduating in 2027. Virtual reality, augmented reality, games, motion capture and mobile apps.</p>\n';
for (const p of PROJETS) {
  if (p.sample) continue;
  out += `<section>\n<h2>${esc(p.name)}</h2>\n<p>${esc(p.cat)}${p.wip ? ' · In progress' : ''}</p>\n<ul>`
    + p.stats.map(([k, v]) => `<li>${esc(k)}: ${esc(v)}</li>`).join('') + '</ul>\n'
    + p.text.map(t => `<p>${esc(t)}</p>`).join('\n') + '\n'
    + '\n</section>\n';
}
out += '<p><a href="mailto:adrien.puetzer@outlook.com">Email: adrien.puetzer@outlook.com</a> · <a href="https://www.linkedin.com/in/adrien-puetzer-021b19331">LinkedIn: Adrien Puetzer</a> · <a href="https://github.com/Apz1800">GitHub: Apz1800</a></p>\n</main>\n<!--/SEO-->';
if (h.includes('<!--SEO-->')) h = h.replace(/<!--SEO-->[\s\S]*?<!--\/SEO-->/, out);
else h = h.replace('<body>', '<body>\n' + out);
fs.writeFileSync(f, h);
console.log('SEO section updated:', PROJETS.filter(p => !p.sample).length, 'entries');
