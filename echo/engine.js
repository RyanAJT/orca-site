// Echo Engine hero: the outcome. A 3D phone shows your brand's feed filling with posts, then a comment turning into a booked customer, while notifications pop out around it.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,phone=innerWidth<760;
const cv=document.getElementById('eng');
const r=new THREE.WebGLRenderer({canvas:cv,antialias:!phone});r.setPixelRatio(Math.min(devicePixelRatio,phone?1.5:2));
r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,.1,200);
const ICE=new THREE.Color(0xa9e1ec),V=(x,y,z)=>new THREE.Vector3(x,y,z);
const glow=k=>new THREE.MeshBasicMaterial({color:ICE.clone().multiplyScalar(k),toneMapped:false});
// water: gradient backdrop + fog
{const c=document.createElement('canvas');c.width=8;c.height=512;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,512);
 [[0,'#1b7486'],[.22,'#0d4c5a'],[.5,'#06303c'],[.75,'#031a22'],[1,'#010a0d']].forEach(([o,s])=>g.addColorStop(o,s));x.fillStyle=g;x.fillRect(0,0,8,512);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;sc.background=t;}
sc.fog=new THREE.FogExp2(0x052a33,.035);
{const es=new THREE.Scene();const pnl=(w,h,col,k,pos)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(1,32).scale(w/2,h/2,1),new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(...pos);m.lookAt(0,0,0);es.add(m);};
 pnl(10,4,0xdff7fb,3,[0,9,-3]);pnl(9,6,0x9fdfea,.5,[0,3,9]);pnl(1,9,0xbfeff7,2,[-7,2,4]);pnl(1,9,0xbfeff7,2,[7,2,4]);pnl(8,1,0x2a8ea0,1.4,[0,-4,5]);
 sc.environment=new THREE.PMREMGenerator(r).fromScene(es,.03).texture;}
sc.add(new THREE.HemisphereLight(0x6fd0e0,0x02121a,.7));
const key=new THREE.SpotLight(0xd6f6fb,60,0,.45,1,1.3);key.position.set(0,9,1);sc.add(key,key.target);

function tex(b){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,b?40:0,64,64,62);
 if(b){g.addColorStop(0,'rgba(200,245,255,.04)');g.addColorStop(.78,'rgba(200,245,255,.28)');g.addColorStop(.93,'rgba(235,252,255,.95)');g.addColorStop(1,'rgba(235,252,255,0)');}else{g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');}
 x.fillStyle=g;x.beginPath();x.arc(64,64,62,0,7);x.fill();if(b){x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.ellipse(46,42,12,7,-.6,0,7);x.fill();}return new THREE.CanvasTexture(c);}
const DT=tex(0),BT=tex(1);let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
const _metal=new THREE.MeshPhysicalMaterial({color:0x10222a,metalness:.9,roughness:.28,clearcoat:1,clearcoatRoughness:.2,envMapIntensity:1.1});
const RIG=new THREE.Group();sc.add(RIG);
const SANS='Geist,"Inter Tight",system-ui,sans-serif',MONO='"Geist Mono","JetBrains Mono",monospace',ORCA=new Path2D('M375.8 168.7l.9 11.5 .2 7.4 -.1 6.6 -.8 12.3 -1.6 12.2 -1.1 6.5 -1.2 5.6 -3.2 12 -2 6.2 -2.2 6.2 -2.8 6.9 -2.2 5 -10.7 4.9 -11.4 4.5 -11.6 4.1 -27.8 9 -15.1 5.6 -6.3 2.6 -6.9 3.1 -6.1 3 -5.9 3.3 -5.8 3.5 -5.7 3.7 -6.2 4.3 -6.7 5.1 -5.3 4.3 -7 6 -20.6 18.5 -9.3 8.1 -10.1 8.1 -10.2 7.3 -5.5-.6 -7.3-1.1 -6.5-1.1 -6.5-1.4 -11.1-3 -6.2-2 -6.2-2.2 -11.4-4.8 -6.7-3.2 -5.8-3 -10.6-6.3 -9.7-6.6 10.6-3.6 10-3.7 7.8-3.2 8.2-3.7 7.4-3.8 7.8-4.6 8.3-5.3 6.1-4.4 6.7 2.3 6 1.7 7 1.6 6.7 1.2 7.2 .8 7.8 .4 7.2 0 7.3-.4 7.2-.8 6.6-1.2 7.7-1.7 6.4-1.9 6.3-2.2 6.8-2.8 6.5-3.1 5.9-3.3 6.2-3.8 6.4-4.5 4.8-3.8 5.4-4.8 5.6-5.6 4.5-4.9 4.9-6.1 3.6-5 3.9-6.2 3.5-6.3 3.2-6.5 2.5-5.7 2.3-6.3 2.1-6.9 1.5-6 1.4-7 8.2-3.7 7.4-3.8 7.8-4.6 7-4.5 6.8-4.8 7.2-5.5 8.3-6.9 8.3-7.3zM96.4 24l10.2-5.3 9-4 10.7-4.2 9.4-3 11.1-2.9 9.7-1.9 9.8-1.4 11.5-1 9.8-.3 10.7 .3 11.5 .9 10.6 1.5 10.4 2.1 10.4 2.7 10.9 3.6 10 3.9 9.7 4.4 10.1 5.4 9.2 5.6 8.8 6.1 8.4 6.5 7.5 6.5 7.6 7.4 7.8 8.5 7.2 9 5.8 8 5.8 9 4.8 8.6 5.1 10.3 3.9 9.1 3.9 10.8 3 10.2 -17.4 15.5 -6.5 5.3 -5.4 4.2 -5.5 4.1 -6.9 4.6 -6.4 3.9 -6.2 3.5 -.7-8.1 -1.3-8.3 -1.6-7.7 -2.3-8 -2.8-7.9 -3.1-7.2 -4.1-8 -4-6.7 -4.4-6.5 -5.1-6.6 -5.2-5.9 -6.4-6.3 -5.9-5.1 -5.7-4.4 -6-4.1 -8.2-4.9 -7.5-3.7 -7.7-3.3 -8-2.7 -7-2 -7.6-1.7 -8.3-1.2 -8.3-.7 -8.4-.2 -7.9 .3 -8.8 1 -7.8 1.4 -7.6 1.8 -8 2.5 -8.3 3.2 -7.6 3.5 -6.9 3.7 -7.6 4.8 -5.9 4.3 -6.5 5.3 -5.7 5.3 -5.4 5.7 -5 6 -5.3 7.2 -4.2 6.6 -3.3 5.9 -3.6 7.5 -3.4 8.3 -2.4 7.4 -2 7.6 -1.5 7.7 -1.3 9.4 -.5 8.4 .1 8.4 .6 8.3 1.2 8.3 1.4 7.2 2 7.5 2.6 8 3.2 7.8 3.4 7 4.1 7.3 4.6 7 4.7 6.3 5.4 6.4 5.8 6 5.8 5.3 6.1 4.9 7.1 5 -6 3.6 -6.7 3.6 -6.1 3 -7.6 3.4 -7 2.9 -9.4 3.4 -19.8 6.6 -8-8.4 -6.3-7.5 -6.5-8.5 -6.4-9.6 -5.8-9.9 -4.8-9.6 -4.6-10.5 -3.4-9.3 -3.4-11 -2.5-10.4 -1.8-9.7 -1.4-11.4 -.7-9.8 -.2-12.4 .3-5.7 .4-6.6 1.1-9.8 1.8-10.5 2.4-10.4 3.2-11.1 3.9-10.8 4.6-10.6 4.7-9.6 5.4-9.2 5.3-8.3 5.8-8 7.3-8.9 7.3-7.9 7.6-7.4 8.1-7 7.8-6 9.5-6.5z');
const rr=(x,X,Y,W,H,R)=>{x.beginPath();x.roundRect(X,Y,W,H,R);};

// ---------- the phone: body, glass and a live screen drawn on a canvas
const PH=new THREE.Group();RIG.add(PH);
const PW=1.72,PHh=3.5;
const body=new THREE.Mesh(new RoundedBoxGeometry(PW,PHh,.16,6,.2),new THREE.MeshPhysicalMaterial({color:0x0b2a33,metalness:.85,roughness:.25,clearcoat:1,clearcoatRoughness:.15,envMapIntensity:1.4}));PH.add(body);
const rim=new THREE.Mesh(new RoundedBoxGeometry(PW+.03,PHh+.03,.1,6,.21),new THREE.MeshPhysicalMaterial({color:0x6fd6e6,metalness:1,roughness:.18,envMapIntensity:1.6}));rim.position.z=-.02;PH.add(rim);
const SC=document.createElement('canvas');SC.width=540;SC.height=1140;const sx=SC.getContext('2d');
const stex=new THREE.CanvasTexture(SC);stex.colorSpace=THREE.SRGBColorSpace;stex.anisotropy=8;
const screen=new THREE.Mesh(new THREE.PlaneGeometry(PW-.1,PHh-.1),new THREE.MeshBasicMaterial({map:stex,toneMapped:false,transparent:true}));screen.position.z=.082;PH.add(screen);
const glass=new THREE.Mesh(new THREE.PlaneGeometry(PW-.1,PHh-.1),new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:0,roughness:.05,transparent:true,opacity:.08,envMapIntensity:2}));glass.position.z=.086;PH.add(glass);

// what the screen shows: a week of posts going out, then a DM that becomes a booking
const TILE=[['#1d7f92','#0a3a45','reel'],['#a9e1ec','#4aa9ba','post'],['#2b5f6b','#0c2a31','reel'],['#5ec3d3','#1d7f92','post'],['#0f4c5a','#06222a','reel'],['#c9eef5','#7fcbd8','post'],['#1d7f92','#082f38','reel'],['#3e8f9e','#123f49','post'],['#7fd6e3','#2a8ea0','reel']];
const MSG=[[0,'Do you have space this Saturday?'],[1,'We do! 3pm or 5pm? Here\'s the booking link.'],[0,'3pm please 🙌'],[1,'Booked ✓ See you Saturday at 3.']];
function drawScreen(t){const x=sx,W=540,H=1140;x.clearRect(0,0,W,H);
 rr(x,0,0,W,H,56);x.save();x.clip();const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1d23');g.addColorStop(1,'#050e12');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle='#e8f4f7';x.font=`600 22px ${SANS}`;x.fillText('9:41',44,52);rr(x,W/2-62,22,124,34,17);x.fillStyle='#000';x.fill();
 const dm=t>5.6;   // phase 2: the DM thread
 // header
 x.save();x.translate(44,96);x.fillStyle='#3fd0e0';x.beginPath();x.arc(36,36,36,0,7);x.fill();x.save();x.translate(14,14);x.scale(44/377,44/377);x.fillStyle='#04161b';x.fill(ORCA);x.restore();
 x.fillStyle='#f2f7f9';x.font=`700 30px ${SANS}`;x.fillText('your.brand',90,30);x.fillStyle='#7fd6e3';x.font=`500 19px ${MONO}`;x.fillText(dm?'DIRECT MESSAGES':'POSTED THIS WEEK',90,62);x.restore();
 if(!dm){const n=Math.min(9,Math.floor(t/0.55));
  x.fillStyle='#9fbcc4';x.font=`500 21px ${SANS}`;x.fillText(`${n} of 9 posts ready · on schedule`,44,222);
  for(let i=0;i<9;i++){const c=i%3,r_=Math.floor(i/3),X=40+c*156,Y=250+r_*156;rr(x,X,Y,148,148,14);
   if(i<n){const k=Math.min(1,(t-i*.55)/.3),[a,b,kind]=TILE[i];const gg=x.createLinearGradient(X,Y,X+148,Y+148);gg.addColorStop(0,a);gg.addColorStop(1,b);x.globalAlpha=k;x.fillStyle=gg;x.fill();
    x.fillStyle='rgba(255,255,255,.92)';if(kind=='reel'){x.beginPath();x.moveTo(X+122,Y+16);x.lineTo(X+122,Y+38);x.lineTo(X+138,Y+27);x.fill();}else{rr(x,X+120,Y+16,16,16,3);x.fill();}
    x.fillStyle='rgba(255,255,255,.75)';rr(x,X+16,Y+110,80,8,4);x.fill();rr(x,X+16,Y+124,52,8,4);x.fill();x.globalAlpha=1;}
   else{x.strokeStyle='rgba(169,225,236,.18)';x.setLineDash([8,8]);x.lineWidth=2;x.stroke();x.setLineDash([]);}}
  // week strip
  const days='MTWTFSS';for(let i=0;i<7;i++){const X=44+i*66,on=n>i*1.3;rr(x,X,760,54,70,14);x.fillStyle=on?'#3fd0e0':'rgba(169,225,236,.08)';x.fill();
   x.fillStyle=on?'#04161b':'#7a9aa3';x.font=`700 22px ${SANS}`;x.textAlign='center';x.fillText(days[i],X+27,792);x.font=`500 15px ${MONO}`;x.fillText(on?'✓':'·',X+27,816);x.textAlign='left';}
  x.fillStyle='#e8f4f7';x.font=`600 26px ${SANS}`;x.fillText('Planned, written and posted',44,900);x.fillStyle='#9fbcc4';x.font=`400 22px ${SANS}`;x.fillText('Reels, carousels and stories in your voice.',44,936);}
 else{const u=t-5.6;let y=250;
  rr(x,44,206,W-88,0,0);x.fillStyle='#9fbcc4';x.font=`500 21px ${SANS}`;x.fillText('From a comment on your latest reel',44,222);
  MSG.forEach(([me,txt],i)=>{const k=Math.min(1,Math.max(0,(u-i*.9)/.35));if(!k)return;x.globalAlpha=k;x.font=`500 25px ${SANS}`;
   const words=txt.split(' '),lines=[];let l='';words.forEach(w=>{if(x.measureText(l+w).width>330){lines.push(l);l='';}l+=w+' ';});lines.push(l);
   const bw=Math.max(...lines.map(s=>x.measureText(s).width))+44,bh=lines.length*34+30,X=me?W-44-bw:44;rr(x,X,y+(1-k)*16,bw,bh,26);x.fillStyle=me?'#3fd0e0':'#16323a';x.fill();
   x.fillStyle=me?'#04161b':'#e8f4f7';lines.forEach((s,j)=>x.fillText(s.trim(),X+22,y+(1-k)*16+44+j*34));y+=bh+18;x.globalAlpha=1;});
  const k=Math.min(1,Math.max(0,(u-3.8)/.4));if(k){x.globalAlpha=k;rr(x,44,y+20,W-88,120,24);x.fillStyle='rgba(126,224,168,.14)';x.fill();x.strokeStyle='rgba(126,224,168,.6)';x.lineWidth=2;x.stroke();
   x.fillStyle='#7ee0a8';x.font=`700 28px ${SANS}`;x.fillText('New customer booked',72,y+70);x.fillStyle='#bfe9d0';x.font=`400 22px ${SANS}`;x.fillText('Replied for you, in your voice',72,y+106);x.globalAlpha=1;}}
 x.restore();stex.needsUpdate=true;}

// ---------- notifications that pop out around the phone
const ICO={reel:x=>{x.beginPath();x.moveTo(-8,-13);x.lineTo(-8,13);x.lineTo(13,0);x.closePath();x.fill();},post:x=>{x.lineWidth=5;x.strokeRect(-13,-13,26,26);},
 story:x=>{x.lineWidth=5;x.beginPath();x.arc(0,0,13,0,7);x.stroke();},dm:x=>{x.lineWidth=5;x.beginPath();x.roundRect(-15,-12,30,21,6);x.stroke();x.beginPath();x.moveTo(-6,9);x.lineTo(-9,17);x.lineTo(3,9);x.fill();},
 ok:x=>{x.lineWidth=6;x.beginPath();x.moveTo(-11,1);x.lineTo(-3,9);x.lineTo(12,-8);x.stroke();}};
function chip(icon,title,sub,green){const c=document.createElement('canvas');c.width=520;c.height=150;const x=c.getContext('2d');
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 const paint=()=>{x.clearRect(0,0,520,150);rr(x,4,4,512,142,40);x.fillStyle='rgba(10,34,42,.94)';x.fill();x.strokeStyle=green?'rgba(126,224,168,.8)':'rgba(169,225,236,.5)';x.lineWidth=3;x.stroke();
  x.fillStyle=green?'#7ee0a8':'#3fd0e0';x.beginPath();x.arc(75,75,40,0,7);x.fill();x.save();x.translate(75,75);x.fillStyle=x.strokeStyle='#04161b';x.lineCap=x.lineJoin='round';ICO[icon](x);x.restore();
  x.fillStyle='#f2f7f9';let fs=38;do{x.font=`700 ${fs}px ${SANS}`;}while(x.measureText(title).width>360&&--fs>24);x.fillText(title,138,70);x.fillStyle=green?'#a9ecc4':'#9fd0da';x.font=`400 27px ${SANS}`;x.fillText(sub,138,110);t.needsUpdate=true;};
 paint();document.fonts&&document.fonts.ready.then(paint);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(1.73,.5),new THREE.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthTest:false}));m.renderOrder=5;RIG.add(m);return m;}
// [icon, title, sub, green, appears at (s), side, height]
const CH=[['reel','Reel posted','Monday · scripted for you',0,.8,-1,1.15],['post','Carousel posted','Wednesday · in your voice',0,2.0,1,.35],['story','Stories queued','Friday · 3 frames',0,3.2,-1,-.45],
 ['dm','New DM from a comment','Replied in seconds',0,6.0,1,.9],['ok','Customer booked','Saturday, 3pm',1,9.4,-1,-1.15]].map(([i,a,b,g,at,side,y])=>({m:chip(i,a,b,g),at,side,y}));
// light shaft from the surface
const shaft=new THREE.Mesh(new THREE.PlaneGeometry(7,13),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:{value:0}},
 vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float t;varying vec2 u;void main(){float x=abs(u.x-.5)*2.;float w=mix(.95,.3,u.y);float a=pow(max(0.,1.-x/w),2.)*smoothstep(0.,.5,u.y)*(.11+.03*sin(t+u.y*5.)+.03*sin(u.x*40.+t*.6));gl_FragColor=vec4(.6,.93,1.,a);}'}));
shaft.position.set(0,2.2,-1.2);sc.add(shaft);
// drifting bits: bubbles and motes instead of rocks
const BITS=[];for(let i=0;i<(phone?70:150);i++){const b=i%4==0;const m=new THREE.Sprite(new THREE.SpriteMaterial({map:b?BT:DT,color:0xcff6fb,transparent:true,opacity:b?.5:.1+rn()*.3,depthWrite:false,blending:b?THREE.NormalBlending:THREE.AdditiveBlending}));
 m.userData={x:(rn()-.5)*16,z:-8+rn()*12,y0:rn()*12,sp:(b?.3:.06)+rn()*.2,ph:rn()*6};m.scale.setScalar(b?.06+rn()*.1:.03+rn()*.06);sc.add(m);BITS.push(m);}

// ---------- render
const comp=new EffectComposer(r);comp.addPass(new RenderPass(sc,cam));const bloom=new UnrealBloomPass(new THREE.Vector2(256,256),.3,.5,.95);comp.addPass(bloom);comp.addPass(new OutputPass());
let CZ=11,PORT=false,S=1,CX=1.15;const BOX=cv.parentElement;
function size(){const w=BOX.clientWidth,h=BOX.clientHeight;r.setSize(w,h,false);comp.setSize(w,h);cam.aspect=w/h;PORT=w/h<.8;
 CZ=PORT?13.2:9.6;S=PORT?1.0:1.0;CX=PORT?.86:.98;RIG.position.x=PORT?0:.32;PH.scale.setScalar(S);PH.position.y=PORT?.0:-.15;cam.updateProjectionMatrix();}
size();addEventListener('resize',size);
let px=0,py=0,mx=0,my=0;addEventListener('pointermove',e=>{px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1;},{passive:true});
const QT=+new URLSearchParams(location.search).get('t'),CYC=12.5;let T0=0,lastDraw=-1;
const ease=x=>{x=Math.min(1,Math.max(0,x));return 1-Math.pow(1-x,3);},pop=x=>{x=Math.min(1,Math.max(0,x));return 1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2);};
function frame(now){if(BOX.getBoundingClientRect().bottom<0)return requestAnimationFrame(frame);if(!T0)T0=now;const t=QT||(now-T0)/1000,c=t%CYC;
 mx+=(px-mx)*.05;my+=(py-my)*.05;
 PH.rotation.y=-.28+mx*.35+Math.sin(t*.5)*.05;PH.rotation.x=-.06+my*.12;PH.position.x=0;PH.position.z=Math.sin(t*.7)*.05;
 const fade=1-ease((c-11.6)/.7);
 const q=Math.round(c*20)/20;if(q!==lastDraw){lastDraw=q;drawScreen(c);}
 screen.material.opacity=Math.max(.0,fade*1)+0.0;
 CH.forEach((o,i)=>{const k=ease((c-o.at)/.5),gone=o.at<5.6?1-ease((c-5.4)/.4):1;const vis=Math.min(k,gone,fade);
  o.m.visible=vis>.01;o.m.material.opacity=vis;const sc_=S*(PORT?.8:.72)*(.6+.4*pop((c-o.at)/.5));o.m.scale.setScalar(sc_);
  o.m.position.set(o.side*CX*S+o.side*(1-k)*.4,(PH.position.y+o.y*S)+Math.sin(t*1.2+i)*.03,.55);o.m.quaternion.copy(cam.quaternion);});
 BITS.forEach(b=>{const d=b.userData,y=(d.y0+t*d.sp)%12;b.position.set(d.x+Math.sin(y+d.ph)*.15,y-6,d.z);});
 shaft.material.uniforms.t.value=t;
 cam.position.set(mx*.5,.1-my*.25,CZ);cam.lookAt(0,PORT?.15:0,0);
 comp.render();(still&&t>3)||requestAnimationFrame(frame);}
requestAnimationFrame(frame);
