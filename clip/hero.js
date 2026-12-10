// Clip page hero: a 3D phone turns a raw stream into a styled clip, counts views, then shows an example payout.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,cv=document.getElementById('ph');
const r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.toneMapping=THREE.ACESFilmicToneMapping;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,100),RIG=new THREE.Group();sc.add(RIG);
{const es=new THREE.Scene(),pnl=(w,h,col,k,pos)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(...pos);m.lookAt(0,0,0);es.add(m);};
 pnl(10,4,0xdff7fb,3,[0,9,-3]);pnl(9,6,0x9fdfea,.5,[0,3,9]);pnl(1,9,0xbfeff7,2,[-7,2,4]);pnl(1,9,0xbfeff7,2,[7,2,4]);sc.environment=new THREE.PMREMGenerator(r).fromScene(es,.03).texture;}
sc.add(new THREE.HemisphereLight(0x6fd0e0,0x02121a,.8));
const SANS='IT,"Inter Tight",system-ui,sans-serif',MONO='JB,"JetBrains Mono",monospace',rr=(x,X,Y,W,H,R)=>{x.beginPath();x.roundRect(X,Y,W,H,R);};
const cl=x=>Math.min(1,Math.max(0,x)),eo=x=>1-Math.pow(1-cl(x),3),back=x=>{x=cl(x);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2);};
// phone
const PW=1.72,PH=3.5,P=new THREE.Group();RIG.add(P);
P.add(new THREE.Mesh(new RoundedBoxGeometry(PW,PH,.16,6,.2),new THREE.MeshPhysicalMaterial({color:0x0b2a33,metalness:.85,roughness:.25,clearcoat:1,envMapIntensity:1.4})));
const rim=new THREE.Mesh(new RoundedBoxGeometry(PW+.03,PH+.03,.1,6,.21),new THREE.MeshPhysicalMaterial({color:0x6fd6e6,metalness:1,roughness:.18,envMapIntensity:1.6}));rim.position.z=-.02;P.add(rim);
const SC=document.createElement('canvas');SC.width=540;SC.height=1140;const x=SC.getContext('2d'),stex=new THREE.CanvasTexture(SC);stex.colorSpace=THREE.SRGBColorSpace;stex.anisotropy=8;
const scr=new THREE.Mesh(new THREE.PlaneGeometry(PW-.1,PH-.1),new THREE.MeshBasicMaterial({map:stex,toneMapped:false,transparent:true}));scr.position.z=.082;P.add(scr);
const W=540,H=1140,T=11,HOOK=['HE DID','NOT','JUST DO','THAT'];
function scene(X,Y,w,h,t){   // a stand-in for footage: sky, sun, skyline, a car streaking past
 x.save();rr(x,X,Y,w,h,18);x.clip();const g=x.createLinearGradient(0,Y,0,Y+h);g.addColorStop(0,'#1c4f7a');g.addColorStop(.6,'#e58b5a');g.addColorStop(1,'#2a1630');x.fillStyle=g;x.fillRect(X,Y,w,h);
 x.fillStyle='#ffe2a8';x.beginPath();x.arc(X+w*.68,Y+h*.52,h*.12,0,7);x.fill();x.fillStyle='#0d1422';
 for(let i=0;i<9;i++){const bw=w/8,bh=h*(.2+.25*Math.abs(Math.sin(i*2.3)));x.fillRect(X+((i*bw-t*14)%(w+bw)+w+bw)%(w+bw)-bw,Y+h*.78-bh,bw*.86,bh);}
 x.fillRect(X,Y+h*.78,w,h*.22);x.fillStyle='#3fd0e0';const cx=X+((t*.55)%1)*(w+140)-70;rr(x,cx,Y+h*.8,110,26,12);x.fill();x.fillStyle='rgba(63,208,224,.3)';x.fillRect(cx-90,Y+h*.81,90,8);x.restore();}
function draw(t){x.clearRect(0,0,W,H);rr(x,0,0,W,H,56);x.save();x.clip();x.fillStyle='#07141a';x.fillRect(0,0,W,H);
 const b=eo((t-2.6)/.7),c=eo((t-5.6)/.6);                      // b: reframed to a vertical clip, c: results
 const fx=30*(1-b),fy=150+(-150)*b,fw=W-60*(1-b),fh=270+(H-270)*b;scene(fx,fy,fw,fh,t);
 x.textAlign='center';
 if(b<1){x.globalAlpha=1-b;x.fillStyle='#ff5a5a';x.beginPath();x.arc(54,104,8,0,7);x.fill();x.textAlign='left';x.fillStyle='#e8f4f7';x.font=`600 22px ${MONO}`;x.fillText('RAW STREAM · 3:42:10',72,112);
  const ty=470;x.fillStyle='rgba(169,225,236,.14)';rr(x,30,ty,W-60,54,10);x.fill();for(let i=0;i<34;i++){x.fillStyle=`rgba(169,225,236,${.2+.5*Math.abs(Math.sin(i*1.7))})`;x.fillRect(40+i*13.6,ty+27-Math.abs(Math.sin(i*1.7))*20,6,Math.abs(Math.sin(i*1.7))*40);}
  const sx=40+eo(t/2.2)*300;x.strokeStyle='#3fd0e0';x.lineWidth=5;rr(x,sx,ty-8,110,70,10);x.stroke();x.fillStyle='rgba(63,208,224,.2)';x.fill();
  x.textAlign='center';x.fillStyle='#e8f4f7';x.font=`700 30px ${SANS}`;x.fillText('Finding the best 30 seconds',W/2,600);x.fillStyle='#8fb3bb';x.font=`500 22px ${SANS}`;x.fillText('Claude watches the stream for you',W/2,640);x.globalAlpha=1;}
 if(b>0){x.globalAlpha=b*(1-c*.75);HOOK.forEach((s,i)=>{const k=back((t-3.2-i*.35)/.3);if(k<=0)return;x.save();x.translate(W/2,430+i*92);x.scale(k,k);x.font=`800 74px ${SANS}`;const tw=x.measureText(s).width;
   if(i==1){rr(x,-tw/2-18,-66,tw+36,86,12);x.fillStyle='#3fd0e0';x.fill();x.fillStyle='#04161b';}else x.fillStyle='#fff';x.fillText(s,0,0);x.restore();});
  x.fillStyle='rgba(255,255,255,.3)';rr(x,40,H-70,W-80,8,4);x.fill();x.fillStyle='#fff';rr(x,40,H-70,(W-80)*((t-2.6)/3%1),8,4);x.fill();x.globalAlpha=1;}
 if(c>0){x.globalAlpha=c;x.fillStyle='rgba(3,12,16,.82)';x.fillRect(0,0,W,H);const v=Math.round(eo((t-5.8)/3)*100000),pay=eo((t-9)/.5);
  x.fillStyle='#8fb3bb';x.font=`600 24px ${MONO}`;x.fillText('VERIFIED VIEWS',W/2,330);x.fillStyle='#fff';x.font=`800 104px ${SANS}`;x.fillText(v.toLocaleString('en-US'),W/2,450);
  x.fillStyle='rgba(169,225,236,.15)';rr(x,60,500,W-120,16,8);x.fill();x.fillStyle='#3fd0e0';rr(x,60,500,(W-120)*v/100000,16,8);x.fill();
  if(pay>0){x.globalAlpha=c*pay;const y=600+(1-pay)*30;rr(x,60,y,W-120,230,34);x.fillStyle='rgba(126,224,168,.16)';x.fill();x.strokeStyle='rgba(126,224,168,.8)';x.lineWidth=3;x.stroke();
   x.fillStyle='#7ee0a8';x.font=`800 120px ${SANS}`;x.fillText('$100',W/2,y+130);x.fillStyle='#bfe9d0';x.font=`500 22px ${SANS}`;x.fillText('Example at $1 per 1,000 views',W/2,y+180);x.fillText('before fees',W/2,y+208);}
  x.globalAlpha=1;}
 x.textAlign='left';x.restore();stex.needsUpdate=true;}
// pop-out notes around the phone: [title, sub, green, appears at, side, height]
function chip(title,sub,green){const c=document.createElement('canvas');c.width=520;c.height=150;const g=c.getContext('2d'),t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 const paint=()=>{g.clearRect(0,0,520,150);g.beginPath();g.roundRect(4,4,512,142,40);g.fillStyle='rgba(10,34,42,.95)';g.fill();g.strokeStyle=green?'rgba(126,224,168,.85)':'rgba(169,225,236,.5)';g.lineWidth=3;g.stroke();
  g.fillStyle=green?'#7ee0a8':'#3fd0e0';g.beginPath();g.arc(72,75,34,0,7);g.fill();g.strokeStyle='#04161b';g.lineWidth=7;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(58,76);g.lineTo(68,87);g.lineTo(88,63);g.stroke();
  g.fillStyle='#f2f7f9';g.font=`700 36px ${SANS}`;g.fillText(title,126,68);g.fillStyle=green?'#a9ecc4':'#9fd0da';g.font=`500 25px ${SANS}`;g.fillText(sub,126,108);t.needsUpdate=true;};
 paint();document.fonts&&document.fonts.ready.then(paint);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(1.73,.5),new THREE.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthTest:false}));m.renderOrder=5;RIG.add(m);return m;}
const CH=[['Campaign joined','Pays per 1,000 views',0,.5,-1,1.5],['Edited with Claude','Cut, captions, hook',0,3.4,1,1.12],['Posted','TikTok · Reels · Shorts',0,5.2,-1,-1.2],['Views verified','Counted by the campaign',0,8.2,1,-1.45],['Payout: $100','Example, before fees',1,9.4,-1,-1.62]].map(([a,b,g,at,side,y])=>({m:chip(a,b,g),at,side,y}));
let w=0,h=0,px=0,mx=0,T0=0;const QT=+new URLSearchParams(location.search).get('t');
addEventListener('pointermove',e=>px=e.clientX/innerWidth*2-1,{passive:true});
function frame(now){requestAnimationFrame(frame);const cw=cv.clientWidth,ch=cv.clientHeight;if(!cw)return;
 if(cw!=w||ch!=h){w=cw;h=ch;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();const tan=Math.tan(15*Math.PI/180);cam.position.z=Math.max(4.2/(2*tan),(cam.aspect<.95?3.4:5.1)/(2*tan*cam.aspect));}
 const b=cv.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)return;
 if(!T0)T0=now;const t=QT||(still?10.4:((now-T0)/1000)%T);mx+=(px-mx)*.05;
 draw(t);P.rotation.y=-.22+mx*.25+Math.sin(now/2600)*.05;P.rotation.x=.04;P.position.y=Math.sin(now/1900)*.04;
 CH.forEach(({m,at,side,y},i)=>{const k=back((t-at)/.45)*(1-cl((t-(T-.5))/.4));m.visible=k>.01;const n=cam.aspect<.95;m.scale.setScalar(Math.max(.001,k*(n?.74:1)));m.position.set(side*(n?1.02:1.62),y+Math.sin(now/1500+i)*.03,.5);});
 r.render(sc,cam);}
requestAnimationFrame(frame);
