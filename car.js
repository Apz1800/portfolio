// Decapotable fin 80s / debut 90s : forme calee sur les 3 vues fournies (profil, face, arriere), textures projetees depuis ces vues.
import * as T3 from 'three';
const cr=K=>{K=K.slice().sort((a,b)=>a[0]-b[0]);const n=K.length,h=[],d=[],m=new Array(n);for(let i=0;i<n-1;i++){h[i]=K[i+1][0]-K[i][0];d[i]=(K[i+1][1]-K[i][1])/h[i]}
 m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++){if(d[i-1]*d[i]<=0)m[i]=0;else{const w1=2*h[i]+h[i-1],w2=h[i]+2*h[i-1];m[i]=(w1+w2)/(w1/d[i-1]+w2/d[i])}}
 return z=>{if(z<=K[0][0])return K[0][1];if(z>=K[n-1][0])return K[n-1][1];let i=0;while(K[i+1][0]<z)i++;const t=(z-K[i][0])/h[i],t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*K[i][1]+(t3-2*t2+t)*h[i]*m[i]+(-2*t3+3*t2)*K[i+1][1]+(t3-t2)*h[i]*m[i+1]}};
const lin=(X,Y)=>v=>{if(v<=X[0])return Y[0];for(let i=1;i<X.length;i++)if(v<=X[i]){const t=(v-X[i-1])/(X[i]-X[i-1]);return Y[i-1]+(Y[i]-Y[i-1])*t}return Y[Y.length-1]};
export const DIM={R:.339,zf:1.33,zr:-1.11,tw:.765,cab0:.34,cab1:-.70,FL:.235,seatX:.37,hip:[.37,.39,-.24],wheel:{c:[.37,.68,-.02],r:.172,tilt:.42},belt:.91};
const RA=.385,NOSE=2.29,TAIL=-2.064;
const YT=cr([[2.29,.40],[2.243,.508],[2.201,.566],[2.16,.586],[2.077,.628],[1.995,.669],[1.871,.71],[1.664,.776],[1.458,.83],[1.252,.867],[1.045,.888],[.839,.9],[.632,.904],[.34,.91],[-.70,.91],[-.74,.95],[-1.0,.955],[-1.64,.945],[-1.80,.937],[-1.93,.925],[-1.97,.905],[-2.01,.82],[-2.04,.72],[-2.064,.61]]);
const YB0=cr([[2.29,.37],[2.243,.32],[2.16,.30],[2.077,.26],[2.03,.24],[1.99,.17],[1.75,.16],[1.70,.2],[.9,.22],[-1.5,.22],[-1.68,.268],[-1.80,.306],[-1.93,.314],[-1.97,.388],[-2.01,.43],[-2.05,.545],[-2.064,.58]]);
const WW=cr([[2.29,.52],[2.24,.66],[2.15,.77],[2.0,.85],[1.7,.89],[1.33,.9],[.5,.9],[-.5,.9],[-1.11,.9],[-1.8,.885],[-1.97,.86],[-2.03,.83],[-2.064,.79]]);
const HW={"front": {"r0": 300, "hw": [253, 254, 255, 255, 256, 257, 257, 258, 259, 260, 260, 261, 262, 262, 263, 264, 264, 265, 266, 266, 267, 268, 301, 319, 325, 328, 331, 333, 335, 337, 338, 340, 341, 342, 343, 343, 344, 345, 345, 346, 346, 347, 347, 348, 348, 349, 349, 349, 350, 350, 350, 350, 350, 351, 351, 350, 350, 350, 349, 348, 346, 342, 327, 313, 312, 311, 311, 310, 309, 309, 308, 307, 307, 306, 306, 305, 306, 307, 309, 310, 311, 312, 313, 314, 315, 317, 318, 319, 320, 321, 322, 323, 324, 325, 326, 327, 328, 329, 330, 331, 332, 333, 334, 335, 336, 337, 338, 340, 341, 342, 343, 344, 346, 347, 348, 349, 350, 352, 353, 354, 355, 356, 358, 359, 360, 361, 362, 364, 365, 366, 367, 367, 368, 368, 368, 368, 369, 369, 369, 369, 369, 370, 370, 370, 370, 371, 371, 371, 371, 371, 371, 371, 372, 372, 372, 372, 372, 372, 372, 372, 372, 372, 372, 373, 373, 373, 373, 373, 373, 373, 373, 373, 373, 373, 373, 373, 373, 373, 373, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 374, 375, 376, 377, 377, 377, 377, 377, 377, 377, 377, 377, 377, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 376, 377, 377]}, "back": {"r0": 320, "hw": [220, 255, 262, 267, 271, 274, 276, 279, 281, 282, 283, 284, 285, 285, 286, 287, 287, 288, 288, 289, 289, 289, 290, 290, 290, 290, 291, 291, 291, 290, 290, 289, 288, 280, 253, 252, 252, 253, 256, 258, 259, 261, 264, 266, 268, 270, 271, 273, 275, 276, 278, 279, 280, 281, 283, 284, 285, 286, 288, 289, 290, 291, 292, 293, 293, 294, 295, 296, 297, 298, 299, 300, 300, 301, 302, 303, 303, 304, 305, 305, 306, 307, 307, 308, 309, 310, 310, 311, 312, 313, 313, 314, 315, 316, 316, 317, 318, 319, 320, 321, 321, 322, 323, 324, 325, 325, 326, 327, 328, 329, 329, 330, 331, 331, 332, 332, 333, 333, 333, 333]}};
const hwF=r=>HW.front.hw[Math.max(0,Math.min(HW.front.hw.length-1,Math.round(r-HW.front.r0)))],hwB=r=>HW.back.hw[Math.max(0,Math.min(HW.back.hw.length-1,Math.round(r-HW.back.r0)))];
function prof(z,cab,zc){const w=WW(z),yt=YT(z),yb0=YB0(z),wi=w-.12;let yb=yb0;if(zc!==undefined){const d=Math.min(RA,Math.abs(z-zc));yb=Math.max(yb0,DIM.R+Math.sqrt(RA*RA-d*d))}
 const c=y=>Math.min(yt,Math.max(yb,y)),h=yt-yb0;
 const p=cab?[[0,DIM.FL],[wi,DIM.FL],[wi,yt]]:[[0,yt],[.5*w,yt-.012*Math.min(1,h/.3)],[.8*w,c(yt-.045)]];
 p.push([.92*w,c(yt-.1)],[.98*w,c(yt-.19)],[w,c(yt-.3)],[w,c(Math.min(yt-.32,.44))],[.985*w,c(yb0+.07)],[.95*w,yb],[0,yb]);return p.map(q=>[q[0],q[1],z])}
function loft(st,strips){const pos=[],idx=[],map=new Map();const vid=(i,j,m)=>{const p0=st[i][j],k=i+'_'+j+'_'+(p0[0]===0?1:m);let v=map.get(k);if(v===undefined){v=pos.length/3;pos.push(p0[0]*m,p0[1],p0[2]);map.set(k,v)}return v};
 for(let i=0;i<st.length-1;i++)for(const j of strips)for(const m of[1,-1]){const a=vid(i,j,m),b=vid(i,j+1,m),c=vid(i+1,j,m),d=vid(i+1,j+1,m);if(m>0)idx.push(a,b,c,b,d,c);else idx.push(a,c,b,b,c,d)}
 const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g}
function cap(p,dz){const pos=[],cy=(p[0][1]+p[p.length-2][1])/2,z=p[0][2];for(let j=0;j<p.length-1;j++)for(const m of[1,-1]){const A=[0,cy,z],B=[p[j][0]*m,p[j][1],z],C=[p[j+1][0]*m,p[j+1][1],z];(m*dz>0)?pos.push(...A,...B,...C):pos.push(...A,...C,...B)}
 const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(pos,3));g.computeVertexNormals();return g}
// projection des 3 vues : chaque face prend l'image qui la voit le mieux
const sideUV=(x,y,z)=>[(281+(DIM.zf-z)*242.2)/1152,1-(595-y*242.2)/864];
const frontRow=lin([.16,.30,.446,.58,.66],[700,640,590,525,512]),hoodRow=lin([DIM.cab0,2.2],[368,520]),backRow=lin([.27,.31,.58,.82,.92,.97],[640,605,470,425,410,402]),deckRow=lin([-2.05,DIM.cab1],[408,364]);
function project(geo,cabFn){const g=geo.index?geo.toNonIndexed():geo,P=g.attributes.position,N=g.attributes.normal,n=P.count,out={S:[],F:[],K:[],U:[],P:[]};
 const a=new T3.Vector3(),b=new T3.Vector3(),c=new T3.Vector3(),fn=new T3.Vector3();
 for(let i=0;i<n;i+=3){a.fromBufferAttribute(P,i);b.fromBufferAttribute(P,i+1);c.fromBufferAttribute(P,i+2);fn.subVectors(c,b).cross(new T3.Vector3().subVectors(a,b));const ar=fn.length();if(ar<1e-9)continue;fn.divideScalar(ar);
  const zc=(a.z+b.z+c.z)/3;let k;
  if(fn.y<-.8)k='U';else if(Math.abs(fn.x)>=.55)k='S';else if(fn.y>=.55)k=zc>=DIM.cab0?'H':zc<=DIM.cab1?'D':'P';else k=fn.z>0?'F':'K';
  const tri=[a,b,c].map((p,j)=>{let uv;
   if(k==='S'||k==='U'||k==='P')uv=sideUV(p.x,p.y,p.z);
   else if(k==='F'){const r=frontRow(p.y);uv=[(575.5+p.x*419)/1152,1-r/864]}
   else if(k==='H'){const r=hoodRow(p.z);uv=[(575.5+p.x/WW(p.z)*hwF(r))/1152,1-r/864]}
   else if(k==='K'){const r=backRow(p.y);uv=[(575.5-p.x*385)/1152,1-r/864]}
   else{const r=deckRow(p.z);uv=[(575.5-p.x/WW(p.z)*hwB(r))/1152,1-r/864]}
   return[p.x,p.y,p.z,N.getX(i+j),N.getY(i+j),N.getZ(i+j),uv[0],uv[1]]});
  const key=k==='H'?'F':k==='D'?'K':k;out[key].push(...tri)}
 const mk=arr=>{const g2=new T3.BufferGeometry(),p=[],nn=[],u=[];arr.forEach(v=>{p.push(v[0],v[1],v[2]);nn.push(v[3],v[4],v[5]);u.push(v[6],v[7])});g2.setAttribute('position',new T3.Float32BufferAttribute(p,3));g2.setAttribute('normal',new T3.Float32BufferAttribute(nn,3));g2.setAttribute('uv',new T3.Float32BufferAttribute(u,2));return g2};
 return{S:mk(out.S),F:mk(out.F),K:mk(out.K),U:mk(out.U),P:mk(out.P)}}
const ctex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T3.CanvasTexture(c);t.encoding=T3.sRGBEncoding;return t};
export function buildCar(base){base=base||'./';const car=new T3.Group(),body=new T3.Group();car.add(body);
 const TL=new T3.TextureLoader(),tx=f=>{const t=TL.load(base+f);t.encoding=T3.sRGBEncoding;t.anisotropy=4;return t};
 const pm=map=>new T3.MeshPhongMaterial({map,color:0xd8d8e0,specular:0x2a2a34,shininess:45,side:T3.DoubleSide});
 const mS=pm(tx('side_t.jpg')),mF=pm(tx('front_t.jpg')),mK=pm(tx('back_t.jpg')),
  paint=new T3.MeshPhongMaterial({color:0x121216,specular:0x2a2a34,shininess:45,side:T3.DoubleSide}),trim=new T3.MeshPhongMaterial({color:0x08080a,specular:0x222222,shininess:20,side:T3.DoubleSide}),under=new T3.MeshBasicMaterial({color:0x040405,side:T3.DoubleSide}),
  red=new T3.MeshLambertMaterial({color:0xa3161a,side:T3.DoubleSide}),redD=new T3.MeshLambertMaterial({color:0x5e0d10,side:T3.DoubleSide}),carpet=new T3.MeshLambertMaterial({color:0x2a0a0b,side:T3.DoubleSide}),blk=new T3.MeshLambertMaterial({color:0x101012});
 const add=(g,m)=>{const o=new T3.Mesh(g,m);body.add(o);return o},skin=g=>{const s=project(g);add(s.S,mS);add(s.F,mF);add(s.K,mK);add(s.U,under);add(s.P,paint)};
 const span=(a,b,st)=>{const n=Math.max(1,Math.round(Math.abs(a-b)/(st||.06))),o=[];for(let i=0;i<=n;i++)o.push(a+(b-a)*i/n);return o},arc=zc=>{const o=[zc+RA+.002];for(let i=0;i<=18;i++)o.push(zc+RA*Math.cos(Math.PI*i/18));o.push(zc-RA-.002);return o};
 const inArc=z=>Math.abs(z-DIM.zf)<=RA+1e-6?DIM.zf:Math.abs(z-DIM.zr)<=RA+1e-6?DIM.zr:undefined,uniq=a=>a.sort((x,y)=>y-x).filter((z,i,A)=>!i||Math.abs(z-A[i-1])>1e-5);
 const all=uniq([...span(NOSE,2.16,.02),...span(2.16,DIM.cab0),...arc(DIM.zf),...span(DIM.cab0,DIM.cab1),...arc(DIM.zr),...span(DIM.cab1,-1.93),...span(-1.93,TAIL,.015)]);
 const ZA=all.filter(z=>z>=DIM.cab0),ZB=all.filter(z=>z<=DIM.cab0&&z>=DIM.cab1),ZC=all.filter(z=>z<=DIM.cab1);
 const P=(z,cab)=>prof(z,cab,inArc(z)),A=ZA.map(z=>P(z)),B=ZB.map(z=>P(z,1)),C=ZC.map(z=>P(z)),ALL=all.map(z=>P(z));
 skin(loft(A,[0,1,2]));skin(loft(C,[0,1,2]));skin(loft(ALL,[3,4,5,6,7,8]));
 skin(loft(B,[2]));add(loft(B,[0]),carpet);add(loft(B,[1]),redD);
 add(loft([A[A.length-1],B[0]],[0,1]),carpet);add(loft([B[B.length-1],C[0]],[0,1]),redD);
 skin(cap(A[0],1));skin(cap(C[C.length-1],-1));
 for(const s of[1,-1]){const mr=new T3.Mesh(new T3.SphereGeometry(.07,10,6),paint);mr.scale.set(1,.6,.75);mr.position.set(s*.95,.95,.2);mr.rotation.y=s*.25;body.add(mr);const ms=new T3.Mesh(new T3.BoxGeometry(.06,.03,.05),trim);ms.position.set(s*.89,.925,.2);body.add(ms)}
 // pare-brise
 const wb=[.78,.905,.34],wt=[.6,1.15,.17],seg=(a,b,th,m,dp)=>{const A2=new T3.Vector3(...a),B2=new T3.Vector3(...b),d=B2.clone().sub(A2),o=new T3.Mesh(new T3.BoxGeometry(th,dp||th,d.length()+th*.5),m);o.position.copy(A2).add(B2).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T3.Vector3(0,0,1),d.normalize());body.add(o);return o};
 for(const s of[1,-1])seg([s*wb[0],wb[1],wb[2]],[s*wt[0],wt[1],wt[2]],.03,trim);seg([-wt[0],wt[1],wt[2]],[wt[0],wt[1],wt[2]],.04,trim);seg([-wb[0],wb[1]-.01,wb[2]],[wb[0],wb[1]-.01,wb[2]],.04,trim);
 const gg=new T3.BufferGeometry();gg.setAttribute('position',new T3.Float32BufferAttribute([-wb[0],wb[1],wb[2],wb[0],wb[1],wb[2],wt[0],wt[1],wt[2],-wb[0],wb[1],wb[2],wt[0],wt[1],wt[2],-wt[0],wt[1],wt[2]],3));gg.computeVertexNormals();
 const glass=new T3.Mesh(gg,new T3.MeshPhongMaterial({color:0x1a2230,specular:0xffffff,shininess:120,transparent:true,opacity:.32,side:T3.DoubleSide,depthWrite:false}));glass.renderOrder=4;body.add(glass);
 // interieur
 const bx=(w,h,d,m,x,y,z,rx)=>{const o=new T3.Mesh(new T3.BoxGeometry(w,h,d),m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;body.add(o);return o};
 bx(1.56,.2,.32,blk,0,.79,.2);bx(1.56,.34,.3,redD,0,.5,.25);bx(.6,.06,.18,blk,DIM.seatX,.885,.1);bx(.2,.3,1.0,redD,0,.34,-.16);bx(.16,.06,.5,blk,0,.5,-.2);bx(1.5,.03,1.2,blk,0,.215,-.18);
 const ext=(sh,d,m)=>{const g=new T3.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelThickness:.028,bevelSize:.028,bevelSegments:2,curveSegments:5});g.translate(0,0,-d/2);return new T3.Mesh(g,m)};
 const bsh=new T3.Shape();bsh.moveTo(-.21,0);bsh.lineTo(.21,0);bsh.lineTo(.22,.4);bsh.quadraticCurveTo(.2,.52,.15,.55);bsh.lineTo(.14,.7);bsh.quadraticCurveTo(.13,.76,.07,.76);bsh.lineTo(-.07,.76);bsh.quadraticCurveTo(-.13,.76,-.14,.7);bsh.lineTo(-.15,.55);bsh.quadraticCurveTo(-.2,.52,-.22,.4);bsh.lineTo(-.21,0);
 const csh=new T3.Shape();csh.moveTo(-.2,-.22);csh.lineTo(.2,-.22);csh.quadraticCurveTo(.23,-.22,.23,-.18);csh.lineTo(.22,.2);csh.quadraticCurveTo(.21,.25,.16,.25);csh.lineTo(-.16,.25);csh.quadraticCurveTo(-.21,.25,-.22,.2);csh.lineTo(-.23,-.18);csh.quadraticCurveTo(-.23,-.22,-.2,-.22);
 for(const s of[1,-1]){const X=s*DIM.seatX;const cu=ext(csh,.07,red);cu.rotation.x=-Math.PI/2;cu.position.set(X,.33,-.2);body.add(cu);
  const bk=ext(bsh,.07,red);bk.position.set(X,.33,-.46);bk.rotation.x=-.4;body.add(bk)}
 const sw=new T3.Group(),W=DIM.wheel;sw.position.set(...W.c);sw.rotation.x=W.tilt;body.add(sw);const rim=new T3.Mesh(new T3.TorusGeometry(W.r,.017,6,18),blk);sw.add(rim);
 for(const a of[0,2.1,-2.1]){const sp=new T3.Mesh(new T3.BoxGeometry(.03,W.r,.015),blk);sp.position.set(Math.sin(a)*W.r/2,-Math.cos(a)*W.r/2,0);sp.rotation.z=a;sw.add(sp)}
 const col=new T3.Mesh(new T3.CylinderGeometry(.03,.035,.42,8),blk);col.rotation.x=Math.PI/2;col.position.z=.21;sw.add(col);

 // roues (jante et pneu tires de la vue de profil)
 const wtx=tx('wheel_t.jpg'),tire=new T3.MeshLambertMaterial({color:0x121213}),rimM=new T3.MeshPhongMaterial({map:wtx,specular:0x555555,shininess:40,side:T3.DoubleSide}),wheels=[];
 const cg=new T3.CircleGeometry(DIM.R,28),uv=cg.attributes.uv,k=82/85;for(let i=0;i<uv.count;i++)uv.setXY(i,.5+(uv.getX(i)-.5)*k,.5+(uv.getY(i)-.5)*k);
 for(const z of[DIM.zf,DIM.zr])for(const s of[1,-1]){const wg=new T3.Group();wg.position.set(s*DIM.tw,DIM.R,z);const t=new T3.Mesh(new T3.CylinderGeometry(DIM.R*.995,DIM.R*.995,.24,24),tire);t.rotation.z=Math.PI/2;wg.add(t);
  const f=new T3.Mesh(cg,rimM);f.rotation.y=s>0?Math.PI/2:-Math.PI/2;f.position.x=s*.121;if(s<0)f.scale.x=-1;wg.add(f);car.add(wg);wheels.push(wg)}
 // ombre et lueurs des feux
 const sh=new T3.Mesh(new T3.PlaneGeometry(2.4,5.2),new T3.MeshBasicMaterial({map:ctex(64,128,(x,w,h)=>{x.clearRect(0,0,w,h);x.filter='blur(7px)';x.fillStyle='rgba(0,0,0,.8)';x.fillRect(12,14,40,100)}),transparent:true,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.set(0,.02,.1);car.add(sh);
 const gt=ctex(64,64,(x)=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
 const glow=(c,x,y,z,sz,op)=>{const sp=new T3.Sprite(new T3.SpriteMaterial({map:gt,color:c,transparent:true,opacity:op,depthWrite:false,blending:T3.AdditiveBlending}));sp.position.set(x,y,z);sp.scale.set(sz,sz,1);body.add(sp)};
 for(const s of[1,-1]){glow(0xffe2a8,s*.41,.45,NOSE-.02,.42,.75);glow(0xff2a1c,s*.455,.58,TAIL-.03,.3,.55);glow(0xff2a1c,s*.68,.58,TAIL+.01,.3,.55)}
 return{car,body,wheels,DIM}}
buildCar.DIM=DIM;
