// Echo Engine hero: the engine stack. It loads assembled, explodes into six floating layers (one per part),
// and on scroll each layer flies down and lands as a ring on its card in "Six parts. One engine."
import * as THREE from 'three';
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cv=document.getElementById('eng'),slab=document.getElementById('slab');
const r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
r.toneMapping=THREE.ACESFilmicToneMapping;r.outputColorSpace=THREE.SRGBColorSpace;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,200),TAN=Math.tan(15*Math.PI/180);
sc.add(new THREE.HemisphereLight(0x9fdcff,0x04080a,.7));
const key=new THREE.DirectionalLight(0xffffff,1.7);key.position.set(3,6,5);sc.add(key);
const G=new THREE.Group();sc.add(G);                      // everything sits in G so the stack can be placed on screen
const rim=new THREE.PointLight(0x3fd0e0,40,14);rim.position.set(0,-1,2.5);G.add(rim);

// parts, top layer first. [name, note, card]
const PARTS=[['Brand kit','Your voice, written once'],['Weekly plan','Mapped every Monday'],['Reel scripts','Hook, beats and caption'],
 ['Posts','Captions and carousels'],['DM flows','Comments into leads'],['Assistant','WhatsApp and Telegram']];
const N=PARTS.length,R0=1.5,LH=.22,GAP=.8;

function sideTex(seed){                                    // tick marks and glowing dots around the rim
 const mk=()=>{const c=document.createElement('canvas');c.width=2048;c.height=128;return c;},c=mk(),e=mk(),g=c.getContext('2d'),ge=e.getContext('2d');
 g.fillStyle='#0a1011';g.fillRect(0,0,2048,128);ge.fillStyle='#000';ge.fillRect(0,0,2048,128);
 for(let k=0;k<64;k++){const x=k*32;g.fillStyle='#26332f';g.fillRect(x+6,30,4,68);g.fillRect(x+18,40,3,48);
  if((k+seed)%3===0){ge.fillStyle='#3fd0e0';ge.beginPath();ge.arc(x+26,64,9,0,7);ge.fill();}}
 return [c,e].map(x=>{const t=new THREE.CanvasTexture(x);t.wrapS=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;});}
const line=(rad,tube,col,op=1,add)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(rad,tube,8,160),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op,toneMapped:false,depthWrite:!add,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));m.rotation.x=Math.PI/2;return m;};
function disc(rad,h,seed){
 const g=new THREE.Group(),[t,te]=sideTex(seed);
 const side=new THREE.MeshStandardMaterial({map:t,emissiveMap:te,emissive:0xffffff,emissiveIntensity:1.3,metalness:.85,roughness:.38,transparent:true});
 const cap=new THREE.MeshStandardMaterial({color:0x0b1616,metalness:.9,roughness:.3,transparent:true});
 const body=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,h,128,1),[side,cap,cap]);g.add(body);
 const edge=[line(rad,.013,0xdff3f7),line(rad,.013,0x8fb9c2)];edge[0].position.y=h/2;edge[1].position.y=-h/2;
 const blue=[line(rad*.76,.012,0x3fd0e0),line(rad*.52,.01,0x2a9fb0)],halo=[line(rad*.76,.05,0x3fd0e0,.3,true),line(rad,.06,0x3fd0e0,.2,true)];
 [...blue,...halo].forEach(m=>m.position.y=h/2+.004);g.add(...edge,...blue,...halo);
 g.userData={body:[side,cap],edge,blue,halo,side};return g;}
const layers=PARTS.map((_,i)=>{const d=disc(R0,LH,i);G.add(d);return d;});          // layers[0] is the top one
const core=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.05,.56,96,1),[
 new THREE.MeshStandardMaterial({color:0x7fb2f0,emissive:0x2468c8,emissiveIntensity:1.2,metalness:.5,roughness:.25,transparent:true}),
 new THREE.MeshStandardMaterial({color:0xdff3ff,emissive:0x9fd8ff,emissiveIntensity:.9,roughness:.3,transparent:true}),
 new THREE.MeshStandardMaterial({color:0x7fb2f0,transparent:true})]);G.add(core);
const base=disc(1.8,.34,7);G.add(base);
const pool=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),gr=g.createRadialGradient(128,128,0,128,128,128);
 gr.addColorStop(0,'rgba(63,208,224,.5)');gr.addColorStop(1,'rgba(63,208,224,0)');g.fillStyle=gr;g.fillRect(0,0,256,256);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(9,9),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));m.rotation.x=-Math.PI/2;return m;})();G.add(pool);
const YB=-.62,YC=-.12,Y0=.42;                               // base, core, lowest layer (exploded)
const yEx=i=>Y0+(N-1-i)*GAP,yAs=i=>.3+(N-1-i)*(LH+.015);

// labels: DOM, pinned to each layer's edge, alternating sides
const LAB=[...PARTS,['Your AI','Runs the whole engine']].map(([a,b],i)=>{const e=document.createElement('div');e.className='sl '+(i%2?'r':'l');e.innerHTML=`<b>${a}</b><i>${b}</i>`;e.style.opacity=0;slab.append(e);return e;});
const CARDS=PARTS.map((_,i)=>document.querySelector(`#p${i+1} .viz`)),INSIDE=document.getElementById('inside'),ET=document.querySelector('.et'),ES=document.querySelector('.es');

let W=1,H=1,PORT=false,D=18,px=0,py=0,mx=0,my=0,T0=0,idle=false;
function size(){W=innerWidth;H=cv.clientHeight||innerHeight;r.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();PORT=W<1200;}
size();addEventListener('resize',size);
addEventListener('pointermove',e=>{px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1;},{passive:true});
const cl=x=>Math.min(1,Math.max(0,x)),ss=x=>{x=cl(x);return x*x*(3-2*x);},s5=x=>{x=cl(x);return x*x*x*(x*(x*6-15)+10);},eo=x=>1-Math.pow(1-cl(x),3);
const QT=+new URLSearchParams(location.search).get('t');
const v=new THREE.Vector3(),tp=new THREE.Vector3(),p0=new THREE.Vector3(),UP=new THREE.Vector3(0,1,0),q0=new THREE.Quaternion(),q1=new THREE.Quaternion();

function frame(now){requestAnimationFrame(frame);
 const sy=scrollY,ib=INSIDE.getBoundingClientRect();
 if(ib.bottom<-80){if(!idle){idle=true;r.clear();LAB.forEach(e=>e.style.opacity=0);}return;}idle=false;   // past the cards: rest
 if(!T0)T0=now;const t=QT||(still?9:(now-T0)/1000);mx+=(px-mx)*.05;my+=(py-my)*.05;
 // fit: the stack takes the free space between the headline and the copy (desktop) or the full width (phone)
 let cx=W/2,avail=W;if(!PORT){const a=ET.getBoundingClientRect().right+sy*0,b=ES.getBoundingClientRect().left;cx=(a+b)/2;avail=b-a;}
 // phones: the stack lives in the gap between the headline and the price row, measured (browser bars change the height)
 let cyF=.53,hF=.6;if(PORT){const a=ET.getBoundingClientRect().bottom+sy,b=ES.getBoundingClientRect().top+sy;cyF=(a+b)/2/H;hF=Math.max(.2,(b-a-28)/H);}
 const discPx=Math.min(PORT?W*.43:avail*.36,300);D=Math.max(3*W/(2*TAN*(W/H)*discPx),6.3/(2*TAN*hF));
 const vhW=2*TAN*D,wpp=vhW/H;                                   // world height at the stack, world units per pixel
 cam.position.set(mx*.9,2+D*.25-my*.5,D);cam.lookAt(0,2,0);cam.updateMatrixWorld();
 G.position.set((cx-W/2)*wpp,(.5-cyF)*vhW-.05,0);
 const M=s5((sy-H*.04)/(H*.3));                                 // how far the hero has let go
 layers.forEach((d,i)=>{const u=d.userData;
  const k=ss((t-.8-i*.1)/1.1),y=yAs(i)+(yEx(i)-yAs(i))*k+Math.sin(t*.9+i*.9)*.05*k;
  p0.set(Math.sin(t*.6+i*1.7)*.03*k,y,0);
  const m=s5((sy-H*(.05+.03*i))/(H*.6));
  q0.setFromAxisAngle(UP,t*.22+i*.4);
  if(m>0){const c=CARDS[i].getBoundingClientRect();
   v.set((c.left+c.width/2)/W*2-1,1-(c.top+c.height/2)/H*2,.5).unproject(cam).sub(cam.position).normalize();
   tp.copy(cam.position).addScaledVector(v,D).sub(G.position);
   d.position.lerpVectors(p0,tp,m);d.position.x+=Math.sin(m*Math.PI)*(i%2?1:-1)*.9;      // swing out on the way down
   q1.setFromUnitVectors(UP,v.negate());d.quaternion.slerpQuaternions(q0,q1,m);
   const s=1+(46*wpp/(R0*.76)-1)*m;d.scale.set(s,s*(1-.6*m),s);
  }else{d.position.copy(p0);d.quaternion.copy(q0);d.scale.setScalar(1);}
  const body=1-ss(m*1.5),pulse=.5+.5*Math.sin(t*1.8-i*.75);
  u.body.forEach(x=>x.opacity=body);d.children[0].visible=body>.01;
  u.edge.forEach(x=>x.material.opacity=body);u.blue[1].material.opacity=body;u.halo[1].material.opacity=(.1+.16*pulse)*body;
  u.halo[0].material.opacity=.16+.26*pulse+.2*m;u.side.emissiveIntensity=1+1.6*pulse;
 });
 const X=ss((t-.8)/1.2),fade=1-M;
 core.position.y=YC+.1*(1-X)+Math.sin(t*.8)*.03;core.material.forEach(x=>x.opacity=fade);core.material[1].emissiveIntensity=.9+.3*Math.sin(t*2.4);core.visible=fade>.01;
 base.position.y=YB-M*1.2;base.userData.body.forEach(x=>x.opacity=fade);[...base.userData.edge,...base.userData.blue,...base.userData.halo].forEach((x,j)=>x.material.opacity=fade*(j>3?.22:1));base.visible=fade>.01;
 pool.position.y=YB-.2;pool.material.opacity=fade*(.75+.25*Math.sin(t*1.3));
 const intro=eo(t/.7);G.scale.setScalar(.92+.08*intro);cv.style.opacity=intro;
 r.render(sc,cam);
 // labels follow their layers
 LAB.forEach((e,i)=>{const L=i%2===0,o=i<N?layers[i]:base,rad=i<N?R0:1.8;
  o.getWorldPosition(v);v.x+=(L?-rad:rad)*G.scale.x;v.project(cam);
  const x=(v.x+1)/2*W+(L?-1:1)*(PORT?16:30),y=(1-v.y)/2*H-10,show=ss((t-(2-.0+i*.16))/.45)*(1-cl(M*3));
  e.style.opacity=show;e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translateX(${L?'-100%':'0'}) translateX(${((1-ss((t-(2+i*.16))/.45))*(L?-18:18)).toFixed(1)}px)`;});
}
requestAnimationFrame(frame);
