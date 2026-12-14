// node tools/ads-styx/render.mjs tools/ads-styx media/ads styx  -> affiche JPEG 1920x794 (poster.html sans ancre)
import { createRequire } from 'module';
const require = createRequire('/opt/node22/lib/node_modules/');
const pw = require('playwright');
const [dir,out,ids]=process.argv.slice(2);
const L=(ids||'vendetta').split(',');
const b=await pw.chromium.launch();const p=await b.newPage({viewport:{width:1920,height:794}});
for(const id of L){await p.goto(`file://${dir}/poster.html`);await p.reload();await p.waitForFunction('window.__ok===1');await p.waitForTimeout(300);
 await p.screenshot({path:`${out}/${id}.jpg`,type:'jpeg',quality:88});console.log(id)}
await b.close();
