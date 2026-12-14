// Voiture : Corvette C4 du fichier Blender d'Adrien (pneus reparés, carrosserie noire, toit enleve), roues separees.
import * as T3 from 'three';
const NOSE=2.2,TAIL=-2.2;
export const DIM={R:.323,zf:1.138,zr:-1.203,seatX:.38,hip:[.40,.185,-.47],wheel:{c:[.373,.66,-.20],r:.185,n:[0,-.214,.977]},can:[0,.535,-.43],belt:.81,door:[.755,.895],doorHand:[.835,.81]};
const ctex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T3.CanvasTexture(c);t.encoding=T3.sRGBEncoding;return t};
export function buildCar(gltf){const car=new T3.Group(),body=new T3.Group();car.add(body);const wheels=[];
 const env=ctex(256,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1c24');g.addColorStop(.36,'#1f4954');g.addColorStop(.46,'#8fc4cd');g.addColorStop(.5,'#0c181d');g.addColorStop(1,'#020507');x.fillStyle=g;x.fillRect(0,0,w,h)});env.mapping=T3.EquirectangularReflectionMapping;
 const cache=new Map();
 const conv=m=>{if(cache.has(m.name))return cache.get(m.name);let n;const nm=m.name||'';
  if(/^Body008|^Doortriml|^Bumperffog|^Wiperleft/.test(nm))n=new T3.MeshPhongMaterial({color:0x0e1013,specular:0x70828a,shininess:34,envMap:env,combine:T3.MixOperation,reflectivity:.1});
  else if(/^Windshield/.test(nm))n=new T3.MeshPhongMaterial({color:0x2a3340,specular:0x9aa6bb,shininess:90,envMap:env,combine:T3.MixOperation,reflectivity:.4,transparent:true,opacity:.3,depthWrite:false,side:T3.DoubleSide});
  else{const light=/light|Lights|blinker|marker|Reverse/i.test(nm);
   n=new T3.MeshLambertMaterial({map:m.map,color:m.color,emissive:m.emissive,emissiveMap:m.emissiveMap,transparent:m.transparent,opacity:m.opacity,alphaTest:m.alphaTest,side:T3.DoubleSide,depthWrite:!m.transparent});
   if(m.emissiveMap)n.emissiveIntensity=light?.95:.42;
   if(m.map&&!m.emissiveMap&&m.color.r<.05)n.color.setRGB(1,1,1);if(/^Meshessuprawheel|^Meshessuprahub/.test(nm))n.color.setRGB(.34,.34,.34);if(/^Momomontecarloleathersub[2349]/.test(nm)){n.map=null;n.color.setHex(0x151517)}}
  n.name=nm;cache.set(nm,n);return n};
 const meshes=[];gltf.scene.traverse(o=>{if(o.isMesh)meshes.push(o)});
 const W=DIM.wheel,sw=new T3.Group(),swAx=new T3.Vector3(...W.n).normalize();sw.position.set(...W.c);body.add(sw);
 for(const o of meshes){const m=new T3.Mesh(o.geometry,Array.isArray(o.material)?o.material.map(conv):conv(o.material));m.name=o.name;
  const nd=o.parent&&/^wheel_/.test(o.parent.name)?o.parent:o,tag=/wheel_([FR])([LR])/.exec(nd.name||'');
  if(tag){const pv=new T3.Group();pv.position.copy(nd.position);m.position.copy(o===nd?new T3.Vector3():o.position);if(o===nd)m.position.set(0,0,0);pv.add(m);car.add(pv);wheels.push(pv)}
  else{o.updateWorldMatrix(true,false);m.applyMatrix4(o.matrixWorld);if(/^Object_(23|24|25|26|55)$/.test(o.name)){m.position.sub(sw.position);sw.add(m)}else body.add(m)}}
 // ombre et lueurs des feux
 const sh=new T3.Mesh(new T3.PlaneGeometry(2.3,5.0),new T3.MeshBasicMaterial({map:ctex(64,128,(x,w,h)=>{x.filter='blur(7px)';x.fillStyle='rgba(0,0,0,.8)';x.fillRect(12,14,40,100)}),transparent:true,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.set(0,.02,0);car.add(sh);
 const gt=ctex(64,64,(x)=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
 const glow=(c,x,y,z,sz,op)=>{const sp=new T3.Sprite(new T3.SpriteMaterial({map:gt,color:c,transparent:true,opacity:op,depthWrite:false,blending:T3.AdditiveBlending}));sp.position.set(x,y,z);sp.scale.set(sz,sz,1);body.add(sp);return sp};
 // phares : la lueur ne se voit que du côté où l'optique regarde la caméra (sinon le phare d'en face flotte devant le capot)
 const _a=new T3.Vector3(),_b=new T3.Vector3(),_q=new T3.Quaternion();
 const dirGlow=(sp,side)=>{const op=sp.material.opacity;sp.onBeforeRender=(r,sc,cam)=>{sp.getWorldPosition(_a);_b.setFromMatrixPosition(cam.matrixWorld).sub(_a).normalize();body.getWorldQuaternion(_q);_a.set(side*.55,0,.84).normalize().applyQuaternion(_q);const d=_a.dot(_b);sp.material.opacity=op*Math.min(1,Math.max(0,(d-.05)/.35))}};
 for(const s of[1,-1]){dirGlow(glow(0xffe2a8,s*.5,.39,NOSE-.1,.2,.55),s);glow(0xff2a1c,s*.46,.74,TAIL+.06,.26,.55);glow(0xff2a1c,s*.64,.74,TAIL+.06,.26,.55)}
 return{car,body,wheels,DIM,steer:a=>sw.quaternion.setFromAxisAngle(swAx,a)}}
buildCar.DIM=DIM;
