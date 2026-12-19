const $=s=>document.querySelector(s),rm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover)').matches;
const I={siem:'M3 12h4l3-8 4 16 3-8h4',net:'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18',os:'M4 6h16v10H4zM8 20h8',vuln:'M12 3l9 16H3zM12 10v4M12 17v.5',tool:'M14 7l3-3 3 3-3 3M3 21l10-10',ti:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',web:'M4 5h16v14H4zM4 9h16',tech:'M4 7c0-2 16-2 16 0v10c0 2-16 2-16 0zM4 12c0 2 16 2 16 0'};
const S=[['Security Operations & SIEM','siem',['Wazuh','Log Monitoring','Security Alert Analysis','Alert Triage','Security Event Analysis','Threat Detection','Log Analysis','Incident Response Fundamentals','Security Operations']],
['Networking','net',['TCP/IP','DNS','HTTP/HTTPS','Firewall Fundamentals']],
['Linux & Operating Systems','os',['Kali Linux','Linux Fundamentals','Windows Fundamentals']],
['Vulnerability Assessment','vuln',['Vulnerability Assessment','Nessus','Nmap','Nikto','OWASP ZAP','Basic Risk Analysis']],
['Security Tools','tool',['Wireshark','Nmap','Burp Suite','Metasploit']],
['Threat Intelligence','ti',['VirusTotal','AlienVault OTX','IOC Analysis','MITRE ATT&CK','Malware Fundamentals']],
['Web Application Security','web',['OWASP Top 10','SQL Injection','XSS','CSRF','IDOR','Authentication & Access Control']],
['Security Technologies','tech',['EDR Fundamentals','IDS/IPS Fundamentals','Docker']]];
$('#sk').innerHTML=S.map(([t,i,l])=>`<div class="card r"><h3><svg viewBox="0 0 24 24"><path d="${I[i]}"/></svg>${t}</h3>${l.map(x=>`<span class="pill">${x}</span>`).join('')}</div>`).join('');
$('#yr').textContent=new Date().getFullYear();
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('v');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.r').forEach(el=>io.observe(el));
/* background: network + floating red embers */
if(!rm){const c=$('#bg'),x=c.getContext('2d');let W,H,P=[],E=[];
const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight;P=Array.from({length:Math.min(40,W/30|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25}));E=Array.from({length:Math.min(34,W/30|0)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.6,v:Math.random()*.35+.12,p:Math.random()*6}))};
rs();addEventListener('resize',rs);
(function f(t){x.clearRect(0,0,W,H);
P.forEach((a,i)=>{a.x=(a.x+a.vx+W)%W;a.y=(a.y+a.vy+H)%H;x.fillStyle='rgba(255,60,70,.55)';x.fillRect(a.x,a.y,2,2);for(let j=i+1;j<P.length;j++){const b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){x.strokeStyle='rgba(255,50,70,'+(.16*(1-d/130))+')';x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}});
E.forEach(e=>{e.y-=e.v;e.x+=Math.sin(t/1500+e.p)*.25;if(e.y<-8){e.y=H+8;e.x=Math.random()*W}const R=e.r*5,g=x.createRadialGradient(e.x,e.y,0,e.x,e.y,R);g.addColorStop(0,'rgba(255,80,60,.8)');g.addColorStop(1,'rgba(255,40,50,0)');x.fillStyle=g;x.fillRect(e.x-R,e.y-R,R*2,R*2)});
requestAnimationFrame(f)})(0);
setInterval(()=>{const k=$('#cur');k.style.opacity=k.style.opacity==='0'?1:0},550)}
/* mouse-follow perspective (desktop only) */
let mx=0,my=0;
if(fine&&!rm){const ph=$('.ph');addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(ph){ph.style.setProperty('--ry',mx*8+'deg');ph.style.setProperty('--rx',-my*6+'deg')}});
document.querySelectorAll('#skills .card,#focus .card,.proj,.cert,.tile').forEach(c=>{c.classList.add('tilt');const m=c.classList.contains('proj')?2.5:6;
c.addEventListener('pointermove',e=>{const b=c.getBoundingClientRect(),px=(e.clientX-b.left)/b.width,py=(e.clientY-b.top)/b.height;c.style.setProperty('--mx',px*100+'%');c.style.setProperty('--my',py*100+'%');c.style.transform='perspective(800px) rotateY('+(px-.5)*m+'deg) rotateX('+(.5-py)*m+'deg)'});
c.addEventListener('pointerleave',()=>c.style.transform='')})}
/* Procedural world textures: gunmetal oceans, brushed-silver raised continents, copper circuits */
function globeTextures(W){const H=W/2,s=W/2048;
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
const X=o=>(o+180)/360*W,Y=a=>(90-a)/180*H;
const LAND=[
[[-168,66],[-156,71],[-140,70],[-125,70],[-95,72],[-82,68],[-78,62],[-92,58],[-85,52],[-78,52],[-65,60],[-56,52],[-66,44],[-70,42],[-76,36],[-81,31],[-80,25],[-83,29],[-90,30],[-97,27],[-97,21],[-88,21],[-87,15],[-83,10],[-79,8],[-84,10],[-92,15],[-105,20],[-110,24],[-113,31],[-117,32],[-124,40],[-124,48],[-135,58],[-150,60],[-165,60]],
[[-55,60],[-45,60],[-22,70],[-20,80],[-40,83],[-65,80],[-70,76]],
[[-80,9],[-72,12],[-62,10],[-52,4],[-50,0],[-35,-6],[-39,-14],[-41,-22],[-48,-26],[-58,-35],[-65,-42],[-68,-52],[-72,-54],[-75,-45],[-73,-30],[-70,-18],[-76,-14],[-81,-5]],
[[-10,36],[-9,43],[-2,44],[-4,48],[2,51],[8,54],[10,58],[5,62],[15,68],[28,71],[45,68],[60,70],[75,73],[100,77],[115,74],[140,72],[160,70],[180,68],[180,64],[165,60],[156,52],[142,54],[135,44],[128,40],[122,38],[120,30],[122,25],[110,20],[106,10],[100,13],[103,2],[98,8],[92,22],[80,15],[77,8],[72,20],[67,25],[57,25],[50,30],[56,25],[59,22],[52,16],[43,13],[35,28],[34,31],[36,36],[27,37],[26,41],[22,37],[18,40],[12,38],[10,44],[3,43],[-1,37],[-6,36]],
[[-17,21],[-10,30],[-6,36],[10,37],[11,33],[20,31],[32,31],[34,28],[43,12],[51,12],[48,5],[40,-3],[40,-15],[35,-24],[32,-29],[27,-34],[19,-34],[15,-27],[12,-17],[13,-6],[9,4],[-4,5],[-8,4],[-13,8],[-17,15]],
[[114,-22],[122,-18],[130,-12],[137,-12],[142,-11],[146,-19],[153,-26],[150,-37],[141,-38],[132,-32],[116,-35]],
[[-180,-72],[180,-72],[180,-90],[-180,-90]],
[[-5,50],[2,51],[-2,58],[-6,56]],[[130,31],[141,36],[142,44],[137,37]],[[44,-25],[50,-15],[47,-13]],[[109,1],[118,7],[119,0],[110,-3]],[[95,5],[106,-6],[104,-6],[96,2]]];
const path=(g,p)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(X(q[0]),Y(q[1])):g.moveTo(X(q[0]),Y(q[1])));g.closePath()};
const all=g=>{g.beginPath();LAND.forEach(p=>{p.forEach((q,i)=>i?g.lineTo(X(q[0]),Y(q[1])):g.moveTo(X(q[0]),Y(q[1])));g.closePath()})};
const R=(a,b)=>a+Math.random()*(b-a);
const streaks=(g,n,a,l)=>{for(let i=0;i<n;i++){g.fillStyle=Math.random()<.5?'rgba(255,255,255,'+R(0,a)+')':'rgba(0,0,0,'+R(0,a*1.2)+')';g.fillRect(R(0,W),R(0,H),R(l*.3,l)*s,Math.max(1,s))}};
const m=mk(),mg=m.getContext('2d');mg.fillStyle='#000';mg.fillRect(0,0,W,H);mg.fillStyle=mg.strokeStyle='#fff';mg.lineWidth=5*s;mg.lineJoin='round';LAND.forEach(p=>{path(mg,p);mg.fill();mg.stroke()});
const md=mg.getImageData(0,0,W,H).data;
/* colour */
const col=mk(),cg=col.getContext('2d');cg.fillStyle='#171A20';cg.fillRect(0,0,W,H);streaks(cg,2500,.05,90);
cg.save();all(cg);cg.clip();cg.fillStyle='#B8C0CC';cg.fillRect(0,0,W,H);
for(let i=0;i<700;i++){const x=R(0,W),y=R(0,H),r=R(14,55)*s,gr=cg.createRadialGradient(x,y,0,x,y,r),d=Math.random()<.55;gr.addColorStop(0,d?'rgba(50,56,68,.2)':'rgba(255,255,255,.14)');gr.addColorStop(1,'rgba(0,0,0,0)');cg.fillStyle=gr;cg.fillRect(x-r,y-r,r*2,r*2)}
streaks(cg,5000,.12,150);cg.restore();
cg.strokeStyle='rgba(226,232,240,.55)';cg.lineWidth=2*s;cg.lineJoin='round';LAND.forEach(p=>{path(cg,p);cg.stroke()});
/* bump */
const bm=mk(),bg=bm.getContext('2d');bg.fillStyle='#303030';bg.fillRect(0,0,W,H);streaks(bg,2000,.06,90);bg.save();all(bg);bg.clip();bg.fillStyle='#bdbdbd';bg.fillRect(0,0,W,H);streaks(bg,5000,.22,150);bg.restore();
/* roughness */
const rg=mk(),rc=rg.getContext('2d');rc.fillStyle='#8f8f8f';rc.fillRect(0,0,W,H);streaks(rc,2000,.08,90);rc.save();all(rc);rc.clip();rc.fillStyle='#5c5c5c';rc.fillRect(0,0,W,H);streaks(rc,4000,.2,150);rc.restore();
/* copper circuits */
const em=mk(),eg=em.getContext('2d');eg.fillStyle='#000';eg.fillRect(0,0,W,H);eg.lineCap=eg.lineJoin='round';
const TR=[];for(let i=0;i<8;i++){let x=(760+Math.random()*200)*s,y=(470+Math.random()*150)*s;const pts=[[x,y]];for(let j=0;j<14;j++){const t=Math.random(),l=(30+Math.random()*55)*s;let dy=0;if(t>.45&&t<.85)dy=-l;else if(t>=.85)dy=l;if(dy<0&&y<400*s)dy=l;if(dy>0&&y>680*s)dy=-l;x+=l;y+=dy;pts.push([x,y])}TR.push(pts)}
[[5*s,.2,'#C58A48'],[1.5*s,1,'#C58A48']].forEach(([w,a,c])=>{eg.lineWidth=w;eg.strokeStyle=c;eg.globalAlpha=a;TR.forEach(p=>{eg.beginPath();p.forEach((q,i)=>i?eg.lineTo(q[0],q[1]):eg.moveTo(q[0],q[1]));eg.stroke()})});
eg.globalAlpha=1;eg.fillStyle='#E0A765';TR.forEach(p=>{const q=p[p.length-1];eg.beginPath();eg.arc(q[0],q[1],3.5*s,0,6.3);eg.fill()});
eg.strokeStyle='#C58A48';eg.lineWidth=1.6*s;for(let i=0;i<3;i++){const x=(850+Math.random()*600)*s,y=(440+Math.random()*220)*s;eg.strokeRect(x,y,30*s,30*s);eg.strokeRect(x+7*s,y+7*s,16*s,16*s)}
return{col,bm,rg,em,md,W,H}}
/* 3D cybersecurity globe: gunmetal Earth with raised silver continents, copper circuits and a mounted metal shield */
addEventListener('load',()=>{const cv=$('#globe');if(!window.THREE||!cv)return;
try{const T=THREE,sm=innerWidth<600,R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.1;R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const sz=()=>R.setSize(cv.clientWidth,cv.clientHeight,false);sz();addEventListener('resize',sz);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,50);cam.position.z=7.4;
/* studio reflections: cool silver soft-boxes, one crimson, one copper strip */
const es=new T.Scene();es.add(new T.Mesh(new T.SphereGeometry(10,16,16),new T.MeshBasicMaterial({color:0x1a1014,side:T.BackSide})));
const panel=(c,w,h,p,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(p[0],p[1],p[2]);m.lookAt(0,0,0);es.add(m)};
panel(0xB8C0CC,6,3,[-5,5,4],2.4);panel(0xB8C0CC,2,6,[6,0,-2],1.6);panel(0xE92746,5,4,[5,-1,-3],1.6);panel(0xC58A48,6,1,[0,-5,3],1.3);panel(0xB8C0CC,4,2,[0,6,-4],1.1);
const pm=new T.PMREMGenerator(R);sc.environment=pm.fromScene(es,.03).texture;pm.dispose();
sc.add(new T.AmbientLight(0x400B19,.7));
const kl=new T.DirectionalLight(0xdde4ee,1.3);kl.position.set(-4,4,5);kl.castShadow=true;kl.shadow.mapSize.set(sm?512:1024,sm?512:1024);Object.assign(kl.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:14});kl.shadow.bias=-.0006;sc.add(kl);
const rl=new T.PointLight(0xE92746,2.6,14);rl.position.set(4,2,-3);sc.add(rl);
const cl=new T.PointLight(0xC58A48,.8,12);cl.position.set(-3,-3,3);sc.add(cl);
const gc=document.createElement('canvas');gc.width=gc.height=128;const gx=gc.getContext('2d'),gr=gx.createRadialGradient(64,64,0,64,64,64);
gr.addColorStop(0,'rgba(233,39,70,.45)');gr.addColorStop(.5,'rgba(64,11,25,.3)');gr.addColorStop(1,'rgba(64,11,25,0)');gx.fillStyle=gr;gx.fillRect(0,0,128,128);
const glow=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(gc),transparent:true,depthWrite:false,blending:T.AdditiveBlending}));glow.scale.set(6.4,6.4,1);glow.position.z=-2.5;sc.add(glow);
const RT=new T.Group();sc.add(RT);
/* Earth with real raised continents */
const G=new T.Group();RT.add(G);
const tx=globeTextures(sm?1024:2048),an=R.capabilities.getMaxAnisotropy(),tex=c=>{const t=new T.CanvasTexture(c);t.anisotropy=an;return t};
const ct=tex(tx.col),et=tex(tx.em);ct.encoding=et.encoding=T.sRGBEncoding;
const gmat=new T.MeshStandardMaterial({map:ct,bumpMap:tex(tx.bm),bumpScale:1.5,roughnessMap:tex(tx.rg),roughness:1,metalness:.85,emissiveMap:et,emissive:0xffffff,emissiveIntensity:1.3,envMapIntensity:1});
const geo=new T.SphereGeometry(1.6,sm?96:160,sm?48:80),pa=geo.attributes.position,ua=geo.attributes.uv,W=tx.W,H=tx.H,md=tx.md,dd=Math.max(2,W/512|0),off=[[0,0],[dd,0],[-dd,0],[0,dd],[0,-dd]];
for(let i=0;i<pa.count;i++){const px=Math.min(W-1,ua.getX(i)*W|0),py=Math.min(H-1,(1-ua.getY(i))*H|0);let l=0;off.forEach(o=>{const x=Math.max(0,Math.min(W-1,px+o[0])),y=Math.max(0,Math.min(H-1,py+o[1]));if(md[(y*W+x)*4]>128)l++});const h=1+l/5*.028;pa.setXYZ(i,pa.getX(i)*h,pa.getY(i)*h,pa.getZ(i)*h)}
geo.computeVertexNormals();
const earth=new T.Mesh(geo,gmat);earth.receiveShadow=true;G.add(earth);
/* red rim light (fresnel) */
RT.add(new T.Mesh(new T.SphereGeometry(1.66,64,48),new T.ShaderMaterial({uniforms:{c:{value:new T.Color(0xE92746)}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
vertexShader:'varying vec3 n;varying vec3 v;void main(){n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
fragmentShader:'uniform vec3 c;varying vec3 n;varying vec3 v;void main(){float f=pow(1.-max(dot(n,v),0.),3.);gl_FragColor=vec4(c*f*.9,f*.8);}'})));
/* thin crimson orbit arc */
const ring=new T.Mesh(new T.TorusGeometry(2.2,.006,6,160,4.6),new T.MeshBasicMaterial({color:0xE92746,transparent:true,opacity:.8}));ring.rotation.set(1.15,.2,.3);sc.add(ring);
/* a few silver and copper network nodes */
const Nw=new T.Group();sc.add(Nw);const nodes=[],mS=new T.MeshStandardMaterial({color:0xB8C0CC,metalness:1,roughness:.2}),mC=new T.MeshStandardMaterial({color:0xC58A48,metalness:1,roughness:.25}),ng=new T.SphereGeometry(1,16,16);
for(let i=0;i<12;i++){const u=Math.random()*2-1,a=Math.random()*6.283,r=2+Math.random()*.35,q=Math.sqrt(1-u*u),p=new T.Vector3(q*Math.cos(a),u,q*Math.sin(a)).multiplyScalar(r);nodes.push(p);const m=new T.Mesh(ng,i%4?mS:mC);m.scale.setScalar(.04+Math.random()*.04);m.position.copy(p);Nw.add(m)}
const l1=[],l2=[];nodes.forEach((a,i)=>nodes.forEach((b,j)=>{if(j>i&&a.distanceTo(b)<2)((i+j)%3?l1:l2).push(a,b)}));
Nw.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(l1),new T.LineBasicMaterial({color:0xB8C0CC,transparent:true,opacity:.35})),new T.LineSegments(new T.BufferGeometry().setFromPoints(l2),new T.LineBasicMaterial({color:0xC58A48,transparent:true,opacity:.5})));
/* shield mounted into the front of the globe */
const SH=new T.Group();RT.add(SH);
const sp=k=>{const s=new T.Shape();s.moveTo(0,.9*k);s.lineTo(.7*k,.65*k);s.lineTo(.7*k,.1*k);s.bezierCurveTo(.7*k,-.45*k,.3*k,-.8*k,0,-.95*k);s.bezierCurveTo(-.3*k,-.8*k,-.7*k,-.45*k,-.7*k,.1*k);s.lineTo(-.7*k,.65*k);s.lineTo(0,.9*k);return s};
const bc=document.createElement('canvas');bc.width=bc.height=256;const bx=bc.getContext('2d');bx.fillStyle='#8a8a8a';bx.fillRect(0,0,256,256);for(let i=0;i<900;i++){bx.fillStyle=Math.random()<.5?'rgba(255,255,255,'+Math.random()*.12+')':'rgba(0,0,0,'+Math.random()*.12+')';bx.fillRect(Math.random()*256,Math.random()*256,20+Math.random()*120,1)}
const bt=new T.CanvasTexture(bc);bt.wrapS=bt.wrapT=T.RepeatWrapping;bt.repeat.set(3,3);
const sil=new T.MeshStandardMaterial({color:0xB8C0CC,metalness:1,roughness:.6,roughnessMap:bt,bumpMap:bt,bumpScale:.6,envMapIntensity:1.1});
SH.add(new T.Mesh(new T.ExtrudeGeometry(sp(.62),{depth:.16,bevelEnabled:true,bevelThickness:.04,bevelSize:.035,bevelSegments:4,curveSegments:16}),sil));
const plate=new T.Mesh(new T.ExtrudeGeometry(sp(.5),{depth:.02,bevelEnabled:false}),new T.MeshStandardMaterial({color:0x6b727d,metalness:1,roughness:.45}));plate.position.z=.2;SH.add(plate);
const op=sp(.545).getPoints(48).map(p=>new T.Vector3(p.x,p.y,.208)),oc=new T.CatmullRomCurve3(op,true);
SH.add(new T.Mesh(new T.TubeGeometry(oc,200,.011,6,true),new T.MeshBasicMaterial({color:0xE92746})),new T.Mesh(new T.TubeGeometry(oc,200,.03,6,true),new T.MeshBasicMaterial({color:0xE92746,transparent:true,opacity:.22,blending:T.AdditiveBlending,depthWrite:false})));
const kh=new T.MeshBasicMaterial({color:0xE92746}),kc=new T.Mesh(new T.CircleGeometry(.065,24),kh);kc.position.set(0,.13,.225);const ks=new T.Shape();ks.moveTo(-.025,.1);ks.lineTo(.025,.1);ks.lineTo(.05,-.16);ks.lineTo(-.05,-.16);const kst=new T.Mesh(new T.ShapeGeometry(ks),kh);kst.position.z=.225;SH.add(kc,kst);
SH.traverse(o=>{if(o.isMesh&&o.material!==kh)o.castShadow=true});
SH.scale.setScalar(1.25);SH.position.set(0,0,1.47);
let vis=true,cx=0,cy=0;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
const draw=t=>{cx+=(mx-cx)*.05;cy+=(my-cy)*.05;G.rotation.y=-1.9+t*.00011;G.rotation.x=.2;RT.rotation.y=cx*.35;RT.rotation.x=cy*.25;Nw.rotation.y=-t*.00005+cx*.3;Nw.rotation.x=cy*.2;ring.rotation.z=.3+t*.00018;gmat.emissiveIntensity=1.2+.2*Math.sin(t*.002);R.render(sc,cam)};
if(rm){draw(0);return}
(function L(t){requestAnimationFrame(L);if(!vis||document.hidden)return;draw(t)})(0)}catch(e){cv.style.display='none'}});
/* certificate filters + full-size viewer */
document.querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;document.querySelectorAll('.ccard').forEach(c=>{c.hidden=!(f==='all'||c.dataset.c===f)})}));
const lb=$('#lb'),lbi=$('#lbi');
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>{const im=document.querySelector('img[data-id="'+b.dataset.open+'"]');if(!im||!lb.showModal)return;lbi.src=im.currentSrc||im.src;lbi.alt=im.alt;lb.showModal()}));
lb.addEventListener('click',e=>{if(e.target!==lbi)lb.close()});
