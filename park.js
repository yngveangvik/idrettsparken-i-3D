
(()=>{
const {cos,sin,PI:P,hypot:H,atan2}=Math,T=P*2,deg=P/180;
let seed=1309;
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function pick(a){return a[Math.floor(rnd()*a.length)]}
const snow=0xf9f8ec,rail=0x586665,steel=0xb6c1c5,asph=0x969ca0,pave=0xc8c5b9,glass=0x426573,ink=0x343e48,timber=0x88654d,grass=0xa6bb86,red=0x944037,clay=0xbc5948,coal=0x293743,reed=0x5f8347;
let night=false;
// Innblanding av lys og mørk bark uten å endre øvrig vegetasjon
let barkSeed=48291;
function mulch33(a,b,c){
 face(0x85563a,a,b,c);
 const rand=()=> (barkSeed=barkSeed*16807%2147483647)/2147483647;
 const mix=(u,v)=>a.map((x,j)=>x+(b[j]-x)*u+(c[j]-x)*v+(j===2?.009:0));
 const n=Math.abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))*7;
 for(let i=0;i<n;i++){
  const u=rand()*.97,v=rand()*(.97-u),r=.006+rand()*.014;
  face([0x71432e,0x986848,0x634330,0xad7950][i%4],mix(u,v),mix(u+r,v),mix(u,v+r))
 }
}
let assembly30=null;
const fixed30=new WeakMap();
function register30(item){
 if(assembly30)fixed30.set(item,assembly30);return item
}
function localBase30(){
 const p=v(0,0,0);
 assembly30=p
}
const fixtures=[],litGlass=new WeakSet();
function street(x,y,h){fixtures.push(register30([...v(x,y,h),0,0,0]))}
function glazing(c,...p){
 const start=tri.length;face(c,...p);
 for(let j=start;j<tri.length;j++)litGlass.add(tri[j])
}
function windowPane(c,x,y,u,b,z,h){glazing(c,[x,y,z],[u,b,z],[u,b,z+h],[x,y,z+h])}
let X=0,Y=0,A=0,B=1,Z=0,group="",tri=[],names=[];
function frame(x=0,y=0,a=0,z=0){X=x;Y=y;A=sin(a);B=cos(a);Z=z}
function set(g,x,y,a,z){group=g;if(!names.includes(g))names.push(g);frame(x,y,a,z)}
function v(x,y,z){return [X+B*x-A*y,Z+z,Y+A*x+B*y]}
function face(c,...p){let a=p.map(q=>v(...q));for(let i=2;i<a.length;i++)tri.push(register30([c,group,a[0],a[i-1],a[i]]))}
function flat(c,z,...p){face(c,...p.map(q=>[q[0],q[1],z]))}
function rect(c,x,y,w,d,z){let a=w/2,b=d/2;flat(c,z,[x-a,y-b],[x-a,y+b],[x+a,y+b],[x+a,y-b])}
function box(c,x,y,w,d,z,h,roof=c){
let a=x-w/2,b=x+w/2,e=y-d/2,f=y+d/2,k=z+h;
rect(roof,x,y,w,d,k);face(c,[a,e,z],[b,e,z],[b,f,z],[a,f,z]);
face(c,[a,f,z],[b,f,z],[b,f,k],[a,f,k]);face(c,[b,e,z],[a,e,z],[a,e,k],[b,e,k]);face(c,[b,f,z],[b,e,z],[b,e,k],[b,f,k]);face(c,[a,e,z],[a,f,z],[a,f,k],[a,e,k])}
function line(c,x,y,u,v,w,z){let d=H(u-x,v-y)||1,i=(y-v)*w/2/d,j=(u-x)*w/2/d;flat(c,z,[x+i,y+j],[u+i,v+j],[u-i,v-j],[x-i,y-j])}
function wall(c,x,y,u,b,z,h){face(c,[x,y,z],[u,b,z],[u,b,z+h],[x,y,z+h])}
function path(c,p,w,z,round=true){
 // Korte avrundinger ved knekkpunkter. Endepunkter og feltlinjer beholdes.
 if(round&&p.length>2&&w>=2){
  const pts=[p[0]];
  for(let i=1;i<p.length-1;i++){
   const a=p[i-1],b=p[i],d=p[i+1],l=H(a[0]-b[0],a[1]-b[1]),r=H(d[0]-b[0],d[1]-b[1]);
   const cut=Math.min(.33*l,.33*r,.76*w);
   if(cut<.44){pts.push(b);continue}
   for(let k=0;k<=4;k++){const t=k/4;
    pts.push(b.map((v,j)=>v+cut*((1-t)**2*(a[j]-v)/l+t*t*(d[j]-v)/r)))}
  }
  p=pts.concat([p.at(-1)])
 }
for(let i=1;i<p.length;i++)line(c,...p[i-1],...p[i],w,z);if(round)for(let [a,b] of p.slice(1,-1))disc(c,a,b,w/2,z+.001,12)}
function arc(c,x,y,r,w,z,a=0,b=T,n=50){let p=[];for(let j=0;j<=n;j++){let t=a+(b-a)*j/n;p.push([x+r*cos(t),y+r*sin(t)])}path(c,p,w,z,false)}
function disc(c,x,y,r,z,n=16){let p=[];for(let j=0;j<n;j++)p.push([x+r*cos(-T*j/n),y+r*sin(-T*j/n)]);flat(c,z,...p)}
function pole(c,x,y,z,r,h,t=r,n=7){let p=[],q=[];for(let j=0;j<n;j++){let a=-j*T/n;p.push([x+r*cos(a),y+r*sin(a),z]);q.push([x+t*cos(a),y+t*sin(a),z+h])}
for(let j=0;j<n;j++){let i=(j+1)%n;face(c,p[j],p[i],q[i],q[j])}face(c,...q)}
function ridge(c,rc,x,y,w,d,z,h,r){
box(c,x,y,w,d,z,h);let a=x-w/2,b=x+w/2,e=y-d/2,f=y+d/2,l=z+h,k=l+r;
face(c,[a,f,l],[b,f,l],[x,f,k]);face(c,[b,e,l],[a,e,l],[x,e,k]);
for(let i of [-1,1]){let u=x+i*(w/2+.3);face(rc,[u,e-.35,l],[u,f+.35,l],[x,f+.35,k+.12],[x,e-.35,k+.12])}}
function fence(x,y,u,b,h=1,c=rail,z=.13,steps=3,ends=true){
let n=Math.ceil(H(u-x,b-y)/4);for(let j=ends?0:1;j<=(ends?n:n-1);j++)box(c,x+(u-x)*j/n,y+(b-y)*j/n,.099,.099,z,h+.07);
for(let j=1;j<=steps;j++)wall(c,x,y,u,b,z+j*h/steps-.065,.074)}
function tree(x,y,h=7,z=0,pine=false){
const form=Math.abs(Math.round(x*31+y*17+h*8))%3;
h*=.97+.055*sin(2.1*x+y);
let r=h*(.228+rnd()*.103)*[1,.81,1.06][form];pole(0x75543a,x,y,z,.19,h*.64,.12,5);
if(pine){for(let j=0;j<3;j++)pole(pick([0x395b4d,0x486955,0x4e715e]),x,y,z+h*(.19+j*.19),r*(.82-.15*j),h*.45,.04,7);return}
let c=pick([0x759258,0x698955,0x597956,0x829d60,0x92a962,0x547b61]),rings=[];
const crowns=[[[.28,.22],[.44,.9],[.71,1],[.91,.64],[.99,.12]],[[.24,.34],[.41,.87],[.63,1],[.85,.73],[1,.09]],[[.4,.27],[.5,.91],[.69,1],[.85,.77],[.92,.24]]];
for(let [s,k] of crowns[form]){let pp=[];for(let i=0;i<7;i++){let a=-T*i/7+s*.8,b=k*r*(.85+rnd()*.28);pp.push([x+b*cos(a)+.12*r*s*sin(x),y+b*sin(a)+.1*r*s*cos(y),z+h*(s+rnd()*.063)])}
if(rings.length)for(let i=0;i<7;i++){let j=(i+1)%7;face(c,rings[i],rings[j],pp[j],pp[i])}rings=pp}face(c,...rings)}
function lamp(x,y,h=17,s=1){
 fixtures.push(register30([...v(x+s*.24,y,h+.3),h,B*s,A*s]));
pole(steel,x,y,0,.202,h,.105);box(rail,x,y,.32,2.7,h-.2,.18);for(let i=-1;i<2;i++){box(ink,x,y+i*.85,.4,.74,h,.57);box(snow,x+s*.21,y+i*.85,.038,.67,h+.03,.49)}box(pave,x,y,.55,.55,-.7,1.3)}
function goal(x,y,s,w=7.32,h=2.44){let u=y+s*2;for(let e of [-1,1]){box(snow,x+e*w/2,y,.14,.14,.18,h);box(steel,x+e*w/2,u,.08,.08,.18,h-.32);box(steel,x+e*w/2,y+s, .09,2,.18,.09);face(steel,[x+e*w/2,y,h+.18],[x+e*w/2,u,h-.14],[x+e*w/2,u,h-.26],[x+e*w/2,y,h+.06])}
box(snow,x,y,w+.13,.14,h+.1,.14);box(steel,x,u,w,.08,.18,.09);
for(let i=0;i<=18;i++)wall(0xc8d5c9,x-w/2+i*w/18,u,x-w/2+i*w/18+.026,u,.19,h-.33);
for(let i=1;i<=7;i++)wall(0xc8d5c9,x-w/2,u,x+w/2,u,.18+i*(h-.32)/7,.024)}
function pitch(w,d,art,mini=false,infield=false){
let bw=w+ (mini?6:art?9:3),bd=d+(mini?7:art?10:4),l=d/2,b=w/2,wh=infield?.24:.425;
let g1=art?0x367b60:0x7fa65e,g2=art?0x3c8165:0x85ac64;
if(art)box(0x677475,0,0,bw+1.45,bd+1.45,-.65,.77);
if(infield){
 // Følg innerste løpebane frem til den rette gresskanten bak målene.
 const radius=rad-.28-6*1.19-.46;
 for(const [r,end,z,c] of [[radius+.12,54.12,.14,0xd8d9bc],[radius,54,.16,0x789f58]]){
 rect(c,0,0,2*r,2*straight,z);
 for(let sign of [-1,1])for(let j=0;j<12;j++){
 let a=(end-straight)*j/12,b=(end-straight)*(j+1)/12,
 u=Math.sqrt(r*r-a*a),v=Math.sqrt(r*r-b*b);
 flat(c,z,[-u,sign*(straight+a)],[u,sign*(straight+a)],[v,sign*(straight+b)],[-v,sign*(straight+b)])}
 }
}else rect(art?0x327558:0x789f58,0,0,bw,bd,.16);
for(let i=0;i<14;i++)rect(i%2?g1:g2,0,(i-6.5)*d/14,w,d/14,.175);
let L=(...a)=>line(snow,...a,wh,.206);
L(-b,0,b,0);arc(snow,0,0,mini?6:9.15,wh,.206);disc(snow,0,0,.36,.21);
for(let s of [-1,1]){
L(s*b,-l,s*b,l);L(-b,s*l,b,s*l);let p=mini?10:16.5,f=mini?10.5:20.16;
for(let [i,j] of (mini?[[p,f]]:[[p,f],[5.5,9.16]])){L(-j,s*(l-i),j,s*(l-i));for(let k of [-1,1])L(k*j,s*l,k*j,s*(l-i))}
disc(snow,0,s*(l-(mini?8:11)),.3,.224);if(!mini)arc(snow,0,s*(l-11),9.15,wh,.212,-s*P/2-.925,-s*P/2+.925,24);
goal(0,s*l,s,mini?5:7.32,mini?2:2.44);
for(let k of [-1,1]){let a=atan2(-s,-k);arc(snow,k*b,s*l,1,.15,.216,a-P/4,a+P/4,7);pole(snow,k*b,s*l,.18,.039,1.5);wall(0xf5b433,k*b,s*l,k*b+.55,s*l,1.35,.33)}
if(art){let a=s*bw/2,t=bd/2,b=bw/2;
 if(!mini&&s<0){
 for(let [l,r] of [[-t,-14.7],[-7.3,7.3],[14.7,t]])plank(a,l,a,r)}
 else {plank(a,-t,a,t-6);plank(a,t-3.2,a,t)}
 plank(-b,s*t,-b+3,s*t);plank(-b+5.7,s*t,b,s*t);
 fence(-14,s*t,14,s*t,3.48,rail,1.30,5);

if(mini){for(let j of [-24,24])lamp(a+s*.89,j,14,-s)}else for(let j of [-1,0,1])lamp(a+s*1.2,j*42,17,-s);
if(!mini&&s===-1)for(let r of [-1,1])dugout(s,a,r*11);
}}}

set("Landskap");

// Ytterkant langs Gammelosveien i samme plansystem som resten av modellen.
const nw=(u,v)=>[-418+(.8*(u-400)+.6*(v-320))/3.353,-118+(-.6*(u-400)+.8*(v-320))/3.353];
const bend5=[];
function corner5(a,b,c,d){
for(let j=bend5.length?1:0;j<=26;j++){
 let t=j/26,h=1-t;bend5.push(a.map((v,i)=>v*h*h*h+3*b[i]*h*h*t+3*c[i]*h*t*t+d[i]*t*t*t))}}
corner5([0,171],[144,177],[333,215],[470,217]);
corner5([470,217],[577,219],[643,156],[659,44]);
const curb5=bend5.map(([u,v],i)=>{
 let a=bend5[Math.max(i-1,0)],b=bend5[Math.min(i+1,bend5.length-1)],dx=b[0]-a[0],dy=b[1]-a[1],l=H(dx,dy);
 return [0,1.4,23.3,24.7,30.6].map(k=>nw(u-k*dy/l,v+k*dx/l))});
const jo=(x,y)=>[cos(.36)*x+sin(.36)*y,-117-sin(.36)*x+cos(.36)*y];
const geo=[jo(91,-50),jo(86.0,19.5),[92.7,-115],[95.35,-108.8],[96.1,-105.4],[96.25,-101.7],[94.35,23],[94.05,30],[91.7,67],[87,142]];
const knots31=[[87,142],[17,131.2],[-38,121.5],[-120,107.6],[-149,101.5],[-183,90],[-335,11],[-377,-10],[-391,-15.5],[-402,-18.5],[-443,-19.5],[-484,-28.5]];
const south=[knots31[0],knots31[1],knots31[2]];
for(let i=3;i<knots31.length-1;i++){
 const p=knots31[i],toward=q=>{let t=Math.min(.43,17/H(q[0]-p[0],q[1]-p[1]));return p.map((v,j)=>v+t*(q[j]-v))};
 const a=toward(knots31[i-1]),b=toward(knots31[i+1]);
 for(let k=0;k<=10;k++){let t=k/10;south.push(p.map((v,j)=>a[j]*(1-t)**2+2*v*t*(1-t)+b[j]*t*t))}
}
south.push(knots31.at(-1));
const shore11=(u,v)=>[-318+(.8*(u-390)+.6*(v-410))/3.36631579,-157+(-.6*(u-390)+.8*(v-410))/3.36631579];
curb5.splice(-2);
const shoreCut=[curb5.at(-1)[4],shore11(660,224),shore11(697,338)];
// Nordgrensen fra Kjelveien til Parkveien og Søster Signes vei
const pn=(x,y)=>[-94+(.8*(x-500)+.6*(y-310))/2.064,-185+(-.6*(x-500)+.8*(y-310))/2.064];
const parkEdge=[[427,124],[438,146],[454,164],[477,179],[810,344],[779,484]].map(p=>pn(...p));
shoreCut[2]=pn(277,43);
const north=[...shoreCut,pn(280,45),pn(294,53),pn(371,107),...parkEdge];
const joStart=jo(-11,-47);
const boundary5=[...curb5.map(r=>r[0]),...north,...geo,...south.slice(1),nw(12,395),nw(3,326),nw(-2,259),nw(-4,202),curb5[0][4]];

for(let i=0;i<boundary5.length;i++){
let p=boundary5[i],q=boundary5[(i+1)%boundary5.length];

{wall(0x464542,...p,...q,-4.6,.48);wall(0x615e59,...p,...q,-4.12,3.22);wall((p===north[0]||p===north[1])?0x537685:0x777469,...p,...q,-.9,.9)}}
function fill6(outline,paint){
 const cross=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
 let poly=outline.slice();
 while(poly.length>2){
 let n=poly.length,i=poly.findIndex((b,j)=>{
 let a=poly[(j+n-1)%n],c=poly[(j+1)%n];
 if(cross(a,b,c)<=0)return false;
 if(poly.some(p=>p!==a&&p!==b&&p!==c&&cross(a,b,p)>=0&&cross(b,c,p)>=0&&cross(c,a,p)>=0))return false;
 paint(a,b,c);return true});
 if(i<0)throw Error('Ugyldig kartkant');poly.splice(i,1)
 }}
fill6(boundary5,(a,b,c)=>{flat(grass,0,a,b,c);flat(0x514f4b,-4.6,c,b,a)});set("Gammelosveien");
for(let j=1;j<curb5.length;j++){
 let p=curb5[j-1],q=curb5[j];
 for(let i=0;i<4;i++)flat([0xc7c6bb,0x858c8e,0xc7c6bb,0xb6b2a5][i],.123,p[i],q[i],q[i+1],p[i+1]);
 if(j>6&&j%2===0&&j<42){let [x,y]=p[4];pole(steel,x,y,.14,.065,.81);if(j<42)wall(steel,x,y,...curb5[j+1][4],.68,.2)}
}
// Vestlig adkomst og avrundet kryss
const west=[south.at(-1),nw(12,395),nw(3,326),nw(-2,259),nw(-4,202),nw(0,181)];
roadStrip(west,12,()=>.126,false);
flat(asph,.132,nw(37,416),nw(55,437),nw(71,417),nw(55,400));
const arc7=Array.from({length:21},(_,j)=>{let t=j*P/40;return nw(82-49*cos(t),253-53*sin(t))});
flat(asph,.136,nw(7,181),nw(88,181),...arc7.slice().reverse(),nw(7,253));
path(pave,arc7,4,.131);


for(let i=0;i<12;i++)tree(...nw(124+i*21,218+i*2.62),4.2+.85*sin(i*2.1));

set("Tverradkomsten");
// Illustrative veilys følger fortauskanten.
function streetRow(rows){
 let next=16;
 for(let i=1;i<rows.length;i++){
  const a=rows[i-1],b=rows[i],len=H(b[2][0]-a[2][0],b[2][1]-a[2][1]);
  for(;next<len;next+=33){
   const p=a[2].map((v,k)=>v+(b[2][k]-v)*next/len);
   const q=a[3].map((v,k)=>v+(b[3][k]-v)*next/len);
   let dx=q[0]-p[0],dy=q[1]-p[1],m=H(dx,dy)||1;
   const [x,y,h]=p;assembly30=v(x,y,h);
   pole(rail,x+.33*dx/m,y+.33*dy/m,h,.079,6.22,.044,6);
   box(rail,x,y,.24+.7*Math.abs(dx/m),.24+.7*Math.abs(dy/m),h+6.17,.115);
   street(x,y,h+6.14);assembly30=null
  }
  next-=len
 }
}
function roadStrip(ps,w,level,dashes){
 const rows=ps.map(([x,y],i)=>{
 if((ps===south&&i===ps.length-1)||(ps===west&&i===0))
  return [0,1.65,9.6,12.3].map(k=>[x+k*.36,y-k,k<=1.65?.148:.126]);
 if((ps===south&&i===0)||(ps===geo&&i===ps.length-1))
  return [[87,142],[85.8,140.08],[79.9,130.6],[77.96,127.2]].map(([x,y])=>[x,y,3.752]);
 if(ps===geo&&i===0)return [[x,y],[x-1.28,y+.43],[x-7.44,y+2.49],[x-9.02,y+3.02]].map(([x,y])=>[x,y,3.752]);
 if(ps===south&&(i===1||i===2))return [0,.13,.76,1].map(k=>[x+2.2*k,y-12.8*k,level(y)]);
 let a=ps[Math.max(i-1,0)],b=ps[Math.min(i+1,ps.length-1)],u=b[0]-a[0],v=b[1]-a[1],l=H(u,v);
 
 
 if(ps===geo){
   const slope=[0,.32,.39,.32,.13,0,-.015,-.063,-.063][i];
   u=slope;v=1;l=H(u,v)
 }
 return [0,.13,.76,1].map(k=>[x-v*w*k/l,y+u*w*k/l,level(y)])});
 if(ps===south||ps===west)streetRow(rows);
 if(ps===south){
 const between=(a,b,t)=>a.map((v,j)=>v+t*(b[j]-v));
 const centre=rows.map(row=>between(row[1],row[2],.5));
 const chain=[0];
 for(let i=1;i<rows.length;i++)chain.push(chain[i-1]+H(centre[i][0]-centre[i-1][0],centre[i][1]-centre[i-1][1]));
 const at=(s,k,h)=>{
 let i=1;while(i<chain.length-1&&chain[i]<s)i++;
 const t=(s-chain[i-1])/(chain[i]-chain[i-1]);
 const edge=j=>between(rows[i-1][j],rows[i][j],t);
 const p=between(edge(1),edge(2),k);p[2]+=h;return p
 };
 const crossing=[-385.7,-216.4].map(x=>{
 const i=centre.findIndex(p=>p[0]<=x);
 return chain[i-1]+(chain[i]-chain[i-1])*(x-centre[i-1][0])/(centre[i][0]-centre[i-1][0])
 });
 for(let s=11;s<chain.at(-1)-3;s+=7){
 if(crossing.some(c=>Math.abs(c-s-1.45)<4.2))continue;
 for(let k=0;k<3;k++){
 let a=s+k*.97,b=a+.97;
 face(0xf5c238,at(a,.49,.019),at(b,.49,.019),at(b,.51,.019),at(a,.51,.019))
 }}
 for(const s of crossing)for(let j=0;j<7;j++){
 const a=(j+.23)/7,b=(j+.77)/7;
 face(snow,at(s-1.86,a,.034),at(s+1.86,a,.034),at(s+1.86,b,.034),at(s-1.86,b,.034))
 }
 }
 if(ps===geo){
  for(const y of [-177,-151,-121,-88,-62,-31,1,30,63,96,122]){
   const i=rows.findIndex(row=>row[2][1]>=y);
   const [a,b]=[rows[i-1][2],rows[i][2]];
   const x=a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]);
   assembly30=v(x,y,3.752);pole(rail,x-.38,y,3.752,.079,6.22,.044,6);
   box(rail,x,y,.98,.24,9.922,.115);street(x,y,9.892);assembly30=null
  }
 }
 for(let i=1;i<rows.length;i++){
 let a=rows[i-1],b=rows[i];
 for(let j=0;j<3;j++)face(j===1?asph:pave,a[j],b[j],b[j+1],a[j+1]);
 }}
roadStrip(south,13,y=>y>=131?3.725:y<-17?.143:.075,true);
for(let i=0;i<12;i++){
 const f=j=>[76.12+4*cos(j*P/24),126.74+4*sin(j*P/24)-.65*(1-cos(j*P/24))];
 flat(asph,3.763,[80.36,130.97],f(i),f(i+1))}
set("Geilan");
const elev=y=>3.65*Math.max(0,Math.min(1,(91-y)/24));
roadStrip(geo,10,()=>3.752,false);
roadStrip([joStart,jo(80.5,-49.68)],10,()=>3.772,false);
// Sammenhengende asfalt med avrundede hjørner.
flat(pave,3.766,jo(78,-49.66),jo(81.63,-51.8),jo(82.06,-38.9),jo(78,-39.61));
flat(asph,3.777,jo(78,-48.31),jo(86,-48.55),jo(86,-42.2),jo(78,-42.01));
for(let side of [-1,1]){
 const p=side<0?[82.94,-48.39]:[82.6,-42.12],r=3.1;
 for(let i=0;i<12;i++){
  const f=j=>jo(p[0]-r*(1-sin(j*P/24)),p[1]+side*r*(1-cos(j*P/24)));
  flat(asph,3.781,jo(p[0]+1.9,p[1]-side*.3),f(i),f(i+1))}}

set("Parkveien");
{
 const rim=[north[4],north[5],...parkEdge,geo[0],joStart,[-45,-158],pn(543,361),pn(253,177)];
 fill6(rim,(a,b,c)=>flat(0x92b46c,3.65,a,b,c));
 for(let i=1;i<=8;i++)wall(0x615e59,...rim[i-1],...rim[i],0,3.65);
 const hi=[rim[0],rim.at(-1),rim.at(-2),rim.at(-3)],lo=[north[3],pn(245,188),pn(535,380),pn(533,407)];
 for(let i=1;i<hi.length;i++)face(0x82a55e,[...hi[i-1],3.65],[...hi[i],3.65],[...lo[i],.01],[...lo[i-1],.01]);
 face(0x82a55e,[...hi[3],3.65],[-47,-147,3.65],[...lo[3],.01]);
 wall(0x615e59,...north[3],...rim[0],0,3.65);
 const rows=parkEdge.map(([x,y],i)=>{
  const normal=j=>{let [a,b]=parkEdge[j],[u,v]=parkEdge[j+1],d=H(u-a,v-b);return [(b-v)/d,(u-a)/d]};
  let [u,v]=normal(Math.max(0,i-1)),[a,b]=normal(Math.min(i,parkEdge.length-2)),den=1+a*u+b*v;
  return [0,1.2,7.7,9].map(k=>[x+k*(u+a)/den,y+k*(v+b)/den,3.74])});
 for(let i=1;i<rows.length;i++)for(let j=0;j<3;j++)face(j===1?asph:pave,rows[i-1][j],rows[i][j],rows[i][j+1],rows[i-1][j+1]);
 streetRow(rows);
 const end=geo[0],seam=[[0,0],[-1.28,.43],[-7.44,2.49],[-9.02,3.02]].map(([x,y])=>[end[0]+x,end[1]+y,3.752]);
 for(let j=0;j<3;j++)face(j===1?asph:pave,rows.at(-1)[j],seam[j],seam[j+1],rows.at(-1)[j+1]);
 // Enkle grå bygningsvolumer, samme utførelse som langs Geilan
 for(let [x,y,w,d,angle,h=4.7] of [
 [301,119,10,16,34],[344,151,9,13,26],[384,185,11,18,26],
 [433,221,11,16,27],[481,254,10,15,26],[522,285,8,12,27,3],
 [554,291,9,11,-64],[609,324,10,16,-64],[661,351,11,17,-64],
 [720,372,10,15,-64],[641,406,9,23,-65,3.6],[715,417,10,12,-76],
 [679,424,5.4,8,13,2.6],[604,292,6,8,27,2.5],[697,345,5,7,27,2.5]
 ]){
 frame(...pn(x,y),angle*P/180-.6435011,3.65);
 localBase30();
 box(0x999b98,0,0,w,d,-1.25,1.29);
 ridge(0xbcbdbb,0x989b9d,0,0,w,d,0,h,h<4?1.5:2.8);assembly30=null}
 frame()
}

assembly30="parking";
set("Parkering ved Geilan");
{
const ang=-.36,base=3.65;
frame(...jo(0,0),ang,base);
const asphalt=0x999b97,kerb=0xd4d1c5;
function kerb9(p,q,w,h,c){
 let [a,b]=p,[x,y]=q;
 frame(...jo((a+x)/2,(b+y)/2),ang+atan2(y-b,x-a),base);
 box(c,0,0,H(x-a,y-b),w,.052,h);
 frame(...jo(0,0),ang,base)}
for(let [a,b,u,v] of [[-34,-8.7,69.9,68.0531],[-5.45,19.5,66.0,64.17865]]){
 const end=y=>82-.073*(y+50);
 flat(asphalt,.071,[u,a],[end(a)+2.9,a],[end(b)+2.9,b],[v,b]);
 kerb9([u,a],[v,b],.18,.135,kerb);
 for(let y of [a,b]){
 let x=y===a?u:v;
 kerb9([x,y],[end(y),y],.16,.086,kerb)}
 for(let [m,n] of [[a,a+5.6],[a+10,b-10],[b-5.6,b]]){
 let l=end(m)-.1,r=end(n)-.1;
 kerb9([l,m],[r,n],1.02,.139,kerb);
 kerb9([l,m+.15],[r,n-.15],.76,.145,0x82888a);
 for(let i=0;i<28;i++){
 let t=(i+.5)/28;
 rect(i%2?0xa9aaa8:0x626868,l+(r-l)*t+.28*sin(i*7),m+.24+(n-m-.48)*t,.086,.094,.204)}
 }
}

assembly30=null;
// Direkte gangforbindelse fra parkeringsplassen til tunet.
const trail=[[18,-6.35],[22,-6.35],[25,-6.27],[30,-6.15],[36,-6.1],[46,-6.5],[57,-7.08],[66,-7.08],[81,-7.08]];
path(0x858987,trail,2.95,.092);

assembly30="parking";
for(let y of [-22,6]){
 let x=y<0?67:63;
 pole(steel,x,y,0,.047,2.46);
 frame(...jo(x,y),ang-P/2,base);
 box(snow,0,0,.61,.061,1.82,.72);box(0x245a98,0,0,.55,.073,1.85,.66);
 for(let [x,z,w,h] of [[-.11,1.96,.06,.42],[0,2.32,.23,.06],[0,2.14,.23,.06],[.1,2.14,.06,.24]])box(snow,x,.044,w,.014,z,h);
 frame(...jo(0,0),ang,base)}
{const x=66,y=-37;
 pole(steel,x,y,0,.073,6,.043);box(rail,x+.31,y,.85,.22,5.95,.13);street(x+.53,y,5.94);}
for(let [x,y,c] of [[72.32,-30.75,0xf6f3ef],[70.63,-12.03,0xdddedd],[74.43,-12.03,0x475363],[66.9,16.22,0x37465a]]){
 frame(...jo(x,y),ang+.073,base);
 box(c,0,0,1.88,4.26,.3,.77);box(glass,0,0,1.73,2.68,1.07,.47);box(c,0,0,1.74,2.52,1.54,.075);
 for(let k of [-1,1])for(let j of [-1,1])box(coal,k*.92,j*1.44,.155,.62,.07,.5)}
}

assembly30=null;

set("Tverradkomsten");

path(pave,[[-383.6,-24.7],[-370,-50],[-355,-75]],6,.056);
path(pave,[[-267,-74],[-229,-65],[-106,-65],[-76,-73],[-58,-77]],6,.066);
path(pave,[[-219,-65],[-218,52],[-214.6,58.6]],3.5,.068);

path(pave,[[-136.5,-62],[-136.5,55],[-144,89.5]],3,.058);
path(pave,[[-48,-37],[-50,44],[-45,61],[-40,72],[-34,82],[-29,95],[-28,111]],3,.056);
flat(0xb3b1a2,.045,[-214,51],[-139,51],[-145,91],[-180,80],[-214,62]);
flat(0xbcb9ae,.118,[-111,-84],[-63,-84],[-58,-82],[-60.4,-71],[-92,-68],[-110,-63]);
flat(0xbcb9ae,.129,[-62.2,-83.5],[-53,-85],[-47,-81],[-43,-74],[-47,-74.9],[-52,-74.9],[-60.32,-77.48],[-62.2,-77.48]);

assembly30="oval";
set("Orkla Shipping Arena");
const straight=46.8,rad=42.8;
function oval(c,z,r){rect(c,0,0,r*2,straight*2,z);for(let s of [-1,1]){let a=[];for(let i=0;i<=56;i++)a.push([r*cos(i*P/56),s*(straight+r*sin(i*P/56))]);flat(c,z,...a)}}
oval(0x968d79,.063,rad+1.24);oval(clay,.082,rad);
for(let i=0;i<=6;i++){let r=rad-.28-i*1.19;for(let s of [-1,1]){line(0xf1d1b9,s*r,-straight,s*r,straight,.145,.095);arc(0xf1d1b9,0,s*straight,r,.145,.095,s*P/2-P/2,s*P/2+P/2,56)}}
for(let s of [-1,1]){let r=rad+1;wall(timber,s*r,-straight,s*r,straight,.08,1.03);wall(0xb88261,s*r,-straight,s*r,straight,1.11,.085);
for(let i=0;i<56;i++){let a=P*i/56,b=P*(i+1)/56;if((s===1&&i>=4&&i<=17)||(s===-1&&i>=56-11))continue;
if(s===-1&&i>=17&&i<45){
 const at=(t,d=r)=>[d*cos(t),-straight-d*sin(t)],gate=i>=18&&i<22;
 let u=at(a),v=at(b);
 if(gate){u=at(a,r-.48);v=at(b,r-.48);
 if(i===18||i===21){let t=i===18?a:b;wall(timber,...at(t),...at(t,r-.48),.08,1.1)}}
 wall(0x483327,...u,...v,.08,1.01);
 for(let j=0;j<18;j++)wall([0x694937,0x795642,0x674637,0x73503b][j%4],...at(a+(b-a)*j/18,gate?r-.46:r+.02),...at(a+(b-a)*(j+.87)/18,gate?r-.46:r+.02),.09,1);
 wall(0xb8bab2,...u,...v,1.09,.053);line(0xb8bab2,...u,...v,.112,1.145);
 if(gate){pole(0x423127,...u,.078,.067,1.09);wall(0x823c2f,...u,...v,.065,.082)}
 continue}
wall(timber,r*cos(a),s*(straight+r*sin(a)),r*cos(b),s*(straight+r*sin(b)),.08,1.03)}

for(let y of [-49,s<0?4:0,49])lamp(s*45.15,y,19,-s);
if(s===1)for(let k of [-14,14])dugout(s,44.96,k);

}
for(let i=0;i<7;i++)rect(snow,-38.95,41.8+i*.75,7.14,.102,.108);
flat(0xdac9a9,.103,[-26,57],[-8,57],[-14,71],[-21,66]);disc(steel,12,65,1.45,.11);
rect(0x9f4438,7,-66,25,2.15,.104);rect(0xdbc5a2,-11,-66,9,3.6,.105);
// Startfelt ved klubbhuset. De seks rettbanene fortsetter utenfor svingen.
{
 const end=straight+21, edge=rad+1, corner=edge*cos(P*11/56);
 const northEnd=straight+edge*sin(P*11/56);
 flat(0x968d79,.069,[-edge-.22,-straight],[-edge-.22,-northEnd],[-corner,-northEnd],[-corner,-straight]);
 rect(clay,-38.95,-(end+straight)/2,7.7,end-straight,.086);
 for(let i=0;i<=6;i++){
 const x=-rad+.28+1.19*i;
 line(0xf1d1b9,x,-straight,x,-end,.132,.102)}
 for(let y of [-58.2,-64.45])line(snow,-42.52,y,-35.38,y,.14,.111);
 wall(timber,-edge,-straight,-edge,-northEnd,.08,1.03);
 wall(timber,-edge,-northEnd,-corner,-northEnd,.08,1.03);
 box(0xb88261,-edge,-(straight+northEnd)/2,.14,northEnd-straight,1.11,.085);
 box(0xb88261,-(edge+corner)/2,-northEnd,edge-corner,.14,1.11,.085)
}
pitch(68,105,false,false,true);
set("Speakerbod",-45.87,0);
box(0x8a8a81,0,0,3.45,5.35,.02,.49);
box(0x973e32,0,0,3.15,5.06,.51,2.69);
box(0x38393b,0,0,3.78,5.62,3.2,.22);
box(0xe7e3d7,1.86,0,.08,5.6,3.23,.13);
for(let j of [-1,0,1]){
 box(snow,1.59,j*1.54,.1,1.55,1.57,1.34);
 box(0x324e5c,1.66,j*1.54,.06,1.41,1.65,1.17)}
for(let k of [-1,1]){
 box(snow,.8,k*2.54,1.31,.08,1.57,1.34);
 box(0x324e5c,.8,k*2.60,1.17,.06,1.65,1.17);
 box(snow,1.55,k*2.49,.12,.12,.5,2.71)}
box(snow,-.72,2.56,1.21,.09,.5,2.35);
box(0x542f27,-.72,2.62,1.06,.07,.5,2.25);
for(let j=0;j<3;j++)box(0x95958b,-.72,2.82+j*.31,1.31,.32,0,.51-j*.16);

assembly30=null;
set("Gressvoller");
function bank(p,q,h=3.65){for(let i=1;i<p.length;i++){face(0x94ae79,[...p[i-1],.01],[...p[i],.01],[...q[i],h],[...q[i-1],h])}}
let foot=[[-44,-78],[-32,-83],[-17,-88],[-.2,-90],[6.33,-90],[15.67,-90],[22.2,-90],[31,-83],[43,-66],[46,-44],[46,39],[39,70]],top=[[-39,-100],[-32,-95],[-17,-100],[-.2,-99.8],[6.33,-102.15],[15.67,-102.15],[22.2,-99.8],[40,-96],[54,-73],[57,-45],[57,41],[51,67]];
const verandaPoint=(x,y)=>jo(x+6,y+3.4);
for(let [i,x] of [-11,-4.6,4.6,11].entries()){
 top[i+3]=verandaPoint(x,10);
 foot[i+3]=verandaPoint(x,18)}
foot[3]=[46.62*cos(P*25/56),-straight-46.62*sin(P*25/56)];foot[2]=[-17,-92];foot[7]=[31,-86];
for(let i=1;i<top.length-1;i++)if(i<3||i>6)bank(foot.slice(i-1,i+1),top.slice(i-1,i+1));
const upper=[[-47,-147],[-45,-158],joStart,...geo.slice(0,-1),...top.slice(0,-1).reverse()];
fill6(upper,(a,b,c)=>flat(0xa2b885,3.65,a,b,c));
for(let i=1;i<geo.length+2;i++)wall(0x94ae79,...upper[i-1],...upper[i],0,3.65);
// Terrenget bak sørøstre sving. Høyder i meter fra løpebanen.
const arc10=(a,r)=>[r*cos(a),straight+r*sin(a)];
const rim10=[[57,41],[51,54]];
const foot10=[[46,39],[44.4,49]];
for(let i=0;i<=36;i++){
 const a=.19+i*.024;
 rim10.push(arc10(a,49.6));foot10.push(arc10(a,44.08))}
rim10.push([17,114],[19.2,118.4],[17,131.2]);
foot10.push([9,109],[9,115]);
fill6([geo.at(-2),geo.at(-1),...rim10.slice().reverse()],(a,b,c)=>flat(0xa2b885,3.65,a,b,c));
wall(0x94ae79,...geo.at(-2),...geo.at(-1),0,3.65);
wall(0x94ae79,...geo.at(-1),17,131.2,0,3.65);
face(0x94ae79,[17,131.2,0],[17,131.2,3.65],[-38,121.5,0]);
face(0xa4b781,[17,131.2,3.65],[-38,121.5,0],[-35.8,108.7,0],[19.2,118.4,3.65]);
face(0xa4b781,[19.2,118.4,3.65],[-35.8,108.7,0],[9,109,0],[17,114,3.65]);

set("Støttemur i sørøstre sving");
{
 const stone10=[0x716e65,0x817e74,0x77756f,0x87847b,0x716f69];
 for(let j=1;j<rim10.length-2;j++){
 let p=foot10[j-1],q=foot10[j],u=rim10[j-1],v=rim10[j];
 let h=j>=3&&j<=38?1.62:.02;
 face(0x94ae64,[...p,h],[...q,h],[...v,3.65],[...u,3.65]);
 if(h>1){
 wall(0x514e49,...p,...q,0,h);
 if(j===3||j===38){
 let [a,b]=j===3?[p,u]:[q,v];face(0x869d56,[...a,.01],[...a,h],[...b,3.65])}
 }}
 for(let row=0;row<5;row++){

assembly30="oval";
 for(let k=0;k<36+(row%2);k++){
 let a=.19+.024*Math.max(0,k-(row%2)*.5),b=.19+.024*Math.min(36,k+1-(row%2)*.5);
 let m=(a+b)/2,r=43.91+.026*row;
 frame(...arc10(m,r),m+P/2);
 box(stone10[(k*7+row*3+Math.floor(k/3))%5],0,0,(b-a)*r-.015,.4,.075+row*.308,.296);
 if(row===0)box(0x8b8982,0,-.045,(b-a)*r-.006,.56,1.61,.104)
 }}
 frame()

assembly30=null;
}
set("Boliger ved Geilan");
{
 // Grå hus og frittstående garasjer langs innsiden av kartgrensen.
 const dwell=(x,y,w,d,h,a=0,rise=h*.42)=>{
  frame(x,y,a,3.65);
  assembly30="homes";box(0x959695,0,0,w,d,-.86,.87);ridge(0xbcbdbb,0x989b9d,0,0,w,d,0,h,rise);assembly30=null
 };
 const garage=(x,y,w,d,a=0)=>dwell(x,y,w,d,2.52,a,1.04);
 // 3
 dwell(80.6,-93,9.2,12.2,4.1,-.025);
 garage(67.7,-97.1,6.1,9.55,-.03);
 // 5
 dwell(78.7,-39.25,9.25,12.1,4.4,.02);
 garage(67.9,-46.7,7.8,8.25,.02);
 // 7
 dwell(78.05,-12.1,9.65,10.85,4.05,.04);
 dwell(72.75,-12,3.45,5.55,3.4,.04,1.37);
 garage(68.05,-21.6,6.65,6.94,.04);
 // 9
 dwell(74.9,23.6,9.54,13.3,4.18,.055);
 dwell(69.38,20.65,4.83,7.5,3.5,.055,1.38);
 garage(68.45,13,9.24,6.57,.055);
 garage(65.3,6.83,4.7,3.6,.055);
 // 11
 dwell(72.85,54.6,9.1,15.1,4.32,.062);
 dwell(78.2,51.5,3.7,8.7,3.55,.062,1.38);
 garage(66.37,44.22,6.65,5.7,.062);
 // 13 og 15
 dwell(45.6,89.1,9.66,14.84,4.42,.105);
 garage(37.25,87.4,6.04,9.12,.105);
 garage(53.53,81.4,4.83,5.54,.105);
 dwell(71.28,88.38,8.88,13.15,4.15,.12);
 dwell(66.02,85.9,4.76,7.91,3.23,.12,1.24);
 garage(61.5,75.25,6.95,6.18,.12);
 garage(71.74,75.15,7.7,5.8,.12);
 // 17 og 19, mellom stikkveien og Tverradkomsten
 dwell(40.35,115.5,7.02,6.76,3.12,.145);
 garage(58.55,118.3,7.73,6.21,.145);
 dwell(71.8,120.25,7.12,9.05,3.51,.145);
 frame();
 const lane=0x969ca0,drive=0xb2b1a9;
 path(lane,[[83.3,111],[51,105.8],[40.6,104],[37.6,102.6],[36.6,99.5]],4.72,3.785);
 disc(lane,36.6,99.5,2.36,3.785);
 for(const p of [
 [[92,-105],[77,-105],[67.7,-104],[67.7,-101]],
 [[91.4,-50],[78,-50],[71,-49]],
 [[90.6,-23.4],[82,-23.4],[75,-22],[70,-22]],
 [[89.9,12.6],[83,12.6],[79,14],[72,14]],
 [[87.9,44.6],[80,44.6],[70,44.6]],
 [[86,80.25],[75,80.25],[61,80.25],[60,77.8]],
 [[37,101],[37,91.1]],[[44,104],[45,96]],[[68,109],[69.3,95]],
 [[40.6,104],[40.4,112.3]],[[59,107],[58.7,115.5]],[[74.2,109.5],[72.4,116.7]]
 ])path(drive,p,2.86,3.735)
}

set("Trær og hekker");
{
let prev=seed;
for(let j=0;j<13;j++){if(j===7||j===8||j===9)continue;
 let a=.17+j*.076;tree(...arc10(a,50.6),j<6?9+rnd()*5:4+rnd()*3,3.65,j<6)}
for(let j=0;j<10;j++)tree(23.9-j*.65,94+j*2.24,5+rnd()*6,3.65,j%3!==0);
for(let [x,y,w,d] of [[56,93.7,1,17],[80.3,92.4,1,16],[45,76.5,10,1],[39,120.7,12,1],[58,124.1,11,1]])box(0x517644,x,y,w,d,3.65,1.18);
seed=prev}
set("Gressvoller");

face(0x94ae79,[-44,-78,.01],[-39,-100,3.65],[-45,-96,.01]);
face(0x94ae79,[-45,-96,.01],[-39,-100,3.65],[-47,-147,3.65],[-54,-127,.01]);
face(0x94ae79,[-54,-127,.01],[-47,-147,3.65],[-61,-149,.01]);
face(0x8bad68,[-47,-147,3.65],[-43,-157,.01],[-61,-149,.01]);

assembly30="slite";
set("Wåtland Kran Arena",-99.6,-3);pitch(65,102,false);
for(let y of [-12,12])dugout(1,45.8,y);
// Stående bord med toppbord og stolper, målt i meter.
function plank(x,y,u,v,h=1.13,z=.13){
 const len=H(u-x,v-y),n=Math.ceil(len/.175),m=Math.ceil(len/2.35),dx=(u-x)/n,dy=(v-y)/n;
 for(let j=0;j<n;j++){
 const a=x+j*dx,b=y+j*dy;
 wall([0x764833,0x70432e,0x633c2d,0x714530,0x68402c][j%5],a,b,a+dx*.966,b+dy*.966,z,h-.042)}
 for(let j=0;j<m;j++)box(0x573728,x+j*(u-x)/m,y+j*(v-y)/m,.135,.135,z-.035,h+.06);
 box(0x885539,(x+u)/2,(y+v)/2,Math.abs(u-x)+.15,Math.abs(v-y)+.15,z+h-.06,.083)}
for(let side of [-1,1])plank(-20.1,side*57.5,20.1,side*57.5,1.68,.02);


assembly30=null;

assembly30="elkem";
set("Elkem Thamshavn Arena",-176,-6);pitch(64,100,true);

assembly30=null;

assembly30="mardahl";
set("Orkla Mardahl Arena",-166,-108,P/2);pitch(64,100,true);

assembly30=null;

assembly30="bank";
set("Bankløkka",-86,-118);pitch(40,60,true,true);

assembly30=null;

assembly30="cages";
set("Ballbinger for knøttefotball");
for(let [cx,cy] of [[-123,63],[-123,78.5],[-102,63],[-102,78.5],[-81,78.5]]){
 frame(cx,cy);
 rect(0x506a58,0,0,19.65,14.65,.09);
 rect(0x648e59,0,0,19.12,14.14,.14);
 for(let i=0;i<6;i++)rect(i%2?0x719b62:0x6a945c,-7.5+3*i,0,3,13.1,.16);
 rect(snow,0,0,.109,12.55,.18);
 for(let s of [-1,1]){
 rect(snow,0,s*6.26,16.56,.122,.18);rect(snow,8.24*s,0,.12,12.6,.18);
 rect(snow,6.15*s,0,.11,5,.18);
 for(let k of [-1,1])rect(snow,7.18*s,k*2.45,2.1,.11,.18);
 box(0x354d41,0,s*6.78,17.2,.126,.15,.79,0xc9cbbb);
 for(let k=-4;k<=4;k++)box(rail,k*2.12,s*6.83,.076,.13,.15,.87);
 for(let k of [-1,1]){
 box(0x354d41,s*8.57,k*4.02,.133,5.49,.14,.87,0xc6c8b8);
 box(snow,s*8.55,k*1.27,.103,.103,.15,1.5);
 line(steel,8.54*s,k*1.27,9.46*s,k*1.27,.09,.2)}
 box(snow,s*8.55,0,.116,2.64,1.6,.106);
 for(let k=-6;k<=6;k++)wall(0xd7ddcf,9.42*s,k*.2,9.42*s,k*.2+.03,.16,1.35);
 for(let j=1;j<=7;j++)wall(0xe3e8df,9.42*s,-1.24,9.42*s,1.24,.16+j*.19,.024);
 fence(s*9.53,-6.8,s*9.53,6.8,2.44,rail,.13,7)
 }}


assembly30=null;
set("Orklahallen");set("Garderober");

assembly30="hall";
set("Parkering");
const lot=[[48,304],[53,273],[61,250],[73,238],[91,233],[132,234],[234,246],[256,268],[274,319],[295,395],[322,458],[381,558],[290,630],[244,603],[159,548],[68,419]].map(p=>nw(...p));
fill6(lot,(a,b,c)=>flat(0x9b9f9e,.04,a,b,c));
path(0x9b9f9e,[nw(25,312),nw(69,311)],6.3,.124);
function car(x,y,a){frame(x,y,a);let c=pick([0x4b5762,0xe4e1d8,0xc4c9cf,0x303e48,0x435c6a,0xa94934]);box(c,0,0,1.88,4.38,.26,.79);box(0x405764,0,.1,1.69,2.71,1.04,.51,c);box(c,0,.1,1.63,2,1.53,.083);for(let k of [-1,1]){box(snow,.64*k,2.202,.44,.056,.61,.19);for(let i of [-1,1])box(ink,.902*k,1.41*i,.17,.63,.107,.44)}}
for(let [u,v,n] of [[90,283,14],[122,272,17],[175,278,18],[207,267,13]]){
 for(let i=0;i<n;i++){
 let [x,y]=nw(u+i*3.27,v+i*8.65);
 frame(x,y,.57);rect(snow,1.38,0,.104,5.1,.066);
 if(rnd()<.52)car(x,y,.57)}}
seed=1490822495;
for(let n=0;n<6;n++)rnd();
set("Aktivitetspark");
set("Tennisbane",-319.6,-27.7,-1.075);
{
 const x=-3.8,y=56.2;
 rect(0x687b72,x,y,36.4,18.35,.136);rect(0xa27664,x,y,34.5,17.5,.16);
 rect(0xad735d,x,y,23.77,10.97,.168);
 for(let d of [-1,1]){
 for(let off of [4.115,5.485])rect(snow,x,y+d*off,23.87,.1,.18);
 rect(snow,x+11.885*d,y,.096,11,.18);
 rect(snow,x+6.4*d,y,.088,8.23,.18);
 rect(snow,x+11.75*d,y,.29,.1,.18);
 pole(ink,x,y+d*6.4,.15,.061,1.1);
 for(let i=0;i<32;i++){
 if(d<0&&i===0)continue;let a=y+d*i*.2;wall(ink,x,a,x,a+.025,.18,.91+i*.005)}
 for(let i=0;i<9;i++)wall(ink,x,y,x,y+d*6.4,.21+i*.105,.018);
 face(snow,[x,y,1.08],[x,y+d*6.4,1.235],[x,y+d*6.4,1.30],[x,y,1.145]);
 for(let [u,v,m,n] of [[x+d*18,-9,x+d*18,9],[x-18,9*d,x+18,9*d]]){
 v+=y;n+=y;fence(u,v,m,n,3.12,0x394f48,.15,9,u===m);
 let count=H(u-m,v-n)/.36;
 for(let j=1;j<count;j++){
 let a=u+(m-u)*j/count,b=v+(n-v)*j/count;
 wall(rail,a,b,a+.013,b+.013,.16,3.1)}
 }}
 rect(snow,x,y,12.8,.091,.183)}
set("Skateparken",-319.6,-27.7,-1.075);
rect(0x999e9f,-.45,73.78,40.7,13.81,.13);

for(let s of [-1,1]){
frame(-319.6+14.4*sin(1.075),-27.7+14.4*cos(1.075),-1.075);let x=s*17.32,y=s>0?57.8:60.9,w=4.23,h=s>0?2.45:1.87;
box(0xa34332,x+s*.72,y,1.44,w,.14,h,0xde7644);
for(let i=0;i<14;i++){let a=i/14,b=(i+1)/14,p=x-s*a*3.9,q=x-s*b*3.9,z=.14+h*(1-a)**2,t=.14+h*(1-b)**2;
face(0xd16a44,[p,y-w/2,z],[p,y+w/2,z],[q,y+w/2,t],[q,y-w/2,t]);
for(let k of [-1,1]){let d=y+k*w/2;face(red,[p,d,z],[q,d,t],[q,d,.113],[p,d,.113])}}
fence(x+s*1.42,y-w/2,x+s*1.42,y+w/2,1,rail,h+.14,3)}
for(let s of [-1,1]){
let x=s*1.3;
face(0xdc7248,[x,56.6,.98],[x,60.6,.98],[x*4,60.6,.14],[x*4,56.6,.14]);
for(let y of [56.6,60.6])face(red,[x,y,.14],[x,y,.98],[x*4,y,.14])}
box(red,0,58.6,2.6,4,.14,.84,0xb2afb1);box(steel,5.52,63,6.4,.11,.74,.1);
for(let x of [2.44,5.52,8.6])pole(ink,x,63,.14,.049,.61);
box(red,-7.34,55,4.9,.99,.14,.39,0xbb6151);
set("BMX-bane",-318.36,-29.99,-1.075);
{
 // En sammenhengende rundløype med to indre forbindelser.
 function loop(ps,closed,bumps){
 let samples=[],n=ps.length,at=i=>ps[closed?(i+n)%n:Math.max(0,Math.min(n-1,i))],len=0;
 for(let i=0;i<(closed?n:n-1);i++)for(let j=0;j<12;j++){
 let t=j/12,a=at(i-1),b=at(i),c=at(i+1),d=at(i+2);
 let p=b.map((v,k)=>v+.5*t*((c[k]-a[k])+t*(2*a[k]-5*v+4*c[k]-d[k]+t*(3*v-3*c[k]+d[k]-a[k]))));
 samples.push(p)}
 samples.push(closed?ps[0]:ps[n-1]);
 let dist=[0],total=samples.length-1;
 for(let i=1;i<=total;i++){
 let a=samples[i-1],b=samples[i];len+=H(a[0]-b[0],a[1]-b[1]);dist.push(len)}
 let last;
 for(let i=0;i<=total;i++){
 let [x,y,bank]=samples[i],a=samples[i?i-1:closed?total-1:0],b=samples[i<total?i+1:closed?1:total],
 dx=b[0]-a[0],dy=b[1]-a[1],l=H(dx,dy);
 let bump=bumps.reduce((z,[p,h,w])=>z+h*Math.exp(-(((dist[i]-p)/w)**2)),0);
 let edge=[-2.45,-1.19,-1.03,0,1.03,1.19,2.45].map(o=>{
 let h=Math.abs(o)>2?0.016:.159+bump+Math.max(0,-o)*bank+(closed?0:.024);
 return [x-o*dy/l,y+o*dx/l,h]});
 if(last)for(let k=0;k<6;k++)face([0x739653,0x93846b,0xc1ad8e,0xc1ad8e,0x93846b,0x739653][k],last[k],last[k+1],edge[k+1],edge[k]);
 last=edge}}
 loop([[-13,84,0],[-4,84,0],[8,85,0],[17,87,.26],[20,90,.62],[18,94,.38],[8,99,0],[-5,105,0],[-16,112,.03],[-22,118,.39],[-26,118,.64],[-28,114,.34],[-26,104,0],[-24,94,.07],[-20,87,.43]],true,[[4,.53,1.65],[10,.64,1.62],[16,.61,1.68],[23,.48,1.7],[41,.54,1.72],[49,.48,1.6],[66,.49,1.6],[72,.51,1.6],[88,.58,1.7],[95,.46,1.63]]);
 loop([[-25.6,102,0],[-22,107,.08],[-19,107,.24],[-16,101,0],[-12,90,0],[-8,84,0]],false,[[12,.44,1.75],[18,.54,1.55]]);
 loop([[-13,93,0],[-11,97,.25],[-5,99,.16],[5,100.6,0]],false,[[10,.53,1.54]]);
 path(0xb2a48e,[[-17,80],[-16,84],[-15,84.4]],2.2,.166);
}


assembly30=null;
set("Trær og hekker");
for(let i=0;i<42;i++){let x=-225+i*4;let y=-156-(x+224)*.075;box(reed,x,y,4.12,1.7,.03,1.86);if(i%4===0)tree(x,y-2,6+rnd()*5)}
seed=429026972;
for(let j=0;j<15;j++)tree(60+1.15*sin(j),-82+j*7.7,5+rnd()*4);

for(let j of [0,1,2,8])tree(-224,-50+j*11,4+rnd()*2);
for(let [x,y] of [[-217,55],[-430,-36],[-459,-41],[-318,-98],[-303,-95],[-259,-85],[-246,-85],[-160,83],[-151,85],[-55,95],[-50,98],[-8,102]])tree(x,y,5+rnd()*4);
for(let i=0;i<8;i++){let x=-229-i*12,y=-71-i*1.6;assembly30=v(x,y,.04);pole(ink,x,y,.04,.075,5.3);box(ink,x,y,.9,.27,5.32,.13);street(x,y,5.31);assembly30=null}

const letters={M:[17,27,21,21,17,17,17],"Ø":[14,19,21,21,21,25,14],A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[14,17,16,23,17,17,14],H:[17,17,17,31,17,17,17],I:[14,4,4,4,4,4,14],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],N:[17,25,25,21,19,19,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],V:[17,17,17,17,17,10,4]};
function sign(t,x,y,z,h,c){let d=h/7;for(let i=0;i<t.length;i++)if(letters[t[i]])for(let j=0;j<7;j++){let r=letters[t[i]][j];for(let k=0;k<5;k++)if((16>>k)&r){let l=x+((i-t.length/2)*6+k)*d;wall(c,l,y,l+d*1.025,y,z+(6-j)*d,d*1.025)}}}

set("Aktivitetspark");


// Folkehelsesenteret, lokalt koordinatsystem fra ortofoto
const ba=-.966, bx=-446, by=-97, graphite=0x29343c, black=0x202932, wood=0xb39977,blue=0x719ec2, stone=0x939ba5,roofGrey=0x888e94;
function bath(x=0,y=0,a=0){frame(bx+cos(ba)*x-sin(ba)*y,by+sin(ba)*x+cos(ba)*y,ba+a)}
function nearSide(x,y,u,t){let l=H(u-x,t-y);bath(x,y,atan2(t-y,u-x));return l}
function panels(x,y,n,m,h,step=2.1){for(let i=0;i<n;i++)for(let j=0;j<m;j++){
let xx=x+i*step,yy=y+j*1.18;rect((j+i)%3?0x334960:0x3a5067,xx,yy,step-.078,1.119,h);rect(0x8b989f,xx,yy,.028,1.11,h+.006)}}
function roof(x,y,w,d,z,h,c){box(c,x,y,w,d,z,h-z,roofGrey);
for(let s of [-1,1]){box(c,x+s*(w/2-.08),y,.16,d,h-.02,.4,graphite);box(c,x,y+s*(d/2-.08),w,.16,h-.02,.4,graphite)}}
function win(x,z,w,h,glassTone,div=false,y=0){
rect(graphite,x,y+.075,w+.14,.18,z-.025);
wall(black,x-w/2-.09,y+.061,x+w/2+.09,y+.061,z-.095,h+.19);
windowPane(glassTone,x-w/2,y+.081,x+w/2,y+.081,z,h);
for(let s of [-1,1])face(0x21272c,[x+s*w/2,y+.069,z-.085],[x+s*w/2,y+.199,z-.085],[x+s*w/2,y+.199,z+h+.085],[x+s*w/2,y+.069,z+h+.085]);
rect(0x182631,x,y+.125,w+.15,.23,z+h+.074);
if(div)wall(black,x-w/2,y+.092,x+w/2,y+.092,z+h*.25,.067)}
function facade(x,y,u,t,Ht,ha,hb,style=1,base=.13){
let l=nearSide(x,y,u,t),w=i=>ha+(hb-ha)*i/l;
if(Math.max(ha,hb)>base){
let n=Math.max(1,Math.round(l/1.48));
for(let i=0;i<n;i++){
let m=l*i/n,q=l*(i+1)/n,g=w(m),h=w(q);
glazing([0x304b59,0x384f56,0x324649,0x395361,0x374c56][(i*7+Math.round(l))%5],[m,0,base],[q,0,base],[q,0,h],[m,0,g]);
wall(0x1b272e,m-.033,.024,m+.033,.024,base,g-base+.012);
for(let j=1.04;j<Math.max(g,h);j+=1.64){let a=g<j?m+(q-m)*(j-g)/(h-g):m,b=h<j?m+(q-m)*(j-g)/(h-g):q;
if(b>a+.01)wall(0x1f3036,a,.031,b,.031,j,.044)}
}
wall(graphite,l-.04,.023,l+.04,.023,base,hb-base+.01);
wall(black,0,.035,l,.035,.095,.115)}
if(style){
face(0x634c38,[0,.077,ha],[l,.077,hb],[l,.077,Ht],[0,.077,Ht]);
let n=Math.ceil(l/.172),d=l/n;
for(let j=0;j<n;j++){
let m=j*d,q=m+d*.82;
let c=[0xb89f7d,0xb59b7a,0xc3a888,0xc6b08a,0xb19876,0xc1a27e][(j*17+Math.floor(j/9)+Math.round(l))%6];
face(c,[m,.128,w(m)],[q,.128,w(q)],[q,.128,Ht],[m,.128,Ht]);
}
face(0x423629,[0,.139,ha],[l,.139,hb],[l,.139,hb+.082],[0,.139,ha+.082]);
wall(graphite,0,.11,l,.11,Ht-.094,.098);
rect(0x3a434a,l/2,.01,l,.27,Ht);
}else{wall(graphite,0,.04,l,.04,Ht-.77,.77);for(let i=0;i<l;i+=.82)wall(black,i,.06,i+.027,.06,Ht-.77,.77)}
}
// OIF-merket fra oif.svg, omgjort til tre sammenhengende fargeflater.
// Siste flate er flaggduken utenfor merket.
const oifShapes=[[15926,21240,16016,21214,16411,21260,17609,20049,18197,19941,17286,20684,19594,17113,19566,17644,19393,17589,19883,12881,20155,12335,20470,12424,20074,13834,20200,13793,20118,14189,20200,13793,20074,13834,20159,13758,20118,14189,19905,14856,19800,14378,19399,14298,19593,14344,19650,14570,20320,17303,19925,16991,20227,16618,20643,15489,20556,15681,20447,15455,20447,15455,20634,15295,20643,15489,20556,15681,20184,16185,20123,15910,18528,18164,19177,17845,19203,17935,20316,16552,20855,16244,20320,17303,20797,15464,21232,15250,20855,16244,21416,13426,21691,13136,21513,14212,21498,11407,21716,10859,21761,12028,20976,8656,21031,8483,21306,8709,19468,5654,19484,5288,19900,5826,19468,5654,19900,5826,19944,5882,12867,1562,12490,1230,13019,1287,12158,1358,12223,1242,12490,1230,12223,1242,12158,1358,12152,1286,11581,2120,11712,1890,12225,1850,11260,2119,10881,2080,11240,1972,10153,2244,9537,1850,10050,1890,9276,2084,8919,2077,9195,1867,9539,1232,9610,1277,9604,1355,9604,1355,9389,1228,9539,1232,7844,1752,7253,1651,8506,1365,7207,1669,7253,1651,7368,2073,8506,1365,8586,1567,7997,1739,7541,2567,7524,2971,7412,2558,7975,2395,8440,2433,8309,2949,10050,1890,10270,2241,10153,2244,10439,2881,10124,3253,9952,2847,11048,2537,11158,2282,11156,2569,12225,1850,12567,1867,12410,1999,13019,1287,13752,1564,13631,1615,14191,1646,14544,1844,14465,1848,13356,1791,13300,1679,13573,1691,13573,1691,13442,1878,13356,1791,14644,2308,14705,2326,14543,2566,13154,1882,12729,2023,12867,1562,13154,1882,13201,2341,13109,2318,11661,2254,11705,2185,11763,2154,11709,2428,11654,2342,11661,2254,11763,2154,12415,2495,11709,2428,11763,2616,11156,2569,11158,2282,10667,3167,10124,3253,10439,2881,12491,3272,12253,3421,11930,3263,14060,2520,14597,2766,14370,3039,12989,3474,13241,3303,13515,3293,13241,3303,12989,3474,12979,3360,12365,4181,11792,3421,12253,3421,12253,3421,11792,3421,11930,3263,10124,3253,9695,2969,9952,2847,9749,2339,9866,2467,9796,2550,9508,2537,9451,2361,9749,2339,8730,2678,8629,2465,9161,2320,8730,2678,8309,2949,8440,2433,8668,4350,8458,3763,9260,3537,8681,3331,8756,3445,8475,3462,8475,3462,8572,3260,8681,3331,7937,3422,7680,3458,7657,3191,7149,3480,7412,2558,7524,2971,8073,1786,8207,1943,8110,2050,8207,1943,8073,1786,8271,1793,6820,2048,7207,1669,7368,2073,5202,1738,4831,2004,4644,1686,7335,2140,7345,2217,6820,2048,7779,3719,7380,4350,7149,3480,6502,5360,6251,4994,6683,4713,5202,1738,5477,2375,5023,2448,4644,1686,4863,1216,5202,1738,5202,1738,5023,2448,4831,2004,4105,3823,4015,3850,3823,3679,3422,4508,3823,3679,3902,3986,3422,4508,2997,4447,3823,3679,1211,6876,1683,6079,1704,6710,1385,7488,745,7882,1211,6876,458,8704,745,7882,874,8591,719,9426,1024,8888,1117,8900,2278,5258,2997,4447,2886,5028,3208,5045,3309,5459,3304,5630,4364,4039,4745,3781,4732,4298,5145,4040,4732,4298,4745,3781,4885,5101,4840,5180,4797,4680,4351,5564,4797,4680,4840,5180,4956,5044,5134,4748,5046,5018,5305,4898,5046,5018,5134,4748,4840,5180,4830,5274,4351,5564,3858,5178,4106,4865,4437,4692,4437,4692,3798,5322,3858,5178,3304,5630,2747,6598,3208,5045,2664,7764,2224,8108,2290,7641,2511,8382,2656,8226,2660,8264,2707,7914,3356,7397,3323,7533,3585,6917,3627,7129,3427,7367,3627,7129,3585,6917,3703,6876,4313,7552,3917,8212,3765,7369,2792,8907,2872,8537,2986,8486,13616,7599,11444,8142,12807,6194,11235,7964,11641,5924,12235,6030,11312,9132,11496,8926,12542,10961,10881,9272,11066,9250,12542,10961,14271,3909,14361,3619,14970,3166,14735,2052,14766,1761,15215,1944,14756,831,15190,650,15240,1368,18676,4184,18661,3554,19064,3938,17736,3434,17288,3192,17846,2976,17261,3182,17020,2599,17366,2733,16821,3307,16530,2471,17020,2599,16079,5280,15850,5816,15263,6170,16208,5385,15921,5878,15850,5816,16321,4842,16237,5209,16137,5207,16796,4386,16728,4563,16612,4461,17022,3267,17261,3182,17111,3322,18763,4913,18239,4486,18533,4230,17111,3322,17261,3182,17625,3442,17512,4211,17483,3867,17912,4175,17625,3442,17483,3867,17111,3322,16821,3307,16917,3747,16735,3660,16963,4146,16796,4386,16758,3928,18906,5861,18579,5929,18452,5324,20394,7854,20366,7969,20336,7877,19787,6684,20023,7096,19889,7324,19497,6584,19496,6313,19787,6684,19496,6313,19497,6584,19458,6317,19274,7590,19392,7361,19682,7500,18452,5324,18728,4955,18750,5105,17868,5505,17574,5283,17548,5092,17548,5092,17574,5283,17478,5175,18083,5509,18063,5729,17901,5640,17697,5762,17605,5641,17748,5590,17167,5396,17141,5305,17376,5338,18300,7240,18421,7085,18568,7236,18421,7085,18300,7240,18242,6957,19106,7966,19198,8262,18510,7572,18742,8130,18885,8201,19040,8824,19285,9134,19116,9576,19113,9079,19890,10110,19700,10394,19438,9972,20151,10451,20357,10164,20663,10446,19967,10991,20542,10995,20559,11096,20182,8524,20562,8522,20644,8682,21090,13115,20976,13251,20594,13161,20897,11040,20999,10760,21171,11027,21171,11027,20999,10760,21090,10641,21159,11425,20804,11819,20897,11040,20663,10446,20542,10995,20151,10451,19968,9317,20116,9246,20187,9362,19968,9317,20004,9156,20116,9246,20187,9362,19972,9476,19968,9317,19419,8717,19714,8296,19725,8803,19626,11336,19718,11256,19885,11503,19505,11120,19584,11037,19692,11114,19718,11256,19626,11336,19505,11120,18767,11824,19413,11743,19552,12006,18727,11120,19396,11043,19428,11457,18412,9583,19029,8918,19113,9079,18146,8859,18742,8130,19040,8824,17141,5305,17249,5081,17376,5338,16451,4377,16735,3660,16758,3928,16928,4624,16800,4679,16728,4563,16137,5207,16294,4720,16321,4842,15850,5816,16079,5280,16132,5348,15850,5816,15833,5867,15263,6170,15921,5878,16158,6370,15766,6316,15921,5878,16779,5595,16659,6362,16356,5372,16697,5435,16779,5595,15833,8490,15793,7899,16133,8124,15833,8490,14849,7549,15431,7736,16910,12082,16863,12695,13582,12321,16863,12695,13690,13013,13582,12321,10742,7890,10496,7997,9801,5970,8114,7057,8652,6295,9215,6105,8114,7057,8404,6407,8652,6295,8404,6407,8161,6517,8399,6389,8114,7057,8009,6599,8115,6538,8032,7106,7677,6790,7816,6703,8032,7106,7563,6862,7608,6830,7654,7349,7214,7109,7421,6951,7413,7529,7179,7724,6978,7289,6792,7462,6978,7289,7179,7724,11719,12513,9977,12506,9600,11922,4860,11156,4967,10561,8021,11529,7179,7724,7050,7841,6792,7462,7050,7841,6642,7601,6692,7548,6642,7601,6544,7703,6541,7694,5615,8916,5931,8425,7050,7841,5130,9987,5347,9438,8021,11529,8021,11529,4967,10561,5130,9987,8021,11529,4813,11770,4860,11156,5041,13580,4906,12995,8196,13066,8196,13066,5232,14142,5041,13580,8196,13066,5767,15184,5475,14678,7858,17173,7366,16858,8196,13066,8196,13066,7366,16858,6908,16499,8930,17658,8380,17441,8196,13066,9977,12506,9505,17821,8930,17658,8114,7057,10208,8434,10208,8712,11940,17882,11336,17959,11719,12513,11719,12513,12524,17746,11940,17882,13690,13013,13620,17313,13085,17556,13690,13013,14599,16684,14125,17022,13690,13013,15796,15426,15438,15883,16378,14413,16111,14935,13690,13013,13690,13013,16594,13864,16378,14413,13690,13013,16863,12695,16757,13290,13656,11553,16894,11461,16910,12082,13656,11553,16683,10271,16818,10856,15959,8667,16250,9174,13656,11553,13656,11553,15833,8490,15959,8667,16430,8432,17244,7285,16515,9735,18713,15263,18630,15519,18183,14904,19463,12946,19478,13127,18626,13417,18815,15423,19061,14888,19069,15269,18986,16052,18642,16308,18815,15423,17858,15598,18183,14904,18630,15519,18067,16637,17996,16694,17470,16253,17996,16694,17941,16867,17470,16253,18286,17569,18372,17710,18297,17848,18372,17710,18286,17569,18401,17559,16159,18646,16062,18902,15284,18463,16062,18902,16159,18646,16125,18865,16452,17500,16872,17853,16787,18041,16575,18372,16848,18321,16816,18437,16484,18975,16072,19139,16575,18372,16062,18902,16039,18978,15284,18463,14406,19577,14633,18859,15167,19359,14299,19557,13854,19228,14633,18859,11488,21394,11513,21180,11753,21309,13244,21561,13286,21776,12510,21806,13244,21561,13587,21617,13501,21703,12510,21806,12293,21485,13244,21561,13854,19228,14299,19557,13832,19770,14135,20373,14003,20620,13860,20293,15368,19749,15722,19956,15229,20094,15680,20930,15670,21024,15392,20764,16391,20586,16142,20984,16116,20894,17299,19524,17501,19696,17250,19886,17299,19524,17728,19468,17501,19696,17728,19468,17622,19278,17774,19266,16212,19897,16521,19503,16658,19722,18528,18164,18837,18638,18265,18830,18197,19941,17609,20049,17921,19688,17286,20684,16941,20451,17360,20174,16059,20823,16187,20514,16391,20586,15188,21444,14882,21008,15392,20764,15241,20247,15525,20221,14837,20620,14837,20620,14003,20620,15241,20247,14003,20620,13397,20624,13860,20293,13335,19984,13558,20008,13573,20079,13573,20079,12619,20487,13335,19984,12221,21127,11753,21309,11976,20752,15359,21807,15188,21444,15753,21185,14371,22196,14154,21954,14298,21886,13338,22489,13398,22114,13546,22043,8576,19474,8003,19700,7854,19216,8576,19474,9322,19661,8410,19893,8882,20462,8763,20384,8939,20249,8939,20249,8763,20384,8666,20260,9207,20295,9452,20610,8882,20462,7184,19428,7162,18888,7854,19216,3554,8994,3305,9720,2812,9145,2486,8834,2372,8970,2453,8550,1781,7388,1895,7519,1826,7930,1962,6847,2201,6334,2304,6462,2429,5975,2497,6005,2483,6163,2483,6163,2201,6334,2429,5975,2062,7202,1895,7519,1781,7388,1606,8083,1517,8398,1522,8138,745,7882,1357,7804,1397,8137,1517,8398,1902,8404,1770,8791,2372,8970,2362,9063,2123,9329,2040,9642,1925,9894,1906,9827,1770,9925,1814,9644,1830,9833,1732,9116,1804,9066,1842,9275,1842,9275,1644,9286,1732,9116,1117,8900,1444,9418,719,9426,874,8591,864,8683,458,8704,565,9898,442,10719,62,10694,62,10694,203,9740,565,9898,1289,12996,1288,12822,1382,12755,2026,13086,1651,13477,1539,13242,2108,10797,2234,10530,2336,10829,2336,10829,1981,11449,2108,10797,1981,11449,1888,11905,1834,11718,1400,11874,1705,11674,1746,11892,2115,13671,2087,14167,1651,13477,2087,14167,2345,13797,2768,14139,3627,15034,3402,15740,3288,15577,2963,16469,3020,15310,3282,17058,3536,17344,3898,17391,3847,17864,3536,17344,3883,17209,3898,17391,4933,18538,4737,18820,4586,18237,5370,17572,5415,18187,5227,18057,6463,19676,6571,20148,6469,20213,6463,19676,6395,19361,6764,19491,6764,19491,6753,19584,6463,19676,7005,20618,6957,20446,7120,20437,6957,20446,7005,20618,6800,20493,6206,20951,6228,20830,6635,21276,5998,19638,6143,19406,6463,19676,5304,18692,5266,18593,5361,18460,5361,18460,5266,18593,5272,18505,5574,18676,5538,18995,5304,18692,6143,19406,5998,19638,5836,19496,4507,18119,4752,17627,4821,18075,3753,18088,3914,18159,3694,18330,3694,18330,3559,18073,3753,18088,4050,18269,4420,18666,4126,18701,2784,15253,2969,15223,3020,15310,2969,15223,2784,15253,2892,15167,2768,14139,2622,14669,2207,14405,1651,13477,2089,13581,2115,13671,1574,14244,1644,14041,1815,14305,1644,14041,1574,14244,1554,14131,1028,14150,1073,14071,1454,14169,1214,13039,1289,12996,1539,13242,579,10977,729,10926,766,11060,729,10926,579,10977,651,10908,766,11060,643,11689,589,11553,986,12433,732,12588,609,11803,43,12862,524,12938,593,13053,1028,14150,909,14910,867,14234,1546,16213,1458,15811,1934,16376,1934,16376,1736,16464,1546,16213,2562,17254,2629,17535,2336,17357,2385,17741,2654,17801,2791,18257,4012,18898,4059,19182,3378,19126,4278,19763,4263,19708,4308,19664,4308,19664,4362,19852,4278,19763,5283,19886,5589,19919,5414,20142,5606,20455,5685,20385,5880,20641,5880,20641,5766,20777,5606,20455,3662,20028,3557,19419,3928,19666,3535,18465,3754,18727,3378,19126,2321,18605,2385,17741,2791,18257,755,15877,1222,15884,1311,16031,909,14910,773,14223,867,14234,593,13053,170,13813,43,12862,0,11887,62,10694,370,10971,442,10719,370,10971,62,10694,666,13844,611,14017,170,13813,637,14108,413,14866,170,13813,1438,16443,1190,16840,755,15877,2385,17741,2321,18605,1714,17752,3557,19419,3662,20028,2915,19299,4951,20456,5351,21260,4476,20684,6820,21415,7202,21614,7140,22108,8153,20572,8551,21193,8403,21280,8302,21872,8147,21727,8286,21696,8147,21727,8302,21872,8027,21814,9283,21620,9006,21854,8687,21860,9688,21538,10048,21606,9433,21790,10182,22746,9562,22056,9912,21768,8032,22391,7140,22108,7652,21906,7285,21710,7140,22108,7202,21614,8228,22098,9089,22621,8032,22391,10054,21221,10457,21057,10432,21271,10120,20638,10842,20348,10720,20745,10876,20431,10720,20745,10842,20348,10622,21639,10804,21741,10876,22136,10876,22136,10842,22220,10622,21639,10098,21640,10432,21271,10492,21477,13338,22489,12267,22680,13114,22184,14003,21955,14371,22196,13338,22489,16676,20569,16941,20451,17286,20684,19261,17118,19594,17113,19393,17589,19952,14036,20074,13834,20118,14189,19806,15522,19688,15696,19270,15631,20123,15910,20447,15455,20556,15681,18528,18164,19203,17935,19260,18006,19639,17899,19650,17805,20320,17303,21282,12334,21397,12099,21761,12028,20372,7125,19468,5654,19944,5882,13631,1615,13134,1549,13019,1287,12490,1230,12867,1562,12567,1867,11581,2120,11260,2119,11240,1972,9195,1867,9537,1850,9276,2084,9604,1355,9195,1867,9389,1228,7253,1651,7844,1752,7368,2073,7911,2912,7524,2971,7541,2567,8309,2949,7911,2912,7975,2395,9952,2847,10480,2454,10439,2881,10942,2551,11158,2282,11048,2537,14026,2181,13442,1878,13573,1691,12950,2093,12729,2023,13154,1882,11661,2254,11763,2154,11709,2428,11473,2832,11156,2569,11763,2616,10439,2881,10975,2913,10667,3167,12445,2816,12491,3272,11930,3263,13932,3484,12989,3474,13515,3293,12253,3421,13367,3733,12365,4181,9596,3374,9515,3006,9695,2969,9749,2339,9796,2550,9508,2537,9161,2320,9451,2361,9201,2561,8730,2678,8708,3053,8309,2949,8437,3223,8572,3260,8475,3462,8110,2050,7596,2320,8073,1786,7368,2073,7335,2140,6820,2048,4057,972,4863,1216,4644,1686,7412,2558,7149,3480,6820,2048,5115,2741,5023,2448,5477,2375,5477,2375,5798,3394,5115,2741,3823,3679,4015,3850,3902,3986,3902,3986,3891,4079,3422,4508,1885,6437,1704,6710,1683,6079,745,7882,988,8455,874,8591,1117,8900,1234,8860,1444,9418,3435,5122,3309,5459,3208,5045,4364,4039,4732,4298,4637,4329,4745,3781,5083,3353,5145,4040,4956,5044,4885,5101,4797,4680,4797,4680,5134,4748,4956,5044,5219,5073,5046,5018,5305,4898,4856,5364,4351,5564,4830,5274,4437,4692,3620,5788,3798,5322,3341,5708,2747,6598,3304,5630,2511,8382,2453,8550,2122,8422,3323,7533,3180,7754,2707,7914,3427,7367,3356,7397,3585,6917,3183,8327,3349,8114,3917,8212,3554,8994,2834,9023,2986,8486,11444,8142,12235,6030,12807,6194,11496,8926,11586,8664,12542,10961,15215,1944,15132,2518,14735,2052,14784,1600,15240,1368,15215,1944,19064,3938,19446,4390,19033,4594,17366,2733,17846,2976,17288,3192,15263,6170,15823,4452,16079,5280,15823,4452,16294,4720,16137,5207,16796,4386,16612,4461,16451,4377,17020,2599,17261,3182,17022,3267,18124,4168,17625,3442,18533,4230,18002,4148,17912,4175,17483,3867,17912,4175,17799,4311,17512,4211,17391,4144,16917,3747,16821,3307,17091,4230,16796,4386,16963,4146,18158,4580,18728,4955,18452,5324,20023,7096,20205,7541,19889,7324,19787,6684,19889,7324,19497,6584,18452,5324,18750,5105,18906,5861,17548,5092,18083,5509,17868,5505,18295,5808,18413,5903,18245,5913,17112,5569,17167,5396,17376,5338,18510,7572,18300,7240,18568,7236,19085,8745,19040,8824,18885,8201,19376,9108,19116,9576,19285,9134,19443,8092,19745,7908,19714,8296,20357,10164,20495,9858,20663,10446,20460,9096,20644,8682,20722,8727,20594,13161,20881,12736,21090,13115,21171,11027,21159,11425,20897,11040,20138,10112,20279,9927,20357,10164,20187,9362,20229,9496,19972,9476,20279,9927,20138,10112,19972,9476,19447,9051,19502,8878,19725,8803,19881,12281,19626,11336,19885,11503,19505,11120,19692,11114,19718,11256,18736,12631,18767,11824,19552,12006,18607,10338,19173,9979,19396,11043,18146,8859,18481,7926,18742,8130,16451,4377,16758,3928,16796,4386,16327,5270,16237,5209,16321,4842,15850,5816,16132,5348,16208,5385,15766,6316,15263,6170,15833,5867,16356,5372,16751,5263,16697,5435,16950,5652,16659,6362,16779,5595,15833,8490,15431,7736,15793,7899,13582,12321,13597,11907,16910,12082,9215,6105,9801,5970,10496,7997,8114,7057,8161,6517,8404,6407,7608,6830,7677,6790,8032,7106,7654,7349,7421,6951,7563,6862,6978,7289,7088,7205,7413,7529,12300,11617,9600,11922,9307,11236,6544,7703,6642,7601,7050,7841,6692,7548,6792,7462,7050,7841,7050,7841,8021,11529,5615,8916,5347,9438,5615,8916,8021,11529,8166,12335,8196,13066,4906,12995,8196,13066,5475,14678,5232,14142,6908,16499,6487,16098,8196,13066,8380,17441,7858,17173,8196,13066,9307,11236,10208,8712,10311,8960,13085,17556,12524,17746,11719,12513,13690,13013,14125,17022,13620,17313,15438,15883,15037,16304,13690,13013,16757,13290,16594,13864,13690,13013,16492,9709,16683,10271,13656,11553,16250,9174,16492,9709,13656,11553,18842,15022,18713,15263,18183,14904,18815,15423,19069,15269,18986,16052,18630,15519,18587,15860,17858,15598,18158,16611,18067,16637,17470,16253,17022,16866,17470,16253,17941,16867,17612,18241,18286,17569,18297,17848,15284,18463,15891,18009,16159,18646,16452,17500,17022,16866,17127,17543,16575,18372,16816,18437,16484,18975,15501,19331,15328,19276,15284,18463,15238,19302,15167,19359,14633,18859,14406,19577,14299,19557,14633,18859,12510,21806,12108,21702,12293,21485,13501,21703,13286,21776,13244,21561,14268,20269,14135,20373,13860,20293,15725,20851,15680,20930,15392,20764,16391,20586,16116,20894,16059,20823,17250,19886,17105,19961,17299,19524,17728,19468,17299,19524,17622,19278,16411,21260,16142,20984,16391,20586,15392,20764,15670,21024,15188,21444,14837,20620,14401,20779,14003,20620,12875,21062,13014,20777,13397,20624,13573,20079,12597,20815,12619,20487,12221,21127,11976,20752,12263,20662,13338,22489,13546,22043,14003,21955,8131,19781,8003,19700,8576,19474,9593,20140,9314,20059,9322,19661,8939,20249,9207,20295,8882,20462,7226,19544,7184,19428,7854,19216,2575,8807,2486,8834,2453,8550,2483,6163,2304,6462,2201,6334,1826,7930,1606,8083,1781,7388,1199,8448,1397,8137,1428,8252,1842,9275,1814,9644,1644,9286,1814,9644,1537,10180,1644,9286,719,9426,890,8773,1024,8888,890,8773,458,8704,864,8683,719,9426,565,9898,203,9740,1289,12996,1382,12755,1539,13242,1895,12905,1539,13242,1382,12755,1888,11905,1981,11449,2336,10829,2336,10829,1881,12016,1888,11905,1400,11874,1746,11892,1828,12103,1651,13477,2144,13408,2089,13581,2345,13797,2435,13771,2768,14139,3288,15577,3158,15290,3627,15034,3446,17336,3084,17459,3282,17058,3611,16939,3995,17073,3883,17209,4031,17506,3847,17864,3898,17391,4821,18075,4586,18237,4507,18119,6779,19674,6571,20148,6463,19676,6814,20090,6571,20148,6779,19674,7829,20830,7005,20618,7120,20437,6186,20713,6469,20213,6795,20619,5906,19915,5998,19638,6463,19676,5361,18460,5574,18676,5304,18692,6143,19406,5836,19496,5538,18995,4586,18237,4821,18075,4933,18538,3914,18159,4050,18269,3694,18330,3020,15310,2963,16469,2784,15253,2301,14909,2284,14651,2622,14669,2172,13742,2087,14167,2115,13671,1821,14795,1574,14244,1815,14305,1539,13242,1426,13520,1214,13039,601,11130,579,10977,766,11060,1099,12809,931,13332,732,12588,170,13813,593,13053,794,13251,1867,15297,1984,15854,909,14910,2120,17116,1736,16464,1934,16376,2336,17357,2120,17116,2445,17166,2654,17801,2805,17790,2791,18257,3378,19126,3153,18564,3535,18465,4521,19928,4362,19852,4308,19664,5969,20614,5880,20641,5685,20385,5510,20493,5606,20455,5766,20777,3378,19126,3082,18621,3153,18564,1714,17752,2156,17595,2385,17741,755,15877,413,14866,935,15216,413,14866,694,14178,773,14223,43,12862,437,12684,524,12938,370,10971,402,11531,0,11887,737,13787,666,13844,170,13813,1714,17752,1190,16840,1878,17291,4476,20684,3662,20028,4562,20254,7140,22108,6164,21695,6679,21452,8403,21280,8145,21377,7829,20830,8286,21696,8374,21823,8302,21872,9283,21620,9433,21790,9006,21854,7462,21838,7140,22108,7285,21710,9328,22151,10182,22746,9089,22621,10089,19774,10876,20264,10842,20348,10927,20685,10720,20745,10876,20431,10960,22102,10876,22136,10804,21741,10092,21679,10492,21477,10622,21639,12324,22146,13114,22184,12267,22680,19393,17589,19303,17615,19261,17118,19800,14378,19952,14036,20118,14189,19270,15631,19387,14970,19806,15522,19931,16073,20123,15910,20184,16185,18952,18628,19260,18006,19339,18051,7997,1739,7844,1752,8506,1365,7541,2567,7975,2395,7911,2912,7975,2395,8608,2218,8440,2433,10480,2454,10838,2597,10439,2881,10881,2080,11158,2282,10942,2551,13573,1691,14233,2119,14026,2181,13109,2318,12950,2093,13154,1882,11763,2154,13205,2379,12415,2495,11887,3182,11473,2832,11763,2616,10975,2913,11246,2889,10667,3167,12445,2816,12842,2870,12752,3159,13515,3293,14405,3394,13932,3484,10872,4039,10633,3395,11792,3421,9596,3374,8708,3053,9232,2961,9451,2361,9508,2537,9201,2561,8475,3462,7937,3422,8437,3223,7345,2217,8073,1786,7596,2320,7230,80,4863,1216,4057,972,5079,3176,5115,2741,5798,3394,3823,3679,4722,2988,4105,3823,3891,4079,3917,4168,3422,4508,745,7882,1077,8428,988,8455,1770,8791,1444,9418,1234,8860,3208,5045,3422,4508,3435,5122,5213,4037,5145,4040,5083,3353,5188,4595,5134,4748,4797,4680,4797,4680,5024,4403,5188,4595,5305,4898,5403,4921,5219,5073,4913,5435,4351,5564,4856,5364,3413,5777,3798,5322,3620,5788,3407,6163,2747,6598,3341,5708,2122,8422,2224,8108,2511,8382,3180,7754,2755,8123,2707,7914,3356,7397,2707,7914,3585,6917,2732,9239,2812,9145,3305,9720,12807,6194,13356,6410,13616,7599,15132,2518,14970,3166,14597,2766,17846,2976,18251,3234,17736,3434,16137,5207,16079,5280,15823,4452,15823,4452,16326,4586,16294,4720,15823,4452,16735,3660,16451,4377,17483,3867,17625,3442,18002,4148,17799,4311,17788,4404,17512,4211,17391,4144,17248,4271,16917,3747,17120,4511,16796,4386,17091,4230,18239,4486,18763,4913,18728,4955,19930,7505,19889,7324,20205,7541,18455,6285,18579,5929,18906,5861,17901,5640,17868,5505,18083,5509,17605,5641,17697,5762,17626,5999,18568,7236,19106,7966,18510,7572,19155,8688,19085,8745,18885,8201,19438,9972,19116,9576,19376,9108,20869,9803,20663,10446,20495,9858,20460,9096,20722,8727,20815,8739,21179,13088,21090,13115,20881,12736,21159,11425,20881,12736,20804,11819,20151,10451,20138,10112,20357,10164,19972,9476,20229,9496,20279,9927,19438,9972,19839,9939,19890,10110,19885,11503,20053,12083,19881,12281,19552,12006,19739,12219,19575,12810,18412,9583,18146,8859,19029,8918,19040,8824,19029,8918,18146,8859,16728,4563,16796,4386,16928,4624,16321,4842,16746,4872,16327,5270,16356,5372,15921,5878,16208,5385,15833,5867,15921,5878,15766,6316,17066,6293,16659,6362,16950,5652,9801,5970,10407,5893,10742,7890,7816,6703,8114,7057,8032,7106,7088,7205,7132,7167,7413,7529,6291,7968,6544,7703,7050,7841,5931,8425,6291,7968,7050,7841,4906,12995,4829,12391,8166,12335,6487,16098,6106,15659,8196,13066,9307,11236,10311,8960,10496,9148,11336,17959,10716,17974,11719,12513,16111,14935,15796,15426,13690,13013,13656,11553,14849,7549,15833,8490,18183,14904,18440,14175,18842,15022,19037,16429,18642,16308,18986,16052,17470,16253,17858,15598,18158,16611,18297,17848,17737,18416,17612,18241,16278,18449,16159,18646,15891,18009,17324,17386,17127,17543,17022,16866,16418,19148,16072,19139,16484,18975,14633,18859,15284,18463,15238,19302,15167,19359,15112,19532,14406,19577,11959,21403,12293,21485,12108,21702,13860,20293,14461,19659,14268,20269,15392,20764,15688,20585,15725,20851,15886,20768,16187,20514,16059,20823,16670,19858,17299,19524,17105,19961,16411,21260,16087,21157,16142,20984,15670,21024,15696,21114,15188,21444,14373,20897,14003,20620,14401,20779,12263,20662,12619,20487,12597,20815,13338,22489,13114,22184,13398,22114,8410,19893,8131,19781,8576,19474,9588,20678,9452,20610,9207,20295,6395,19361,6156,18969,6502,18492,2453,8550,2607,8572,2575,8807,2304,6462,2062,7202,1962,6847,1759,8070,1517,8398,1606,8083,1294,8527,1428,8252,1517,8398,1814,9644,1770,9925,1537,10180,1444,9418,1342,9672,719,9426,719,9426,203,9740,458,8704,1895,12905,1382,12755,1407,12531,1297,11239,1721,11227,1705,11674,2336,10829,1895,12905,1881,12016,1407,12531,1828,12103,1895,12905,2026,13086,2215,13351,2144,13408,2435,13771,2506,13714,2768,14139,3251,17521,3084,17459,3446,17336,4123,17518,3847,17864,4031,17506,4268,17989,4752,17627,4507,18119,6753,19584,6779,19674,6463,19676,6779,19674,6914,19789,6814,20090,7120,20437,7807,20566,7829,20830,6228,20830,6795,20619,6635,21276,5538,18995,5574,18676,6143,19406,5046,18833,4737,18820,4933,18538,4126,18701,3694,18330,4050,18269,2723,16711,2963,16469,3282,17058,2622,14669,2553,15109,2301,14909,2345,13797,2087,14167,2172,13742,1815,14305,2240,15184,1821,14795,931,13332,1214,13039,1426,13520,589,11553,601,11130,766,11060,609,11803,643,11689,986,12433,170,13813,794,13251,737,13787,1641,14851,1714,15103,909,14910,1934,16376,2445,17166,2120,17116,2805,17790,2952,18174,2791,18257,3153,18564,3208,18391,3535,18465,4308,19664,5283,19886,4521,19928,5685,20385,5744,20274,5969,20614,5766,20777,5755,20869,5510,20493,3378,19126,2992,18647,3082,18621,2791,18257,2736,18430,2321,18605,413,14866,637,14108,694,14178,402,11531,401,12405,0,11887,8687,21860,8374,21823,8286,21696,7652,21906,7140,22108,7462,21838,10720,20745,10558,20875,10120,20638,10876,20431,10960,20466,10927,20685,10804,21741,11018,21765,10960,22102,10092,21679,10622,21639,10842,22220,19261,17118,19376,16828,19592,16941,19650,14570,19800,14378,19905,14856,20184,16185,19721,16657,19931,16073,19678,18292,18952,18628,19339,18051,8942,1545,8586,1567,8506,1365,7975,2395,8633,1895,8608,2218,10881,2080,10942,2551,10838,2597,10881,2080,11260,2119,11158,2282,14191,2338,14026,2181,14233,2119,13154,1882,13589,2236,13201,2341,13205,2379,13272,2720,12415,2495,11246,2889,11473,2832,11887,3182,11887,3182,10667,3167,11246,2889,13026,2847,13749,2911,12752,3159,14405,3394,14278,3566,13932,3484,9232,2961,9515,3006,9596,3374,9161,2320,9201,2561,8730,2678,7657,3191,8437,3223,7937,3422,7596,2320,7489,2419,7345,2217,7230,80,6679,705,4863,1216,4227,3843,4105,3823,4722,2988,3917,4168,4052,4284,3422,4508,1397,8137,1199,8448,1077,8428,1770,8791,1314,8766,1337,8644,5798,3394,5249,4097,5213,4037,5303,4465,5188,4595,5024,4403,5276,5144,5219,5073,5403,4921,4632,6098,4351,5564,4913,5435,3620,5788,3407,6163,3413,5777,2656,8226,2511,8382,2224,8108,2755,8123,2656,8226,2707,7914,2812,9145,2834,9023,3554,8994,13616,7599,12542,10961,11586,8664,16451,4377,16326,4586,15823,4452,16530,2471,16821,3307,16735,3660,17625,3442,18124,4168,18002,4148,17431,4674,17512,4211,17788,4404,17512,4211,17248,4271,17391,4144,17091,4230,17248,4271,17120,4511,17949,4609,18042,4621,18452,5324,19920,7701,19930,7505,20205,7541,18455,6285,18413,5903,18579,5929,18083,5509,18295,5808,18063,5729,17823,5929,17626,5999,17697,5762,19341,8134,19198,8262,19106,7966,18885,8201,19198,8262,19155,8688,19839,9939,19438,9972,19376,9108,21092,9295,20537,9551,20460,9096,20460,9096,20815,8739,21092,9295,20881,12736,21113,12548,21179,13088,20470,12424,20643,11806,20804,11819,19967,10991,20151,10451,20542,10995,20044,10392,19700,10394,19890,10110,20053,12083,20155,12335,19881,12281,19663,12783,19575,12810,19739,12219,19113,9079,19116,9576,18412,9583,17767,8086,18195,7586,18481,7926,16831,4806,16800,4679,16928,4624,16751,5263,16356,5372,16327,5270,16659,6362,16158,6370,15921,5878,16950,5652,17041,5626,17066,6293,8115,6538,8161,6517,8114,7057,7132,7167,7214,7109,7413,7529,4829,12391,4813,11770,8021,11529,8196,13066,6106,15659,5767,15184,9307,11236,10496,9148,10742,9255,15037,16304,14599,16684,13690,13013,19201,13800,18842,15022,18440,14175,17858,15598,18587,15860,18158,16611,17605,18626,17612,18241,17737,18416,16544,18199,16278,18449,15891,18009,15284,18463,15328,19276,15238,19302,14461,19659,14406,19577,15112,19532,12108,21702,11868,21681,11959,21403,14461,19659,14428,20201,14268,20269,15796,20794,15725,20851,15688,20585,15945,20368,16187,20514,15886,20768,17105,19961,16496,20199,16670,19858,16391,20586,16676,20569,16411,21260,14796,21361,14744,21001,14882,21008,14357,21167,13397,20624,14003,20620,12545,21074,12221,21127,12263,20662,9314,20059,8410,19893,9322,19661,9207,20295,10120,20638,9588,20678,7184,19428,7089,19349,7162,18888,2697,8827,2575,8807,2607,8572,1781,7388,1962,6847,2062,7202,1234,8860,1314,8766,1770,8791,1773,10069,1537,10180,1770,9925,1342,9672,1289,10065,719,9426,458,8704,890,8773,719,9426,1828,12103,1407,12531,1400,11874,1828,12103,1881,12016,1895,12905,2145,13007,2305,13325,2215,13351,3165,13571,2768,14139,2506,13714,3446,17336,3536,17344,3251,17521,4268,17989,3847,17864,4123,17518,4241,17479,4752,17627,4268,17989,6877,19355,6764,19491,6395,19361,6914,19789,7007,19801,6814,20090,7807,20566,8153,20572,7829,20830,6878,21246,6635,21276,6795,20619,6463,19676,6469,20213,5906,19915,4711,19313,4737,18820,5046,18833,4323,18932,4126,18701,4420,18666,2394,16262,2571,15925,2963,16469,2768,14139,2207,14405,2087,14167,2240,15184,1985,15359,1821,14795,931,13332,1099,12809,1214,13039,766,11060,986,12433,643,11689,827,13761,737,13787,794,13251,1603,14468,1641,14851,909,14910,2336,17357,2445,17166,2562,17254,3110,17764,3125,18229,2952,18174,5414,20142,4521,19928,5283,19886,5744,20274,6091,20634,5969,20614,5288,20500,5510,20493,5755,20869,2915,19299,2819,18592,2992,18647,1714,17752,1878,17291,2156,17595,773,14223,909,14910,413,14866,43,12862,0,11887,401,12405,8687,21860,8286,21696,9283,21620,7652,21906,7959,21961,8032,22391,11141,20710,10927,20685,10960,20466,11043,22136,10960,22102,11018,21765,10842,22220,10876,22303,10182,22746,19387,14970,19650,14570,19905,14856,19774,16113,19931,16073,19721,16657,19339,18051,19433,18062,19678,18292,8506,1365,9389,1228,8942,1545,8705,2150,8608,2218,8633,1895,10838,2597,10480,2454,10881,2080,14233,2119,14644,2308,14191,2338,13205,2379,13201,2341,13589,2236,13589,2236,14060,2520,13749,2911,11763,2616,12445,2816,11887,3182,12752,3159,12842,2870,13026,2847,14361,3619,14278,3566,14405,3394,8440,2433,8629,2465,8730,2678,7551,3128,7657,3191,7680,3458,7412,2558,7345,2217,7489,2419,7124,862,6679,705,7230,80,4745,3781,4322,3923,4227,3843,1428,8252,1294,8527,1199,8448,1517,8398,1337,8644,1294,8527,5213,4037,5083,3353,5798,3394,5024,4403,5245,4239,5303,4465,5302,5234,5276,5144,5403,4921,4632,6098,4169,5842,4351,5564,3341,5708,3413,5777,3407,6163,2290,7641,2669,7619,2664,7764,2224,8108,2707,7914,2656,8226,2986,8486,3183,8327,3554,8994,16735,3660,15823,4452,16530,2471,18219,4248,18124,4168,18533,4230,17431,4674,17120,4511,17248,4271,20205,7541,20331,8013,19920,7701,18455,6285,18245,5913,18413,5903,18245,5913,18063,5729,18295,5808,18157,6338,17626,5999,17823,5929,19408,8131,19198,8262,19341,8134,19198,8262,19246,8661,19155,8688,19376,9108,19447,9051,19839,9939,20644,8682,20460,9096,20182,8524,20815,8739,20905,8713,21092,9295,21301,13109,21179,13088,21113,12548,20237,11944,20551,11741,20643,11806,20044,10392,20151,10451,19967,10991,19967,10991,19700,10394,20044,10392,19739,12219,19881,12281,19663,12783,17364,7441,17493,6449,18195,7586,16928,4624,17249,5081,16831,4806,16327,5270,16746,4872,16751,5263,16779,5595,15921,5878,16356,5372,17626,5999,17066,6293,17041,5626,7214,7109,7654,7349,7413,7529,8021,11529,8166,12335,4829,12391,9307,11236,10742,9255,10881,9272,18440,14175,18626,13417,19201,13800,18587,15860,18642,16308,18158,16611,17664,17908,17611,18065,17363,17903,15891,18009,16452,17500,16544,18199,15284,18463,16039,18978,15501,19331,11753,21309,11959,21403,11868,21681,15229,20094,14428,20201,14461,19659,15886,20768,15796,20794,15688,20585,15945,20368,16263,20382,16187,20514,16212,19897,16670,19858,16496,20199,17286,20684,16411,21260,16676,20569,15696,21114,15753,21185,15188,21444,14357,21167,12875,21062,13397,20624,12263,20662,12597,20815,12545,21074,9322,19661,10089,19774,9593,20140,10120,20638,9710,20788,9588,20678,6156,18969,5415,18187,5956,18091,2607,8572,2872,8537,2697,8827,1826,7930,1759,8070,1606,8083,1337,8644,1517,8398,1770,8791,1986,10320,1423,10483,1537,10180,1098,10520,719,9426,1289,10065,1705,11674,1400,11874,1297,11239,1539,13242,1895,12905,2026,13086,3165,13571,3360,14315,2768,14139,3847,17864,3251,17521,3536,17344,4123,17518,4241,17479,4268,17989,6502,18492,6877,19355,6395,19361,7501,20127,6814,20090,7007,19801,6795,20619,7122,20857,6878,21246,4711,19313,4323,18932,4737,18820,4420,18666,4565,18765,4323,18932,3282,17058,3084,17459,2903,17128,2622,14669,2284,14651,2207,14405,1000,13816,931,13332,1426,13520,732,12588,986,12433,1099,12809,794,13251,931,13332,827,13761,909,14910,1028,14150,1603,14468,2903,17128,2629,17535,2562,17254,2952,18174,2805,17790,3110,17764,5744,20274,5414,20142,5589,19919,6469,20213,6186,20713,6091,20634,5351,21260,5288,20500,5755,20869,2915,19299,2321,18605,2819,18592,170,13813,611,14017,637,14108,401,12405,437,12684,43,12862,9433,21790,9283,21620,9688,21538,7959,21961,8228,22098,8032,22391,10960,20466,11043,20431,11141,20710,11018,21765,11224,21705,11043,22136,11162,22764,10182,22746,10876,22303,20031,15277,19806,15522,19387,14970,19584,16075,19774,16113,19721,16657,19433,18062,19594,17978,19678,18292,9195,1867,8942,1545,9389,1228,8919,2077,8705,2150,8633,1895,10522,1972,10881,2080,10480,2454,14543,2566,14191,2338,14644,2308,13272,2720,13205,2379,13589,2236,11930,3263,11887,3182,12445,2816,14405,3394,14436,3375,14361,3619,9232,2961,8708,3053,8730,2678,7680,3458,7632,3520,7551,3128,6820,2048,6684,1261,7185,1568,6684,1261,6679,705,7124,862,4745,3781,4364,4039,4322,3923,1397,8137,1077,8428,745,7882,5421,4494,5303,4465,5245,4239,5403,4921,5491,4872,5302,5234,4913,5435,4992,5480,4632,6098,3114,6803,2747,6598,3407,6163,2224,8108,2664,7764,2707,7914,3917,8212,3554,8994,3183,8327,17020,2599,16925,3258,16821,3307,18261,4364,18219,4248,18533,4230,17248,4271,17512,4211,17431,4674,19274,7590,18957,7152,19392,7361,18906,5861,19079,6466,18455,6285,17823,5929,18455,6285,18157,6338,19339,8672,19246,8661,19198,8262,19725,8803,19839,9939,19447,9051,20616,8351,20562,8522,20182,8524,20495,9858,20537,9551,20869,9803,21691,13136,21301,13109,21113,12548,20511,11637,20551,11741,20237,11944,20559,11096,20508,11507,19967,10991,19786,12802,19663,12783,19881,12281,18607,10338,18412,9583,19173,9979,16911,5179,16751,5263,16746,4872,17626,5999,17493,6449,17066,6293,7563,6862,8032,7106,7654,7349,8930,17658,8196,13066,9977,12506,11959,12243,11719,12513,9600,11922,19478,13127,19201,13800,18626,13417,18330,16666,18158,16611,18642,16308,17758,17767,17664,17908,17363,17903,16787,18041,16544,18199,16452,17500,16039,18978,16072,19139,15501,19331,11868,21681,11766,21723,11753,21309,15195,19693,15274,19738,15229,20094,15688,20585,15945,20368,15886,20768,16135,20104,16496,20199,16263,20382,16411,21260,16016,21214,16087,21157,14003,20620,14373,20897,14357,21167,12875,21062,12545,21074,12597,20815,9840,20276,9593,20140,10089,19774,10054,21221,9571,20879,9710,20788,4345,17262,4303,17145,4837,16997,2872,8537,2792,8907,2697,8827,1902,8404,1517,8398,1759,8070,1845,8066,2093,7927,2224,8108,1986,10320,1796,10886,1423,10483,1289,10065,1352,10340,1098,10520,1796,10886,1721,11227,1297,11239,2144,13408,1651,13477,2026,13086,3360,14315,3627,15034,2933,14535,3883,17209,3536,17344,3611,16939,4323,17384,4752,17627,4241,17479,7162,18888,6967,19328,6877,19355,7007,19801,7123,19760,7501,20127,7097,21276,6878,21246,7122,20857,5046,18833,5200,19103,4711,19313,4565,18765,4737,18820,4323,18932,2240,15184,2301,14909,2553,15109,1426,13520,1396,13841,1000,13816,931,13332,1000,13816,827,13761,3084,17459,2774,17713,2629,17535,3110,17764,3535,18465,3182,18300,5589,19919,5906,19915,5744,20274,5351,21260,4951,20456,5288,20500,909,14910,935,15216,413,14866,9934,21386,10048,21606,9688,21538,8228,22098,9019,22171,9089,22621,11078,20348,11141,20710,11043,20431,11681,21815,11078,22220,11043,22136,10876,22303,10960,22338,11162,22764,19387,14970,19905,14856,20031,15277,19400,16629,19584,16075,19721,16657,19594,17978,19639,17899,19678,18292,8633,1895,8856,1673,8919,2077,10480,2454,10270,2241,10522,1972,14705,2326,14623,2668,14543,2566,13749,2911,13272,2720,13589,2236,12752,3159,12491,3272,12445,2816,14970,3166,13616,7599,14027,4702,9695,2969,10124,3253,9596,3374,7524,2971,7551,3128,7149,3480,7124,862,7130,1159,6684,1261,4227,3843,4722,2988,4767,3512,745,7882,1385,7488,1357,7804,5245,4239,5249,4097,5421,4494,5880,5822,5247,5407,5302,5234,4632,6098,3931,6049,4169,5842,3747,6453,3114,6803,3407,6163,2710,7478,2669,7619,2290,7641,3349,8114,3765,7369,3917,8212,17022,3267,16925,3258,17020,2599,18239,4486,18261,4364,18533,4230,17788,4404,17814,4494,17431,4674,18499,6614,18455,6285,19079,6466,18455,6285,18499,6614,18157,6338,19198,8262,19408,8131,19339,8672,19725,8803,19502,8878,19476,8787,20331,8013,20616,8351,20182,8524,21092,9295,20869,9803,20537,9551,21691,13136,21396,13188,21301,13109,20508,11507,20511,11637,20237,11944,20237,11944,19967,10991,20508,11507,19881,12281,20155,12335,19786,12802,18727,11120,18607,10338,19396,11043,16746,4872,16831,4806,16911,5179,7816,6703,8009,6599,8114,7057,9977,12506,10101,17927,9505,17821,12136,11975,11959,12243,9600,11922,19575,12810,19463,12946,18736,12631,18414,16827,18330,16666,18642,16308,17418,17371,17941,16867,17967,16957,17127,17543,16872,17853,16452,17500,15558,19402,15501,19331,16072,19139,11976,20752,11753,21309,11452,20973,16263,20382,15945,20368,16135,20104,12597,20815,13014,20777,12875,21062,9947,20373,9840,20276,10089,19774,2986,8486,2834,9023,2792,8907,1759,8070,1845,8066,1902,8404,1352,10340,1423,10483,1098,10520,1423,10483,1796,10886,1297,11239,2026,13086,2145,13007,2215,13351,3627,15034,3963,15723,3402,15740,3603,16446,3995,17073,3611,16939,4345,17262,4752,17627,4323,17384,7162,18888,7089,19349,6967,19328,7204,19666,7501,20127,7123,19760,7122,20857,7350,20918,7097,21276,4059,19182,4213,18939,4323,18932,2553,15109,2539,15568,2240,15184,1083,13978,1057,13887,1396,13841,1396,13841,1057,13887,1000,13816,6469,20213,6091,20634,5744,20274,5755,20869,5781,20959,5351,21260,935,15216,1222,15884,755,15877,10054,21221,10048,21606,9934,21386,9089,22621,9019,22171,9328,22151,11078,20348,11322,20811,11141,20710,11043,22136,11224,21705,11681,21815,10960,22338,11043,22303,11162,22764,19905,14856,20182,14690,20031,15277,19721,16657,19638,16791,19400,16629,20320,17303,19678,18292,19639,17899,8856,1673,8942,1545,9195,1867,13749,2911,13195,2776,13272,2720,13195,2776,13749,2911,13026,2847,9605,3489,9596,3374,10124,3253,7185,1568,7207,1669,6820,2048,7130,1159,7185,1568,6684,1261,4637,4329,4342,4161,4364,4039,1211,6876,1507,7088,1385,7488,5798,3394,5490,4584,5421,4494,2290,7641,2503,7238,2710,7478,3765,7369,4121,6827,4313,7552,17366,2733,17288,3192,17261,3182,18728,4955,18158,4580,18239,4486,17814,4494,17949,4609,17431,4674,18957,7152,18499,6614,19079,6466,19714,8296,19339,8672,19408,8131,19725,8803,19476,8787,19419,8717,20366,7969,20775,8266,20616,8351,21306,8709,21092,9295,20905,8713,21113,12548,21282,12334,21691,13136,20643,11806,20470,12424,20237,11944,20155,12335,19883,12881,19786,12802,17249,5081,16911,5179,16831,4806,9215,6105,10496,7997,10311,8186,10716,17974,10101,17927,9977,12506,12300,11617,12136,11975,9600,11922,19478,13127,19315,13790,19201,13800,18642,16308,19037,16429,18414,16827,17363,17903,17454,17460,17758,17767,17418,17371,17324,17386,17022,16866,15584,19493,15558,19402,16072,19139,11976,20752,11078,20348,11579,19781,16496,20199,16135,20104,16212,19897,14373,20897,14744,21001,14357,21167,10842,20348,9947,20373,10089,19774,2702,9683,2732,9239,3305,9720,2224,8108,1902,8404,1845,8066,1297,11239,1098,10520,1423,10483,2399,13335,2305,13325,2145,13007,4367,16379,4207,17065,4083,17046,4083,17046,3995,17073,3603,16446,4837,16997,4752,17627,4345,17262,6877,19355,6502,18492,7162,18888,8003,19700,8056,19965,7501,20127,7350,20918,7594,20906,7097,21276,5328,19547,4711,19313,5200,19103,1985,15359,2240,15184,2539,15568,1396,13841,1454,14169,1083,13978,1454,14169,1603,14468,1028,14150,6635,21276,6525,21334,6206,20951,4476,20684,4744,20370,4951,20456,1311,16031,1438,16443,755,15877,10054,21221,10098,21640,10048,21606,9562,22056,10182,22746,9328,22151,11976,20752,11452,20973,11322,20811,11224,21705,11386,21575,11681,21815,11162,22764,11043,22303,11078,22220,20706,14631,20031,15277,20182,14690,19376,16828,19400,16629,19638,16791,20227,16618,20316,16552,20320,17303,8856,1673,9195,1867,8919,2077,13845,2960,13749,2911,14060,2520,10186,4068,9605,3489,10124,3253,7345,2217,7412,2558,6820,2048,1211,6876,1704,6710,1507,7088,5798,3394,6251,4994,5490,4584,3114,6803,2710,7478,2503,7238,4774,6930,4313,7552,4121,6827,18207,3763,17736,3434,18251,3234,18533,4230,19260,4998,18763,4913,18452,5324,17431,4674,17949,4609,19079,6466,19392,7361,18957,7152,19408,8131,19443,8092,19714,8296,19714,8296,19419,8717,19339,8672,20913,7630,20869,8277,20775,8266,20905,8713,20976,8656,21306,8709,21691,13136,21439,13304,21396,13188,20601,12630,20594,12529,20881,12736,20470,12424,19925,12999,19883,12881,17249,5081,17084,5234,16911,5179,9307,11236,8114,7057,10208,8712,9307,11236,10881,9272,12300,11617,18626,13417,18736,12631,19463,12946,19037,16429,18403,16921,18414,16827,17418,17371,17967,16957,18024,17028,17941,16867,17418,17371,17022,16866,15722,19956,15529,19665,15584,19493,11579,19781,12258,20393,11976,20752,16658,19722,16670,19858,16212,19897,14796,21361,14357,21167,14744,21001,10842,20348,10120,20638,9947,20373,3305,9720,3110,10565,2702,9683,2290,7641,2224,8108,2093,7927,1537,10180,1773,10069,1986,10320,2145,13007,2293,12803,2399,13335,4083,17046,3603,16446,4367,16379,5370,17572,4917,17736,4752,17627,5956,18091,6502,18492,6156,18969,8056,19965,7801,20216,7501,20127,7202,21614,7097,21276,7594,20906,4059,19182,4012,18898,4213,18939,1984,15854,1985,15359,2539,15568,1073,14071,1083,13978,1454,14169,1438,16443,1878,17291,1190,16840,9912,21768,10092,21679,10182,22746,11976,20752,11322,20811,11078,20348,20182,14690,20509,14267,20706,14631,19261,17118,19592,16941,19594,17113,10153,2244,9276,2084,9537,1850,14370,3039,13845,2960,14060,2520,10124,3253,10323,3333,10186,4068,7551,3128,7632,3520,7149,3480,2474,5649,1885,6437,1683,6079,2503,7238,2747,6598,3114,6803,4121,6827,4558,6312,4774,6930,18251,3234,18661,3554,18207,3763,18452,5324,18042,4621,18158,4580,19481,7969,19274,7590,19682,7500,19443,8092,19481,7969,19745,7908,21306,8709,21560,9742,21187,9490,21761,12028,21691,13136,21282,12334,20005,13502,19903,13121,19925,12999,17249,5081,17141,5305,17084,5234,8114,7057,10311,8186,10208,8434,19400,16629,18288,17057,18403,16921,18030,17527,17758,17767,17454,17460,18030,17527,17454,17460,17418,17371,16212,19897,15584,19493,16072,19139,11579,19781,12365,19671,12258,20393,16072,19139,16521,19503,16212,19897,14882,21008,15188,21444,14796,21361,10089,19774,10872,19812,10876,20264,3110,10565,3016,11337,2702,9683,2453,8550,2372,8970,2122,8422,1773,10069,1925,9894,1986,10320,2478,13380,2399,13335,2293,12803,3963,15723,4367,16379,3603,16446,5370,17572,5956,18091,5415,18187,8049,20411,7801,20216,8056,19965,5200,19103,5404,19335,5328,19547,1984,15854,1867,15297,1985,15359,909,14910,1714,15103,1867,15297,2736,18430,2762,18521,2321,18605,10842,22220,10182,22746,10092,21679,21130,14330,20706,14631,20509,14267,19726,17107,19566,17644,19594,17113,10050,1890,10522,1972,10270,2241,14597,2766,14473,3088,14370,3039,9417,4172,9260,3537,9605,3489,7149,3480,7632,3520,7779,3719,1683,6079,2278,5258,2474,5649,3407,6163,3782,6117,3747,6453,5300,6349,4774,6930,4558,6312,18676,4184,18207,3763,18661,3554,19144,5257,18763,4913,19260,4998,19682,7500,19920,7701,19745,7908,19682,7500,19745,7908,19481,7969,21560,9742,21716,10859,21354,10119,21397,12099,21479,11761,21761,12028,17376,5338,17605,5641,17112,5569,9215,6105,10311,8186,8114,7057,17418,17371,18024,17028,18030,17527,17255,18239,17363,17903,17611,18065,16521,19503,16072,19139,16418,19148,12591,20161,12258,20393,12365,19671,16418,19148,16556,19406,16521,19503,15359,21807,15112,21561,15188,21444,2490,12201,2702,9683,3016,11337,2123,9329,2122,8422,2372,8970,2281,9935,1986,10320,1925,9894,3043,12806,2535,13451,2478,13380,3603,16446,3482,15946,3963,15723,5227,18057,4917,17736,5370,17572,8153,20572,8049,20411,8258,20269,2539,15568,2571,15925,1984,15854,2819,18592,2321,18605,2762,18521,10092,21679,10098,21640,10492,21477,21126,13549,21130,14330,20509,14267,19834,17063,19566,17644,19726,17107,11240,1972,11712,1890,11581,2120,14597,2766,14504,3129,14473,3088,10323,3333,10633,3395,10186,4068,8004,3784,7380,4350,7779,3719,2886,5028,2474,5649,2278,5258,3782,6117,3931,6049,3747,6453,4558,6312,4632,6098,5300,6349,19064,3938,19033,4594,18676,4184,19260,4998,19484,5288,19144,5257,19920,7701,20331,8013,19745,7908,17605,5641,17626,5999,17112,5569,10407,5893,11028,5877,10742,7890,18024,17028,18104,17073,18030,17527,17611,18065,17612,18241,17255,18239,12884,20038,12591,20161,12365,19671,16418,19148,16667,19305,16556,19406,15359,21807,14371,22196,14888,21708,2388,9152,2123,9329,2362,9063,1925,9894,2040,9642,2281,9935,2478,13380,2293,12803,3043,12806,2571,15925,2394,16262,1984,15854,2992,18647,3378,19126,2915,19299,10432,21271,10098,21640,10054,21221,20509,14267,20594,13161,20992,13434,20320,17303,19650,17805,19566,17644,12225,1850,12410,1999,11581,2120,14436,3375,14464,3283,14970,3166,8668,4350,8230,3794,8458,3763,7943,4599,7380,4350,8004,3784,2997,4447,3217,4659,2886,5028,4632,6098,3747,6453,3931,6049,5247,5407,5880,5822,5300,6349,19283,4945,19033,4594,19446,4390,19484,5288,19468,5654,19144,5257,20182,8524,19745,7908,20331,8013,17041,5626,17112,5569,17626,5999,10975,7879,10742,7890,11028,5877,18104,17073,18197,17083,18030,17527,17612,18241,17605,18626,17255,18239,12365,19671,13125,19485,12884,20038,14888,21708,15112,21561,15359,21807,2522,9268,2123,9329,2388,9152,2470,9777,2281,9935,2040,9642,2293,12803,2490,12201,3043,12806,2963,16469,2723,16711,2394,16262,3378,19126,3557,19419,2915,19299,10120,20638,10457,21057,10054,21221,20966,13344,20992,13434,20594,13161,19566,17644,19834,17063,20320,17303,12567,1867,12729,2023,12410,1999,11792,3421,11579,4070,10872,4039,2997,4447,3422,4508,3217,4659,4992,5480,5086,5491,4632,6098,6251,4994,6502,5360,5880,5822,19446,4390,19712,4776,19283,4945,19944,5882,20493,6770,20372,7125,20616,8351,20331,8013,20366,7969,11028,5877,11641,5924,10975,7879,18197,17083,18288,17057,18030,17527,17605,18626,17100,18558,17255,18239,13832,19770,12884,20038,13125,19485,2470,9777,2123,9329,2522,9268,2040,9642,2123,9329,2470,9777,3282,17058,2903,17128,2723,16711,3928,19666,4562,20254,3662,20028,10054,21221,9221,21162,9571,20879,19834,17063,19925,16991,20320,17303,12867,1562,12729,2023,12567,1867,3435,5122,3422,4508,4052,4284,5300,6349,4632,6098,5086,5491,6683,4713,7246,4919,6502,5360,19712,4776,19484,5288,19283,4945,20775,8266,20366,7969,20394,7854,11641,5924,11235,7964,10975,7879,19400,16629,18030,17527,18288,17057,17195,19042,16811,18915,17100,18558,13125,19485,13854,19228,13832,19770,2702,9683,2470,9777,2522,9268,2629,17535,2903,17128,3084,17459,4476,20684,4562,20254,4744,20370,20855,16244,20316,16552,20797,15464,12567,1867,12158,1358,12490,1230,4052,4284,4144,4295,3435,5122,5086,5491,5247,5407,5300,6349,20775,8266,20394,7854,20913,7630,12235,6030,11444,8142,11235,7964,18403,16921,19037,16429,19400,16629,16916,19149,16628,19051,16811,18915,15112,19532,15138,19622,14461,19659,2522,9268,2615,9279,2702,9683,3084,17459,3110,17764,2774,17713,5781,20959,5916,21074,5351,21260,20984,14906,21232,15250,20797,15464,13019,1287,13134,1549,12867,1562,4637,4329,3435,5122,4144,4295,7380,4350,7943,4599,7246,4919,20913,7630,20948,8322,20869,8277,13616,7599,11568,8391,11444,8142,19584,16075,19400,16629,19037,16429,17100,18558,17605,18626,17195,19042,15229,20094,14461,19659,15138,19622,2615,9279,2732,9239,2702,9683,2805,17790,2774,17713,3110,17764,6164,21695,5351,21260,5916,21074,21513,14212,21232,15250,20984,14906,13019,1287,13995,1497,13752,1564,4144,4295,4261,4255,4637,4329,8230,3794,8668,4350,7943,4599,20913,7630,21005,8393,20948,8322,13616,7599,11586,8664,11568,8391,19037,16429,19270,15631,19584,16075,16667,19305,16418,19148,16628,19051,15138,19622,15195,19693,15229,20094,3016,11337,2995,12024,2490,12201,3182,18300,3125,18229,3110,17764,13995,1497,14191,1646,13752,1564,4637,4329,4261,4255,4342,4161,20913,7630,21306,8709,21005,8393,11066,9250,11312,9132,12542,10961,19611,15880,19584,16075,19270,15631,15722,19956,15368,19749,15529,19665,15229,20094,15274,19738,15368,19749,2995,12024,3043,12806,2490,12201,3208,18391,3182,18300,3535,18465,13995,1497,14766,1761,14191,1646,4227,3843,4767,3512,4745,3781,12542,10961,12300,11617,10881,9272,16811,18915,17195,19042,16916,19149,15584,19493,16212,19897,15722,19956,3165,13571,2535,13451,3043,12806,3378,19126,3754,18727,4012,18898,14766,1761,14544,1844,14191,1646,4923,3252,4767,3512,4722,2988,9977,12506,11719,12513,10716,17974,16628,19051,16916,19149,16667,19305,2561,13541,2535,13451,3165,13571,4323,18932,4711,19313,4059,19182,14766,1761,14735,2052,14544,1844,5079,3176,4923,3252,4722,2988,13085,17556,11719,12513,13690,13013,18265,18830,17195,19042,17605,18626,2506,13714,2561,13541,3165,13571,5404,19335,5528,19433,5328,19547,4722,2988,5115,2741,5079,3176,13597,11907,13656,11553,16910,12082,17605,18626,17855,18588,18265,18830,2933,14535,2768,14139,3360,14315,5528,19433,5743,19554,5328,19547,5083,3353,5079,3176,5798,3394,16818,10856,16894,11461,13656,11553,17855,18588,18088,18480,18265,18830,3158,15290,2933,14535,3627,15034,5906,19915,5328,19547,5743,19554,5421,4494,5249,4097,5798,3394,16041,8671,15833,8490,16133,8124,18265,18830,18088,18480,18528,18164,3482,15946,3402,15740,3963,15723,5743,19554,5998,19638,5906,19915,6251,4994,5512,4707,5490,4584,16133,8124,16430,8432,16041,8671,18952,18628,18837,18638,18528,18164,4837,16997,4207,17065,4367,16379,5744,20274,5906,19915,6469,20213,6251,4994,5491,4872,5512,4707,16430,8432,16240,9000,16041,8671,19260,18006,18952,18628,18528,18164,4303,17145,4207,17065,4837,16997,6795,20619,6228,20830,6186,20713,5302,5234,5491,4872,6251,4994,16515,9735,16240,9000,16430,8432,19232,17672,19177,17845,18528,18164,4752,17627,4837,16997,5370,17572,6126,21045,6206,20951,6525,21334,5302,5234,6251,4994,5880,5822,17066,6293,17244,7285,16430,8432,7854,19216,8003,19700,7226,19544,6525,21334,6504,21385,6126,21045,7246,4919,6683,4713,7380,4350,17493,6449,17364,7441,17244,7285,7204,19666,7226,19544,8003,19700,6164,21695,6009,21086,6126,21045,7943,4599,8004,3784,8230,3794,17244,7285,17066,6293,17493,6449,7501,20127,7204,19666,8003,19700,6126,21045,6504,21385,6164,21695,9260,3537,9417,4172,8668,4350,18195,7586,17767,8086,17364,7441,8056,19965,8258,20269,8049,20411,5916,21074,6009,21086,6164,21695,9605,3489,10186,4068,9417,4172,18481,7926,18146,8859,17767,8086,8258,20269,8556,20521,8153,20572,6504,21385,6533,21439,6164,21695,10633,3395,10872,4039,10186,4068,19116,9576,19173,9979,18412,9583,8551,21193,8153,20572,8556,20521,6164,21695,6533,21439,6679,21452,12365,4181,11579,4070,11792,3421,18767,11824,18727,11120,19428,11457,8403,21280,7829,20830,8153,20572,7140,22108,6679,21452,6820,21415,13125,4366,12365,4181,13367,3733,19428,11457,19413,11743,18767,11824,8145,21377,7594,20906,7829,20830,7097,21276,7202,21614,6820,21415,13367,3733,13715,3875,13125,4366,19552,12006,19575,12810,18736,12631,8556,20521,8978,20772,8551,21193,7594,20906,8145,21377,7202,21614,13854,4623,13125,4366,13715,3875,19611,13243,19315,13790,19478,13127,9221,21162,8551,21193,8978,20772,8978,20772,9480,20888,9221,21162,13715,3875,14268,3910,13854,4623,19703,13255,19315,13790,19611,13243,9221,21162,9480,20888,9571,20879,14027,4702,13854,4623,14268,3910,20005,13502,19593,14344,19315,13790,10054,21221,9710,20788,10120,20638,14268,3910,14271,3909,14027,4702,19593,14344,19399,14298,19315,13790,10558,20875,10457,21057,10120,20638,13356,6410,13480,6474,13616,7599,19315,13790,19703,13255,20005,13502,10960,20230,10876,20264,10872,19812,13480,6474,14027,4702,13616,7599,11043,20264,10960,20230,10872,19812,14027,4702,14271,3909,14970,3166,10872,19812,11579,19781,11043,20264,14361,3619,14436,3375,14970,3166,11078,20348,11043,20264,11579,19781,14464,3283,14504,3129,14970,3166,11753,21309,11513,21180,11452,20973,14504,3129,14597,2766,14970,3166,11753,21309,11766,21723,11488,21394,14597,2766,14623,2668,15132,2518,11386,21575,11488,21394,11766,21723,14623,2668,14705,2326,15132,2518,11766,21723,11681,21815,11386,21575,14705,2326,14735,2052,15132,2518,11738,21888,11078,22220,11681,21815,15215,1944,14766,1761,14784,1600,11890,21990,11078,22220,11738,21888,15240,1368,14784,1600,14756,831,11162,22764,11078,22220,11890,21990,14611,0,15190,650,14756,831,11890,21990,12324,22146,12267,22680,20941,1929,15190,650,14611,0,11890,21990,12267,22680,11162,22764,20941,1929,20391,2235,15190,650,14003,21955,14154,21954,14371,22196,19712,4776,20391,2235,20941,1929,14298,21886,14888,21708,14371,22196,20941,1929,19900,5826,19712,4776,15753,21185,15926,21240,15359,21807,19900,5826,19484,5288,19712,4776,16411,21260,15359,21807,15926,21240,20493,6770,20913,7630,20372,7125,17286,20684,17360,20174,17609,20049,20394,7854,20372,7125,20913,7630,17921,19688,18665,19030,18197,19941,21306,8709,21031,8483,21005,8393,19023,19106,18197,19941,18665,19030,21187,9490,21092,9295,21306,8709,18665,19030,18823,18840,19023,19106,21354,10119,21187,9490,21560,9742,18823,18840,18952,18628,19023,19106,21716,10859,21475,11047,21354,10119,19678,18292,19023,19106,18952,18628,21716,10859,21498,11407,21475,11047,18528,18164,19261,17118,19232,17672,21761,12028,21479,11761,21498,11407,19303,17615,19232,17672,19261,17118,21416,13426,21439,13304,21691,13136,19638,16791,19592,16941,19376,16828,21336,13520,21416,13426,21513,14212,19688,15696,19611,15880,19270,15631,20984,14906,21130,14330,21513,14212,19387,14970,19399,14298,19650,14570,21219,13561,21336,13520,21513,14212,19703,13255,19821,13215,20005,13502,21513,14212,21130,14330,21219,13561,19821,13215,19903,13121,20005,13502,21130,14330,21126,13549,21219,13561,19925,12999,20470,12424,20005,13502,20509,14267,20992,13434,21126,13549,20237,11944,20470,12424,20155,12335,20976,13251,20966,13344,20594,13161,20804,11819,20594,12529,20470,12424,20594,13161,20601,12630,20881,12736,20804,11819,20881,12736,20594,12529,5619,15848,5772,15850,5633,16195,5633,16195,5341,15934,5619,15848,5485,16281,5393,16424,5129,16134,5025,16409,5129,16134,5393,16424,5357,16613,5389,16816,5042,16720,5501,17000,5375,17254,5184,17036,6210,17481,5911,17508,6070,17141,6218,17058,6463,17333,6210,17481,6313,16915,6665,16796,6622,17092,6302,16540,6547,16399,6618,16558,5815,16175,5633,16195,5772,15850,5129,16134,5341,15934,5485,16281,5393,16424,5357,16613,5025,16409,5389,16816,5184,17036,5042,16720,5880,17166,6070,17141,5911,17508,6343,16734,6618,16558,6665,16796,6007,16227,5815,16175,6007,15911,5341,15934,5633,16195,5485,16281,5042,16720,5025,16409,5357,16613,5772,15850,6007,15911,5815,16175,5184,17036,5389,16816,5501,17000,6007,15911,6309,16103,6007,16227,5679,17122,5375,17254,5501,17000,6183,16357,6007,16227,6309,16103,5676,17447,5375,17254,5679,17122,6309,16103,6547,16399,6183,16357,5679,17122,5880,17166,5676,17447,6547,16399,6302,16540,6183,16357,5911,17508,5676,17447,5880,17166,6618,16558,6343,16734,6302,16540,6210,17481,6070,17141,6218,17058,6665,16796,6313,16915,6343,16734,6622,17092,6463,17333,6218,17058,6218,17058,6313,16915,6622,17092,7279,17651,7566,17863,7442,17922,7358,17576,7707,17674,7566,17863,7396,17475,7697,17404,7724,17492,7157,17194,6984,16811,7578,17235,6817,17705,6504,18176,6208,17979,7133,17884,6876,18424,6817,17705,6817,17705,6923,17546,7185,17668,6876,18424,7133,17884,7235,18662,7279,17651,7358,17576,7566,17863,7396,17475,7578,17235,7697,17404,6923,17546,6817,17705,6208,17979,6984,16811,7157,17194,6923,17546,6817,17705,7185,17668,7133,17884,6208,17979,6984,16811,6923,17546,7295,17933,7133,17884,7185,17668,7578,17235,7302,17300,7157,17194,7185,17668,7279,17651,7295,17933,7373,17384,7302,17300,7578,17235,7442,17922,7295,17933,7279,17651,7396,17475,7373,17384,7578,17235,7396,17475,7707,17674,7358,17576,7724,17492,7707,17674,7396,17475,8355,18319,8750,19293,8326,19122,8355,18319,8833,17814,9239,17978,8085,18150,7976,17468,8306,17601,8017,18317,7781,18902,7451,18769,8326,19122,8017,18317,8355,18319,8355,18319,8085,18150,8833,17814,7451,18769,7976,17468,8017,18317,8017,18317,8085,18150,8355,18319,8085,18150,8017,18317,7976,17468,9521,18908,9385,19112,8819,19319,8819,19319,9385,19112,9189,19380,9752,18012,9805,18437,9521,18908,10010,19213,9385,19112,9521,18908,10010,19213,10476,19589,10101,19528,8819,19319,9752,18012,9521,18908,9521,18908,9948,18977,10010,19213,9948,18977,10024,18056,10476,19589,9752,18012,10024,18056,9805,18437,10476,19589,10010,19213,9948,18977,10024,18056,9948,18977,9805,18437,11893,19036,12287,19493,12031,19514,11893,19036,11818,18095,12172,18067,10991,18613,10598,18156,10853,18135,10991,18613,11067,19563,10713,19591,12172,18067,12287,19493,11893,19036,10713,19591,10598,18156,10991,18613,12031,19514,10991,18613,11893,19036,10853,18135,11893,19036,10991,18613,13571,17747,13739,17839,13485,18066,13278,17969,13274,17699,13571,17747,13019,17991,12856,17796,13058,17727,12348,18320,12499,18053,12709,18272,12671,18456,12319,18610,12348,18320,12787,18788,12501,18997,12413,18884,12930,18906,12890,19206,12741,19161,13229,18957,13508,19125,13139,19221,13588,18744,13852,18870,13741,18984,13641,18618,13636,18492,13997,18468,13636,18492,13197,18408,13939,18150,13197,18408,13636,18492,13270,18619,13571,17747,13485,18066,13278,17969,13278,17969,13058,17727,13274,17699,12821,18108,12709,18272,12499,18053,12787,18788,12741,19161,12501,18997,13741,18984,13508,19125,13488,18853,13939,18150,13997,18468,13636,18492,13058,17727,13278,17969,13019,17991,13997,18468,13931,18744,13641,18618,12821,18108,12856,17796,13019,17991,13931,18744,13852,18870,13641,18618,12691,17885,12856,17796,12821,18108,13852,18870,13588,18744,13641,18618,12499,18053,12691,17885,12821,18108,13741,18984,13488,18853,13588,18744,12348,18320,12709,18272,12671,18456,13229,18957,13488,18853,13508,19125,12699,18634,12319,18610,12671,18456,13120,18961,13229,18957,13139,19221,12413,18884,12319,18610,12699,18634,13139,19221,12890,19206,13120,18961,12413,18884,12699,18634,12787,18788,12890,19206,12930,18906,13120,18961,12741,19161,12787,18788,12930,18906,14424,17976,14784,17479,14908,17683,14140,17509,14519,17000,14643,17204,14621,18301,15123,17996,15247,18199,14424,17976,14300,17773,14784,17479,14140,17509,13713,17490,14519,17000,15247,18199,14440,18689,14621,18301,13713,17490,14300,17773,14424,17976,14300,17773,13713,17490,14140,17509,14424,17976,14621,18301,14440,18689,14440,18689,13713,17490,14424,17976,15068,16539,15260,16711,15022,16872,15302,17187,14608,16941,15022,16872,15433,17327,15805,17753,15540,17989,15683,17070,16461,17170,16140,17456,15495,16869,15443,16774,15773,16646,15443,16774,15626,16462,15773,16646,15354,16712,15266,16429,15454,16399,15022,16872,14608,16941,15068,16539,15540,17989,14608,16941,15302,17187,16140,17456,15433,17327,15683,17070,15773,16646,15798,16781,15495,16869,15260,16711,15068,16539,15266,16429,15540,17989,15302,17187,15433,17327,15771,16926,15683,17070,15487,16964,15266,16429,15354,16712,15260,16711,15431,17060,15433,17327,15302,17187,15454,16399,15626,16462,15354,16712,15683,17070,15433,17327,15431,17060,15626,16462,15443,16774,15354,16712,15431,17060,15487,16964,15683,17070,15798,16781,15771,16926,15495,16869,15771,16926,15487,16964,15495,16869],[6684,1261,4863,1216,6679,705,5798,3394,6683,4713,6251,4994,6683,4713,7149,3480,7380,4350,5202,1738,4863,1216,6684,1261,7149,3480,6683,4713,5798,3394,6684,1261,6820,2048,5477,2375,5477,2375,5202,1738,6684,1261,6820,2048,7149,3480,5798,3394,5798,3394,5477,2375,6820,2048,4367,16379,3963,15723,5129,16134,5232,14142,5475,14678,3627,15034,5676,17447,5956,18091,5370,17572,6463,17333,6984,16811,6208,17979,7566,17863,7451,18769,7442,17922,8306,17601,8833,17814,8085,18150,9239,17978,8750,19293,8355,18319,9239,17978,9752,18012,8819,19319,10024,18056,10598,18156,10476,19589,11336,17959,11818,18095,11893,19036,12172,18067,12319,18610,12287,19493,13197,18408,13019,17991,13278,17969,13197,18408,12709,18272,12821,18108,13197,18408,12787,18788,12699,18634,13270,18619,12930,18906,12787,18788,13270,18619,13229,18957,13120,18961,13270,18619,13588,18744,13488,18853,13270,18619,13636,18492,13641,18618,12413,18884,12287,19493,12319,18610,12031,19514,11067,19563,10991,18613,10713,19591,10476,19589,10598,18156,9322,19661,9385,19112,10010,19213,8326,19122,7781,18902,8017,18317,7235,18662,7295,17933,7442,17922,7295,17933,7235,18662,7133,17884,6876,18424,6504,18176,6817,17705,6504,18176,5956,18091,6208,17979,6876,18424,7235,18662,7162,18888,8326,19122,8576,19474,7854,19216,10101,19528,10476,19589,10089,19774,11067,19563,11579,19781,10872,19812,13139,19221,13508,19125,13125,19485,14440,18689,14633,18859,13854,19228,15540,17989,15891,18009,15284,18463,16461,17170,17022,16866,16452,17500,16757,13290,18626,13417,18440,14175,16594,13864,18440,14175,18183,14904,16863,12695,18736,12631,18626,13417,16894,11461,18727,11120,18767,11824,16515,9735,18146,8859,18412,9583,16515,9735,17767,8086,18146,8859,16515,9735,17244,7285,17364,7441,15959,8667,16041,8671,16240,9000,16041,8671,15959,8667,15833,8490,15068,16539,14608,16941,14599,16684,15771,16926,16461,17170,15683,17070,16140,17456,15805,17753,15433,17327,14519,17000,14125,17022,14599,16684,14125,17022,13713,17490,13620,17313,14784,17479,14300,17773,14140,17509,14908,17683,14621,18301,14424,17976,13274,17699,13085,17556,13620,17313,4829,12391,4906,12995,3043,12806,3043,12806,2995,12024,4829,12391,6291,7968,6541,7694,6544,7703,5300,6349,5880,5822,6792,7462,5880,5822,6978,7289,6792,7462,5880,5822,7132,7167,7088,7205,7677,6790,7608,6830,6502,5360,7816,6703,7677,6790,6502,5360,8115,6538,8009,6599,7246,4919,8399,6389,8161,6517,7246,4919,8652,6295,8399,6389,7943,4599,8399,6389,8652,6295,8404,6407,13356,6410,14027,4702,13480,6474,11579,4070,12365,4181,11641,5924,11028,5877,10407,5893,10872,4039,9801,5970,9215,6105,9417,4172,9215,6105,8668,4350,9417,4172,7088,7205,6978,7289,5880,5822,6642,7601,6541,7694,5300,6349,4313,7552,4774,6930,5931,8425,5615,8916,3917,8212,4313,7552,3016,11337,3110,10565,4860,11156,2995,12024,3016,11337,4813,11770,5475,14678,5341,15934,3963,15723,5341,15934,5129,16134,3963,15723,5129,16134,5025,16409,4367,16379,7976,17468,7451,18769,7566,17863,9505,17821,9752,18012,9239,17978,8819,19319,8750,19293,9239,17978,10716,17974,10853,18135,10598,18156,11940,17882,12172,18067,11818,18095,12172,18067,12348,18320,12319,18610,12821,18108,13019,17991,13197,18408,13197,18408,13270,18619,12787,18788,13488,18853,13229,18957,13270,18619,13641,18618,13588,18744,13270,18619,12501,18997,12287,19493,12413,18884,10872,19812,10713,19591,11067,19563,9322,19661,9189,19380,9385,19112,7854,19216,7451,18769,7781,18902,7442,17922,7451,18769,7235,18662,6502,18492,5956,18091,6504,18176,7854,19216,7162,18888,7451,18769,10476,19589,10872,19812,10089,19774,13508,19125,13854,19228,13125,19485,16140,17456,16461,17170,16452,17500,16378,14413,16594,13864,18183,14904,16910,12082,18767,11824,18736,12631,18412,9583,18607,10338,16683,10271,17364,7441,17767,8086,16515,9735,16240,9000,16250,9174,15959,8667,14599,16684,15037,16304,15068,16539,15798,16781,16461,17170,15771,16926,15284,18463,15247,18199,15540,17989,14519,17000,13713,17490,14125,17022,14140,17509,14643,17204,14784,17479,14908,17683,15123,17996,14621,18301,12856,17796,12524,17746,13085,17556,4906,12995,5041,13580,3165,13571,13854,4623,14027,4702,13356,6410,10872,4039,11579,4070,11028,5877,9417,4172,10186,4068,9801,5970,6692,7548,6642,7601,5300,6349,6291,7968,5931,8425,4774,6930,4813,11770,4829,12391,2995,12024,5042,16720,4837,16997,4367,16379,7566,17863,7707,17674,7976,17468,8930,17658,9505,17821,9239,17978,11893,19036,10853,18135,11336,17959,12172,18067,12499,18053,12348,18320,13120,18961,12930,18906,13270,18619,12741,19161,12287,19493,12501,18997,8819,19319,9189,19380,9322,19661,6504,18176,6876,18424,6502,18492,18183,14904,17858,15598,16378,14413,18412,9583,16683,10271,16515,9735,16492,9709,16250,9174,16240,9000,15266,16429,15068,16539,15037,16304,15773,16646,16461,17170,15798,16781,14599,16684,14608,16941,14519,17000,15540,17989,14908,17683,14784,17479,12172,18067,11940,17882,12524,17746,3165,13571,3043,12806,4906,12995,13356,6410,12807,6194,13854,4623,10407,5893,9801,5970,10186,4068,4774,6930,5300,6349,6291,7968,5041,13580,5232,14142,3360,14315,7724,17492,7976,17468,7707,17674,9239,17978,8833,17814,8930,17658,10101,17927,10716,17974,10598,18156,12524,17746,12691,17885,12499,18053,12699,18634,12671,18456,13197,18408,12365,19671,12287,19493,12741,19161,7162,18888,6502,18492,6876,18424,16240,9000,16515,9735,16492,9709,15037,16304,15438,15883,15266,16429,15796,15426,16111,14935,17470,16253,14643,17204,14519,17000,14608,16941,15540,17989,15123,17996,14908,17683,3627,15034,3360,14315,5232,14142,13125,4366,13854,4623,12807,6194,4367,16379,5025,16409,5042,16720,7697,17404,7976,17468,7724,17492,12524,17746,12856,17796,12691,17885,12671,18456,12709,18272,13197,18408,12741,19161,12890,19206,12365,19671,7235,18662,7451,18769,7162,18888,16515,9735,16683,10271,16492,9709,15454,16399,15266,16429,15438,15883,14784,17479,14643,17204,14608,16941,15540,17989,15247,18199,15123,17996,3963,15723,3627,15034,5475,14678,12807,6194,12235,6030,13125,4366,7858,17173,7976,17468,7697,17404,13278,17969,13485,18066,13197,18408,12031,19514,12287,19493,12365,19671,7854,19216,7781,18902,8326,19122,16818,10856,16683,10271,18607,10338,15626,16462,15454,16399,15438,15883,14608,16941,15540,17989,14784,17479,5475,14678,5767,15184,5341,15934,12365,4181,13125,4366,12235,6030,7858,17173,8380,17441,7976,17468,13939,18150,13197,18408,13485,18066,8750,19293,8576,19474,8326,19122,18607,10338,18727,11120,16818,10856,15438,15883,15796,15426,15626,16462,5619,15848,5341,15934,5767,15184,12235,6030,11641,5924,12365,4181,13485,18066,13739,17839,13939,18150,8819,19319,8576,19474,8750,19293,18727,11120,16894,11461,16818,10856,15773,16646,15626,16462,15796,15426,5772,15850,5619,15848,5767,15184,11641,5924,11028,5877,11579,4070,9322,19661,8576,19474,8819,19319,18767,11824,16910,12082,16894,11461,17022,16866,16461,17170,15773,16646,5767,15184,6106,15659,5772,15850,10186,4068,10872,4039,10407,5893,10010,19213,10101,19528,9322,19661,18736,12631,16863,12695,16910,12082,15773,16646,15796,15426,17022,16866,6106,15659,6007,15911,5772,15850,8652,6295,8668,4350,9215,6105,10089,19774,9322,19661,10101,19528,18626,13417,16757,13290,16863,12695,17470,16253,17022,16866,15796,15426,6309,16103,6007,15911,6106,15659,7943,4599,8668,4350,8652,6295,10872,19812,10476,19589,10713,19591,18440,14175,16594,13864,16757,13290,17858,15598,17470,16253,16111,14935,6106,15659,6487,16098,6309,16103,7246,4919,7943,4599,8399,6389,11067,19563,12031,19514,11579,19781,16111,14935,16378,14413,17858,15598,6547,16399,6309,16103,6487,16098,8161,6517,8115,6538,7246,4919,12365,19671,11579,19781,12031,19514,16452,17500,15891,18009,16140,17456,6487,16098,6908,16499,6547,16399,8009,6599,7816,6703,7246,4919,12890,19206,13125,19485,12365,19671,15805,17753,16140,17456,15891,18009,6618,16558,6547,16399,6908,16499,6502,5360,7246,4919,7816,6703,12890,19206,13139,19221,13125,19485,15540,17989,15805,17753,15891,18009,6665,16796,6618,16558,6908,16499,7608,6830,7563,6862,6502,5360,13854,19228,13508,19125,13741,18984,14440,18689,15247,18199,15284,18463,6908,16499,7366,16858,6984,16811,7563,6862,7421,6951,6502,5360,13854,19228,13741,18984,13852,18870,15284,18463,14633,18859,14440,18689,7578,17235,6984,16811,7366,16858,7421,6951,7214,7109,6502,5360,13854,19228,13852,18870,14440,18689,5880,5822,6502,5360,7214,7109,13852,18870,13931,18744,14440,18689,7214,7109,7132,7167,5880,5822,13931,18744,13997,18468,14440,18689,6792,7462,6692,7548,5300,6349,13939,18150,14440,18689,13997,18468,6541,7694,6291,7968,5300,6349,13713,17490,14440,18689,13939,18150,4313,7552,5931,8425,5615,8916,13939,18150,13739,17839,13713,17490,5347,9438,3917,8212,5615,8916,13571,17747,13713,17490,13739,17839,3554,8994,3917,8212,5347,9438,13274,17699,13713,17490,13571,17747,5347,9438,5130,9987,3554,8994,13620,17313,13713,17490,13274,17699,3305,9720,3554,8994,5130,9987,13274,17699,13058,17727,13085,17556,5130,9987,4967,10561,3305,9720,13085,17556,13058,17727,12856,17796,3110,10565,3305,9720,4967,10561,12499,18053,12172,18067,12524,17746,4967,10561,4860,11156,3110,10565,11818,18095,11336,17959,11940,17882,4860,11156,4813,11770,3016,11337,10853,18135,10716,17974,11336,17959,3360,14315,3165,13571,5041,13580,10598,18156,10024,18056,10101,17927,5184,17036,4837,16997,5042,16720,10024,18056,9752,18012,10101,17927,5370,17572,4837,16997,5184,17036,9752,18012,9505,17821,10101,17927,5184,17036,5375,17254,5370,17572,8380,17441,8930,17658,8833,17814,5375,17254,5676,17447,5370,17572,8833,17814,8306,17601,8380,17441,5911,17508,5956,18091,5676,17447,8306,17601,7976,17468,8380,17441,6208,17979,5956,18091,5911,17508,7697,17404,7578,17235,7858,17173,5911,17508,6210,17481,6208,17979,7366,16858,7858,17173,7578,17235,6210,17481,6463,17333,6208,17979,6908,16499,6984,16811,6665,16796,6622,17092,6984,16811,6463,17333,6984,16811,6622,17092,6665,16796,15850,5816,15921,5878,15833,5867,6183,16357,5679,17122,5501,17000,6302,16540,6343,16734,5880,17166,6313,16915,6218,17058,6070,17141,6070,17141,6343,16734,6313,16915,5679,17122,6183,16357,6302,16540,5357,16613,5815,16175,6007,16227,5393,16424,5485,16281,5633,16195,5815,16175,5357,16613,5393,16424,5501,17000,5389,16816,6183,16357,6070,17141,5880,17166,6343,16734,5389,16816,5357,16613,6007,16227,5393,16424,5633,16195,5815,16175,5880,17166,5679,17122,6302,16540,6007,16227,6183,16357,5389,16816,7185,17668,7358,17576,7279,17651,7358,17576,7373,17384,7396,17475,6923,17546,7157,17194,7302,17300,7302,17300,7185,17668,6923,17546,7302,17300,7373,17384,7358,17576,7358,17576,7185,17668,7302,17300,9521,18908,9805,18437,9948,18977,15260,16711,15354,16712,15443,16774,15431,17060,15022,16872,15260,16711,15022,16872,15431,17060,15302,17187,15443,16774,15495,16869,15487,16964,15487,16964,15260,16711,15443,16774,15487,16964,15431,17060,15260,16711,10975,7879,10496,7997,10742,7890,10208,8712,10208,8434,10742,9255,10496,9148,10311,8960,10208,8712,10208,8712,10742,9255,10496,9148,10742,9255,11066,9250,10881,9272,11586,8664,11496,8926,11235,7964,11235,7964,11568,8391,11586,8664,11568,8391,11235,7964,11444,8142,10311,8186,10496,7997,10975,7879,10208,8434,10311,8186,10742,9255,11312,9132,11066,9250,10742,9255,11496,8926,11312,9132,11235,7964,10975,7879,11235,7964,10311,8186,11235,7964,11312,9132,10742,9255,10742,9255,10311,8186,11235,7964,9307,11236,7413,7529,7654,7349,9307,11236,7050,7841,7179,7724,9600,11922,9977,12506,8196,13066,9307,11236,8032,7106,8114,7057,9307,11236,7179,7724,7413,7529,8196,13066,8166,12335,9600,11922,7654,7349,8032,7106,9307,11236,9307,11236,9600,11922,8166,12335,8021,11529,7050,7841,9307,11236,8166,12335,8021,11529,9307,11236,11959,12243,13582,12321,13690,13013,16133,8124,17066,6293,16430,8432,19446,4390,20391,2235,19712,4776,16530,2471,15240,1368,15190,650,13690,13013,11719,12513,11959,12243,16659,6362,17066,6293,16133,8124,19064,3938,20391,2235,19446,4390,16530,2471,15215,1944,15240,1368,12136,11975,13582,12321,11959,12243,16133,8124,15793,7899,16659,6362,18661,3554,20391,2235,19064,3938,16530,2471,15132,2518,15215,1944,12300,11617,13582,12321,12136,11975,16158,6370,16659,6362,15793,7899,18251,3234,20391,2235,18661,3554,13597,11907,13582,12321,12300,11617,15793,7899,15431,7736,16158,6370,17846,2976,20391,2235,18251,3234,13656,11553,13597,11907,12300,11617,15766,6316,16158,6370,15431,7736,17366,2733,20391,2235,17846,2976,12300,11617,12542,10961,13656,11553,15431,7736,14849,7549,15766,6316,17020,2599,20391,2235,17366,2733,12542,10961,13616,7599,13656,11553,14849,7549,15263,6170,15766,6316,15190,650,20391,2235,17020,2599,14849,7549,13656,11553,13616,7599,17020,2599,16530,2471,15190,650,15263,6170,14849,7549,13616,7599,14970,3166,15132,2518,16530,2471,13616,7599,14970,3166,15263,6170,16530,2471,15823,4452,14970,3166,15823,4452,15263,6170,14970,3166],[8586,1567,8856,1673,8633,1895,8856,1673,8586,1567,8942,1545,7345,2217,7368,2073,7844,1752,7368,2073,7345,2217,7335,2140,7541,2567,7489,2419,7596,2320,7489,2419,7541,2567,7412,2558,8110,2050,8633,1895,7975,2395,8271,1793,8073,1786,7997,1739,8073,1786,7345,2217,7844,1752,7975,2395,7541,2567,7596,2320,7844,1752,7997,1739,8073,1786,7596,2320,8110,2050,7975,2395,7997,1739,8586,1567,8271,1793,8633,1895,8110,2050,8207,1943,8633,1895,8271,1793,8586,1567,8633,1895,8207,1943,8271,1793,8629,2465,8608,2218,8705,2150,8608,2218,8629,2465,8440,2433,9276,2084,9749,2339,9451,2361,9232,2961,9201,2561,9508,2537,9201,2561,9232,2961,8730,2678,9508,2537,9796,2550,9695,2969,9866,2467,10480,2454,9952,2847,10480,2454,10153,2244,10270,2241,9161,2320,8919,2077,9276,2084,9161,2320,8629,2465,8705,2150,9515,3006,9232,2961,9508,2537,9796,2550,9952,2847,9695,2969,9749,2339,9276,2084,10153,2244,8705,2150,8919,2077,9161,2320,9695,2969,9515,3006,9508,2537,9276,2084,9451,2361,9161,2320,9952,2847,9796,2550,9866,2467,9866,2467,9749,2339,10153,2244,10153,2244,10480,2454,9866,2467,11654,2342,11158,2282,11260,2119,12842,2870,12445,2816,12415,2495,12415,2495,13026,2847,12842,2870,12415,2495,13272,2720,13195,2776,11763,2616,11709,2428,12415,2495,13109,2318,13201,2341,13205,2379,13109,2318,12729,2023,12950,2093,11763,2154,11581,2120,12410,1999,12445,2816,11763,2616,12415,2495,13195,2776,13026,2847,12415,2495,13205,2379,11763,2154,13109,2318,12410,1999,12729,2023,13109,2318,11763,2616,11158,2282,11709,2428,12410,1999,13109,2318,11763,2154,11158,2282,11654,2342,11709,2428,11705,2185,11581,2120,11763,2154,11260,2119,11581,2120,11654,2342,11661,2254,11581,2120,11705,2185,11581,2120,11661,2254,11654,2342,10975,2913,10942,2551,11048,2537,10975,2913,10439,2881,10838,2597,11156,2569,11246,2889,10975,2913,11246,2889,11156,2569,11473,2832,10975,2913,10838,2597,10942,2551,11048,2537,11156,2569,10975,2913,7911,2912,8309,2949,8437,3223,7657,3191,7524,2971,7911,2912,7524,2971,7657,3191,7551,3128,7779,3719,7680,3458,7937,3422,7680,3458,7779,3719,7632,3520,7937,3422,8230,3794,8004,3784,8756,3445,9260,3537,8458,3763,9260,3537,9596,3374,9605,3489,8309,2949,8708,3053,8437,3223,7911,2912,8437,3223,7657,3191,8004,3784,7779,3719,7937,3422,8475,3462,8458,3763,8230,3794,8572,3260,8437,3223,8708,3053,8230,3794,7937,3422,8475,3462,8708,3053,9596,3374,9260,3537,8681,3331,8572,3260,8708,3053,8458,3763,8475,3462,8756,3445,8756,3445,8681,3331,8708,3053,9260,3537,8756,3445,8708,3053,4923,3252,5079,3176,5083,3353,5083,3353,4767,3512,4923,3252,5083,3353,4745,3781,4767,3512,11792,3421,10667,3167,11887,3182,10667,3167,10323,3333,10124,3253,10667,3167,11792,3421,10633,3395,11887,3182,11930,3263,11792,3421,10633,3395,10323,3333,10667,3167,14464,3283,14436,3375,14405,3394,14473,3088,14504,3129,14464,3283,14464,3283,14370,3039,14473,3088,13241,3303,12752,3159,13749,2911,12989,3474,12253,3421,12491,3272,13932,3484,14268,3910,13715,3875,14278,3566,14361,3619,14271,3909,14268,3910,13932,3484,14278,3566,14370,3039,14464,3283,14405,3394,14405,3394,13845,2960,14370,3039,12491,3272,12752,3159,12979,3360,13715,3875,13367,3733,13932,3484,14271,3909,14268,3910,14278,3566,14405,3394,13515,3293,13845,2960,13515,3293,13241,3303,13749,2911,13367,3733,12989,3474,13932,3484,13749,2911,13845,2960,13515,3293,13367,3733,12253,3421,12989,3474,12752,3159,13241,3303,12979,3360,12491,3272,12979,3360,12989,3474,17483,3867,17512,4211,17391,4144,17022,3267,17111,3322,16821,3307,16821,3307,16925,3258,17022,3267,17483,3867,17391,4144,16821,3307,16821,3307,17111,3322,17483,3867,3208,5045,3217,4659,3422,4508,3208,5045,2497,6005,2474,5649,1962,6847,1704,6710,1885,6437,1606,8083,1522,8138,1357,7804,1522,8138,1397,8137,1357,7804,1522,8138,1517,8398,1428,8252,1357,7804,1385,7488,1781,7388,2503,7238,2062,7202,2304,6462,2093,7927,1826,7930,1895,7519,1826,7930,1845,8066,1759,8070,1895,7519,2290,7641,2093,7927,2304,6462,2747,6598,2503,7238,2886,5028,3217,4659,3208,5045,2429,5975,2201,6334,1885,6437,1781,7388,1606,8083,1357,7804,1428,8252,1397,8137,1522,8138,1507,7088,1704,6710,1962,6847,1895,7519,2062,7202,2290,7641,2093,7927,1845,8066,1826,7930,3208,5045,2747,6598,2497,6005,1385,7488,1507,7088,1781,7388,2503,7238,2290,7641,2062,7202,1962,6847,1781,7388,1507,7088,2304,6462,2483,6163,2747,6598,1885,6437,2201,6334,1962,6847,2747,6598,2483,6163,2497,6005,1885,6437,2474,5649,2429,5975,2474,5649,2886,5028,3208,5045,2497,6005,2429,5975,2474,5649,5305,4898,5512,4707,5491,4872,5188,4595,5421,4494,5490,4584,5421,4494,5188,4595,5303,4465,5188,4595,5305,4898,5134,4748,5491,4872,5403,4921,5305,4898,5490,4584,5512,4707,5188,4595,5188,4595,5512,4707,5305,4898,4106,4865,3435,5122,4637,4329,3413,5777,3304,5630,3309,5459,3304,5630,3413,5777,3341,5708,3435,5122,3858,5178,3798,5322,3782,6117,3407,6163,3620,5788,3620,5788,3931,6049,3782,6117,3620,5788,4351,5564,4169,5842,5145,4040,5249,4097,5245,4239,5249,4097,5145,4040,5213,4037,4437,4692,4106,4865,4637,4329,3798,5322,3413,5777,3309,5459,4169,5842,3931,6049,3620,5788,4437,4692,4797,4680,4351,5564,5245,4239,5024,4403,5145,4040,5024,4403,4732,4298,5145,4040,3309,5459,3435,5122,3798,5322,3620,5788,4437,4692,4351,5564,3435,5122,4106,4865,3858,5178,4732,4298,5024,4403,4797,4680,4797,4680,4437,4692,4637,4329,4637,4329,4732,4298,4797,4680,16917,3747,17248,4271,17091,4230,16758,3928,16735,3660,16917,3747,16917,3747,16963,4146,16758,3928,17091,4230,16963,4146,16917,3747,16746,4872,16321,4842,16294,4720,16800,4679,16831,4806,16746,4872,16746,4872,16728,4563,16800,4679,16326,4586,16451,4377,16612,4461,16728,4563,16294,4720,16326,4586,16294,4720,16728,4563,16746,4872,16326,4586,16612,4461,16728,4563,19682,7500,19889,7324,19930,7505,20336,7877,20366,7969,20331,8013,20205,7541,20372,7125,20394,7854,18763,4913,19144,5257,18750,5105,18750,5105,18728,4955,18763,4913,19144,5257,18906,5861,18750,5105,19497,6584,19392,7361,19079,6466,19930,7505,19920,7701,19682,7500,20331,8013,20205,7541,20336,7877,18906,5861,19144,5257,19468,5654,19458,6317,19079,6466,18906,5861,19392,7361,19889,7324,19682,7500,20394,7854,20336,7877,20205,7541,19392,7361,19497,6584,19889,7324,20023,7096,20372,7125,20205,7541,19458,6317,19497,6584,19079,6466,19787,6684,20372,7125,20023,7096,18906,5861,19468,5654,19458,6317,19468,5654,20372,7125,19787,6684,19468,5654,19496,6313,19458,6317,19787,6684,19496,6313,19468,5654,16132,5348,16079,5280,16137,5207,16237,5209,16327,5270,16208,5385,16208,5385,16327,5270,16356,5372,16137,5207,16237,5209,16132,5348,16208,5385,16132,5348,16237,5209,17574,5283,17748,5590,17605,5641,17901,5640,17823,5929,17697,5762,17823,5929,18245,5913,18455,6285,17823,5929,17901,5640,18063,5729,17748,5590,17574,5283,17868,5505,18579,5929,18413,5903,18295,5808,18295,5808,18452,5324,18579,5929,17249,5081,16928,4624,17120,4511,17120,4511,16928,4624,16796,4386,17605,5641,17376,5338,17574,5283,18063,5729,18245,5913,17823,5929,18295,5808,18083,5509,18452,5324,17120,4511,17431,4674,17249,5081,17868,5505,17901,5640,17748,5590,17697,5762,17748,5590,17901,5640,17548,5092,18452,5324,18083,5509,17478,5175,17574,5283,17376,5338,17431,4674,18452,5324,17548,5092,17376,5338,17249,5081,17478,5175,17249,5081,17431,4674,17548,5092,17548,5092,17478,5175,17249,5081,19481,7969,19443,8092,19341,8134,19341,8134,19443,8092,19408,8131,19106,7966,19274,7590,19481,7969,18242,6957,18157,6338,18499,6614,17493,6449,17626,5999,18157,6338,18242,6957,18195,7586,17493,6449,18510,7572,18742,8130,18481,7926,18510,7572,19198,8262,18885,8201,19341,8134,19106,7966,19481,7969,18568,7236,18957,7152,19274,7590,18481,7926,18195,7586,18510,7572,18885,8201,18742,8130,18510,7572,19274,7590,19106,7966,18568,7236,18421,7085,18499,6614,18957,7152,18195,7586,18300,7240,18510,7572,18957,7152,18568,7236,18421,7085,18242,6957,18300,7240,18195,7586,18499,6614,18421,7085,18242,6957,18157,6338,18242,6957,17493,6449,3747,6453,4632,6098,4558,6312,3585,6917,3114,6803,3747,6453,2707,7914,2669,7619,2710,7478,2669,7619,2707,7914,2664,7764,3427,7367,3323,7533,3356,7397,2660,8264,2656,8226,2755,8123,2607,8572,2453,8550,2511,8382,2660,8264,2872,8537,2607,8572,2755,8123,3183,8327,2986,8486,3323,7533,3765,7369,3349,8114,3747,6453,4558,6312,4121,6827,3585,6917,2707,7914,2710,7478,3765,7369,3323,7533,3427,7367,2986,8486,2872,8537,2660,8264,2607,8572,2511,8382,2660,8264,3180,7754,3323,7533,3349,8114,2710,7478,3114,6803,3585,6917,3349,8114,3183,8327,2755,8123,2660,8264,2755,8123,2986,8486,3627,7129,4121,6827,3765,7369,3747,6453,3703,6876,3585,6917,2755,8123,3180,7754,3349,8114,3747,6453,4121,6827,3703,6876,3427,7367,3627,7129,3765,7369,4121,6827,3627,7129,3703,6876,1537,10180,1423,10483,1352,10340,1342,9672,1644,9286,1537,10180,1906,9827,1830,9833,1814,9644,1925,9894,1773,10069,1770,9925,1830,9833,1906,9827,1925,9894,1842,9275,2123,9329,2040,9642,2122,8422,1902,8404,2224,8108,1644,9286,1342,9672,1444,9418,1352,10340,1289,10065,1537,10180,1925,9894,1770,9925,1830,9833,1804,9066,2122,8422,2123,9329,2122,8422,1770,8791,1902,8404,1289,10065,1342,9672,1537,10180,2040,9642,1906,9827,1814,9644,1732,9116,1444,9418,1770,8791,1444,9418,1732,9116,1644,9286,2040,9642,1814,9644,1842,9275,1804,9066,1732,9116,1770,8791,2123,9329,1842,9275,1804,9066,1770,8791,2122,8422,1804,9066,1214,13039,1099,12809,1288,12822,1288,12822,1289,12996,1214,13039,1288,12822,1407,12531,1382,12755,766,11060,1297,11239,1400,11874,565,9898,719,9426,1098,10520,1098,10520,442,10719,565,9898,601,11130,402,11531,370,10971,732,12588,437,12684,401,12405,732,12588,794,13251,593,13053,732,12588,931,13332,794,13251,402,11531,589,11553,643,11689,370,10971,442,10719,579,10977,1407,12531,1288,12822,1099,12809,986,12433,1400,11874,1407,12531,651,10908,442,10719,1098,10520,401,12405,402,11531,609,11803,593,13053,524,12938,732,12588,1099,12809,986,12433,1407,12531,524,12938,437,12684,732,12588,986,12433,766,11060,1400,11874,401,12405,609,11803,732,12588,1098,10520,1297,11239,766,11060,643,11689,609,11803,402,11531,766,11060,729,10926,1098,10520,601,11130,589,11553,402,11531,1098,10520,729,10926,651,10908,370,10971,579,10977,601,11130,579,10977,442,10719,651,10908,20044,10392,20138,10112,20151,10451,20495,9858,20357,10164,20279,9927,20229,9496,20537,9551,20495,9858,19725,8803,19714,8296,20182,8524,20182,8524,19714,8296,19745,7908,20138,10112,19890,10110,19839,9939,20138,10112,20044,10392,19890,10110,19839,9939,19972,9476,20138,10112,20495,9858,20279,9927,20229,9496,20004,9156,19725,8803,20182,8524,19839,9939,19725,8803,19972,9476,20187,9362,20537,9551,20229,9496,19968,9317,19972,9476,19725,8803,20460,9096,20537,9551,20187,9362,20004,9156,19968,9317,19725,8803,20187,9362,20116,9246,20460,9096,20182,8524,20460,9096,20004,9156,20116,9246,20004,9156,20460,9096,1746,11892,1888,11905,1881,12016,1721,11227,1796,10886,2108,10797,2145,13007,2026,13086,1895,12905,1895,12905,2293,12803,2145,13007,2336,10829,2702,9683,2490,12201,2234,10530,2281,9935,2470,9777,2108,10797,1796,10886,1986,10320,1746,11892,1705,11674,1834,11718,1881,12016,1828,12103,1746,11892,1746,11892,1834,11718,1888,11905,2490,12201,2293,12803,1895,12905,2234,10530,1986,10320,2281,9935,1981,11449,1834,11718,1705,11674,1895,12905,2336,10829,2490,12201,1705,11674,1721,11227,1981,11449,2234,10530,2702,9683,2336,10829,2108,10797,1981,11449,1721,11227,2470,9777,2702,9683,2234,10530,1986,10320,2234,10530,2108,10797,20869,9803,21092,9295,21187,9490,21354,10119,20663,10446,20869,9803,20897,11040,20559,11096,20542,10995,20804,11819,20511,11637,20508,11507,20511,11637,20643,11806,20551,11741,20508,11507,20897,11040,20804,11819,21159,11425,21113,12548,20881,12736,21159,11425,21397,12099,21282,12334,21159,11425,21498,11407,21479,11761,21090,10641,21354,10119,21475,11047,20869,9803,21187,9490,21354,10119,20897,11040,20508,11507,20559,11096,20804,11819,20643,11806,20511,11637,21282,12334,21113,12548,21159,11425,21159,11425,21171,11027,21475,11047,20999,10760,20542,10995,20663,10446,20542,10995,20999,10760,20897,11040,21479,11761,21397,12099,21159,11425,20663,10446,21090,10641,20999,10760,21475,11047,21498,11407,21159,11425,20663,10446,21354,10119,21090,10641,21475,11047,21171,11027,21090,10641,19626,11336,19552,12006,19413,11743,19552,12006,19881,12281,19739,12219,19428,11457,19505,11120,19626,11336,19967,10991,19885,11503,19718,11256,20237,11944,20155,12335,20053,12083,19885,11503,19967,10991,20237,11944,19173,9979,19438,9972,19700,10394,19438,9972,19173,9979,19116,9576,19413,11743,19428,11457,19626,11336,19626,11336,19881,12281,19552,12006,20237,11944,20053,12083,19885,11503,19396,11043,19173,9979,19700,10394,19428,11457,19396,11043,19505,11120,19718,11256,19692,11114,19967,10991,19584,11037,19396,11043,19700,10394,19396,11043,19584,11037,19505,11120,19584,11037,19967,10991,19692,11114,19700,10394,19967,10991,19584,11037,1574,14244,1603,14468,1454,14169,1867,15297,1714,15103,1821,14795,1821,14795,1985,15359,1867,15297,1603,14468,1574,14244,1821,14795,1815,14305,2301,14909,2240,15184,1815,14305,2207,14405,2284,14651,1644,14041,1651,13477,2087,14167,1651,13477,1426,13520,1539,13242,1554,14131,1574,14244,1454,14169,1714,15103,1641,14851,1821,14795,2284,14651,2301,14909,1815,14305,1815,14305,2087,14167,2207,14405,1641,14851,1603,14468,1821,14795,2087,14167,1815,14305,1644,14041,1454,14169,1396,13841,1554,14131,1396,13841,1426,13520,1651,13477,1644,14041,1554,14131,1396,13841,1651,13477,1644,14041,1396,13841,20470,12424,20594,12529,20601,12630,20601,12630,20005,13502,20470,12424,19800,14378,19650,14570,19593,14344,19593,14344,19952,14036,19800,14378,20118,14189,20182,14690,19905,14856,20200,13793,20594,13161,20509,14267,20601,12630,20594,13161,20005,13502,19593,14344,20005,13502,19952,14036,20509,14267,20182,14690,20118,14189,20005,13502,20074,13834,19952,14036,20118,14189,20200,13793,20509,14267,20159,13758,20074,13834,20005,13502,20159,13758,20594,13161,20200,13793,20005,13502,20594,13161,20159,13758,2784,15253,2539,15568,2553,15109,2784,15253,2963,16469,2571,15925,3611,16939,3446,17336,3282,17058,3446,17336,3611,16939,3536,17344,3282,17058,3288,15577,3482,15946,3482,15946,3288,15577,3402,15740,2622,14669,2768,14139,2933,14535,2892,15167,2784,15253,2553,15109,2571,15925,2539,15568,2784,15253,3603,16446,3611,16939,3282,17058,3482,15946,3603,16446,3282,17058,2553,15109,2622,14669,2892,15167,3282,17058,3020,15310,3288,15577,2933,14535,2892,15167,2622,14669,3158,15290,3288,15577,3020,15310,2969,15223,2892,15167,2933,14535,3020,15310,2969,15223,3158,15290,2933,14535,3158,15290,2969,15223,19592,16941,19726,17107,19594,17113,19638,16791,19721,16657,19925,16991,20556,15681,20797,15464,20316,16552,20706,14631,21130,14330,20984,14906,20634,15295,20031,15277,20706,14631,20123,15910,19931,16073,19688,15696,19774,16113,19584,16075,19611,15880,19611,15880,19931,16073,19774,16113,20031,15277,20447,15455,20123,15910,19592,16941,19638,16791,19834,17063,19834,17063,19726,17107,19592,16941,19721,16657,20184,16185,20227,16618,20634,15295,20984,14906,20797,15464,19688,15696,19806,15522,20123,15910,19611,15880,19688,15696,19931,16073,19925,16991,19834,17063,19638,16791,19806,15522,20031,15277,20123,15910,20227,16618,19925,16991,19721,16657,20634,15295,20447,15455,20031,15277,20316,16552,20227,16618,20184,16185,20984,14906,20634,15295,20706,14631,20184,16185,20556,15681,20316,16552,20797,15464,20643,15489,20634,15295,20556,15681,20643,15489,20797,15464,2385,17741,2336,17357,2629,17535,1438,16443,1311,16031,1546,16213,2903,17128,2562,17254,2445,17166,2445,17166,2723,16711,2903,17128,1934,16376,1984,15854,2394,16262,1984,15854,935,15216,909,14910,1458,15811,1311,16031,1222,15884,2336,17357,2156,17595,1878,17291,2336,17357,2385,17741,2156,17595,2774,17713,2805,17790,2654,17801,2654,17801,2629,17535,2774,17713,2445,17166,1934,16376,2723,16711,1458,15811,935,15216,1984,15854,1736,16464,2120,17116,1878,17291,2629,17535,2654,17801,2385,17741,2394,16262,2723,16711,1934,16376,1878,17291,1438,16443,1736,16464,1878,17291,2120,17116,2336,17357,1934,16376,1458,15811,1984,15854,1546,16213,1736,16464,1438,16443,1222,15884,935,15216,1458,15811,1458,15811,1546,16213,1311,16031,18815,15423,18642,16308,18587,15860,19270,15631,19037,16429,18986,16052,19069,15269,19387,14970,19270,15631,19201,13800,19315,13790,19399,14298,19061,14888,18842,15022,19201,13800,18815,15423,18630,15519,18713,15263,18587,15860,18630,15519,18815,15423,19270,15631,18986,16052,19069,15269,18713,15263,18842,15022,18815,15423,19061,14888,19387,14970,19069,15269,19061,14888,18815,15423,18842,15022,19399,14298,19387,14970,19061,14888,19399,14298,19061,14888,19201,13800,3914,18159,3847,17864,4268,17989,3110,17764,3084,17459,3251,17521,3559,18073,3535,18465,3110,17764,4126,18701,4012,18898,3754,18727,4126,18701,4323,18932,4213,18939,3754,18727,3694,18330,4126,18701,4586,18237,4565,18765,4420,18666,4565,18765,4586,18237,4737,18820,4050,18269,3914,18159,4268,17989,3754,18727,3535,18465,3694,18330,4126,18701,4213,18939,4012,18898,4420,18666,4050,18269,4586,18237,3559,18073,3694,18330,3535,18465,4507,18119,4586,18237,4050,18269,3251,17521,3559,18073,3110,17764,4268,17989,4507,18119,4050,18269,3251,17521,3847,17864,3559,18073,3914,18159,3753,18088,3847,17864,3847,17864,3753,18088,3559,18073,6395,19361,6463,19676,6143,19406,6143,19406,6156,18969,6395,19361,5272,18505,5227,18057,5415,18187,4821,18075,4752,17627,4917,17736,5266,18593,5304,18692,5046,18833,5304,18692,5200,19103,5046,18833,5538,18995,5528,19433,5404,19335,5836,19496,5998,19638,5743,19554,5200,19103,5304,18692,5538,18995,6143,19406,5574,18676,6156,18969,4821,18075,4917,17736,5227,18057,5046,18833,4933,18538,5266,18593,5836,19496,5743,19554,5528,19433,5415,18187,6156,18969,5574,18676,5528,19433,5538,18995,5836,19496,5415,18187,5574,18676,5361,18460,5404,19335,5200,19103,5538,18995,5415,18187,5361,18460,5272,18505,5272,18505,5266,18593,4933,18538,4933,18538,4821,18075,5227,18057,5227,18057,5272,18505,4933,18538,17612,18241,17664,17908,17758,17767,17664,17908,17612,18241,17611,18065,17855,18588,17605,18626,17737,18416,17737,18416,18088,18480,17855,18588,19376,16828,19261,17118,18401,17559,18401,17559,19400,16629,19376,16828,17758,17767,18030,17527,18286,17569,17758,17767,18286,17569,17612,18241,17737,18416,18297,17848,18088,18480,19261,17118,18528,18164,18401,17559,18401,17559,18286,17569,18030,17527,18528,18164,18088,18480,18297,17848,18030,17527,19400,16629,18401,17559,18297,17848,18372,17710,18528,18164,18528,18164,18372,17710,18401,17559,4744,20370,4562,20254,4521,19928,5328,19547,5589,19919,5283,19886,5589,19919,5328,19547,5906,19915,3928,19666,3557,19419,4059,19182,4059,19182,3557,19419,3378,19126,4951,20456,4744,20370,5414,20142,5414,20142,5288,20500,4951,20456,5414,20142,5685,20385,5606,20455,5414,20142,5744,20274,5685,20385,4711,19313,5328,19547,5283,19886,4059,19182,4711,19313,4308,19664,4521,19928,5414,20142,4744,20370,5606,20455,5510,20493,5414,20142,5283,19886,4308,19664,4711,19313,4562,20254,3928,19666,4362,19852,5510,20493,5288,20500,5414,20142,3928,19666,4059,19182,4308,19664,4562,20254,4362,19852,4521,19928,4308,19664,4263,19708,3928,19666,4278,19763,4362,19852,3928,19666,4263,19708,4278,19763,3928,19666,16159,18646,16278,18449,16575,18372,16575,18372,16125,18865,16159,18646,16125,18865,16039,18978,16062,18902,16125,18865,16575,18372,16072,19139,16628,19051,16418,19148,16484,18975,16484,18975,16811,18915,16628,19051,16848,18321,17255,18239,17100,18558,17127,17543,17454,17460,17363,17903,17454,17460,17324,17386,17418,17371,17363,17903,16872,17853,17127,17543,16278,18449,16544,18199,16575,18372,16072,19139,16039,18978,16125,18865,16484,18975,16816,18437,16811,18915,16872,17853,17363,17903,17255,18239,17127,17543,17324,17386,17454,17460,16848,18321,16575,18372,16544,18199,17100,18558,16811,18915,16816,18437,17255,18239,16848,18321,16787,18041,16544,18199,16787,18041,16848,18321,16816,18437,16848,18321,17100,18558,16787,18041,16872,17853,17255,18239,16658,19722,17299,19524,16670,19858,16391,20586,16263,20382,16496,20199,16263,20382,16391,20586,16187,20514,16496,20199,16941,20451,16676,20569,17501,19696,17921,19688,17609,20049,18265,18830,18823,18840,18665,19030,18823,18840,18837,18638,18952,18628,16667,19305,16916,19149,17299,19524,16658,19722,16556,19406,16667,19305,16556,19406,16658,19722,16521,19503,17195,19042,17622,19278,17299,19524,16676,20569,16391,20586,16496,20199,17105,19961,17360,20174,16941,20451,17774,19266,18265,18830,18665,19030,18823,18840,18265,18830,18837,18638,16916,19149,17195,19042,17299,19524,16667,19305,17299,19524,16658,19722,16941,20451,16496,20199,17105,19961,17250,19886,17609,20049,17360,20174,17774,19266,17622,19278,17195,19042,17360,20174,17105,19961,17250,19886,17195,19042,18265,18830,17774,19266,17609,20049,17250,19886,17501,19696,17921,19688,17728,19468,17774,19266,17921,19688,17501,19696,17728,19468,18665,19030,17921,19688,17774,19266,9571,20879,9588,20678,9710,20788,8978,20772,8882,20462,9452,20610,9207,20295,9947,20373,10120,20638,9207,20295,9593,20140,9840,20276,8939,20249,8410,19893,9314,20059,8131,19781,8056,19965,8003,19700,8666,20260,8556,20521,8258,20269,9452,20610,9480,20888,8978,20772,9480,20888,9588,20678,9571,20879,9840,20276,9947,20373,9207,20295,9207,20295,9314,20059,9593,20140,8410,19893,8056,19965,8131,19781,8978,20772,8556,20521,8882,20462,9452,20610,9588,20678,9480,20888,9314,20059,9207,20295,8939,20249,8763,20384,8882,20462,8556,20521,8666,20260,8410,19893,8939,20249,8666,20260,8763,20384,8556,20521,8258,20269,8056,19965,8410,19893,8410,19893,8666,20260,8258,20269,7807,20566,7801,20216,8049,20411,7120,20437,6814,20090,7501,20127,6800,20493,6469,20213,6571,20148,7005,20618,7122,20857,6795,20619,7005,20618,7594,20906,7350,20918,7594,20906,7005,20618,7829,20830,8049,20411,8153,20572,7807,20566,7807,20566,7501,20127,7801,20216,7350,20918,7122,20857,7005,20618,7501,20127,7807,20566,7120,20437,6795,20619,6800,20493,7005,20618,6957,20446,6814,20090,7120,20437,6795,20619,6469,20213,6800,20493,6800,20493,6814,20090,6957,20446,6571,20148,6814,20090,6800,20493,14461,19659,14299,19557,14406,19577,12619,20487,12591,20161,12884,20038,12263,20662,11976,20752,12258,20393,12258,20393,12619,20487,12263,20662,13573,20079,13014,20777,12597,20815,13573,20079,13860,20293,13397,20624,13832,19770,14299,19557,14461,19659,12258,20393,12591,20161,12619,20487,13397,20624,13014,20777,13573,20079,14461,19659,13860,20293,13832,19770,12884,20038,13335,19984,12619,20487,13832,19770,13860,20293,13573,20079,12884,20038,13832,19770,13335,19984,13573,20079,13558,20008,13832,19770,13832,19770,13558,20008,13335,19984,14003,20620,14135,20373,14268,20269,14428,20201,15241,20247,14003,20620,14744,21001,14373,20897,14401,20779,14837,20620,15392,20764,14882,21008,15525,20221,15688,20585,15392,20764,15722,19956,16135,20104,15945,20368,16135,20104,15722,19956,16212,19897,14268,20269,14428,20201,14003,20620,14401,20779,14837,20620,14744,21001,14882,21008,14744,21001,14837,20620,15525,20221,15722,19956,15945,20368,14428,20201,15229,20094,15241,20247,15392,20764,14837,20620,15525,20221,15525,20221,15241,20247,15229,20094,15945,20368,15688,20585,15525,20221,15229,20094,15722,19956,15525,20221,6820,21415,6878,21246,7097,21276,6679,21452,6525,21334,6635,21276,6525,21334,6533,21439,6504,21385,6635,21276,6820,21415,6679,21452,6635,21276,6878,21246,6820,21415,6679,21452,6533,21439,6525,21334,8286,21696,8403,21280,8551,21193,8145,21377,7285,21710,7202,21614,8145,21377,8027,21814,7652,21906,8687,21860,9019,22171,8228,22098,9433,21790,9562,22056,9328,22151,10048,21606,10098,21640,10092,21679,9912,21768,9433,21790,10048,21606,8228,22098,8302,21872,8374,21823,9934,21386,9688,21538,9221,21162,9221,21162,10054,21221,9934,21386,8286,21696,8145,21377,8403,21280,7462,21838,7285,21710,8145,21377,8228,22098,7959,21961,8027,21814,9433,21790,9912,21768,9562,22056,10092,21679,9912,21768,10048,21606,8027,21814,8302,21872,8228,22098,9688,21538,9283,21620,9221,21162,8551,21193,9221,21162,9283,21620,9006,21854,9433,21790,9328,22151,9328,22151,9019,22171,9006,21854,8551,21193,9283,21620,8286,21696,8687,21860,9006,21854,9019,22171,8145,21377,8286,21696,8147,21727,8374,21823,8687,21860,8228,22098,8145,21377,8147,21727,8027,21814,7959,21961,7652,21906,8027,21814,7652,21906,7462,21838,8145,21377,12293,21485,12545,21074,12875,21062,11959,21403,11753,21309,12221,21127,12221,21127,12293,21485,11959,21403,11766,21723,11868,21681,11738,21888,11738,21888,11681,21815,11766,21723,11868,21681,12108,21702,11890,21990,12510,21806,13114,22184,12324,22146,13286,21776,13501,21703,13546,22043,14003,21955,14298,21886,14154,21954,14796,21361,15112,21561,14888,21708,15112,21561,14796,21361,15188,21444,13587,21617,12875,21062,14357,21167,12221,21127,12545,21074,12293,21485,11890,21990,11738,21888,11868,21681,12108,21702,12510,21806,12324,22146,14357,21167,14796,21361,14298,21886,14888,21708,14298,21886,14796,21361,13244,21561,12293,21485,12875,21062,12324,22146,11890,21990,12108,21702,14298,21886,14003,21955,14357,21167,13587,21617,13244,21561,12875,21062,13286,21776,13114,22184,12510,21806,14003,21955,13546,22043,13587,21617,14003,21955,13587,21617,14357,21167,13398,22114,13114,22184,13286,21776,13501,21703,13587,21617,13546,22043,13546,22043,13398,22114,13286,21776,11018,21765,10804,21741,10622,21639,11386,21575,11224,21705,11018,21765,11513,21180,11488,21394,11386,21575,11386,21575,11452,20973,11513,21180,11452,20973,11141,20710,11322,20811,10457,21057,10720,20745,10927,20685,10720,20745,10457,21057,10558,20875,10622,21639,10492,21477,10432,21271,10457,21057,11018,21765,10622,21639,11018,21765,10927,20685,11452,20973,10927,20685,11141,20710,11452,20973,10622,21639,10432,21271,10457,21057,11452,20973,11386,21575,11018,21765,11018,21765,10457,21057,10927,20685,864,8683,988,8455,1077,8428,988,8455,864,8683,874,8591,1077,8428,1024,8888,890,8773,1314,8766,1234,8860,1117,8900,1294,8527,1337,8644,1314,8766,1077,8428,1199,8448,1294,8527,890,8773,864,8683,1077,8428,1077,8428,1117,8900,1024,8888,1294,8527,1314,8766,1077,8428,1117,8900,1077,8428,1314,8766,1028,14150,1083,13978,1073,14071,1083,13978,1000,13816,1057,13887,666,13844,737,13787,827,13761,827,13761,611,14017,666,13844,611,14017,694,14178,637,14108,694,14178,867,14234,773,14223,694,14178,1083,13978,1028,14150,827,13761,1000,13816,1083,13978,1083,13978,694,14178,611,14017,1028,14150,867,14234,694,14178,827,13761,1083,13978,611,14017,2345,13797,2561,13541,2506,13714,2561,13541,2478,13380,2535,13451,2478,13380,2305,13325,2399,13335,2305,13325,2144,13408,2215,13351,2172,13742,2115,13671,2089,13581,2089,13581,2345,13797,2172,13742,2506,13714,2435,13771,2345,13797,2561,13541,2305,13325,2478,13380,2089,13581,2144,13408,2305,13325,2305,13325,2561,13541,2345,13797,2089,13581,2305,13325,2345,13797,4303,17145,4083,17046,4207,17065,4083,17046,3883,17209,3995,17073,4123,17518,4031,17506,3898,17391,4323,17384,4241,17479,4123,17518,4123,17518,4345,17262,4323,17384,4345,17262,4083,17046,4303,17145,3898,17391,3883,17209,4123,17518,4083,17046,4345,17262,4123,17518,4123,17518,3883,17209,4083,17046,3208,18391,3125,18229,3182,18300,2736,18430,2791,18257,2952,18174,2819,18592,2762,18521,2736,18430,2736,18430,2992,18647,2819,18592,2992,18647,3153,18564,3082,18621,2952,18174,3125,18229,3208,18391,3208,18391,2736,18430,2952,18174,3208,18391,3153,18564,2992,18647,2736,18430,3208,18391,2992,18647,5916,21074,6206,20951,6126,21045,5969,20614,6186,20713,6228,20830,6186,20713,5969,20614,6091,20634,5916,21074,5766,20777,5880,20641,5766,20777,5781,20959,5755,20869,6126,21045,6009,21086,5916,21074,5969,20614,6228,20830,6206,20951,5916,21074,5880,20641,5969,20614,5916,21074,5781,20959,5766,20777,5969,20614,6206,20951,5916,21074,6914,19789,7123,19760,7007,19801,7123,19760,7226,19544,7204,19666,7226,19544,7089,19349,7184,19428,6764,19491,6877,19355,6967,19328,6779,19674,6753,19584,6764,19491,6764,19491,6914,19789,6779,19674,7089,19349,7226,19544,7123,19760,6764,19491,6967,19328,7089,19349,7123,19760,6914,19789,6764,19491,7089,19349,7123,19760,6764,19491,15368,19749,15274,19738,15195,19693,15195,19693,15529,19665,15368,19749,15501,19331,15558,19402,15584,19493,15584,19493,15328,19276,15501,19331,15328,19276,15167,19359,15238,19302,15195,19693,15138,19622,15112,19532,15584,19493,15529,19665,15195,19693,15112,19532,15328,19276,15584,19493,15112,19532,15167,19359,15328,19276,15584,19493,15195,19693,15112,19532,15725,20851,15670,21024,15680,20930,15670,21024,15753,21185,15696,21114,16087,21157,16016,21214,15926,21240,15926,21240,16142,20984,16087,21157,16142,20984,16059,20823,16116,20894,15725,20851,15796,20794,15886,20768,15886,20768,15670,21024,15725,20851,15926,21240,15753,21185,15670,21024,15886,20768,16059,20823,16142,20984,15926,21240,15670,21024,15886,20768,15886,20768,16142,20984,15926,21240,18024,17028,17967,16957,17941,16867,18197,17083,18104,17073,18024,17028,18403,16921,18288,17057,18197,17083,18330,16666,18414,16827,18403,16921,17941,16867,17996,16694,18158,16611,18158,16611,17996,16694,18067,16637,18197,17083,18024,17028,17941,16867,18403,16921,18197,17083,18330,16666,18158,16611,18330,16666,18197,17083,17941,16867,18158,16611,18197,17083,19393,17589,19177,17845,19232,17672,19177,17845,19260,18006,19203,17935,19260,18006,19433,18062,19339,18051,19650,17805,19639,17899,19594,17978,19594,17978,19566,17644,19650,17805,19232,17672,19303,17615,19393,17589,19594,17978,19260,18006,19177,17845,19594,17978,19433,18062,19260,18006,19594,17978,19393,17589,19566,17644,19393,17589,19594,17978,19177,17845,20966,13344,20976,13251,21090,13115,21416,13426,20992,13434,20966,13344,21336,13520,21219,13561,21126,13549,21126,13549,21416,13426,21336,13520,21416,13426,21396,13188,21439,13304,21090,13115,21179,13088,21301,13109,21301,13109,20966,13344,21090,13115,21126,13549,20992,13434,21416,13426,21301,13109,21396,13188,21416,13426,21301,13109,21416,13426,20966,13344,19663,12783,19463,12946,19575,12810,19703,13255,19611,13243,19478,13127,19478,13127,19821,13215,19703,13255,19821,13215,19925,12999,19903,13121,19925,12999,19786,12802,19883,12881,19478,13127,19463,12946,19663,12783,19663,12783,19821,13215,19478,13127,19663,12783,19786,12802,19925,12999,19925,12999,19821,13215,19663,12783,19502,8878,19419,8717,19476,8787,19155,8688,19246,8661,19339,8672,19339,8672,19085,8745,19155,8688,19085,8745,19029,8918,19040,8824,19085,8745,19285,9134,19113,9079,19285,9134,19447,9051,19376,9108,19085,8745,19419,8717,19502,8878,19339,8672,19419,8717,19085,8745,19113,9079,19029,8918,19085,8745,19502,8878,19447,9051,19285,9134,19502,8878,19285,9134,19085,8745,17084,5234,16751,5263,16911,5179,17167,5396,16779,5595,16697,5435,16779,5595,17041,5626,16950,5652,16779,5595,17167,5396,17112,5569,17167,5396,17084,5234,17141,5305,17167,5396,16697,5435,16751,5263,17112,5569,17041,5626,16779,5595,16751,5263,17084,5234,17167,5396,18002,4148,18219,4248,18261,4364,18219,4248,18002,4148,18124,4168,18002,4148,17799,4311,17912,4175,17799,4311,17814,4494,17788,4404,18158,4580,18042,4621,17949,4609,18261,4364,18239,4486,18158,4580,18158,4580,17799,4311,18002,4148,17949,4609,17814,4494,17799,4311,17799,4311,18158,4580,17949,4609,18002,4148,18261,4364,18158,4580,20644,8682,21031,8483,20976,8656,21031,8483,20948,8322,21005,8393,20616,8351,20775,8266,20869,8277,20948,8322,20562,8522,20616,8351,20905,8713,20722,8727,20644,8682,20722,8727,20905,8713,20815,8739,20562,8522,20948,8322,21031,8483,20869,8277,20948,8322,20616,8351,20976,8656,20905,8713,20644,8682,20644,8682,20562,8522,21031,8483,2615,9279,2812,9145,2732,9239,2388,9152,2792,8907,2834,9023,2792,8907,2575,8807,2697,8827,2362,9063,2372,8970,2486,8834,2834,9023,2615,9279,2388,9152,2388,9152,2615,9279,2522,9268,2834,9023,2812,9145,2615,9279,2388,9152,2362,9063,2486,8834,2575,8807,2792,8907,2388,9152,2486,8834,2575,8807,2388,9152,5086,5491,4992,5480,4913,5435,4913,5435,5247,5407,5086,5491,5219,5073,5276,5144,5302,5234,5302,5234,5046,5018,5219,5073,5046,5018,4885,5101,4956,5044,4885,5101,4830,5274,4840,5180,4913,5435,4856,5364,4830,5274,4830,5274,5302,5234,5247,5407,4830,5274,4885,5101,5046,5018,5247,5407,4913,5435,4830,5274,5302,5234,4830,5274,5046,5018,3917,4168,4144,4295,4052,4284,4364,4039,4342,4161,4261,4255,4144,4295,4105,3823,4322,3923,4322,3923,4105,3823,4227,3843,4105,3823,3902,3986,4015,3850,3902,3986,3917,4168,3891,4079,4261,4255,4144,4295,4364,4039,4322,3923,4364,4039,4144,4295,4144,4295,3917,4168,3902,3986,3902,3986,4105,3823,4144,4295,11043,22303,11043,22136,11078,22220,10842,22220,10876,22136,10960,22102,11043,22303,10876,22303,10842,22220,10876,22303,11043,22303,10960,22338,10960,22102,11043,22136,11043,22303,10960,22102,11043,22303,10842,22220,11043,20264,11078,20348,11043,20431,11043,20431,10960,20230,11043,20264,10960,20230,10842,20348,10876,20264,11043,20431,10960,20466,10876,20431,10842,20348,10960,20230,11043,20431,10876,20431,10842,20348,11043,20431,13154,1882,12867,1562,13134,1549,13442,1878,13589,2236,13154,1882,14543,2566,14597,2766,14060,2520,14597,2766,14543,2566,14623,2668,13589,2236,13442,1878,14026,2181,14735,2052,14644,2308,14233,2119,14644,2308,14735,2052,14705,2326,14735,2052,14465,1848,14544,1844,14233,2119,13752,1564,14191,1646,14026,2181,14060,2520,13589,2236,14060,2520,14191,2338,14543,2566,14465,1848,14735,2052,14233,2119,14191,1646,14465,1848,14233,2119,14026,2181,14191,2338,14060,2520,14233,2119,13573,1691,13752,1564,13154,1882,13356,1791,13442,1878,13573,1691,13631,1615,13752,1564,13300,1679,13356,1791,13154,1882,13300,1679,13631,1615,13573,1691,13134,1549,13300,1679,13154,1882,13134,1549,13631,1615,13300,1679],[-13600,-4800,62,10694,0,11887,4722,2988,5023,2448,5115,2741,4722,2988,3823,3679,4644,1686,7253,1651,7185,1568,7130,1159,7253,1651,7207,1669,7185,1568,9604,1355,9537,1850,9195,1867,10522,1972,11240,1972,10881,2080,12225,1850,12158,1358,12567,1867,13995,1497,14784,1600,14766,1761,13995,1497,13019,1287,14611,0,20941,1929,19944,5882,19900,5826,43,12862,-13600,27600,0,11887,0,11887,-13600,27600,-13600,-4800,4831,2004,5023,2448,4722,2988,3823,3679,2997,4447,4057,972,8506,1365,7253,1651,7130,1159,9604,1355,10050,1890,9537,1850,9610,1277,11240,1972,10522,1972,11712,1890,12158,1358,12225,1850,14756,831,14784,1600,13995,1497,20941,1929,20493,6770,19944,5882,170,13813,-13600,27600,43,12862,-13600,-4800,203,9740,62,10694,4644,1686,4831,2004,4722,2988,7130,1159,7124,862,8506,1365,9610,1277,10050,1890,9604,1355,12152,1286,11712,1890,11240,1972,11712,1890,12152,1286,12158,1358,14611,0,14756,831,13995,1497,20941,1929,20913,7630,20493,6770,413,14866,-13600,27600,170,13813,-13600,-4800,458,8704,203,9740,4057,972,4644,1686,3823,3679,7124,862,7230,80,8506,1365,10522,1972,10050,1890,9610,1277,12490,1230,14611,0,13019,1287,20941,1929,21306,8709,20913,7630,755,15877,-13600,27600,413,14866,-13600,-4800,745,7882,458,8704,2278,5258,4057,972,2997,4447,7230,80,9389,1228,8506,1365,11240,1972,9610,1277,12152,1286,12223,1242,14611,0,12490,1230,35400,-4800,21560,9742,21306,8709,1190,16840,-13600,27600,755,15877,-13600,-4800,1211,6876,745,7882,-13600,-4800,4057,972,2278,5258,7230,80,9539,1232,9389,1228,9610,1277,9539,1232,12152,1286,21761,12028,21716,10859,35400,-4800,1714,17752,-13600,27600,1190,16840,-13600,-4800,1683,6079,1211,6876,12223,1242,12152,1286,9539,1232,2321,18605,-13600,27600,1714,17752,2278,5258,1683,6079,-13600,-4800,14611,0,12223,1242,9539,1232,2915,19299,-13600,27600,2321,18605,-13600,-4800,7230,80,4057,972,9539,1232,7230,80,14611,0,3662,20028,-13600,27600,2915,19299,14611,0,7230,80,-13600,-4800,4476,20684,-13600,27600,3662,20028,-13600,-4800,35400,-4800,14611,0,5351,21260,-13600,27600,4476,20684,35400,-4800,20941,1929,14611,0,6164,21695,-13600,27600,5351,21260,21306,8709,20941,1929,35400,-4800,7140,22108,-13600,27600,6164,21695,21716,10859,21560,9742,35400,-4800,8032,22391,-13600,27600,7140,22108,35400,-4800,35400,27600,21761,12028,9089,22621,-13600,27600,8032,22391,35400,27600,21691,13136,21761,12028,10182,22746,-13600,27600,9089,22621,35400,27600,21513,14212,21691,13136,11162,22764,-13600,27600,10182,22746,35400,27600,21232,15250,21513,14212,35400,27600,-13600,27600,11162,22764,35400,27600,20855,16244,21232,15250,11162,22764,12267,22680,35400,27600,35400,27600,20320,17303,20855,16244,12267,22680,13338,22489,35400,27600,35400,27600,19678,18292,20320,17303,14371,22196,35400,27600,13338,22489,35400,27600,19023,19106,19678,18292,15359,21807,35400,27600,14371,22196,35400,27600,18197,19941,19023,19106,16411,21260,35400,27600,15359,21807,35400,27600,17286,20684,18197,19941,17286,20684,35400,27600,16411,21260,19260,4998,19283,4945,19484,5288,18533,4230,18207,3763,18676,4184,17625,3442,17736,3434,18207,3763,17625,3442,17261,3182,17288,3192,19033,4594,19283,4945,19260,4998,18676,4184,19033,4594,18533,4230,17288,3192,17736,3434,17625,3442,19260,4998,18533,4230,19033,4594,18207,3763,18533,4230,17625,3442]];
function oifMark(map,cloth){
 const palette=[0x005697,0xffffff,0xffc900,cloth];
 for(let i=0;i<(cloth?4:3);i++){
 const coords=oifShapes[i];
 for(let j=0;j<coords.length;j+=6){
 let vertices=[];
 for(let k=j;k<j+6;k+=2)vertices.push([coords[k]/100,coords[k+1]/100]);
 if(!cloth){face(palette[i],...vertices.map(map));continue}
 // Del trekantene ved hver brett i duken, slik at merket følger flagget.
 let poly=vertices.map(([x,y])=>[(354-x)/490,(y+48)/324]);
 for(let t=1;t<22;t++){
 const cut=t/22;
 if(poly.every(v=>v[0]>=cut))continue;
 if(poly.every(v=>v[0]<=cut))break;
 const l=[],r=[];
 for(let n=0;n<poly.length;n++){
 const a=poly[n],b=poly[(n+1)%poly.length];
 if(a[0]<=cut)l.push(a);
 if(a[0]>=cut)r.push(a);
 if((a[0]-cut)*(b[0]-cut)<0){
 const point=[cut,a[1]+(b[1]-a[1])*(cut-a[0])/(b[0]-a[0])];
 l.push(point);r.push(point)}}
 face(palette[i],...l.map(map));poly=r}
 face(palette[i],...poly.map(map))
 }}}
function emblem(x,y,z,r){oifMark(([a,b])=>[x+(a-108.8095)*r/113.8395,y+.024,z+(113.8395-b)*r/113.8395])}


assembly30="hall";
set("Folkehelsesenteret");bath();
roof(33.75,53.0,50.5,21.5,.1,16.45,blue);
bands(9.3,58.7,42.86,46.75,16.52);bands(9.3,58.7,60,63.7,16.52);
bands(9.3,24.2,48.82,59.9,16.52);bands(40,58.7,47.9,59.91,16.52);
for(let x of [26.1,36.6])vent(x,53,2.38,10.1,16.49,1.08);
for(let x of [11,56])vent(x,46.4,1.09,1.5,16.49,.56);
const panes=[0x4b667b,0x364d61,0x8c4336,0x9b4835,0x364757,0xbaa889,0x536b7c,0xc8b9a0];
nearSide(8.5,42.25,8.5,63.75);
for(let k=0;k<4;k++){
let a=k<2?[[7.1,1.57],[9.8,1.44],[12.5,.96],[14,.68],[15.4,.72],[17.25,1.08],[19.85,1.43]]:[[6.7,1.46],[9.2,.92],[10.6,1.04],[13.2,1.08],[15.5,1.54],[17.83,.74],[18.94,.74],[20.46,1.06]];
a.forEach(([x,w],j)=>win(x,[.18,4.33,9.8,13.27][k],w,k?2.25:2.95,panes[(j*7+k*5+1)%8],k===1||k===3&&j%2===0))}
emblem(3.3,.14,11.07,.84);
face(0x20334a,[2.29,.15,15.27],[4.31,.15,15.27],[4,.15,13.95],[3.3,.15,13.17],[2.6,.15,13.95]);
face(snow,[2.39,.17,15.17],[4.21,.17,15.17],[3.91,.17,14],[3.3,.17,13.34],[2.69,.17,14]);
face(0x257352,[2.39,.186,15.17],[4.21,.186,15.17],[4.02,.186,14.32],[3.3,.186,14.04],[2.58,.186,14.32]);
sign("FOLKEHELSESENTERET",3.3,.202,12.67,.29,snow);
for(let s of [1,-1]){
if(s===1)nearSide(8.5,63.75,59,63.75);else nearSide(59,42.25,8.5,42.25);
for(let k=0;k<4;k++)for(let j=0;j<21;j++){let x=2+j*2.31+.31*sin(j*2+k*.5);if(k<2&&s===1&&x>15.05)continue;
win(x,[.23,4.33,9.8,13.27][k],[.81,1.42,.84,1.12,1.35,1.02][(j+2*k)%6],k===0?2.88:2.23,panes[(j*5+k*5)%8],k===1&&j%3===0)}}
nearSide(59,63.75,59,42.25);for(let i=0;i<9;i++)for(let k=0;k<2;k++)win(1.6+2.29*i,9.8+k*3.47,[1.2,.82,1.41][i%3],2.25,panes[(i+3*k)%8]);
bath();pole(graphite,12.4,40.72,9.03,.128,9.15);
for(let i=0;i<56;i++){let a=T*i/21,b=T*(i+1)/21,h=9.15+i*.143;let point=(t,r,z)=>[12.4+r*cos(t),40.72+r*sin(t),z];face(steel,point(a,.1,h),point(b,.1,h),point(b,1.41,h),point(a,1.41,h));
face(steel,point(a,1.4,h+1),point(b,1.4,h+1.14),point(b,1.4,h+1.2),point(a,1.4,h+1.06));wall(rail,12.4+1.4*cos(a),40.72+1.4*sin(a),12.4+1.4*cos(a)+.04,40.72+1.4*sin(a)+.013,h,1.06)}
set("Gammelosveien");bath();
roof(16.25,32.5,15.5,19.5,.09,8.96,wood);
facade(8.5,22.75,8.5,42.25,9.35,.13,.13);
for(let i=0;i<4;i++)win(2.8+i*4.15,5.22,2.54,1.5,panes[(i+1)%8],false,.16);
win(6.5,.22,5.4,3.25,glass,false,.15);win(14.67,.2,1.5,3.25,0x2f3f42,false,.15);
bath();roof(53.12,32.35,58.36,19.8,.12,7.73,0x4b5962);
roof(82.94,22.3,20.1,10.7,.09,8.04,0x505a62);
roof(45.5,15.7,61,13.9,.1,7.98,0x555f68);
for(let [x,y,w,d,h] of [[0,0,16.9,23.5,6.5],[16.9,5.9,35.1,20.9,10.3],[52,10.2,22.2,20.9,11.42],[74.2,11.2,18.1,8.6,8.7],[92.3,18.1,18.4,13.9,9.45]]){
bath();roof(x+w/2,y+d/2,w,d,.08,h,stone);if(x!=74.2)bands(x+.7,x+w-.45,y+.6,y+d-.35,h+.105);

for(let a of [0,1]){let L=a?nearSide(x,y,x,y+d):nearSide(x+w,y,x,y);
for(let j=0;j<L-1.04;j+=1.09){let col=[0x858e98,0x99a1a8,0x8b929d,0x939da7][Math.floor(j*3)%4];wall(col,j,.012,j+1.065,.012,.1,h+.13)}
for(let i=0;i<L-2.65;i+=5.3){win(i+1,.33,.73,3.25,0x324551);win(i+2.19,.33,.74,3.25,0x253945)}
if(h>8&&a===0){for(let j=0;j<Math.min(7,Math.floor(w/2.14));j++)win(1.14+j*1.72,h-3.12,1.65,2.46,0x405669);win(1.14,.27,1.65,h-3.39,0x324550,true,.13)}
}}
set("Orklandbadet");bath();
function bez(a,b,c,d,n=24){return Array.from({length:n+1},(_,i)=>a.map((u,j)=>{let t=i/n,s=1-t;return u*s*s*s+3*b[j]*s*s*t+3*c[j]*s*t*t+d[j]*t*t*t}))}
function bands(x1,x2,y1,y2,h){let nx=Math.floor((x2-x1)/1.98),ny=Math.floor((y2-y1)/1.13);if(nx&&ny)panels(x1+1,y1+.56,nx,ny,h,1.98)}
function vent(x,y,w,d,h,Ht){
box(0xaeb6bd,x,y,w,d,h,Ht,0xd4d9d6);
box(0x555f65,x,y,.75*w,.7*d,h+Ht,.09,0x53606a);
for(let j=-2;j<=2;j++)rect(0xc2c8c7,x,y+j*d*.122,w*.73,.045,h+Ht+.1)}
let edge=[[25,63.7,1.25],[25,67.5,7.42],[36.1,67.5,1.21],[47,67.5,3.66],[58.8,67.5,4.13]];
let bow=bez([58.8,67.5],[78,60.55],[103,47.55],[119,32.65],32);
for(let i=1;i<=32;i++){let t=i/32;edge.push([...bow[i],t<.48?4.13:t<.78?4.13-3*(t-.48)/.30:1.13+6.43*(t-.78)/.22])}
edge.push([110.7,18.1,.19]);
for(let i=1;i<edge.length;i++){
let [x,y,h]=edge[i-1],[u,v,k]=edge[i];facade(x,y,u,v,9.83,h,k);bath();
}
bath();let poolPlan=[...bow,[110.7,18.1],[58.8,18.1]];
polyTop(poolPlan,9.55,roofGrey);polyTop(poolPlan,.12,0x434d57);
rect(roofGrey,41.9,65.6,33.8,3.8,9.55);rect(roofGrey,66.7,31,15.8,26,9.54);
wall(stone,58.8,18.1,110.7,18.1,7.6,1.95);
for(let x=75.4;x<114;x+=2.03){
let hi=bow.findIndex(v=>v[0]>=x+1.02);if(hi<0)continue;
let limit=bow[hi][1]-1.28,start=x<92?28.7:19.65+Math.max(0,x-109)*1.68;let cnt=Math.floor((limit-start)/1.18);if(cnt>0)panels(x,start+.6,1,cnt,9.637,2.02)}
for(let i=0;i<25;i++){let [x,y]=bow[i];if(x<74||x>102)continue;let a=bow[i+1];let len=nearSide(x,y,...a);rect(0x455669,len/2,-1.16,len-.08,1.68,9.69)}
bath();vent(68,39.2,1.58,2.1,9.55,.55);vent(61,63.1,1.3,1.24,9.55,.4);
nearSide(...bow[2],...bow[4]);emblem(1.5,.213,7.13,1.02);
nearSide(...bow[7],...bow[9]);win(1.92,6.41,1.12,1.41,black,false,.22);
set("Hovedinngang");bath();
flat(0xc4c2b9,.095,[-19,74],[13,64],[46,64],[55,78],[49,94],[5,98],[-18,91]);
flat(0xc4c2b9,.088,[3,48],[24,48],[24,81],[-10,86]);
for(let j=0;j<24;j++)line(0xb8b7ae,6,67.84+j*.6,45,67.84+j*.6,.034,.108);
for(let j=0;j<65;j++)line(0xb8b7ae,6+j*.6,67.7,6+j*.6,81.83,.034,.108);
line(0x525b61,4,78.4,45,78.4,.18,.113);
flat(0xc4c2b9,.132,[51,67],[62,66.5],[67,74],[69,91],[55,91],[51,86]);
function glassDoor(w){box(graphite,0,.185,w+.46,.28,.1,3.26);
for(let s of [-1,1]){let dx=s*w*.25;win(dx,.16,w/2-.12,2.94,0x224049,false,.286);
wall(steel,dx-w*.215,.412,dx+w*.215,.412,1.09,.059);
for(let i=-4;i<=4;i++)wall(snow,dx+i*w*.044,.411,dx+i*w*.044+.04,.411,1.45,.044)}
box(ink,0,.3,w+.39,.44,3.22,.166)}
function foyer(){
let sill=[[39.2,67.5],[39.2,70.3],[45,70.3],[56.4,68.3],[58.8,67.5]];
polyTop(sill,7.13,0x979da0);
for(let j=1;j<sill.length;j++){
 let a=sill[j-1],b=sill[j];
 facade(...a,...b,7.27,j===1?2.16:3.41,3.41);bath();
 line(steel,...a,...b,.127,7.29)}
for(let x of [42.9,54.1])vent(x,68.1,.86,1.36,7.14,.27);
const edgeEast=bez([56.4,68.3],[52.87,72.45],[51.75,79.1],[52,86.25],32);
facade(45,70.3,45,83.05,5.55,4.78,4.78,0);
for(let i of [1.1,1.9])wall(0xc4c7c2,0,.088,12.75,.088,i,.062);
bath(45,76.57,P/2);glassDoor(3.86);sign("HOVEDINNGANG",0,.11,4.874,.53,snow);
let prev=[45,70.3];
for(let i=1;i<=32;i++){let a=edgeEast[i-1],b=edgeEast[i],t=i/32,q=[45,70.3+t*12.75];
facade(...b,...a,5.55,4.78,4.78,0);bath();
flat(0xa4a7a6,5.37,prev,q,b,a);flat(0x676d70,.15,prev,q,b,a);
if(i%2===0)line(0x878e90,...q,...b,.026,5.388);
line(0xcbd0cc,...a,...b,.186,5.564);prev=q}
line(0xd1d3d0,45,70.3,45,83.05,.19,5.564);
for(let i=1;i<=12;i++){let a=edgeEast[24-i],b=edgeEast[23-i],w=nearSide(...a,...b);sign('HOVEDINNGANG'[i-1],w*.52,.118,4.894,.48,snow)}
let a=edgeEast[21],b=edgeEast[14];bath((a[0]+b[0])/2,(a[1]+b[1])/2,atan2(b[1]-a[1],b[0]-a[0]));glassDoor(3.44)}
foyer();
function hp(x,y){return [14.86+.994065*x+.108784*y,143.38-.108784*x+.994065*y]}
function hf(x=0,y=0,a=0){bath(...hp(x,y),-.109+a)}
function hs(x,y,u,v){let a=hp(x,y),b=hp(u,v);return nearSide(...a,...b)}
const front0=[23,82],front1=[45,83.05],front2=[52,86.25],endCurve=hp(54,-22);
let curve1=bez(front0,[30,81.78],[39.85,81.56],front1,14);
let curve2=bez(front1,[47,83.58],[50.7,85.25],front2,6);
let curve3=bez(front2,[63,94],[endCurve[0]-.82,endCurve[1]-7.6],endCurve,24);
let contour=[...curve1,...curve2.slice(1),...curve3.slice(1),hp(54,-8),hp(40.5,-8),hp(40.5,-14),hp(40.5,-34),hp(25,-34),hp(25,-46.4),hp(14.69,-46.4)];
function soff(i){if(i<=5)return 6.45-(6.28*i/5);if(i<=9)return .17;if(i<=19)return .17+(i-9)*.34;if(i<=26)return 3.57+(i-19)*.09;if(i<=39)return 4.2-3.28*(i-26)/13;if(i<=44)return .92+(i-39)*.39;return 4.38}
for(let j=1;j<=contour.length;j++){
let a=contour[j-1],b=contour[j%contour.length];let h=soff(j-1),k=soff(j);
if(j<=46||j===contour.length){if(j===contour.length){let p=[23,91.1];facade(...b,...p,7.86,6.45,.18);facade(...p,...a,7.86,.18,.18)}else facade(...b,...a,7.86,k,h)}
bath();line(0x949c9e,...a,...b,.162,7.88)}
function polyTop(arr,z,c){
let p=arr.slice(),orient=0;
function area(a,b,d){return (b[0]-a[0])*(d[1]-a[1])-(d[0]-a[0])*(b[1]-a[1])}
for(let i=0;i<p.length;i++)orient+=area([0,0],p[i],p[(i+1)%p.length]);
if(orient<0)p.reverse();
while(p.length>2){let cut=false;
for(let j=0;j<p.length;j++){
let a=p[(j+p.length-1)%p.length],b=p[j],d=p[(j+1)%p.length];if(area(a,b,d)<1e-7)continue;
if(p.some(o=>o!==a&&o!==b&&o!==d&&area(a,b,o)>-1e-7&&area(b,d,o)>-1e-7&&area(d,a,o)>-1e-7))continue;
flat(c,z,a,d,b);p.splice(j,1);cut=true;break}
if(!cut)break}}
bath();polyTop(contour,7.68,0x7e8891);polyTop(contour,.132,0x696c70);
for(let [x,y] of [[29,89],[36,93],[44,92],[49,99],[56,108],[55,114],[59,119],[62,127]])vent(x,y,1.2,.88,7.68,.47);
nearSide(39.2,82.07,32.1,81.83);win(4.1,.17,1.57,2.55,graphite,false,.3);
bath();
for(let x of [18,32]){box(0xc5c2ba,x,70.3,4.2,.69,.105,.43);box(0x786047,x,81,3.1,.57,.13,.41)}
for(let j=0;j<9;j++){let x=64+j*1.15,y=68-j*.448;for(let s of [-1,1])pole(rail,x,y+s*.52,.1,.039,.91);box(rail,x,y,.074,1.12,1,.07)}
for(let x of [58,60.4,62.8]){pole(graphite,x,69.72,.12,.065,.74);box(0xe1d6be,x,69.72,1.12,.84,.86,.06);for(let s of [-1,1])box(x===60.4?0x87a532:0xde803d,x+s*.89,69.72,.51,.51,.11,.42)}


// Orklahallen. Lokale akser langs mønet og gavlen.
set("Orklahallen");hf();
const navy=0x345877,anth=0x4a515b,chalk=0xdbe0df,deep=0x252e38,concr=0xb6b4a9,tin=0x90adbc,roofEdge=0x455360;
rect(0xb8b7ae,1,0,63,103,.073);
function chamfer(x,w,h,col=0x455463,offset=.046){
box(deep,x,offset+.055,w+.26,.12,.13,h+.14);box(col,x,offset+.132,w,.066,.13,h);
for(let z=.26;z<h;z+=.29)wall(0x616c76,x-w/2,offset+.169,x+w/2,offset+.169,z,.023)}
function exitDoor(x,w=1.6,h=2.5,col=0x435463){
win(x,.14,w,h,col,false,.06);wall(steel,x+.13,.17,x+.22,.17,1.1,.27);
box(black,x,.16,.84,.27,h+.41,.16);box(0xd9e1d9,x,.21,.68,.2,h+.39,.035)}
function glassRun(x,w,n,z,h,y=0){
wall(black,x,y+.104,x+w,y+.104,z,h);
for(let i=0;i<n;i++) {
let a=x+w*i/n,b=a+w/n;
windowPane([0x435e68,0x607a83,0x556a71,0x4b646e,0x6b8188][i%5],a+.045,y+.129,b-.045,y+.129,z+.06,h-.12);
wall(0x324448,a,y+.14,b,y+.14,z+h*.57,.058)}
}
function hallRoof(from,to,top,rise,skin,paint,isOld){
hf();let span=to-from,cy=(to+from)/2,h=top-rise;
box(skin,0,cy,50,span,.1,h-.1);
for(let s of [-1,1]){
let x=25*s,y=s===1?to:from;
face(skin,[-25,y,h],[25,y,h],[0,y,top]);
face(paint,[0,from,top],[0,to,top],[x,to,h],[x,from,h]);
box(isOld?navy:roofEdge,x,cy,.21,span,h-.11,.31);
for(let k=isOld?1:0;k<=Math.round(span/6.3);k++){
let yp=from+k*span/Math.round(span/6.3);box(isOld?navy:deep,x,yp,.18,.17,.12,h-.06)}
for(let k=0;k<span;k+=.85){
let yp=from+k;
face(isOld?0x95a1aa:0xb7c3cb,[0,yp,top+.018],[0,yp+.023,top+.018],[x,yp+.023,h+.018],[x,yp,h+.018])}
for(let yf of [from,to])face(isOld?navy:roofEdge,[0,yf,top+.04],[x,yf,h+.04],[x,yf,h+.23],[0,yf,top+.23]);
let xh=s*2.72,zh=top-rise*.109;
for(let yy of (isOld?[1,16,31]:[-26.9])){
box(0x6c7b81,xh,yy,1.54,1.46,zh-.13,.31);
box(0xcfd4d1,xh,yy,1.65,1.56,zh+.17,.135);
box(isOld?0x53707c:0xf0f0e9,xh,yy,1.26,1.17,zh+.30,.105)}
}
box(0x89959a,0,cy,.27,span,top,.137);
for(let k=0;k<=(isOld?7:9);k++){
let x=-24.92+49.84*k/(isOld?7:9),ht=top-rise*Math.abs(x/25);
box(isOld?navy:deep,x,isOld?to:from,.166,.19,.12,ht-.06)}
}
hallRoof(-46.4,-8.35,14.08,3.14,anth,0xb0beca,false);
hallRoof(-8.35,46.3,13.97,3.2,chalk,0x8a979e,true);
hf();
for(let i of [-1,1]){
box(concr,i*25.033,19.03,.07,54.2,.1,4.52);
for(let k=0;k<37;k++)wall(0xbfc7ca,i*25.065,-8.23,i*25.065,46.25,4.7+k*.162,.031)}
hs(-25,-46.4,-25,-8.35);
chamfer(35.02,3.79,4.57);glassRun(21.5,4.3,4,.12,2.74);
for(let x of [21.28,25.98]){box(0x495160,x,.25,.23,.4,.1,2.9);box(0xdee4e0,x,.4,.14,.15,2.78,.12)}
box(ink,23.7,.34,5.49,.8,2.91,.18);
hs(-25,-8.35,-25,46.3);
for(let x of [1.8,4.4,24,44.6,51])exitDoor(x,1.49,2.65,0x557c9d);
sign("ORKLAHALLEN",6.5,.185,8.19,.63,0x33434e);
hs(25,-46.4,-25,-46.4);
chamfer(15.85,3.4,4.1);exitDoor(18.74,1.58,2.68,0x4f585f);
for(let j=0;j<3;j++)box(0xb6c2c8,13.05+j*3.11,.125,.42,.34,5.7,.195);
hf();box(concr,0,46.338,50,.089,.104,4.52);
for(let j=0;j<21;j++)wall(0x969995,-24.98+j*2.474,46.389,-24.96+j*2.474,46.389,.12,4.52);
for(let j=0;j<53;j++){let z=4.69+j*.172,x=Math.min(24.96,(13.94-z)/3.2*25);if(x>0)wall(0xb5bfc2,-x,46.391,x,46.391,z,.035)}
emblem(-14.2,46.49,9.86,1.06);
sign("ORKLAHALLEN",-14.2,46.55,7.99,.61,0x354758);
sign("ORKANGER",-14.2,46.55,7.2,.51,0x354758);
hf();rect(0x8c8985,0,-51.7,47,10.4,.142);
for(let x of [-20,-14,-8]){rect(0xb6b7ac,x,-50.3,2.69,2.68,.15);rect(0x799859,x,-50.3,2.45,2.45,.17);tree(x,-50.3,3.26,.18)}
for(let j=0;j<8;j++){let x=-22+j*2.8;for(let y of [-54,-53])pole(ink,x,y,.13,.045,.79);box(ink,x,-53.5,.07,1.05,.92,.074)}
for(let j=0;j<4;j++)rect(snow,3+j*2.68,-49.36,.09,5.28,.168);
for(let j=0;j<3;j++)tree(-27.8,17.25+j*10.7,7.87+j*.37,.12,true);
set("Klatrehallen");hf();
roof(32.75,-24,15.5,20,.12,18.65,0x4c545d);
for(let [x,y,u,t,n] of [[40.5,-34,25,-34,3],[40.5,-14,40.5,-34,4],[25,-14,40.5,-14,4],[25,-34,25,-14,3]]){
let l=hs(x,y,u,t);
for(let i=0;i<=n;i++)box(0x202933,l*i/n,.045,.123,.125,7.1,11.94);
for(let j=0;j<11;j++)wall(0x3b454d,0,.013,l,.013,7.45+j*1.04,.021);
rect(steel,l/2,.015,l,.12,19.078);
if(y===-34&&x>40){
sign("KLATREHALLEN",4,.16,17.03,.612,snow);
glassRun(11.95,2.55,1,8.67,7.42);
for(let j=0;j<5;j++)wall([0xb18a53,0xb99e65,0x95733e,0x7e939b,0x607785][j],12.02,.158,14.41,.158,8.81+j*1.432,1.323);
box(0x343f4b,9.65,.24,.32,.52,15.72,.26)
}else if(x===40.5&&u===40.5){
sign("KLATREHALLEN",5.26,.17,17.57,.612,snow);
win(1.94,.16,2.12,4.07,0x324755);
glassRun(.94,2.01,1,5.34,11.32);
for(let j=0;j<6;j++)wall(0x26343e,.94,.18,2.96,.18,5.97+j*1.86,.091);
win(4.58,6.36,.78,.93,0xc9cfc3);win(6.14,14,.86,.8,glass);
box(steel,10.38,.2,2.31,.16,11,4.77);box(0xe0e4df,10.38,.31,2.11,.083,11.12,4.52);
for(let j=0;j<4;j++)box(0x81959b,10.38,.372,1.45,.032,12+j*.52,.12)
}else if(x===25&&y===-14){sign("KLATREHALLEN",11.45,.137,17.29,.606,snow)}
}
hf();box(0x7d8588,31.37,-35.1,6.2,2,7.68,1.14,0x505555);
roof(32.4,-11.15,14.8,5.7,.12,6.98,anth);
hs(25,-8.3,39.8,-8.3);glassRun(2,12.63,8,.18,2.95);
hs(39.8,-8.3,39.8,-14);glassRun(.09,5.06,4,.12,3.07);glassDoorAtTower();
function glassDoorAtTower(){win(2.52,.13,2.23,2.95,0x1d333b,true,.14);sign("ORKLAHALLEN",2.84,.142,5.84,.495,snow);box(0xaeb6bd,2.52,.29,1.02,.67,3.97,.84);wall(black,2.2,.641,2.86,.641,4.04,.65)}
set("Garderober");hf();
flat(0xbcbcb7,.153,[36,-8.12],[54,-8.12],[59,1.7],[40,6.2],[36,4]);
flat(0xc1c2b9,.113,[36,8.4],[64,14],[67.3,22.8],[36,18.55]);
path(0x848b90,[[52,-7],[59,3],[65,16],[66,26],[64,42],[66,55],[62,63],[51,72],[54.4,80.3]],4.57,.166);
path(0x848b90,[[37,41.5],[42,44],[59,45],[65,41]],2.4,.133);
for(let [x,y] of [[59,9],[62,28],[63,53],[54,66]]){pole(graphite,x,y,.12,.07,4.2);disc(graphite,x,y,.313,4.33);street(x,y,4.28)}
function blockWing(len,width){
let d=width/2;box(0xb9c9ce,0,len/2,width,len,.1,6.45,0xa6b6be);
for(let s of [-1,1]){let x=s*(d+.19);
face(tin,[0,0,8.05],[x,0,6.56],[x,len,6.56],[0,len,8.05]);box(navy,x,len/2,.08,len,6.43,.16);
for(let y=0;y<len;y+=.42)face(0x607e90,[0,y,8.068],[x,y,6.58],[x,y+.029,6.58],[0,y+.029,8.068]);
face(0xc4d2d5,[-d,s>0?len:0,6.55],[d,s>0?len:0,6.55],[0,s>0?len:0,8.04])}
box(steel,0,len/2,.15,len,8.042,.09)}
hf(30.5,-8.31);blockWing(52.8,11.04);
hs(36.05,44.49,36.05,-8.31);
for(let j=0;j<15;j++)win(1.7+j*3.53,4.34,1.42,1.34,j%4?0x435f70:0x355360,true);
glassRun(2.2,45,29,.19,2.86);exitDoor(33.32,1.97,2.74,0x3583a0);
box(0xb8c6ce,24.64,1.07,45.02,2,.13,2.81);
face(tin,[2.05,0,3.7],[47.25,0,3.7],[47.25,2.34,2.96],[2.05,2.34,2.96]);
for(let j=0;j<55;j++)box(navy,2.33+j*.822,2.11,.046,.07,.18,2.74);
glassRun(6,18,14,.45,2.18,2.07);glassRun(25,16,12,.45,2.18,2.07);
for(let j of [9.5,18,33.6,42.5]){
box(steel,j,2.63,4.09,1.31,2.78,.21,tin);win(j,.15,1.99,2.53,glass,true,2.09)}
hf();box(0xbac9d1,31.1,45.33,11.8,4.23,.1,6.24,tin);
hs(25.2,47.48,37.02,47.48);win(5.7,.8,2.48,1.59,glass);exitDoor(10.4,1.62,2.54,navy);
function bent(x=0,y=0,a=0){let ang=-.478;hf(30.87+x*cos(ang)-y*sin(ang),42.75+x*sin(ang)+y*cos(ang),ang+a)}
bent();blockWing(37,10.78);
for(let s of [-1,1]){bent(s*5.422,s===1?37:0,-s*P/2);
for(let j=0;j<10;j++)win(2.1+j*3.48,4.45,1.52,1.37,glass,true);
if(s===1){glassRun(5.6,25.94,18,.18,2.89);exitDoor(7.52,1.8,2.62,0x217999);box(steel,28.52,1.14,15,2.07,.13,2.96,tin)}
else{for(let i of [4.05,11,20.5,29.64])win(i,.79,2.87,1.64,glass);exitDoor(34.55,1.36,2.53,navy);}}
bent(0,37);exitDoor(-2.11,1.68,2.48,navy);win(1.43,.84,2.5,1.64,glass);
hf();
for(let j=0;j<20;j++){let a=-P*.5+P*j/20,b=a+P/20,x=38.12,y=-5.38;
let p=(t,r,z)=>[x+r*cos(t),y+r*sin(t),z];
face(0x9aaab3,p(a,.14,j*.147),p(a,1.93,j*.147),p(b,1.93,j*.147),p(b,.14,j*.147));
face(steel,p(a,1.93,j*.147+1.02),p(a,1.93,j*.147+1.085),p(b,1.93,j*.147+1.232),p(b,1.93,j*.147+1.167));
pole(steel,x+1.93*cos(a),y+1.93*sin(a),j*.147,.03,1.05,.03,4)}
pole(rail,38.12,-5.38,0,.133,3.92);



assembly30=null;
set("Orklandbadet");bath();
let walk=[[52,75],[60,76],[68,73],[90,63],[111,50],[124,38],[127,31],[125,23],[121,16],[115,10],[98,7],[77,4],[54,2],[24,-3],[10,-5]];
path(0x9da19e,walk,3.28,.127);
path(0x989997,[[54,76],[60,77],[66,82],[72,93],[74,107],[75,118],[76,132],[80,149],[86,163]],5,.119);

for(let [x,y] of [[12,69.4],[19,84.75],[58,74],[76,86],[85,69],[106,58],[117,43],[126,19],[79,110],[5,18]]){assembly30=v(x,y,.09);pole(graphite,x,y,.09,.075,4.68);disc(graphite,x,y,.33,4.81);disc(steel,x,y,.28,4.79);street(x,y,4.74);assembly30=null}

// Området langs Gammelosen
set("Gammelosen");
{
const firstLake=tri.length;
const xy=shore11,points=p=>p.map(a=>xy(...a));
function patch11(col,h,p){fill6(points(p),(a,b,c)=>flat(col,h,a,b,c))}
function curve11(p){
 let a=[p[0]];
 for(let i=1;i<p.length-1;i++){
 const u=p[i-1],v=p[i],w=p[i+1];
 for(let k=0;k<=8;k++){
 let t=k/8;
 a.push(v.map((n,j)=>n+.36*((1-t)**2*(u[j]-n)+t*t*(w[j]-n))))}}
 a.push(p.at(-1));return a}
const shore=curve11([[355,41],[356,99],[358,160],[374,178],[401,202],[430,223],[443,229],[457,242],[482,254],[508,268],[537,286],[570,303],[589,310],[605,308],[624,297],[657,267],[684,250],[726,234],[761,209]]);
const back=curve11([[572,351],[558,349],[540,344],[521,332],[502,326],[480,308],[450,301],[434,297],[417,295],[399,282],[380,278],[369,253],[352,235],[344,207],[344,179],[353,163]]);
patch11(0xead9b5,.051,[...shore.slice(10,shore.length-27),...back]);
const wet=(scale)=>shore.map(([x,y])=>[761-(761-x)*scale,41+(y-41)*scale]);
for(let [i,c] of [0xa4c9c3,0x93bdbe,0x82b2b9,0x74a8b3,0x699faf,0x6097ab,0x5991a8,0x548ca5].entries()){
 let arc=wet(1-[0,.009,.021,.035,.054,.078,.111,.156][i]);
 let corner=xy(761,41);
 for(let j=1;j<arc.length;j++)flat(c,.071+i*.006,corner,xy(...arc[j]),xy(...arc[j-1]))}
const prev=seed;
for(let i=0;i<87;i++){
 let u=375+375*rnd(),v=56+rnd()*203;
 if(v>Math.min(145+(u-360)*.59,201+(761-u)*.33))continue;
 frame(...xy(u,v),-.64);
 rect(i%3?0x508fa5:0x6da4b3,0,0,.56+2.7*rnd(),.047+.053*rnd(),.122)}
frame();
function way11(coords,w=3.3,c=0xb1aea0,z=.156){
 path(c,points(curve11(coords)),w,z)}
way11([[343,44],[344,110],[343,139],[327,175],[301,206],[304,223]],2.6);
way11([[302,222],[337,245],[359,287],[385,308],[440,342],[513,390],[531,401],[546,392],[601,337],[647,294],[677,271],[728,251],[743,231],[761,231]],3.7);
// Hovedsti, Y-kryss og avstikker til Kjelveien
way11([[532,399],[523,416],[495,449],[469,476],[453,497],[446,517],[444,547],[438,565],[411,608],[387,653],[374,687],[372,737]],3.9);
way11([[439,562],[454,545],[479,527],[507,505],[542,483],[590,442],[615,422],[650,383],[679,347]],3.35);
way11([[449,511],[444,493],[450,483],[485,452],[504,435],[516,423]],2.25,0xbfb8a4,.152);
way11([[412,418],[439,401],[470,392],[492,394],[519,413]],2.72,0xa7a499,.17);

way11([[231,443],[268,419],[297,389],[324,363],[363,338],[388,332],[426,339],[475,366]],3.35,0x9e9e95);
way11([[253,538],[317,531],[369,486],[401,452],[426,407],[465,385],[483,371]],2.9,0x939893,.18);
way11([[357,286],[339,321],[330,357]],2.4,0xa5a597);
way11([[302,643],[349,652],[382,641],[410,610]],3,0xafac9f,.187);
for(let [u,v,a,l,w] of [[540,362,.56,10,5],[493,429,-.82,4.3,3.45],[460,464,-.82,9.6,4.7]]){
 frame(...xy(u,v),a-.6435);localBase30();if(u===540){
 box(0x936e50,0,0,l,w,0,.15);
 for(let k=0;k<46;k++)box(k%3?0xc69c71:0xd2ac7b,-l/2+(k+.5)*l/46,0,l/46-.012,w,.15,.06)
 }else{box(0x74503c,0,0,l,w,0,2.65);box(0x3d464a,0,0,l+.35,w+.36,2.65,.21)}}
for(let [u,v] of [[375,287],[435,326],[491,362],[551,371]]){
 frame(...xy(u,v),-.07);localBase30();
 for(let x of [-.75,.75])box(rail,x,0,.12,.56,.045,.44);
 box(wood,0,0,2.1,.53,.48,.089);box(wood,0,.25,2.1,.08,.54,.42)}
frame();
for(let [u,v] of [[413,568],[424,561]]){
 frame(...xy(u,v),-1.21);localBase30();
 box(0x414d49,0,0,3.05,1.76,.01,.58);
 box(0x263d46,0,0,3.12,1.81,.59,.09);
 for(let k of [-1,1])box(steel,k*1.46,0,.055,1.82,.68,.035)}
assembly30=null;frame();
for(let i=0;i<17;i++){
 let t=i/16;
 tree(...xy(542+t*86,431-t*87+3*sin(i*2)),4+rnd()*4,.02,i%4===0)}
for(let i=0;i<13;i++){
 let t=i/12;
 tree(...xy(546+t*60,450-t*32+2*sin(i*2)),4+rnd()*4,.02,i%3===0)}
for(let i=0;i<12;i++){
 let t=i/11;
 tree(...xy(597+t*48,468+t*73),3.3+rnd()*3,.02,i%3===0)}
for(let [x,y] of [[328,205],[363,261],[657,324],[675,313],[631,359],[612,380],[505,540]])tree(...xy(x,y),4+rnd()*3);
// Skjær vann, strand og stier etter samme linjer som sokkelen.
for(let [col,g,...verts] of tri.splice(firstLake)){
 for(let j=1;j<=2;j++){
 const [a,b]=shoreCut[j-1],[u,v]=shoreCut[j];
 const side=p=>(u-a)*(p[2]-b)-(v-b)*(p[0]-a);
 let out=[];
 verts.forEach((p,k)=>{
 let q=verts[(k+1)%verts.length],h=side(p),l=side(q);
 if(h>=0)out.push(p);
 if((h<0)!==(l<0))out.push(p.map((x,t)=>x+(q[t]-x)*h/(h-l)))});
 verts=out}
 for(let j=2;j<verts.length;j++)tri.push([col,g,verts[0],verts[j-1],verts[j]])}

seed=prev;
}


assembly30="hall";
set("Hovedinngang");bath();
for(let i=0;i<7;i++){let x=9+i*1.38;box(0x7d9d50,x,64.5,1.32,1.02,.115,.66)}
for(let j=0;j<3;j++){let x=2.8-j*2.1;rect(snow,x,42,.112,9,.163)}
for(let y of [34,45]){pole(rail,6.85,y,.09,.061,2.45);box(0x3769a2,6.82,y,.06,.56,1.89,.69);nearSide(6.77,y-.28,6.77,y+.28);sign("P",.302,.044,2.073,.35,snow);bath()}
set("Orklandbadet");bath();
for(let i=0;i<14;i++){let x=10.1+i*.84;pole(0x697d45,x,64.17,.07,.49,.59,.39,6)}

set("Hovedinngang");bath();
for(let y of [72.54,78.34]){pole(black,44.53,y,.115,.238,.77);pole(rail,44.53,y,.88,.26,.054)}
for(let j=0;j<4;j++){let x=34.5+j*1.7;pole(graphite,x,81.3,.12,.046,.78);box(wood,x,81.3,1.6,.49,.48,.078)}
set("Parkering");bath();
flat(0x9b9f9e,.05,[-14,-16],[-1,-16],[-1,45],[-18,57]);

path(0xabafa8,[[25,-6],[51,-3],[87,1],[108,4],[116,10]],2.4,.136);
flat(0xb9bdb6,.068,[-9,6],[0,6],[0,15],[8,15],[8,46],[-10,55]);
for(let j=0;j<8;j++){let y=20+j*3.35;line(snow,1,y,6.24,y,.099,.134)}
for(let j=0;j<2;j++){let x=1,y=23+j*15;box(0x477c9e,x+2.58,y+1.8,4.9,2.75,.12,.022);arc(snow,x+2.58,y+1.8,.66,.072,.15,0,T,24)}

set("Aktivitetspark");bath();
let play=[[79,136,1],[81,129,6.6],[84,123,9.3],[89,112,12],[93,103,12.7],[101,96,11.1],[110,89,8],[117,83,6],[122,79,3],[124,78,.23]];
function strip(points,c,z){for(let i=1;i<points.length;i++){let [x,y,w]=points[i-1],[a,b,d]=points[i];flat(c,z,[x-.79*w,y-.604*w],[x+.79*w,y+.604*w],[a+.79*d,b+.604*d],[a-.79*d,b-.604*d])}}
strip(play,0x427ea2,.133);
let sand=[];for(let i=0;i<play.length-1;i++){let [x,y,w]=play[i],[a,b,d]=play[i+1];for(let j=0;j<8;j++){let t=j/8,r=(1-t)*w+t*d,delta=.35*r*sin((i+t)*1.74);sand.push([x+t*(a-x)+delta*.79,y+t*(b-y)+delta*.604,.33*r])}}
strip(sand,0xd2bc94,.14);
let route=[[76,132],[81,121],[88,111],[97,101],[106,92],[118,83],[128,76]];
path(0x808484,route,4.15,.173);
path(0x888c8a,[[73,95],[84,97],[97,98],[106,95],[113,90],[118,83]],3.15,.17);

for(let [x,y] of [[86,101],[88.2,100.9],[87.3,103.15]]){disc(0x303f4c,x,y,.72,.19,20);disc(0x445966,x,y,.52,.196,20)}
for(let [x,y] of [[91,118],[98,111],[105,104],[112,96]]){for(let s of [-1,1]){pole(steel,x+s*1.17,y,.14,.076,1.49);pole(steel,x+s*1.17,y+1.12,.14,.076,1.21)}
box(rail,x,y,2.47,.091,1.54,.12);box(steel,x,y+1.12,2.47,.1,1.21,.1);rect(0x273c48,x,y+.51,1.99,.78,.84)}
for(let x of [84.85,87.1])pole(0xe27a32,x,126,.15,.074,2.14);box(rail,85.98,126,2.28,.09,2.18,.08);
disc(0x9e8d7b,125,84,8.5,.157,34);arc(snow,125,84,4.4,.105,.162,-P*.68,P*.54);
for(let x of [128,130])for(let y of [81,83])arc(snow,x,y,.84,.086,.17,0,T,18);
pole(graphite,122,88,.17,.091,3.81);box(snow,122,87.8,1.84,.088,3.06,1.12);arc(red,122,87.34,.29,.064,3.17,0,T,18);


assembly30=null;
{
const angle=-.36,H0=3.65,R=0xad4136,D=0x403631,L=0xf5f2df,J=0x292e31,B=0x235aa1,Y=0xe7bf2d,C=0xbcb9ac;
let tx=0,ty=0;function loc(x=0,y=0,a=0,z=0){x+=tx;y+=ty;frame(cos(angle)*x-sin(angle)*y,-117+sin(angle)*x+cos(angle)*y,angle+a,H0+z)}
function pane(x,y,z,w,h,n=2,r=1,trim=J,shade=0x456371){
box(trim,x,y,w+.16,.139,z-.08,h+.16);
for(let i=0;i<n;i++)for(let j=0;j<r;j++)windowPane(shade,x-w/2+i*w/n+.023,y+.076,x-w/2+(i+1)*w/n-.023,y+.076,z+j*h/r+.023,h/r-.046);
box(trim,x,y+.057,w+.24,.2,z-.09,.079)}
function house(x,y,w,d,h,k,col,rc,trim,rot=0){
loc(x,y,rot+P/2);box(C,0,0,d,w,0,.32);ridge(col,rc,0,0,d,w,.3,h-.3,k);
for(let i of [-1,1]){
let e=i*(d/2+.3);box(trim,e,0,.105,w+.68,h-.126,.18);
for(let j of [-1,1]){let f=j*(w/2+.357);face(trim,[0,f,h+k+.15],[e,f,h+.04],[e,f,h-.15],[0,f,h+k-.05]);
box(trim,i*d/2,j*w/2,.154,.154,.31,h-.27)}
for(let t=-w/2;t<w/2;t+=.19)box(col,i*d/2,t,.055,.029,.34,h-.38);
for(let t=-d/2;t<d/2;t+=.18)box(col,t,i*w/2,.032,.052,.32,h-.32+k*(1-Math.abs(t)*2/d));
for(let t=-w/2;t<w/2;t+=.62)face(0x454849,[e,t,h+.015],[e,t+.021,h+.015],[0,t+.021,h+k+.135],[0,t,h+k+.135])}
box(rc,0,0,.2,w+.75,h+k+.1,.106)}
function flag(x,y,z,h,kind){
pole(L,x,y,z,.068,h,.037,9);pole(steel,x,y,z+h,.069,.105);
let p=(t,u)=>[x-1.75*t,y+.23*sin(7*t)+1.16*t,z+h-.18-.42*t+.14*sin(5*t)-u*1.39];
if(kind){
 oifMark(([t,u])=>{let i=Math.min(21,Math.floor(22*t)),k=t*22-i,a=p(i/22,u),b=p((i+1)/22,u);return a.map((v,j)=>v+(b[j]-v)*k)},kind===1?0x005697:0xffffff);
 return}
for(let i=0;i<22;i++)for(let j=0;j<16;j++){
let c=(i===7||i===8||j===7||j===8)?0x1b355f:(i>=6&&i<10||j>=6&&j<10)?snow:0xc53339;
face(c,p(i/22,j/16),p((i+1)/22,j/16),p((i+1)/22,(j+1)/16),p(i/22,(j+1)/16))}}
set("J.O. Rømmesmos vei");loc();
{
 const rows=[[-30.7,-43,-37],[-26,-43.9,-37.7],[-21,-45.15,-37.9],[-16,-46.55,-37.6],[-11,-47,-37.004]];
 for(let i=1;i<rows.length;i++){
 const pts=([x,y,z])=>[0,.13,.76,1].map(t=>[x+(i===rows.length-1&&x===-11?.293*t:0),y+(z-y)*t,.122]);
 const p=pts(rows[i-1]),q=pts(rows[i]);
 for(let j=0;j<3;j++)face(j===1?asph:pave,p[j],q[j],q[j+1],p[j+1])}
}
// Tun og innkjøring

assembly30="farm";
rect(0xa3a5a2,-17.8,-8.88,10.56,3.98,.031);rect(0xa3a5a2,3.5,-14.75,33,25,.033);rect(0xa3a5a2,-16.25,-8.3,7,3.8,.036);
rect(0xa3a5a2,7.7,-26.5,18.5,14,.046);
flat(0xa3a5a2,.119,[2,-32],[2,-36],[7,-36],[7,-32]);
flat(0xa3a5a2,.14,[6,-32],[8,-38],[7.8,-39],[6.4,-39.94],[17,-40.25],[15,-39.2],[14,-37],[14,-32]);
for(let y of [-35.6,-32.8,-30])rect(snow,4.77,y,4.97,.075,.14);
for(let y of [-35,-32]){box(B,2.42,y,.06,.31,1.44,.27);box(L,2.46,y,.03,.12,1.49,.1)}

assembly30=null;
for(let x of [-17,5.9,29]){assembly30=v(x,-38.2,.04);pole(rail,x,-38.2,.04,.078,5.5,.052);box(ink,x,-38.57,.28,.92,5.48,.13);street(x,-38.76,5.46);assembly30=null}
box(L,-10,-41.55,.114,.114,.03,1.03);for(let h of [.41,.95])box(L,-10,-43.23,.079,3.45,h,.078);
box(L,-10,-44.93,.09,.09,.4,.62);box(J,-10,-46.58,.14,.14,.06,.94);
for(let y of [-46.46,-44.85])box(Y,-10,y,.095,.32,.81,.17);

frame();
// Gang- og sykkelveien følger gjerdet før svingen inn mot skibrua.
{
const rows=[];
function bend(p,a,b,q,n){
 for(let i=rows.length?1:0;i<=n;i++){
 let t=i/n,u=1-t;
 rows.push(p.map((v,j)=>u*u*u*v+3*u*u*t*a[j]+3*u*t*t*b[j]+t*t*t*q[j]))}}
bend([-58.6,-77.48,.165],[-58.6,-80,.165],[-60.82,-81.6,.165],[-60.9,-84,.165],12);
bend([-60.9,-84,.165],[-60.5,-95,.165],[-60.8,-106,.70],[-59.35,-115,1.59],24);
bend([-59.35,-115,1.59],[-57.35,-127,2.77],[-53.4,-136.55,3.72],[-45.7,-141.84,3.735],32);
bend([-45.7,-141.84,3.735],[-44,-142.9,3.735],[-42.2,-143.45,3.735],[-40.29,-144.6,3.735],9);
let edges=rows.map(([x,y,z],i)=>{
 let a=rows[Math.max(0,i-1)],b=rows[Math.min(rows.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=H(dx,dy);
 return [-2.04,-1.86,1.86,2.04].map(d=>[x-d*dy/l,y+d*dx/l,z])});
for(let i=1;i<rows.length;i++){
 let a=edges[i-1],b=edges[i];
 for(let k=0;k<3;k++)face(k===1?0xa3a49f:0xc9c8bc,a[k],a[k+1],b[k+1],b[k]);
 for(let k of [0,3]){
 let u=a[k],v=b[k];
 function verge([x,y,z]){
 let f=Math.max(0,z-.16)/3.58;
 return k===0?[Math.max(-62.96,x-5*f-.35),y,.02]:[x+Math.min(2.6,.25+f*2.8),y,.02]}
 face(0x8ead64,u,v,verge(v),verge(u))
 }}
}


assembly30="bridge";
set("Skibrua");loc(-28,-40,-.21);
const arch=t=>4.29-.022*t*t;
for(let i=0;i<64;i++){
let t=-6.4+i*.2,b=t+.2,h=arch(t),k=arch(b);
for(let s of [-1,1]){let x=s*1.79;
face(R,[x,t,h-.16],[x,b,k-.16],[x,b,k+.14],[x,t,h+.14]);
box(i%3?0xb64939:0x993730,x,t+.1,.118,.164,h+.1,1.16);
if(s===1&&i%6===0)box(D,0,t,3.58,.125,h-.155,.22)}
face(0x795342,[-1.78,t,h],[1.78,t,h],[1.78,b,k],[-1.78,b,k]);
for(let x of [-1.82,1.82])face(0x842f27,[x,t,h+1.24],[x,b,k+1.24],[x,b,k+1.32],[x,t,h+1.32])}
for(let s of [-1,1]){
for(let i=0;i<19;i++){let x=-1.8+i*.2;box(i%2?R:0x9d3931,x,6.27*s,.193,.16,.01,3.52)}
for(let x of [-1.75,1.75]){box(R,x,3.14*s,.208,.19,.055,4.04);box(R,x,6.18*s,.2,.22,.03,3.61)}
box(0xa43a2d,1.76,4.75*s,.155,3.21,.02,3.54);
for(let i=0;i<17;i++){let t=s*(3.14+i*.187);box(R,1.855,t,.045,.037,.02,arch(t)-.13)}
box(C,0,s*3.17,3.7,.154,.015,.17)}
for(let [y,k] of [[-4.4,0],[-1.49,1],[1.49,1],[4.4,0]])flag(.97,y,arch(y),5.75,k);
set("Terrasse ved skibrua");
{
loc(-32.15,-26.75);
const oak=0xc9a373,beam=0x886544;
for(let i=0;i<6;i++){
 let x=-6.2+i*2.48;
 box(beam,x,0,.16,13.06,-.12,.23);
 for(let y of [-6,-3,0,3,6])pole(0xaba496,x,y,-2.1,.105,2.05,.105,10)}
for(let y of [-6.44,6.44])box(beam,0,y,12.6,.17,-.14,.26);
for(let j=0;j<80;j++)box([0xaf987a,0xb29d81,0xb59d7e][j%3],0,-6.41875+j*.1625,12.6,.155,.112,.06);
function railing(x,y,rot,w){
 loc(-32.15+x,-26.75+y,rot);
 let n=Math.ceil(w/1.76);
 for(let i=0;i<=n;i++)box(beam,-w/2+i*w/n,0,.091,.096,.17,1.035);
 for(let i=0;i<9;i++)box(oak,0,.069,w,.045,.237+i*.106,.063);
 box(0xe3c28b,0,0,w+.1,.175,1.155,.079)}
railing(-6.22,0,P/2,12.92);railing(-1.36,-6.42,0,9.78);railing(-.65,6.42,0,11.21);
loc(-32.15,-26.75);
for(let i=0;i<4;i++)box(0x987c57,-6.26,-3.3,.075,6.4,-.18-i*.145,.132);
for(let [x,y] of [[-3,-4],[.9,-.85],[-2.95,3.4],[1.16,4.22]]){
 for(let t of [-.7,.7]){
 box(beam,x+t,y,.105,1.64,.38,.097);
 box(beam,x+t,y,.11,.57,.18,.68);
 for(let k of [-1,1])box(beam,x+t,y+k*.71,.092,.12,.18,.31)}
 for(let k of [-1,1])box(oak,x,y+k*.71,1.95,.3,.5,.067);
 for(let j=-2;j<=2;j++)box(oak,x,y+j*.145,1.99,.137,.855,.06)}

assembly30=null;
loc();path(0xa3a5a2,[[-24,-38.3],[-24.33,-35],[-24.38,-20],[-24,-10],[-23,-7],[-19,-7],[-14,-7]],2.8,.076);
}

assembly30="farm";
set("Nedre Rømme");loc();
// De to røde fløyene rundt gårdsplassen.
house(-10.28,-32.19,25.24,8.54,3.94,2.43,0x984337,0x666863,L);
house(-17.75,-17.49,15.7,10.1,3.42,1.71,0x9c362a,0x666863,L,P/2);
loc(-10.28,-27.85);

for(let a of [-10,11.51])box(L,a,.056,.144,.133,.12,3.77);
loc(-10.28,-36.53,P);
for(let a of [-8,0,8])for(let d of [-.76,.76])pane(a+d,0,1.03,.86,1.74,2,4,L);
for(let a of [-10.7,-3.9,3.9,10.7])pole(steel,a,.13,.16,.052,3.77);
// Portene mot gressbakken og terrassen
{
 function port(x,w){
 box(L,x,.046,w+.22,.15,.073,2.82);
 box(0x424b50,x,.131,w,.05,.08,2.71);
 for(let i=0;i<9;i++)box(0x555f65,x,.163,w-.04,.035,.104+i*.296,.287);
 box(ink,x,.163,.49,.24,2.954,.09);box(L,x,.221,.41,.20,2.927,.06)}
 function sideDoor(x){
 box(L,x,.066,.96,.15,.082,2.81);box(0x505d62,x,.16,.76,.06,.082,2.14);
 box(0x394751,x,.16,.76,.06,2.31,.48);box(steel,x-.24,.217,.19,.061,1.09,.043)}
 loc(-17.75,-9.57);port(.45,2.74);sideDoor(-1.43);box(L,.45,.07,1.47,.09,3.1,.39);
 loc(-22.86,-17.49,P/2);
 for(let x of [-4.44,.07,4.58])port(x,3.09);
 sideDoor(-6.58);
 for(let x of [-2.18,2.33])box(L,x,.09,.24,.13,1.77,.32);
 rect(0xb7b5aa,0,.82,14.7,1.74,.097);
}
house(-17.75,-26.64,3.36,6.46,3.19,1.73,0x923830,0x666863,L,P/2);
loc(-14.45,-26.64,-P/2);
box(L,0,.037,1.38,.11,.08,2.44);box(0x5b6563,0,.11,1.22,.07,.08,2.34);
box(steel,-.41,.175,.19,.1,1.18,.045);
box(L,0,.14,.38,.21,2.66,.17);
loc(-12.64,-17.49,-P/2);
rect(0xcccac1,.36,.65,15.85,1.4,.086);
for(let a of [-1.7,3.65])for(let d of [-.76,.76])pane(a+d,0,1.02,1.04,1.46,2,3,L,0x485454);
for(let a of [-4.29,.95,6.66])box(L,a,.056,.144,.133,.12,3.28);
for(let k of [-7.48,7.48])pole(ink,k,.09,.11,.052,3.24);
loc(-10.28,-27.85);
rect(0xcccac1,4,.72,16.8,1.46,.086);
loc(-10.28,-27.85);box(L,-2.3,.012,1.31,.12,.11,2.52);box(0x80832f,-2.3,.09,1.14,.063,.11,2.42);
box(steel,-1.88,.13,.16,.08,1.15,.057);
box(L,-2.3,.16,.46,.3,2.89,.12);
for(let a of [5.38,7.13])pane(a,.01,1.02,1.05,1.51,2,3,L,0x435355);
box(L,1.61,.043,3.57,.17,.09,2.97);
box(0x545e61,1.61,.146,3.26,.077,.09,2.83);
for(let i=0;i<15;i++)box(0x818886,1.61,.205,3.21,.031,.1+i*.187,.17);
box(ink,1.61,.25,.37,.07,.81,.058);

tx=2.55;ty=2.97;
// Våningshus med tverrgavl inn mot tunet
{
 const white=0xeeeae0,slate=0x73736b,trim=0x999e98,glass=0x46555e;
 house(17.9,-26.6,16.6,7.4,6.31,2.94,white,slate,L,P/2);
 function sash(x,z,w=1.14,h=1.49,y=.05){
 pane(x,y,z,w,h,4,4,trim,glass);
 box(trim,x,y+.14,.064,.06,z,h);
 box(trim,x,y+.1,w+.27,.19,z+h+.085,.08)}
 loc(21.65,-26.6,-P/2);
 for(let a of [-6.4,-4.22,-1.1,1.1,4.22,6.4])for(let z of [1.23,4.25])sash(a,z,1.12,1.48);
 // Lavt tilbygg med saltak og høytsittende sprossevindu mot øst.
 house(18.12,-16.08,4.54,4.36,3.05,2.19,white,slate,L,P/2);
 loc(20.35,-16.08,-P/2);pane(-.91,.06,2.1,1.15,.62,4,2,trim,glass);
 box(trim,-.91,.147,1.4,.19,2.78,.065);
 loc(15.89,-16.08,P/2);
 box(L,.53,.06,1.35,.16,.05,2.47);
 box(0x926848,.53,.16,1.14,.082,.09,2.31);
 box(steel,.92,.22,.17,.04,1.1,.053);
 rect(C,.53,.71,1.82,1.37,.18);
 loc(17.9,-34.95,P);sash(0,6.61,1.32,1.17);
 loc(14.15,-26.6,P/2);
 for(let a of [-6.69,-4.64,4.68,6.76]){
 sash(a,4.12);if(a!==-4.64)sash(a,1.17)}
 for(let x of [-8.14,8.14])pole(0x71746d,x,.15,.25,.066,6);
 const cx=.1,g=3.04,f=2.04;
 box(C,cx,f/2,2*g,f,0,.401);
 box(white,cx,f/2,2*g,f,.4,5.91);
 face(white,[cx-g,f,6.31],[cx+g,f,6.31],[cx,f,9.25]);
 for(let i=-15;i<=15;i++)box(0xdad8cd,cx+i*.2,f+.012,.029,.035,.4,5.9+2.94*(1-Math.abs(i*.2)/g));
 for(let k of [-1,1]){
 let x=cx+k*(g+.26);
 face(slate,[x,.26,6.33],[x,f+.36,6.33],[cx,f+.36,9.4],[cx,-3.75,9.4]);
 face(L,[x,f+.37,6.33],[x,f+.37,6.11],[cx,f+.37,9.18],[cx,f+.37,9.4]);
 box(L,cx+k*g,f,.14,.14,.41,5.9);
 sash(cx+2*k,1.23,.78,1.48,f+.09)}
 sash(cx,4.09,1.18,1.53,f+.09);sash(cx,6.75,1.17,1.12,f+.09);
 box(trim,cx,f+.12,1.97,.24,.48,2.98);
 box(trim,cx,f+.19,2.29,.45,3.44,.13);
 box(L,cx,f+.26,1.48,.06,2.76,.28);
 for(let j of [-1,0,1])box(glass,cx+j*.46,f+.30,.15,.03,2.82,.16);
 for(let k of [-1,1]){
 let x=cx+k*.372;box(L,x,f+.26,.72,.07,.51,2.23);
 for(let j=0;j<4;j++)box(0xbabbb3,x,f+.306,.51,.032,.62+j*.54,.389);
 box(D,cx+k*.084,f+.35,.044,.07,1.45,.19)}
 box(C,cx,2.94,2.45,1.73,.05,.47);
 for(let j=0;j<3;j++)box(C,cx,3.97+j*.32,2.4,.34,.035,.36-.12*j);
 for(let y of [2.15,3.75])face(C,[cx-1.2,y,.04],[cx-1.2,y,.53],[cx-6.45,y,.07]);
 face(0x537140,[cx-6.45,2.15,.07],[cx-6.45,3.75,.07],[cx-1.2,3.75,.53],[cx-1.2,2.15,.53]);
 loc(17.9,-26.6);for(let y of [-3.17,3.17]){box(0x7b6256,0,y,.66,.73,8.9,1.38);box(D,0,y,.79,.87,10.24,.162)}
}

assembly30=null;

tx=0;ty=0;loc();for(let [x,y,h] of [[22,-37,3.38],[25,-34,3.6],[19,-37.2,2.7],[28,-35,4.7],[41,5,8.74],[-35,-46,4.2],[-39,-34,4.7]])tree(x,y,h,.01);


assembly30="farm";
tx=6;ty=3.4;set("Flerbrukshuset");house(0,0,32,11.8,4.44,2.72,0x332c27,0x444440,J);
loc();pole(steel,13.86,0,7,.31,.43,.45);pole(0x999b99,13.86,0,7.43,.45,.54,.27);
for(let s of [-1,1]){
loc(0,s*5.94,s===1?0:P);
for(let x=-15.87;x<16;x+=.155)wall(Math.round(x*10)%3?0x423832:0x53463d,x,.025,x+.039,.025,.32,4.11);
if(s>0){
pane(-10,.04,.09,9.37,2.69,10);pane(-3.63,.04,.09,2,2.68);pane(1.55,.04,.08,5.35,2.75,4);pane(10.8,.04,1.1,8.03,1.31,9);
for(let [x,z,h,c] of [[-12.42,.06,2.75,Y],[-9.58,.06,2.75,B],[9.29,1.08,1.35,B],[13.02,1.08,1.35,Y]])box(c,x,.166,1.04,.075,z,h);
sign("ORKANGER",1.46,.18,3.61,.4,L);sign("IDRETTSFORENING",1.46,.18,3.09,.395,L);
for(let x of [-1.78,4.73])emblem(x,.16,3.53,.57);
}else{
 // Fasaden mot tunet, sett fra innkjøringen
 const dark=0x252827,wind=0x354b53;
 for(let [x,w] of [[-10.77,1.31],[-9.36,1.31],[-7.83,1.48],[-2.14,1.03],[4.57,1.01],[9.34,1.22],[10.64,1.22]]){
 pane(x,.074,.16,w,2.65,1,1,dark,wind);
 box(0x50616a,x,.159,w-.058,.019,.22,.41)}
 pane(1.02,.077,1.15,2.68,1.03,2,1,dark,wind);
 box(steel,-8.33,.21,.049,.08,.96,.66);
 for(let x of [-6.41,7.14])box(L,x,.153,.093,.17,1.98,.21);
 box(L,-8.95,.139,3.46,.115,2.94,.63);
 box(0xc32d35,-10.33,.21,.36,.037,3.19,.12);
 box(0xc32d35,-10.33,.21,.12,.037,3.07,.36);
 sign("RØDE KORS",-8.88,.211,3.126,.265,ink);
 emblem(-7.53,.20,3.26,.215);
for(let x of [-12.7,.99,3.64]){
 box(B,x,.137,.49,.055,.71,.36);
 box(L,x,.175,.14,.025,.83,.14)}
 for(let x of [-14.8,-4,12.85])pole(dark,x,.12,.1,.063,4.3);
 for(let x of [-15,-11.83,-6.7,-3.71,-.51,2.72,5.95,8.66])rect(snow,x,2.69,.081,5.05,.079);
 for(let x of [-11.58,-6.95]){box(C,x,.58,.48,.48,.05,.46);tree(x,.58,1.4,.51)}
}}


// Veranda og garderobeinngang mot friidrettsbanen
loc(0,0,0,-3.65);
{
 const grey=0xd3cbb9,metal=0x353a3b,cap=0xbcb9ae,oak=0x88715b;
 // Inngang trukket inn under tredekket. Lokale mål fra fasaden mot banen.
 box(0x696761,0,6.02,9.3,.28,.01,3.32);
 box(0x686862,0,8.18,9.25,4.26,3.12,.18);
 box(grey,0,8.15,22,4.42,3.29,.375);
 box(grey,0,10.29,9.25,.15,3.12,.26);
 box(0x75746e,0,8.22,9.3,4.49,.015,.101);
 for(let k of [-1,1]){
  box(k<0?0x958f83:0x827e76,k*4.58,8.1,.32,3.97,.01,3.28);
  box(grey,k*7.71,10.18,6.58,.36,.01,3.31);
  box(L,k*5.06,10.38,.73,.035,2.19,.82);
  emblem(k*5.06,10.402,2.60,.322);
  for(let u of [5.82,8.1,10.38])box(cap,k*u,10.366,.015,.009,.08,3.47);
  box(cap,k*7.71,10.366,6.57,.012,2.01,.015);
  for(let x of [1.7,3.44])for(let y of [7.14,9.46]){
   box(J,k*x,y,.34,.24,3.095,.023);
   rect(0xffedc5,k*x,y,.25,.16,3.092)
  }
  const a=[k*11,10,3.65],b=[k*11,18,.01],c=[k*4.6,18,.01],d=[k*4.6,12.04,.055];
  if(k<0)b.splice(0,3,-11.30,17.33,-.495);
  const m=a.map((v,j)=>v+(b[j]-v)*2.04/(b[1]-10));
  if(k>0){face(0x94ae79,a,m,d);mulch33(m,b,d);mulch33(b,c,d)}
 }
 // Sort aluminiumsramme med overlys og glassfelt til høyre
 box(0x10161b,1.96,6.22,4.72,.16,.117,2.744);
 for(let j=0;j<4;j++){
  const a=-.34+j*1.15;
  windowPane([0x273537,0x203039,0x263942,0x2d4148][j],a+.03,6.308,a+1.12,6.308,.213,2.352);
  windowPane(0x3c5058,a+.03,6.308,a+1.12,6.308,2.42,2.786);
  box(J,a+.57,6.33,1.12,.034,.24,.105)
 }
 for(let x of [.52,3.43]){
  box(steel,x,6.421,.031,.032,.97,.48);
  for(let h of [.98,1.435])box(steel,x,6.37,.032,.113,h,.029)
 }
 box(0xb3b4ab,1.96,6.41,4.74,.39,.115,.023);
 for(let i=0;i<30;i++)box([0xb59a7e,0xbfa488,0xb79a7f,0xb1977f,0xbda184][i%5],0,5.925+i*.15,22,.143,3.665,.063);
 box(oak,0,10.365,22,.085,3.625,.103);
 for(let i=-6;i<=6;i++)box(metal,i*1.81,10.415,.052,.05,3.47,1.29);
 for(let i=-90;i<=90;i++)box(metal,i*1.81/15,10.414,.014,.016,3.808,.788);
 for(let z of [3.8,4.59,4.741])box(metal,0,10.415,21.76,.055,z,.033);
 // Trapper på begge sider, med rekkverk og håndløper
 const rise=(3.728-.116)/21,step=6.3/21;
 for(let i=0;i<21;i++){
  let x=-4.6-i*step,h=.116+(i+1)*rise;
  box(0xb9b7ae,x-step/2,11.22,step,1.65,.01,h-.01,0xdcd9ce);
  box(0x999991,x-.012,11.22,.024,1.65,h-.003,.006);
  for(let y of [10.45,12.02])if(i%5===0)box(metal,x-.15,y,.043,.043,h,.98);
  for(let j=0;j<2;j++)box(metal,x-.075-j*.15,12.02,.016,.019,h,.92+j*.086)
 }
 for(let y of [10.45,12.02])for(let h of [.99,.93]){
  let a=.116+rise*.5+h;
  face(metal,[-4.6,y,a],[-10.9,y,a+21*rise],[-10.9,y,a+21*rise+.055],[-4.6,y,a+.055]);
  face(metal,[-4.6,y-.023,a],[-10.9,y-.023,a+21*rise],[-10.9,y+.023,a+21*rise],[-4.6,y+.023,a])
 }
 box(0xbcb9ae,-11.46,11.18,1.12,1.76,.013,3.708);
 for(let i=0;i<21;i++){
  let x=4.6+i*step,h=.116+(i+1)*rise;
  box(0xb9b7ae,x+step/2,11.22,step,1.65,.01,h-.01,0xdcd9ce);
  box(0x999991,x+.012,11.22,.024,1.65,h-.003,.006);
  for(let y of [10.45,12.02])if(i%5===0)box(metal,x+.15,y,.043,.043,h,.98);
  for(let j=0;j<2;j++)box(metal,x+.075+j*.15,12.02,.016,.019,h,.92+j*.086)
 }
 for(let y of [10.45,12.02])for(let h of [.99,.93]){
  let a=.116+rise*.5+h;
  face(metal,[4.6,y,a],[10.9,y,a+21*rise],[10.9,y,a+21*rise+.055],[4.6,y,a+.055]);
  face(metal,[4.6,y-.023,a],[10.9,y-.023,a+21*rise],[10.9,y+.023,a+21*rise],[4.6,y+.023,a])
 }
 box(0xbcb9ae,11.46,11.18,1.12,1.76,.013,3.708);
 for(let k of [-1,1]){
  for(let i=0;i<3;i++)box(oak,k*(11.16+i*.32),8.08,.32,4.53,3.60,.103-i*.024,0xbaa188);
  let x=k*7.35;
  box(timber,x,7.84,2.04,.65,4.48,.086);
  for(let j of [-1,1]){box(timber,x,7.84+j*.65,2,.27,4.14,.084);box(J,x+j*.71,7.84,.078,.9,3.725,.77)}
 }
 rect(0x666a69,0,14.02,9.2,8.06,.116);
 for(let k of [-1,1])box(cap,k*4.57,15.07,.15,5.95,.10,.16);

assembly30=null;
}
tx=0;ty=0;loc();for(let j=0;j<5;j++){assembly30=v(-31+j*3.12,8.5,.02);flag(-31+j*3.12,8.5,.02,8.37,[0,1,2,1,0][j]);assembly30=null}
frame();
{
 const arc=(i,r)=>[r*cos(P*i/56),-straight-r*sin(P*i/56)],pave=0x666a69;
 for(let i=18;i<45;i++){
  flat(pave,.119,arc(i,43.72),arc(i+1,43.72),arc(i+1,46.62),arc(i,46.62));
  if(i<18||i>=22)line(0xc3c2b7,...arc(i,46.62),...arc(i+1,46.62),.105,.129);
  if(i>=18&&i<22){
   flat(pave,.12,arc(i,43.22),arc(i+1,43.22),arc(i+1,43.8),arc(i,43.8));
   }
 }
 flat(pave,.119,arc(45,43.72),[-47,-72.2],[-47,-75.2],arc(45,46.62));
 flat(pave,.119,arc(18,43.72),arc(18,46.62),arc(17,44.9),arc(17,43.72));
 for(let i of [25,30,35,40]){let p=arc(i,46.32);pole(0x555b5c,...p,.12,.084,.78);pole(0xeee5cd,...p,.90,.079,.125);fixtures.push([...v(...p,.962),-1,0,0])}
}


assembly30="farm";
loc(-10,3.4);for(let j=0;j<34;j++){let x=-j*.31,z=3.85-j*.11;box(0x69635a,x,0,.322,3.1,0,z);pole(rail,x,1.51,z,.032,1.03);box(steel,x,1.51,.34,.077,z+1,.082)}

assembly30=null;
}

function dugout(s,x,y){
 const dark=0x543321,oak=0x956040,cedar=0x80492f;
 box(0xada99d,x,y,2.04,7.56,-.35,.545);
 box(dark,x+s*.84,y,.09,7.32,.19,1.88);
 for(let j=0;j<12;j++){
 const c=[cedar,0x74422b,0x8a5536][j%3],z=.208+j*.151;
 box(c,x+s*.84,y,.118,7.32,z,.144);
 for(let k of [-1,1])box(c,x,y+k*3.62,1.68,.093,z,.144)}
 for(let k of [-1,1])for(let v of [-.84,.84])box(dark,x+v,y+k*3.62,.134,.137,.19,1.86);
 for(let k of [-1,0,1])box(oak,x+s*(.19+k*.177),y,.17,7.12,.59,.076);
 for(let k=0;k<3;k++)box(oak,x+s*.49,y,.08,7.12,.685+k*.17,.155);
 for(let j of [-3.3,-1.1,1.1,3.3])box(dark,x+s*.26,y+j,.41,.095,.18,.415);
 box(dark,x,y,2.03,7.58,2.017,.141,0x6f412a);
 for(let k=-5;k<=5;k++)box(k%2?0x75452d:0x805038,x+k*.182,y,.174,7.55,2.158,.032)}

// WGS84. Fra nordøstre linjekryss på Slitebanen til sørvestre hjørne av dekket
// 63.305454, 9.844445 → 63.305394, 9.844514. Lokalt avvik (+6.781, +3.274) m.

assembly30="club";
set("Klubbhuset ved løpebanen",-52.29933,-64.17552);
{
let w=9,d=21.6,h=3.25,trim=0xede9dc;
box(0x938e84,-.75,0,7.5,d,-.2,.30);box(0x944037,-.75,0,7.5,d,.09,3.13);
for(let k of [-1,1])box(0x944037,3.75,k*6.9,1.5,7.8,.09,3.13);
box(0xb6aa93,3.81,0,1.67,6,.06,.142);
box(trim,3.75,0,1.5,6,3.16,.07);
ridge(0x944037,0x424243,0,0,w,d,3.22,.12,2.04);
for(let k of [-1,1]){
for(let j=0;j<23;j++){
 let z=.26+j*.133;
 if(k<0)box(0x773832,-4.51,0,.022,d,z,.019);
 box(0x773832,4.51,k*6.9,.022,7.8,z,.019);
 box(0x773832,3.01,k*1.5,.022,3,z,.019)}
box(trim,k*4.7,0,.16,d+.72,3.2,.16);
for(let q of [-1,1]){
let y=q*11.17;box(trim,k*4.49,q*10.77,.155,.154,.12,3.2);
face(trim,[0,y,5.53],[k*4.81,y,3.37],[k*4.81,y,3.19],[0,y,5.35])}
for(let j=0;j<16;j++){
let x=k*(4.79-j*.3),z=3.377+j*.136;
face(0x555452,[x,-11.15,z],[x,11.15,z],[x-k*.028,11.15,z+.014],[x-k*.028,-11.15,z+.014])}}
pole(ink,1.48,1.45,4.61,.152,.93);pole(black,1.48,1.45,5.52,.22,.086);
function casement(x,z,w,h,n=2){
box(trim,x,.071,w+.18,.126,z-.075,h+.16);
for(let i=0;i<n;i++)for(let j=0;j<2;j++)windowPane(0x455c60,x-w/2+i*w/n+.037,.15,x-w/2+(i+1)*w/n-.037,.15,z+j*h/2+.035,h*.5-.035);
box(trim,x,.142,w+.24,.27,z-.112,.079)}
function door(x){box(trim,x,.124,1.11,.15,.13,2.27);for(let i=-1;i<=1;i++)for(let j=0;j<3;j++)windowPane(0x425561,x+i*.214-.093,.217,x+i*.214+.093,.217,1.04+j*.33,.301);box(ink,x-.4,.235,.12,.055,1.01,.04)}
// Vestfasade mot slitebanen
frame(-56.79933,-64.17552,P/2);
door(-8.28);
casement(-6.8,1.45,.46,1.4,1);
casement(-5.79,1.45,1.39,1.4,1);
box(trim,-6.09,.23,2.16,.5,1.28,.115);
for(let x of [-7.28,-4.84]){
 box(trim,x,.11,.33,.1,1.33,1.64);
 for(let i=0;i<5;i++)sign('KIOSK'[i],x,.17,2.63-i*.28,.176,0x414a52)}
casement(-3.35,1.38,.48,1.49,1);casement(-1.52,1.38,2.87,1.49);
casement(4.31,1.38,3.34,1.49);
casement(9.57,2.09,.64,.72,1);
box(ink,0,.43,22.18,.18,3.09,.14);
for(let x of [-10.67,10.67])pole(ink,x,.155,.22,.056,2.91);
frame(-52.29933,-53.37552);
casement(-3.61,1.05,.63,1.76,1);
box(trim,-.79,.084,1.06,.17,.21,2.64);box(ink,-1.19,.198,.14,.062,1.23,.042);
casement(1.18,1.32,2.45,1.47);casement(2.95,1.32,.59,1.47,1);
for(let j=0;j<11;j++){
 let w=8.9-j*.789;box(0x773832,0,.014,w,.025,3.29+j*.182,.017)}
for(let i=0;i<5;i++)box(0x999589,-1.89+i*.171,.31,.023,.58,3.79,.023);
box(steel,-1.6,.33,1.27,.04,3.79,.04);

frame(-52.29933,-74.97552,P);door(.69);for(let x of [-1.31,2.06])casement(x,1.62,.53,.72,1);
casement(-3.69,.96,.69,1.49,1);box(trim,3.45,.05,.77,.094,1.51,.84);emblem(3.45,.104,1.93,.35);
box(ink,0,.21,.34,.39,3.94,.115);
frame(-47.79933,-64.17552,-P/2);
rect(0xa3a49f,0,1.72,21.6,3.48,.143);rect(pave,0,.36,6.13,.79,.195);
door(-6.1);casement(6.29,1.15,4.1,1.57,3);
box(steel,6.27,.22,3.98,.087,.88,.061);
for(let x of [4.52,8.02])box(steel,x,.139,.046,.2,.72,.18);
for(let x of [-3,3])box(trim,x,.033,.112,.112,.17,3.05);
frame(-49.29933,-64.17552,-P/2);
casement(.28,1.20,3.86,1.59,2);
box(timber,.28,.42,4.22,.87,1.003,.104);
for(let x of [-1.37,1.93]){
 box(ink,x,.39,.066,.76,.945,.063);
 face(ink,[x,0,.39],[x,0,.5],[x,.66,.98],[x,.78,.98])}
box(ink,-2.35,.14,.27,.25,2.61,.12);box(trim,-2.35,.14,.23,.22,2.54,.07);

// Veranda med åpninger mot gangveien og banen
frame();
{
 const deck=(x,u,y,v)=>{
 const n=Math.ceil((v-y)/.162);
 box(0x886544,(x+u)/2,(y+v)/2,u-x,v-y,.012,.156);
 for(let i=0;i<n;i++)box([0xaf987a,0xb29d81,0xb59d7e][i%3],(x+u)/2,y+(i+.5)*(v-y)/n,u-x,(v-y)/n-.007,.168,.065)};
 deck(-60.31933,-56.79933,-77.47552,-50.72552);
 deck(-56.79933,-52.27933,-77.47552,-74.97552);
 deck(-56.79933,-52.27933,-53.37552,-50.72552);
 function rail19(x,y,u,v){
 frame((x+u)/2,(y+v)/2,atan2(v-y,u-x));
 const w=H(u-x,v-y),n=Math.ceil(w/1.7);
 for(let j=0;j<=n;j++)box(0x886544,w*j/n-w/2,0,.095,.095,.231,1.01);
 for(let j=0;j<8;j++)box(0x957e66,0,.056,w,.051,.301+j*.121,.066);
 box(0xa99479,0,0,w+.09,.173,1.235,.08)}
 rail19(-60.25,-77.38,-60.25,-72.1);
 rail19(-60.25,-68.1,-60.25,-50.81);
 rail19(-60.25,-50.81,-56.9,-50.81);
 frame(-60.25,-70.1,P/2);
 for(let i=0;i<3;i++)box(0x967b5e,0,.15+i*.3,4.06,.31,.017,.173-i*.052);
 for(let x of [-3.42,5.62]){
 box(trim,x,.117,2.69,.056,.296,.98);
 for(let j of [-1,1]){
 sign('AMFI',x+j*.66-.13,.16,.641,.262,0x445362);
 for(let k=0;k<9;k++)box(0xe4ae50,x+j*.66+.42-.01*(k-4)**2,.16,.12,.02,.51+k*.061,.062)}}
 
 for(let y of [-77.38,-50.81])rail19(-56.9,y,-52.38,y);
 rail19(-52.38,-77.38,-52.38,-75.04);
 frame();rect(0xc8ac81,-58.58933,-50.53552,3.31,.38,.115);
}

assembly30=null;
frame();
path(0xa3a49f,[[-52,-49.1],[-49.6,-49.1],[-47.75,-49.65],[-46.3,-51.2],[-45.85,-53.4]],3.22,.161);
path(0xa3a49f,[[-59,-80.45],[-53,-80.45],[-50.5,-80.1],[-48.45,-79.1],[-46.87,-77.6],[-46.08,-75.95],[-45.76,-74.2],[-45.76,-54],[-46.9,-48],[-46.4,-39],[-49,-7],[-49,6],[-47,16],[-48,39],[-53,52]],3.56,.151);
flat(0xbcb9ae,.135,[-60,-82],[-56.6,-88.2],[-51.2,-88.55],[-48,-83.6],[-48,-77],[-60,-76]);
}
// Dommerbu med inngang i vest og vindusbånd mot sør

assembly30="hut";
set("Dommerbua",-49,-88.55,-.14);
{
 const white=0xf8f5ec,red=0xa34537;
 rect(0x959690,0,0,5.1,5.4,.086);
 box(0x63615c,0,0,4.31,4.77,-.12,.37);
 box(red,0,0,4.4,4.84,.25,2.38);
 for(let k of [-1,1]){
 face(red,[-2.2,k*2.42,2.62],[2.2,k*2.42,2.62],[2.2,k*2.42,2.66],[-2.2,k*2.42,3.3]);
 face(white,[-2.52,k*2.66,3.21],[2.52,k*2.66,2.48],[2.52,k*2.66,2.64],[-2.52,k*2.66,3.37]);
 wall(white,k*2.52,-2.66,k*2.52,2.66,2.845-k*.365,.16);
 for(let j=0;j<16;j++)wall(0x983a2a,-2.2,k*2.425,2.2,k*2.425,.36+j*.14,.009)}
 wall(red,-2.2,-2.42,-2.2,2.42,2.625,.67);
 box(0x91291e,-2.26,0,.26,5.15,2.61,.56);
 face(0x484746,[-2.52,-2.66,3.37],[2.52,-2.66,2.64],[2.52,2.66,2.64],[-2.52,2.66,3.37]);
 pane(0,2.5,1.19,4.01,.89,4,1,white,0x58616b);
 const a=-.14;
 frame(-49-2.2*cos(a),-88.55-2.2*sin(a),P/2+a);
 box(white,0,.072,.81,.15,.245,2.04);
 pane(0,.197,1.29,.336,.682,2,3,white,0x334449);
 box(ink,.303,.19,.135,.08,1.126,.047);
 box(ink,.95,.151,1.18,.14,2.32,.24);sign('DOMMER',.95,.24,2.377,.119,white);
 box(white,-.14,.415,.45,.09,2.662,.466);emblem(-.14,.478,2.899,.207);
 box(0x86644a,-.78,.79,5.72,1.61,.09,.163);
 for(let i=0;i<28;i++)box(0x74523d,-3.55+i*.117,1.55,.109,.083,.24,.946);
 for(let j=0;j<7;j++)box(white,.846,1.55,2.31,.081,.281+j*.135,.087);
 for(let x of [-.297,.84,1.979])box(white,x,1.493,.074,.081,.24,.965);
 box(white,1.63,1.624,.609,.054,.54,.644);emblem(1.63,1.66,.863,.245);
 box(0x805f46,-1.955,1.55,3.29,.142,1.16,.074);
 box(white,.856,1.55,2.33,.144,1.16,.074);
}

assembly30=null;

// Østskråningen stiger fra x=46 til x=57.

assembly30="oval";
set("Betongtrinn øst");
{
 const tones=[0x928e7e,0x898777,0x8b8a7b,0x9c9989,0x858578,0x999887];
 for(let j=0;j<4;j++){
 let x=46.28+j*.86;
 for(let k=0;k<44;k++){
 let y=-37.4+k*1.68+(j%2)*.36;
 let height=.48+.31*j;
 let color=tones[(k*7+j*4+Math.floor(k/4))%6];
 box(0x686858,x+.406,y,.839,1.655,-.03,height+.011,color);
 box(color,x+.405,y,.867,1.658,height-.03,.03);
 if((k+j)%3===0)box(0x707055,x-.03,y+.32,.027,.71,height-.13,.069);
 if((k*3+j)%7===0)rect(0x7a7a62,x+.21,y-.38,.28,.52,height+.004)
 }
 }
}

assembly30=null;

const controls=[[-600.0, -320.0, 0.0, 0.0, -1.5], [-600.0, 200.0, 0.0, 0.0, -1.5], [150.0, -320.0, -37.10069, -3.92887, 0.55], [150.0, 200.0, 0.0, 1.0, 0.55], [-43.8, -72.0, 0.0, 0.0, -0.175], [-43.8, -50.0, 0.0, 0.0, -0.175], [-43.8, 0.0, 0.0, 0.0, -0.175], [-43.8, 50.0, 0.0, 0.0, -0.175], [-43.8, 72.0, 0.0, 0.0, -0.175], [-20.0, -72.0, 0.0, 0.0, -0.175], [-20.0, -50.0, 0.0, 0.0, -0.175], [-20.0, 0.0, 0.0, 0.0, -0.175], [-20.0, 50.0, 0.0, 0.0, -0.175], [-20.0, 72.0, 0.0, 0.0, -0.175], [0.0, -72.0, 0.0, 0.0, -0.175], [0.0, -50.0, 0.0, 0.0, -0.175], [0.0, 0.0, 0.0, 0.0, -0.175], [0.0, 50.0, 0.0, 0.0, -0.175], [0.0, 72.0, 0.0, 0.0, -0.175], [20.0, -72.0, 0.0, 0.0, -0.175], [20.0, -50.0, 0.0, 0.0, -0.175], [20.0, 0.0, 0.0, 0.0, -0.175], [20.0, 50.0, 0.0, 0.0, -0.175], [20.0, 72.0, 0.0, 0.0, -0.175], [45.0, -72.0, 0.0, 0.0, -0.175], [45.0, -50.0, 0.0, 0.0, -0.175], [45.0, 0.0, 0.0, 0.0, -0.175], [45.0, 50.0, 0.0, 0.0, -0.175], [45.0, 72.0, 0.0, 0.0, -0.175], [-18.0, -91.0, 0.0, 0.0, -0.175], [-18.0, 91.0, 0.0, 0.0, -0.175], [0.0, -91.0, 0.0, 0.0, -0.175], [0.0, 91.0, 0.0, 0.0, -0.175], [18.0, -91.0, 0.0, 0.0, -0.175], [18.0, 91.0, 0.0, 0.0, -0.175], [-133.0, -56.0, -2.5, 1.2, -0.575], [-133.0, -3.0, -2.5, 1.2, -0.575], [-133.0, 50.0, -2.5, 1.2, -0.575], [-100.0, -56.0, -2.5, 1.2, -0.575], [-100.0, -3.0, -2.5, 1.2, -0.575], [-100.0, 50.0, -2.5, 1.2, -0.575], [-66.0, -56.0, -2.5, 1.2, -0.575], [-66.0, -3.0, -2.5, 1.2, -0.575], [-66.0, 50.0, -2.5, 1.2, -0.575], [-213.0, -62.0, -1.0, -3.0, -0.975], [-213.0, -6.0, -1.0, -3.0, -0.975], [-213.0, 50.0, -1.0, -3.0, -0.975], [-176.0, -62.0, -1.0, -3.0, -0.975], [-176.0, -6.0, -1.0, -3.0, -0.975], [-176.0, 50.0, -1.0, -3.0, -0.975], [-139.0, -62.0, -1.0, -3.0, -0.975], [-139.0, -6.0, -1.0, -3.0, -0.975], [-139.0, 50.0, -1.0, -3.0, -0.975], [-222.0, -145.0, -0.6, -0.3, -0.775], [-222.0, -108.0, -0.6, -0.3, -0.775], [-222.0, -71.0, -0.6, -0.3, -0.775], [-166.0, -145.0, -0.6, -0.3, -0.775], [-166.0, -108.0, -0.6, -0.3, -0.775], [-166.0, -71.0, -0.6, -0.3, -0.775], [-110.0, -145.0, -0.6, -0.3, -0.775], [-110.0, -108.0, -0.6, -0.3, -0.775], [-110.0, -71.0, -0.6, -0.3, -0.775], [-109.5, -152.0, -0.6, -0.3, -0.175], [-109.5, -118.0, -0.6, -0.3, -0.175], [-109.5, -84.0, -0.6, -0.3, -0.175], [-86.0, -152.0, -0.6, -0.3, -0.175], [-86.0, -118.0, -0.6, -0.3, -0.175], [-86.0, -84.0, -0.6, -0.3, -0.175], [-62.5, -152.0, -0.6, -0.3, -0.175], [-62.5, -118.0, -0.6, -0.3, -0.175], [-62.5, -84.0, -0.6, -0.3, -0.175], [-61.0, -76.0, -2.5, 1.2, -0.175], [-61.0, -64.0, -2.5, 1.2, -0.175], [-61.0, -54.0, -2.5, 1.2, -0.175], [-52.0, -76.0, -2.5, 1.2, -0.175], [-52.0, -64.0, -2.5, 1.2, -0.175], [-52.0, -54.0, -2.5, 1.2, -0.175], [-47.0, -76.0, -2.5, 1.2, -0.175], [-47.0, -64.0, -2.5, 1.2, -0.175], [-47.0, -54.0, -2.5, 1.2, -0.175], [-53.0, -93.0, -4.5, -6.1, -0.1], [-53.0, -86.0, -4.5, -6.1, -0.1], [-45.0, -93.0, -4.5, -6.1, -0.1], [-45.0, -86.0, -4.5, -6.1, -0.1], [-132.0, 56.0, -2.0, 1.0, -0.47], [-132.0, 87.0, -2.0, 1.0, -0.47], [-100.0, 56.0, -2.0, 1.0, -0.47], [-100.0, 87.0, -2.0, 1.0, -0.47], [-72.0, 56.0, -2.0, 1.0, -0.47], [-72.0, 87.0, -2.0, 1.0, -0.47], [-27.0, -157.0, 5.7, 3.1, 0.52], [-27.0, -130.0, 5.7, 3.1, 0.52], [-27.0, -109.0, 5.7, 3.1, 0.52], [0.0, -157.0, 5.7, 3.1, 0.52], [0.0, -130.0, 5.7, 3.1, 0.52], [0.0, -109.0, 5.7, 3.1, 0.52], [27.0, -157.0, 5.7, 3.1, 0.52], [27.0, -130.0, 5.7, 3.1, 0.52], [27.0, -109.0, 5.7, 3.1, 0.52], [-39.0, -144.0, 5.7, 3.1, 0.52], [-38.0, -113.0, 2.0, 2.0, 0.5], [-40.0, -106.0, 1.0, 1.0, 0.45], [-1.0, -102.0, 5.7, 3.1, 0.52], [13.0, -102.0, 5.7, 3.1, 0.52], [25.0, -102.0, 5.7, 3.1, 0.52], [25.0, -92.0, 2.0, 0.0, -0.175], [62.0, -196.0, -16.22123, 8.50732, 0.55], [80.0, -196.0, -16.45114, 5.63959, 0.55], [96.0, -196.0, -16.6555, 3.0905, 0.55], [62.0, -170.0, -12.07896, 8.17523, 0.55], [80.0, -170.0, -12.30886, 5.3075, 0.55], [96.0, -170.0, -12.51323, 2.75841, 0.55], [62.0, -129.0, -5.54691, 7.65155, 0.55], [80.0, -129.0, -5.77682, 4.78382, 0.55], [96.0, -129.0, -5.98118, 2.23473, 0.55], [62.0, -106.0, -2.0, 4.0, 0.5], [80.0, -106.0, -2.0, 4.0, 0.5], [96.0, -106.0, -2.0, 4.0, 0.5], [62.0, -93.0, 0.0, 1.0, 0.55], [80.0, -93.0, 0.0, 1.0, 0.55], [96.0, -93.0, 0.0, 1.0, 0.55], [62.0, -40.0, 0.0, 1.0, 0.55], [80.0, -40.0, 0.0, 1.0, 0.55], [96.0, -40.0, 0.0, 1.0, 0.55], [62.0, 0.0, 0.0, 1.0, 0.55], [80.0, 0.0, 0.0, 1.0, 0.55], [96.0, 0.0, 0.0, 1.0, 0.55], [62.0, 35.0, 0.0, 1.0, 0.55], [80.0, 35.0, 0.0, 1.0, 0.55], [96.0, 35.0, 0.0, 1.0, 0.55], [62.0, 68.0, 0.0, 1.0, 0.55], [80.0, 68.0, 0.0, 1.0, 0.55], [96.0, 68.0, 0.0, 1.0, 0.55], [62.0, 140.0, 0.0, 1.0, 0.55], [80.0, 140.0, 0.0, 1.0, 0.55], [96.0, 140.0, 0.0, 1.0, 0.55], [31.0, 94.0, 0.0, 1.0, 0.55], [19.0, 111.0, 1.0, 0.0, 0.5], [22.0, 130.0, 0.0, 1.0, 0.55], [44.0, 78.0, 0.0, 1.0, 0.55], [54.0, 55.0, 0.0, 1.0, 0.55], [57.0, 0.0, 0.0, 1.0, 0.55], [57.0, -46.0, 0.0, 1.0, 0.55], [-38.0, 121.0, -1.17143, 1.0, 0.06], [-120.0, 108.0, -2.0, 1.0, -0.47], [-150.0, 101.0, -1.93243, 0.91892, -0.5268], [-183.0, 90.0, -0.81757, -0.41892, -1.464], [-225.0, 63.0, 0.5, -2.0, -2.6], [-265.0, 45.0, 0.5, -2.0, -2.6], [-330.0, 14.0, 0.5, -2.0, -2.6], [-390.0, -15.0, 0.5, -2.0, -2.6], [-375.0, -81.0, 0.5, -2.0, -2.6], [-375.0, -55.0, 0.5, -2.0, -2.6], [-375.0, -28.0, 0.5, -2.0, -2.6], [-375.0, 0.0, 0.5, -2.0, -2.6], [-340.0, -81.0, 0.5, -2.0, -2.6], [-340.0, -55.0, 0.5, -2.0, -2.6], [-340.0, -28.0, 0.5, -2.0, -2.6], [-340.0, 0.0, 0.5, -2.0, -2.6], [-304.0, -81.0, 0.5, -2.0, -2.6], [-304.0, -55.0, 0.5, -2.0, -2.6], [-304.0, -28.0, 0.5, -2.0, -2.6], [-304.0, 0.0, 0.5, -2.0, -2.6], [-277.0, -81.0, 0.5, -2.0, -2.6], [-277.0, -55.0, 0.5, -2.0, -2.6], [-277.0, -28.0, 0.5, -2.0, -2.6], [-277.0, 0.0, 0.5, -2.0, -2.6], [-265.0, -81.0, 0.5, -2.0, -2.6], [-265.0, -55.0, 0.5, -2.0, -2.6], [-265.0, -28.0, 0.5, -2.0, -2.6], [-265.0, 0.0, 0.5, -2.0, -2.6], [-257.0, -55.0, 0.5, -2.0, -2.6], [-257.0, -15.0, 0.5, -2.0, -2.6], [-257.0, 10.0, 0.5, -2.0, -2.6], [-257.0, 36.0, 0.5, -2.0, -2.6], [-238.0, -55.0, 0.5, -2.0, -2.6], [-238.0, -15.0, 0.5, -2.0, -2.6], [-238.0, 10.0, 0.5, -2.0, -2.6], [-238.0, 36.0, 0.5, -2.0, -2.6], [-223.0, -55.0, 0.5, -2.0, -2.6], [-223.0, -15.0, 0.5, -2.0, -2.6], [-223.0, 10.0, 0.5, -2.0, -2.6], [-223.0, 36.0, 0.5, -2.0, -2.6], [-229.0, -72.0, 0.5, -2.0, -2.6], [-235.0, -100.0, 0.5, -2.0, -2.6], [-548.0, -157.0, 0.5, -2.0, -2.6], [-548.0, -115.0, 0.5, -2.0, -2.6], [-548.0, -90.0, 0.5, -2.0, -2.6], [-470.0, -157.0, 0.5, -2.0, -2.6], [-470.0, -115.0, 0.5, -2.0, -2.6], [-470.0, -90.0, 0.5, -2.0, -2.6], [-425.0, -157.0, 0.5, -2.0, -2.6], [-425.0, -115.0, 0.5, -2.0, -2.6], [-425.0, -90.0, 0.5, -2.0, -2.6], [-385.0, -157.0, 0.5, -2.0, -2.6], [-385.0, -115.0, 0.5, -2.0, -2.6], [-385.0, -90.0, 0.5, -2.0, -2.6], [-355.0, -157.0, 0.5, -2.0, -2.6], [-355.0, -115.0, 0.5, -2.0, -2.6], [-355.0, -90.0, 0.5, -2.0, -2.6], [-520.0, -62.0, 0.5, -2.0, -2.6], [-520.0, -27.0, 0.5, -2.0, -2.6], [-460.0, -62.0, 0.5, -2.0, -2.6], [-460.0, -27.0, 0.5, -2.0, -2.6], [-420.0, -62.0, 0.5, -2.0, -2.6], [-420.0, -27.0, 0.5, -2.0, -2.6], [-335.0, -152.0, 0.5, -2.0, -2.6], [-335.0, -117.0, 0.5, -2.0, -2.6], [-335.0, -92.0, 0.5, -2.0, -2.6], [-300.0, -152.0, 0.5, -2.0, -2.6], [-300.0, -117.0, 0.5, -2.0, -2.6], [-300.0, -92.0, 0.5, -2.0, -2.6], [-275.0, -152.0, 0.5, -2.0, -2.6], [-275.0, -117.0, 0.5, -2.0, -2.6], [-275.0, -92.0, 0.5, -2.0, -2.6], [-535.0, -235.0, 3.0, 1.0, -3.08], [-535.0, -188.0, 0.5, -2.0, -2.6], [-453.0, -235.0, 3.0, 1.0, -3.08], [-453.0, -188.0, 0.5, -2.0, -2.6], [-404.0, -235.0, 3.0, 1.0, -3.08], [-404.0, -188.0, 0.5, -2.0, -2.6], [-250.0, -270.0, 0.0, 0.0, -3.2], [-250.0, -230.0, 0.0, 0.0, -3.2], [-250.0, -200.0, 0.0, 0.0, -3.2], [-250.0, -165.5, 0.5, -2.0, -2.6], [-223.0, -270.0, 3.0, 1.0, -2.45], [-223.0, -230.0, 3.0, 1.0, -2.45], [-223.0, -200.0, 3.0, 1.0, -2.45], [-223.0, -167.525, 0.5, -2.0, -2.6], [-180.0, -270.0, 0.0, 1.0, -2.0907], [-180.0, -230.0, -1.0, 1.0, -1.85], [-180.0, -200.0, -1.0, 1.0, -1.85], [-180.0, -170.75, 0.0, 1.0, -2.0907], [-150.0, -270.0, -1.0, 1.0, -1.84], [-150.0, -230.0, -1.0, 1.0, -1.85], [-150.0, -200.0, -1.0, 1.0, -1.85], [-150.0, -173.0, -1.0, 1.0, -1.84], [-110.0, -270.0, -3.0, 0.0, -1.2667], [-110.0, -230.0, -1.0, 1.0, -1.85], [-110.0, -200.0, -1.0, 1.0, -1.85], [-110.0, -176.0, -1.0, 1.0, -1.85], [-60.0, -270.0, -7.0, 2.0, -0.55], [-60.0, -230.0, -7.0, 2.0, -0.55], [-60.0, -200.0, -7.0, 2.0, -0.55], [-60.0, -179.75, -7.0, 2.0, -0.55], [0.0, -270.0, -8.0, 5.0, 0.08], [0.0, -230.0, -8.0, 5.0, 0.08], [0.0, -200.0, -8.0, 5.0, 0.08], [0.0, -184.25, -8.0, 5.0, 0.08], [40.0, -270.0, -13.0, 8.0, 0.5], [40.0, -230.0, -13.0, 8.0, 0.5], [40.0, -200.0, -13.0, 8.0, 0.5], [40.0, -187.25, -13.0, 8.0, 0.5], [-150.0, -171.0, -1.0, 1.0, -1.84], [-150.0, -164.0, -1.0, 1.0, -1.37], [-226.0, -157.0, 0.5, -2.0, -2.6], [-178.0, -157.0, -1.0, 0.0, -0.97], [-60.0, -161.0, 0.0, 1.0, 0.02], [-48.0, -156.0, 0.0, 1.0, 0.3], [-392.08693, -238.45403, 0.0, 0.0, -5.6], [-387.09631, -231.79987, 0.0, 0.0, -4.35], [-381.92745, -224.90807, 0.0, 0.0, -3.45], [-381.51157, -224.84866, 0.0, 0.0, -5.6], [-376.52095, -218.1945, 0.0, 0.0, -4.35], [-371.3521, -211.30269, 0.0, 0.0, -3.45], [-370.16385, -210.70857, 0.0, 0.0, -5.6], [-365.17323, -204.05441, 0.0, 0.0, -4.35], [-360.00438, -197.1626, 0.0, 0.0, -3.45], [-363.15322, -209.28268, 0.0, 0.0, -5.6], [-358.1626, -202.62852, 0.0, 0.0, -4.35], [-352.99375, -195.73671, 0.0, 0.0, -3.45], [-352.45904, -208.39149, 0.0, 0.0, -5.6], [-347.46842, -201.73734, 0.0, 0.0, -4.35], [-342.29956, -194.84553, 0.0, 0.0, -3.45], [-341.82427, -208.56973, 0.0, 0.0, -5.6], [-336.83365, -201.91557, 0.0, 0.0, -4.35], [-331.66479, -195.02376, 0.0, 0.0, -3.45], [-332.02126, -208.86679, 0.0, 0.0, -5.6], [-327.03064, -202.21263, 0.0, 0.0, -4.35], [-321.86179, -195.32083, 0.0, 0.0, -3.45], [-323.94121, -210.47092, 0.0, 0.0, -5.6], [-318.95059, -203.81676, 0.0, 0.0, -4.35], [-313.78174, -196.92495, 0.0, 0.0, -3.45], [-315.26704, -211.77799, 0.0, 0.0, -5.6], [-310.27642, -205.12383, 0.0, 0.0, -4.35], [-305.10757, -198.23202, 0.0, 0.0, -3.45], [-305.16698, -212.66917, 0.0, 0.0, -5.6], [-300.17636, -206.01501, 0.0, 0.0, -4.35], [-295.0075, -199.1232, 0.0, 0.0, -3.45], [-294.29456, -214.51094, 0.0, 0.0, -5.6], [-289.30394, -207.85679, 0.0, 0.0, -4.35], [-284.13508, -200.96498, 0.0, 0.0, -3.45], [-288.53158, -216.2339, 0.0, 0.0, -5.6], [-283.54096, -209.57974, 0.0, 0.0, -4.35], [-278.37211, -202.68793, 0.0, 0.0, -3.45], [-285.08568, -219.56098, 0.0, 0.0, -5.6], [-280.09506, -212.90682, 0.0, 0.0, -4.35], [-274.9262, -206.01501, 0.0, 0.0, -3.45], [-282.53096, -225.5616, 0.0, 0.0, -5.6], [-277.54034, -218.90744, 0.0, 0.0, -4.35], [-272.37148, -212.01563, 0.0, 0.0, -3.45], [-280.03565, -238.57286, 0.0, 0.0, -5.6], [-275.04503, -231.9187, 0.0, 0.0, -4.35], [-269.87617, -225.02689, 0.0, 0.0, -3.45], [-276.64916, -247.42527, 0.0, 0.0, -5.6], [-271.65854, -240.77111, 0.0, 0.0, -4.35], [-266.48968, -233.8793, 0.0, 0.0, -3.45], [-269.5197, -258.71357, 0.0, 0.0, -5.6], [-264.52908, -252.05941, 0.0, 0.0, -4.35], [-259.36023, -245.1676, 0.0, 0.0, -3.45], [-265.65791, -270.89306, 0.0, 0.0, -5.6], [-260.66729, -264.2389, 0.0, 0.0, -4.35], [-390.0, -260.0, 0.0, 0.0, -5.6], [-362.0, -260.0, 0.0, 0.0, -5.6], [-310.0, -260.0, 0.0, 0.0, -5.6], [-275.0, -260.0, 0.0, 0.0, -5.6], [-307.0, -227.0, 0.0, 0.0, -5.6], [-325.0, -229.0, 0.0, 0.0, -5.6], [-295.0, -229.0, 0.0, 0.0, -5.6], [-314.0, -192.0, 0.0, 0.0, -3.4], [-257.0, -162.0, 0.5, -2.0, -2.6], [26.0, 90.0, 0.0, 1.0, 0.55], [26.0, 96.0, 0.0, 1.0, 0.55], [26.0, 101.0, 0.0, 1.0, 0.55], [32.0, 90.0, 0.0, 1.0, 0.55], [32.0, 96.0, 0.0, 1.0, 0.55], [32.0, 101.0, 0.0, 1.0, 0.55], [36.0, 90.0, 0.0, 1.0, 0.55], [36.0, 96.0, 0.0, 1.0, 0.55], [36.0, 101.0, 0.0, 1.0, 0.55], [-313.0, -192.5, 0.0, 0.0, -3.4], [-316.0, -194.0, 0.0, 0.0, -3.4], [-313.0, -195.0, 0.0, 0.0, -3.4], [-37.543, -72.0, 0.0, 0.0, -0.175], [-37.543, 72.0, 0.0, 0.0, -0.175], [-31.286, -72.0, 0.0, 0.0, -0.175], [-31.286, 72.0, 0.0, 0.0, -0.175], [-25.029, -72.0, 0.0, 0.0, -0.175], [-25.029, 72.0, 0.0, 0.0, -0.175], [-18.771, -72.0, 0.0, 0.0, -0.175], [-18.771, 72.0, 0.0, 0.0, -0.175], [-12.514, -72.0, 0.0, 0.0, -0.175], [-12.514, 72.0, 0.0, 0.0, -0.175], [-6.257, -72.0, 0.0, 0.0, -0.175], [-6.257, 72.0, 0.0, 0.0, -0.175], [6.257, -72.0, 0.0, 0.0, -0.175], [6.257, 72.0, 0.0, 0.0, -0.175], [12.514, -72.0, 0.0, 0.0, -0.175], [12.514, 72.0, 0.0, 0.0, -0.175], [18.771, -72.0, 0.0, 0.0, -0.175], [18.771, 72.0, 0.0, 0.0, -0.175], [25.029, -72.0, 0.0, 0.0, -0.175], [25.029, 72.0, 0.0, 0.0, -0.175], [31.286, -72.0, 0.0, 0.0, -0.175], [31.286, 72.0, 0.0, 0.0, -0.175], [37.543, -72.0, 0.0, 0.0, -0.175], [37.543, 72.0, 0.0, 0.0, -0.175], [43.8, -72.0, 0.0, 0.0, -0.175], [43.8, 72.0, 0.0, 0.0, -0.175], [-43.8, -66.0, 0.0, 0.0, -0.175], [43.8, -66.0, 0.0, 0.0, -0.175], [-43.8, -60.0, 0.0, 0.0, -0.175], [43.8, -60.0, 0.0, 0.0, -0.175], [-43.8, -54.0, 0.0, 0.0, -0.175], [43.8, -54.0, 0.0, 0.0, -0.175], [-43.8, -48.0, 0.0, 0.0, -0.175], [43.8, -48.0, 0.0, 0.0, -0.175], [-43.8, -42.0, 0.0, 0.0, -0.175], [43.8, -42.0, 0.0, 0.0, -0.175], [-43.8, -36.0, 0.0, 0.0, -0.175], [43.8, -36.0, 0.0, 0.0, -0.175], [-43.8, -30.0, 0.0, 0.0, -0.175], [43.8, -30.0, 0.0, 0.0, -0.175], [-43.8, -24.0, 0.0, 0.0, -0.175], [43.8, -24.0, 0.0, 0.0, -0.175], [-43.8, -18.0, 0.0, 0.0, -0.175], [43.8, -18.0, 0.0, 0.0, -0.175], [-43.8, -12.0, 0.0, 0.0, -0.175], [43.8, -12.0, 0.0, 0.0, -0.175], [-43.8, -6.0, 0.0, 0.0, -0.175], [43.8, -6.0, 0.0, 0.0, -0.175], [43.8, 0.0, 0.0, 0.0, -0.175], [-43.8, 6.0, 0.0, 0.0, -0.175], [43.8, 6.0, 0.0, 0.0, -0.175], [-43.8, 12.0, 0.0, 0.0, -0.175], [43.8, 12.0, 0.0, 0.0, -0.175], [-43.8, 18.0, 0.0, 0.0, -0.175], [43.8, 18.0, 0.0, 0.0, -0.175], [-43.8, 24.0, 0.0, 0.0, -0.175], [43.8, 24.0, 0.0, 0.0, -0.175], [-43.8, 30.0, 0.0, 0.0, -0.175], [43.8, 30.0, 0.0, 0.0, -0.175], [-43.8, 36.0, 0.0, 0.0, -0.175], [43.8, 36.0, 0.0, 0.0, -0.175], [-43.8, 42.0, 0.0, 0.0, -0.175], [43.8, 42.0, 0.0, 0.0, -0.175], [-43.8, 48.0, 0.0, 0.0, -0.175], [43.8, 48.0, 0.0, 0.0, -0.175], [-43.8, 54.0, 0.0, 0.0, -0.175], [43.8, 54.0, 0.0, 0.0, -0.175], [-43.8, 60.0, 0.0, 0.0, -0.175], [43.8, 60.0, 0.0, 0.0, -0.175], [-43.8, 66.0, 0.0, 0.0, -0.175], [43.8, 66.0, 0.0, 0.0, -0.175], [-126.909, -56.0, -2.5, 1.2, -0.575], [-126.909, 50.0, -2.5, 1.2, -0.575], [-120.818, -56.0, -2.5, 1.2, -0.575], [-120.818, 50.0, -2.5, 1.2, -0.575], [-114.727, -56.0, -2.5, 1.2, -0.575], [-114.727, 50.0, -2.5, 1.2, -0.575], [-108.636, -56.0, -2.5, 1.2, -0.575], [-108.636, 50.0, -2.5, 1.2, -0.575], [-102.545, -56.0, -2.5, 1.2, -0.575], [-102.545, 50.0, -2.5, 1.2, -0.575], [-96.455, -56.0, -2.5, 1.2, -0.575], [-96.455, 50.0, -2.5, 1.2, -0.575], [-90.364, -56.0, -2.5, 1.2, -0.575], [-90.364, 50.0, -2.5, 1.2, -0.575], [-84.273, -56.0, -2.5, 1.2, -0.575], [-84.273, 50.0, -2.5, 1.2, -0.575], [-78.182, -56.0, -2.5, 1.2, -0.575], [-78.182, 50.0, -2.5, 1.2, -0.575], [-72.091, -56.0, -2.5, 1.2, -0.575], [-72.091, 50.0, -2.5, 1.2, -0.575], [-133.0, -49.765, -2.5, 1.2, -0.575], [-66.0, -49.765, -2.5, 1.2, -0.575], [-133.0, -43.529, -2.5, 1.2, -0.575], [-66.0, -43.529, -2.5, 1.2, -0.575], [-133.0, -37.294, -2.5, 1.2, -0.575], [-66.0, -37.294, -2.5, 1.2, -0.575], [-133.0, -31.059, -2.5, 1.2, -0.575], [-66.0, -31.059, -2.5, 1.2, -0.575], [-133.0, -24.824, -2.5, 1.2, -0.575], [-66.0, -24.824, -2.5, 1.2, -0.575], [-133.0, -18.588, -2.5, 1.2, -0.575], [-66.0, -18.588, -2.5, 1.2, -0.575], [-133.0, -12.353, -2.5, 1.2, -0.575], [-66.0, -12.353, -2.5, 1.2, -0.575], [-133.0, -6.118, -2.5, 1.2, -0.575], [-66.0, -6.118, -2.5, 1.2, -0.575], [-133.0, 0.118, -2.5, 1.2, -0.575], [-66.0, 0.118, -2.5, 1.2, -0.575], [-133.0, 6.353, -2.5, 1.2, -0.575], [-66.0, 6.353, -2.5, 1.2, -0.575], [-133.0, 12.588, -2.5, 1.2, -0.575], [-66.0, 12.588, -2.5, 1.2, -0.575], [-133.0, 18.824, -2.5, 1.2, -0.575], [-66.0, 18.824, -2.5, 1.2, -0.575], [-133.0, 25.059, -2.5, 1.2, -0.575], [-66.0, 25.059, -2.5, 1.2, -0.575], [-133.0, 31.294, -2.5, 1.2, -0.575], [-66.0, 31.294, -2.5, 1.2, -0.575], [-133.0, 37.529, -2.5, 1.2, -0.575], [-66.0, 37.529, -2.5, 1.2, -0.575], [-133.0, 43.765, -2.5, 1.2, -0.575], [-66.0, 43.765, -2.5, 1.2, -0.575], [-206.833, -62.0, -1.0, -3.0, -0.975], [-206.833, 50.0, -1.0, -3.0, -0.975], [-200.667, -62.0, -1.0, -3.0, -0.975], [-200.667, 50.0, -1.0, -3.0, -0.975], [-194.5, -62.0, -1.0, -3.0, -0.975], [-194.5, 50.0, -1.0, -3.0, -0.975], [-188.333, -62.0, -1.0, -3.0, -0.975], [-188.333, 50.0, -1.0, -3.0, -0.975], [-182.167, -62.0, -1.0, -3.0, -0.975], [-182.167, 50.0, -1.0, -3.0, -0.975], [-169.833, -62.0, -1.0, -3.0, -0.975], [-169.833, 50.0, -1.0, -3.0, -0.975], [-163.667, -62.0, -1.0, -3.0, -0.975], [-163.667, 50.0, -1.0, -3.0, -0.975], [-157.5, -62.0, -1.0, -3.0, -0.975], [-157.5, 50.0, -1.0, -3.0, -0.975], [-151.333, -62.0, -1.0, -3.0, -0.975], [-151.333, 50.0, -1.0, -3.0, -0.975], [-145.167, -62.0, -1.0, -3.0, -0.975], [-145.167, 50.0, -1.0, -3.0, -0.975], [-213.0, -55.778, -1.0, -3.0, -0.975], [-139.0, -55.778, -1.0, -3.0, -0.975], [-213.0, -49.556, -1.0, -3.0, -0.975], [-139.0, -49.556, -1.0, -3.0, -0.975], [-213.0, -43.333, -1.0, -3.0, -0.975], [-139.0, -43.333, -1.0, -3.0, -0.975], [-213.0, -37.111, -1.0, -3.0, -0.975], [-139.0, -37.111, -1.0, -3.0, -0.975], [-213.0, -30.889, -1.0, -3.0, -0.975], [-139.0, -30.889, -1.0, -3.0, -0.975], [-213.0, -24.667, -1.0, -3.0, -0.975], [-139.0, -24.667, -1.0, -3.0, -0.975], [-213.0, -18.444, -1.0, -3.0, -0.975], [-139.0, -18.444, -1.0, -3.0, -0.975], [-213.0, -12.222, -1.0, -3.0, -0.975], [-139.0, -12.222, -1.0, -3.0, -0.975], [-213.0, 0.222, -1.0, -3.0, -0.975], [-139.0, 0.222, -1.0, -3.0, -0.975], [-213.0, 6.444, -1.0, -3.0, -0.975], [-139.0, 6.444, -1.0, -3.0, -0.975], [-213.0, 12.667, -1.0, -3.0, -0.975], [-139.0, 12.667, -1.0, -3.0, -0.975], [-213.0, 18.889, -1.0, -3.0, -0.975], [-139.0, 18.889, -1.0, -3.0, -0.975], [-213.0, 25.111, -1.0, -3.0, -0.975], [-139.0, 25.111, -1.0, -3.0, -0.975], [-213.0, 31.333, -1.0, -3.0, -0.975], [-139.0, 31.333, -1.0, -3.0, -0.975], [-213.0, 37.556, -1.0, -3.0, -0.975], [-139.0, 37.556, -1.0, -3.0, -0.975], [-213.0, 43.778, -1.0, -3.0, -0.975], [-139.0, 43.778, -1.0, -3.0, -0.975], [-215.778, -145.0, -0.6, -0.3, -0.775], [-215.778, -71.0, -0.6, -0.3, -0.775], [-209.556, -145.0, -0.6, -0.3, -0.775], [-209.556, -71.0, -0.6, -0.3, -0.775], [-203.333, -145.0, -0.6, -0.3, -0.775], [-203.333, -71.0, -0.6, -0.3, -0.775], [-197.111, -145.0, -0.6, -0.3, -0.775], [-197.111, -71.0, -0.6, -0.3, -0.775], [-190.889, -145.0, -0.6, -0.3, -0.775], [-190.889, -71.0, -0.6, -0.3, -0.775], [-184.667, -145.0, -0.6, -0.3, -0.775], [-184.667, -71.0, -0.6, -0.3, -0.775], [-178.444, -145.0, -0.6, -0.3, -0.775], [-178.444, -71.0, -0.6, -0.3, -0.775], [-172.222, -145.0, -0.6, -0.3, -0.775], [-172.222, -71.0, -0.6, -0.3, -0.775], [-159.778, -145.0, -0.6, -0.3, -0.775], [-159.778, -71.0, -0.6, -0.3, -0.775], [-153.556, -145.0, -0.6, -0.3, -0.775], [-153.556, -71.0, -0.6, -0.3, -0.775], [-147.333, -145.0, -0.6, -0.3, -0.775], [-147.333, -71.0, -0.6, -0.3, -0.775], [-141.111, -145.0, -0.6, -0.3, -0.775], [-141.111, -71.0, -0.6, -0.3, -0.775], [-134.889, -145.0, -0.6, -0.3, -0.775], [-134.889, -71.0, -0.6, -0.3, -0.775], [-128.667, -145.0, -0.6, -0.3, -0.775], [-128.667, -71.0, -0.6, -0.3, -0.775], [-122.444, -145.0, -0.6, -0.3, -0.775], [-122.444, -71.0, -0.6, -0.3, -0.775], [-116.222, -145.0, -0.6, -0.3, -0.775], [-116.222, -71.0, -0.6, -0.3, -0.775], [-222.0, -138.833, -0.6, -0.3, -0.775], [-110.0, -138.833, -0.6, -0.3, -0.775], [-222.0, -132.667, -0.6, -0.3, -0.775], [-110.0, -132.667, -0.6, -0.3, -0.775], [-222.0, -126.5, -0.6, -0.3, -0.775], [-110.0, -126.5, -0.6, -0.3, -0.775], [-222.0, -120.333, -0.6, -0.3, -0.775], [-110.0, -120.333, -0.6, -0.3, -0.775], [-222.0, -114.167, -0.6, -0.3, -0.775], [-110.0, -114.167, -0.6, -0.3, -0.775], [-222.0, -101.833, -0.6, -0.3, -0.775], [-110.0, -101.833, -0.6, -0.3, -0.775], [-222.0, -95.667, -0.6, -0.3, -0.775], [-110.0, -95.667, -0.6, -0.3, -0.775], [-222.0, -89.5, -0.6, -0.3, -0.775], [-110.0, -89.5, -0.6, -0.3, -0.775], [-222.0, -83.333, -0.6, -0.3, -0.775], [-110.0, -83.333, -0.6, -0.3, -0.775], [-222.0, -77.167, -0.6, -0.3, -0.775], [-110.0, -77.167, -0.6, -0.3, -0.775], [-102.786, -152.0, -0.6, -0.3, -0.175], [-102.786, -84.0, -0.6, -0.3, -0.175], [-96.071, -152.0, -0.6, -0.3, -0.175], [-96.071, -84.0, -0.6, -0.3, -0.175], [-89.357, -152.0, -0.6, -0.3, -0.175], [-89.357, -84.0, -0.6, -0.3, -0.175], [-82.643, -152.0, -0.6, -0.3, -0.175], [-82.643, -84.0, -0.6, -0.3, -0.175], [-75.929, -152.0, -0.6, -0.3, -0.175], [-75.929, -84.0, -0.6, -0.3, -0.175], [-69.214, -152.0, -0.6, -0.3, -0.175], [-69.214, -84.0, -0.6, -0.3, -0.175], [-109.5, -145.818, -0.6, -0.3, -0.175], [-62.5, -145.818, -0.6, -0.3, -0.175], [-109.5, -139.636, -0.6, -0.3, -0.175], [-62.5, -139.636, -0.6, -0.3, -0.175], [-109.5, -133.455, -0.6, -0.3, -0.175], [-62.5, -133.455, -0.6, -0.3, -0.175], [-109.5, -127.273, -0.6, -0.3, -0.175], [-62.5, -127.273, -0.6, -0.3, -0.175], [-109.5, -121.091, -0.6, -0.3, -0.175], [-62.5, -121.091, -0.6, -0.3, -0.175], [-109.5, -114.909, -0.6, -0.3, -0.175], [-62.5, -114.909, -0.6, -0.3, -0.175], [-109.5, -108.727, -0.6, -0.3, -0.175], [-62.5, -108.727, -0.6, -0.3, -0.175], [-109.5, -102.545, -0.6, -0.3, -0.175], [-62.5, -102.545, -0.6, -0.3, -0.175], [-109.5, -96.364, -0.6, -0.3, -0.175], [-62.5, -96.364, -0.6, -0.3, -0.175], [-109.5, -90.182, -0.6, -0.3, -0.175], [-62.5, -90.182, -0.6, -0.3, -0.175], [-109.5, -145.0, -0.6, -0.3, -0.175], [-110.0, -141.0, -0.6, -0.3, -0.775], [-109.5, -141.0, -0.6, -0.3, -0.175], [-110.0, -137.0, -0.6, -0.3, -0.775], [-109.5, -137.0, -0.6, -0.3, -0.175], [-110.0, -133.0, -0.6, -0.3, -0.775], [-109.5, -133.0, -0.6, -0.3, -0.175], [-110.0, -129.0, -0.6, -0.3, -0.775], [-109.5, -129.0, -0.6, -0.3, -0.175], [-110.0, -125.0, -0.6, -0.3, -0.775], [-109.5, -125.0, -0.6, -0.3, -0.175], [-110.0, -121.0, -0.6, -0.3, -0.775], [-109.5, -121.0, -0.6, -0.3, -0.175], [-110.0, -117.0, -0.6, -0.3, -0.775], [-109.5, -117.0, -0.6, -0.3, -0.175], [-110.0, -113.0, -0.6, -0.3, -0.775], [-109.5, -113.0, -0.6, -0.3, -0.175], [-110.0, -109.0, -0.6, -0.3, -0.775], [-109.5, -109.0, -0.6, -0.3, -0.175], [-110.0, -105.0, -0.6, -0.3, -0.775], [-109.5, -105.0, -0.6, -0.3, -0.175], [-110.0, -101.0, -0.6, -0.3, -0.775], [-109.5, -101.0, -0.6, -0.3, -0.175], [-110.0, -97.0, -0.6, -0.3, -0.775], [-109.5, -97.0, -0.6, -0.3, -0.175], [-110.0, -93.0, -0.6, -0.3, -0.775], [-109.5, -93.0, -0.6, -0.3, -0.175], [-110.0, -89.0, -0.6, -0.3, -0.775], [-109.5, -89.0, -0.6, -0.3, -0.175], [-110.0, -85.0, -0.6, -0.3, -0.775], [-109.5, -85.0, -0.6, -0.3, -0.175], [-536.0, -165.0, 0.5, -2.0, -2.6], [-536.0, 56.0, 0.5, -2.0, -2.6], [-524.964, -165.0, 0.5, -2.0, -2.6], [-524.964, 56.0, 0.5, -2.0, -2.6], [-513.929, -165.0, 0.5, -2.0, -2.6], [-513.929, 56.0, 0.5, -2.0, -2.6], [-502.893, -165.0, 0.5, -2.0, -2.6], [-502.893, 56.0, 0.5, -2.0, -2.6], [-491.857, -165.0, 0.5, -2.0, -2.6], [-491.857, 56.0, 0.5, -2.0, -2.6], [-480.821, -165.0, 0.5, -2.0, -2.6], [-480.821, 56.0, 0.5, -2.0, -2.6], [-469.786, -165.0, 0.5, -2.0, -2.6], [-469.786, 56.0, 0.5, -2.0, -2.6], [-458.75, -165.0, 0.5, -2.0, -2.6], [-458.75, 56.0, 0.5, -2.0, -2.6], [-447.714, -165.0, 0.5, -2.0, -2.6], [-447.714, 56.0, 0.5, -2.0, -2.6], [-436.679, -165.0, 0.5, -2.0, -2.6], [-436.679, 56.0, 0.5, -2.0, -2.6], [-425.643, -165.0, 0.5, -2.0, -2.6], [-425.643, 56.0, 0.5, -2.0, -2.6], [-414.607, -165.0, 0.5, -2.0, -2.6], [-414.607, 56.0, 0.5, -2.0, -2.6], [-403.571, -165.0, 0.5, -2.0, -2.6], [-403.571, 56.0, 0.5, -2.0, -2.6], [-392.536, -165.0, 0.5, -2.0, -2.6], [-392.536, 56.0, 0.5, -2.0, -2.6], [-381.5, -165.0, 0.5, -2.0, -2.6], [-381.5, 56.0, 0.5, -2.0, -2.6], [-370.464, -165.0, 0.5, -2.0, -2.6], [-370.464, 56.0, 0.5, -2.0, -2.6], [-359.429, -165.0, 0.5, -2.0, -2.6], [-359.429, 56.0, 0.5, -2.0, -2.6], [-348.393, -165.0, 0.5, -2.0, -2.6], [-348.393, 56.0, 0.5, -2.0, -2.6], [-337.357, -165.0, 0.5, -2.0, -2.6], [-337.357, 56.0, 0.5, -2.0, -2.6], [-326.321, -165.0, 0.5, -2.0, -2.6], [-326.321, 56.0, 0.5, -2.0, -2.6], [-315.286, -165.0, 0.5, -2.0, -2.6], [-315.286, 56.0, 0.5, -2.0, -2.6], [-304.25, -165.0, 0.5, -2.0, -2.6], [-304.25, 56.0, 0.5, -2.0, -2.6], [-293.214, -165.0, 0.5, -2.0, -2.6], [-293.214, 56.0, 0.5, -2.0, -2.6], [-282.179, -165.0, 0.5, -2.0, -2.6], [-282.179, 56.0, 0.5, -2.0, -2.6], [-271.143, -165.0, 0.5, -2.0, -2.6], [-271.143, 56.0, 0.5, -2.0, -2.6], [-260.107, -165.0, 0.5, -2.0, -2.6], [-260.107, 56.0, 0.5, -2.0, -2.6], [-249.071, -165.0, 0.5, -2.0, -2.6], [-249.071, 56.0, 0.5, -2.0, -2.6], [-238.036, -165.0, 0.5, -2.0, -2.6], [-238.036, 56.0, 0.5, -2.0, -2.6], [-227.0, -165.0, 0.5, -2.0, -2.6], [-227.0, 56.0, 0.5, -2.0, -2.6], [-536.0, -153.95, 0.5, -2.0, -2.6], [-227.0, -153.95, 0.5, -2.0, -2.6], [-536.0, -142.9, 0.5, -2.0, -2.6], [-227.0, -142.9, 0.5, -2.0, -2.6], [-536.0, -131.85, 0.5, -2.0, -2.6], [-227.0, -131.85, 0.5, -2.0, -2.6], [-536.0, -120.8, 0.5, -2.0, -2.6], [-227.0, -120.8, 0.5, -2.0, -2.6], [-536.0, -109.75, 0.5, -2.0, -2.6], [-227.0, -109.75, 0.5, -2.0, -2.6], [-536.0, -98.7, 0.5, -2.0, -2.6], [-227.0, -98.7, 0.5, -2.0, -2.6], [-536.0, -87.65, 0.5, -2.0, -2.6], [-227.0, -87.65, 0.5, -2.0, -2.6], [-536.0, -76.6, 0.5, -2.0, -2.6], [-227.0, -76.6, 0.5, -2.0, -2.6], [-536.0, -65.55, 0.5, -2.0, -2.6], [-227.0, -65.55, 0.5, -2.0, -2.6], [-536.0, -54.5, 0.5, -2.0, -2.6], [-227.0, -54.5, 0.5, -2.0, -2.6], [-536.0, -43.45, 0.5, -2.0, -2.6], [-227.0, -43.45, 0.5, -2.0, -2.6], [-536.0, -32.4, 0.5, -2.0, -2.6], [-227.0, -32.4, 0.5, -2.0, -2.6], [-536.0, -21.35, 0.5, -2.0, -2.6], [-227.0, -21.35, 0.5, -2.0, -2.6], [-536.0, -10.3, 0.5, -2.0, -2.6], [-227.0, -10.3, 0.5, -2.0, -2.6], [-536.0, 0.75, 0.5, -2.0, -2.6], [-227.0, 0.75, 0.5, -2.0, -2.6], [-536.0, 11.8, 0.5, -2.0, -2.6], [-227.0, 11.8, 0.5, -2.0, -2.6], [-536.0, 22.85, 0.5, -2.0, -2.6], [-227.0, 22.85, 0.5, -2.0, -2.6], [-536.0, 33.9, 0.5, -2.0, -2.6], [-227.0, 33.9, 0.5, -2.0, -2.6], [-536.0, 44.95, 0.5, -2.0, -2.6], [-227.0, 44.95, 0.5, -2.0, -2.6], [-453.0, -194.0, 0.5, -2.0, -2.6], [-453.0, -144.0, 0.5, -2.0, -2.6], [-444.556, -194.0, 0.5, -2.0, -2.6], [-444.556, -144.0, 0.5, -2.0, -2.6], [-436.111, -194.0, 0.5, -2.0, -2.6], [-436.111, -144.0, 0.5, -2.0, -2.6], [-427.667, -194.0, 0.5, -2.0, -2.6], [-427.667, -144.0, 0.5, -2.0, -2.6], [-419.222, -194.0, 0.5, -2.0, -2.6], [-419.222, -144.0, 0.5, -2.0, -2.6], [-410.778, -194.0, 0.5, -2.0, -2.6], [-410.778, -144.0, 0.5, -2.0, -2.6], [-402.333, -194.0, 0.5, -2.0, -2.6], [-402.333, -144.0, 0.5, -2.0, -2.6], [-393.889, -194.0, 0.5, -2.0, -2.6], [-393.889, -144.0, 0.5, -2.0, -2.6], [-385.444, -194.0, 0.5, -2.0, -2.6], [-385.444, -144.0, 0.5, -2.0, -2.6], [-377.0, -194.0, 0.5, -2.0, -2.6], [-377.0, -144.0, 0.5, -2.0, -2.6], [-453.0, -185.667, 0.5, -2.0, -2.6], [-377.0, -185.667, 0.5, -2.0, -2.6], [-453.0, -177.333, 0.5, -2.0, -2.6], [-377.0, -177.333, 0.5, -2.0, -2.6], [-453.0, -169.0, 0.5, -2.0, -2.6], [-377.0, -169.0, 0.5, -2.0, -2.6], [-453.0, -160.667, 0.5, -2.0, -2.6], [-377.0, -160.667, 0.5, -2.0, -2.6], [-453.0, -152.333, 0.5, -2.0, -2.6], [-377.0, -152.333, 0.5, -2.0, -2.6], [-226.0, -62.0, 0.5, -2.0, -2.6], [-226.0, -39.0, 0.5, -2.0, -2.6], [-223.0, -62.0, 0.5, -2.0, -2.6], [-223.0, -39.0, 0.5, -2.0, -2.6], [-220.0, -62.0, 0.5, -2.0, -2.6], [-220.0, -39.0, 0.5, -2.0, -2.6], [-226.0, -58.714, 0.5, -2.0, -2.6], [-220.0, -58.714, 0.5, -2.0, -2.6], [-226.0, -55.429, 0.5, -2.0, -2.6], [-220.0, -55.429, 0.5, -2.0, -2.6], [-226.0, -52.143, 0.5, -2.0, -2.6], [-220.0, -52.143, 0.5, -2.0, -2.6], [-226.0, -48.857, 0.5, -2.0, -2.6], [-220.0, -48.857, 0.5, -2.0, -2.6], [-226.0, -45.571, 0.5, -2.0, -2.6], [-220.0, -45.571, 0.5, -2.0, -2.6], [-226.0, -42.286, 0.5, -2.0, -2.6], [-220.0, -42.286, 0.5, -2.0, -2.6], [-136.0, 55.0, -2.0, 1.0, -0.47], [-136.0, 87.0, -2.0, 1.0, -0.47], [-130.769, 55.0, -2.0, 1.0, -0.47], [-130.769, 87.0, -2.0, 1.0, -0.47], [-125.538, 55.0, -2.0, 1.0, -0.47], [-125.538, 87.0, -2.0, 1.0, -0.47], [-120.308, 55.0, -2.0, 1.0, -0.47], [-120.308, 87.0, -2.0, 1.0, -0.47], [-115.077, 55.0, -2.0, 1.0, -0.47], [-115.077, 87.0, -2.0, 1.0, -0.47], [-109.846, 55.0, -2.0, 1.0, -0.47], [-109.846, 87.0, -2.0, 1.0, -0.47], [-104.615, 55.0, -2.0, 1.0, -0.47], [-104.615, 87.0, -2.0, 1.0, -0.47], [-99.385, 55.0, -2.0, 1.0, -0.47], [-99.385, 87.0, -2.0, 1.0, -0.47], [-94.154, 55.0, -2.0, 1.0, -0.47], [-94.154, 87.0, -2.0, 1.0, -0.47], [-88.923, 55.0, -2.0, 1.0, -0.47], [-88.923, 87.0, -2.0, 1.0, -0.47], [-83.692, 55.0, -2.0, 1.0, -0.47], [-83.692, 87.0, -2.0, 1.0, -0.47], [-78.462, 55.0, -2.0, 1.0, -0.47], [-78.462, 87.0, -2.0, 1.0, -0.47], [-73.231, 55.0, -2.0, 1.0, -0.47], [-73.231, 87.0, -2.0, 1.0, -0.47], [-68.0, 55.0, -2.0, 1.0, -0.47], [-68.0, 87.0, -2.0, 1.0, -0.47], [-136.0, 60.333, -2.0, 1.0, -0.47], [-68.0, 60.333, -2.0, 1.0, -0.47], [-136.0, 65.667, -2.0, 1.0, -0.47], [-68.0, 65.667, -2.0, 1.0, -0.47], [-136.0, 71.0, -2.0, 1.0, -0.47], [-68.0, 71.0, -2.0, 1.0, -0.47], [-136.0, 76.333, -2.0, 1.0, -0.47], [-68.0, 76.333, -2.0, 1.0, -0.47], [-136.0, 81.667, -2.0, 1.0, -0.47], [-68.0, 81.667, -2.0, 1.0, -0.47], [-61.75, -78.0, -2.5, 1.2, -0.175], [-61.75, -49.0, -2.5, 1.2, -0.175], [-58.062, -78.0, -2.5, 1.2, -0.175], [-58.062, -49.0, -2.5, 1.2, -0.175], [-54.375, -78.0, -2.5, 1.2, -0.175], [-54.375, -49.0, -2.5, 1.2, -0.175], [-50.688, -78.0, -2.5, 1.2, -0.175], [-50.688, -49.0, -2.5, 1.2, -0.175], [-47.0, -78.0, -2.5, 1.2, -0.175], [-47.0, -49.0, -2.5, 1.2, -0.175], [-61.75, -74.778, -2.5, 1.2, -0.175], [-47.0, -74.778, -2.5, 1.2, -0.175], [-61.75, -71.556, -2.5, 1.2, -0.175], [-47.0, -71.556, -2.5, 1.2, -0.175], [-61.75, -68.333, -2.5, 1.2, -0.175], [-47.0, -68.333, -2.5, 1.2, -0.175], [-61.75, -65.111, -2.5, 1.2, -0.175], [-47.0, -65.111, -2.5, 1.2, -0.175], [-61.75, -61.889, -2.5, 1.2, -0.175], [-47.0, -61.889, -2.5, 1.2, -0.175], [-61.75, -58.667, -2.5, 1.2, -0.175], [-47.0, -58.667, -2.5, 1.2, -0.175], [-61.75, -55.444, -2.5, 1.2, -0.175], [-47.0, -55.444, -2.5, 1.2, -0.175], [-61.75, -52.222, -2.5, 1.2, -0.175], [-47.0, -52.222, -2.5, 1.2, -0.175], [-54.0, -93.0, -4.5, -6.1, -0.1], [-54.0, -85.0, -4.5, -6.1, -0.1], [-51.0, -93.0, -4.5, -6.1, -0.1], [-51.0, -85.0, -4.5, -6.1, -0.1], [-48.0, -93.0, -4.5, -6.1, -0.1], [-48.0, -85.0, -4.5, -6.1, -0.1], [-45.0, -85.0, -4.5, -6.1, -0.1], [-54.0, -89.0, -4.5, -6.1, -0.1], [-45.0, -89.0, -4.5, -6.1, -0.1], [-37.0, -163.0, 5.7, 3.1, 0.52], [-37.0, -101.0, 5.7, 3.1, 0.52], [-30.7, -163.0, 5.7, 3.1, 0.52], [-30.7, -101.0, 5.7, 3.1, 0.52], [-24.4, -163.0, 5.7, 3.1, 0.52], [-24.4, -101.0, 5.7, 3.1, 0.52], [-18.1, -163.0, 5.7, 3.1, 0.52], [-18.1, -101.0, 5.7, 3.1, 0.52], [-11.8, -163.0, 5.7, 3.1, 0.52], [-11.8, -101.0, 5.7, 3.1, 0.52], [-5.5, -163.0, 5.7, 3.1, 0.52], [-5.5, -101.0, 5.7, 3.1, 0.52], [0.8, -163.0, 5.7, 3.1, 0.52], [0.8, -101.0, 5.7, 3.1, 0.52], [7.1, -163.0, 5.7, 3.1, 0.52], [7.1, -101.0, 5.7, 3.1, 0.52], [13.4, -163.0, 5.7, 3.1, 0.52], [13.4, -101.0, 5.7, 3.1, 0.52], [19.7, -163.0, 5.7, 3.1, 0.52], [19.7, -101.0, 5.7, 3.1, 0.52], [26.0, -163.0, 5.7, 3.1, 0.52], [26.0, -101.0, 5.7, 3.1, 0.52], [-37.0, -156.8, 5.7, 3.1, 0.52], [26.0, -156.8, 5.7, 3.1, 0.52], [-37.0, -150.6, 5.7, 3.1, 0.52], [26.0, -150.6, 5.7, 3.1, 0.52], [-37.0, -144.4, 5.7, 3.1, 0.52], [26.0, -144.4, 5.7, 3.1, 0.52], [-37.0, -138.2, 5.7, 3.1, 0.52], [26.0, -138.2, 5.7, 3.1, 0.52], [-37.0, -132.0, 5.7, 3.1, 0.52], [26.0, -132.0, 5.7, 3.1, 0.52], [-37.0, -125.8, 5.7, 3.1, 0.52], [26.0, -125.8, 5.7, 3.1, 0.52], [-37.0, -119.6, 5.7, 3.1, 0.52], [26.0, -119.6, 5.7, 3.1, 0.52], [-37.0, -113.4, 5.7, 3.1, 0.52], [26.0, -113.4, 5.7, 3.1, 0.52], [-37.0, -107.2, 5.7, 3.1, 0.52], [26.0, -107.2, 5.7, 3.1, 0.52], [55.0, -201.0, -16.92841, 9.68641, 0.55], [55.0, -116.0, -3.38636, 8.60073, 0.55], [62.286, -201.0, -17.02147, 8.52562, 0.55], [62.286, -116.0, -3.47943, 7.43994, 0.55], [69.571, -201.0, -17.11452, 7.36498, 0.55], [69.571, -116.0, -3.57247, 6.2793, 0.55], [76.857, -201.0, -17.20758, 6.20419, 0.55], [76.857, -116.0, -3.66554, 5.11851, 0.55], [84.143, -201.0, -17.30065, 5.0434, 0.55], [84.143, -116.0, -3.7586, 3.95772, 0.55], [91.429, -201.0, -17.39371, 3.88261, 0.55], [91.429, -116.0, -3.85166, 2.79693, 0.55], [98.714, -201.0, -17.48676, 2.72197, 0.55], [98.714, -116.0, -3.94471, 1.63629, 0.55], [106.0, -201.0, -17.57982, 1.56118, 0.55], [106.0, -116.0, -4.03777, 0.4755, 0.55], [55.0, -193.917, -15.79996, 9.59594, 0.55], [106.0, -193.917, -16.45137, 1.47071, 0.55], [55.0, -186.833, -14.67135, 9.50546, 0.55], [106.0, -186.833, -15.32276, 1.38023, 0.55], [55.0, -179.75, -13.5429, 9.41499, 0.55], [106.0, -179.75, -14.19431, 1.28976, 0.55], [55.0, -172.667, -12.41445, 9.32452, 0.55], [106.0, -172.667, -13.06586, 1.19929, 0.55], [55.0, -165.583, -11.28584, 9.23404, 0.55], [106.0, -165.583, -11.93725, 1.10881, 0.55], [55.0, -158.5, -10.15739, 9.14357, 0.55], [106.0, -158.5, -10.8088, 1.01834, 0.55], [55.0, -151.417, -9.02894, 9.0531, 0.55], [106.0, -151.417, -9.68035, 0.92787, 0.55], [55.0, -144.333, -7.90033, 8.96262, 0.55], [106.0, -144.333, -8.55173, 0.83739, 0.55], [55.0, -137.25, -6.77188, 8.87215, 0.55], [106.0, -137.25, -7.42328, 0.74692, 0.55], [55.0, -130.167, -5.64342, 8.78168, 0.55], [106.0, -130.167, -6.29483, 0.65645, 0.55], [55.0, -123.083, -4.51481, 8.6912, 0.55], [106.0, -123.083, -5.16622, 0.56597, 0.55], [55.0, -91.0, 0.0, 1.0, 0.55], [55.0, 139.0, 0.0, 1.0, 0.55], [69.333, -91.0, 0.0, 1.0, 0.55], [69.333, 139.0, 0.0, 1.0, 0.55], [83.667, -91.0, 0.0, 1.0, 0.55], [83.667, 139.0, 0.0, 1.0, 0.55], [98.0, -91.0, 0.0, 1.0, 0.55], [98.0, 139.0, 0.0, 1.0, 0.55], [55.0, -78.895, 0.0, 1.0, 0.55], [98.0, -78.895, 0.0, 1.0, 0.55], [55.0, -66.789, 0.0, 1.0, 0.55], [98.0, -66.789, 0.0, 1.0, 0.55], [55.0, -54.684, 0.0, 1.0, 0.55], [98.0, -54.684, 0.0, 1.0, 0.55], [55.0, -42.579, 0.0, 1.0, 0.55], [98.0, -42.579, 0.0, 1.0, 0.55], [55.0, -30.474, 0.0, 1.0, 0.55], [98.0, -30.474, 0.0, 1.0, 0.55], [55.0, -18.368, 0.0, 1.0, 0.55], [98.0, -18.368, 0.0, 1.0, 0.55], [55.0, -6.263, 0.0, 1.0, 0.55], [98.0, -6.263, 0.0, 1.0, 0.55], [55.0, 5.842, 0.0, 1.0, 0.55], [98.0, 5.842, 0.0, 1.0, 0.55], [55.0, 17.947, 0.0, 1.0, 0.55], [98.0, 17.947, 0.0, 1.0, 0.55], [55.0, 30.053, 0.0, 1.0, 0.55], [98.0, 30.053, 0.0, 1.0, 0.55], [55.0, 42.158, 0.0, 1.0, 0.55], [98.0, 42.158, 0.0, 1.0, 0.55], [55.0, 54.263, 0.0, 1.0, 0.55], [98.0, 54.263, 0.0, 1.0, 0.55], [55.0, 66.368, 0.0, 1.0, 0.55], [98.0, 66.368, 0.0, 1.0, 0.55], [55.0, 78.474, 0.0, 1.0, 0.55], [98.0, 78.474, 0.0, 1.0, 0.55], [55.0, 90.579, 0.0, 1.0, 0.55], [98.0, 90.579, 0.0, 1.0, 0.55], [55.0, 102.684, 0.0, 1.0, 0.55], [98.0, 102.684, 0.0, 1.0, 0.55], [55.0, 114.789, 0.0, 1.0, 0.55], [98.0, 114.789, 0.0, 1.0, 0.55], [55.0, 126.895, 0.0, 1.0, 0.55], [98.0, 126.895, 0.0, 1.0, 0.55], [-24.0, -91.0, 0.0, 0.0, -0.5], [-24.0, 91.0, 0.0, 0.0, -0.5], [-12.0, -91.0, 0.0, 0.0, -0.175], [-12.0, 91.0, 0.0, 0.0, -0.175], [12.0, -91.0, 0.0, 0.0, -0.175], [12.0, 91.0, 0.0, 0.0, -0.175], [24.0, -91.0, 0.0, 0.0, -0.5], [24.0, 91.0, 0.0, 0.0, -0.5], [-24.0, -80.889, 0.0, 0.0, -0.175], [24.0, -80.889, 0.0, 0.0, -0.175], [-24.0, -70.778, 0.0, 0.0, -0.175], [24.0, -70.778, 0.0, 0.0, -0.175], [-24.0, -60.667, 0.0, 0.0, -0.175], [24.0, -60.667, 0.0, 0.0, -0.175], [-24.0, -50.556, 0.0, 0.0, -0.175], [24.0, -50.556, 0.0, 0.0, -0.175], [-24.0, -40.444, 0.0, 0.0, -0.175], [24.0, -40.444, 0.0, 0.0, -0.175], [-24.0, -30.333, 0.0, 0.0, -0.175], [24.0, -30.333, 0.0, 0.0, -0.175], [-24.0, -20.222, 0.0, 0.0, -0.175], [24.0, -20.222, 0.0, 0.0, -0.175], [-24.0, -10.111, 0.0, 0.0, -0.175], [24.0, -10.111, 0.0, 0.0, -0.175], [-24.0, 0.0, 0.0, 0.0, -0.175], [24.0, 0.0, 0.0, 0.0, -0.175], [-24.0, 10.111, 0.0, 0.0, -0.175], [24.0, 10.111, 0.0, 0.0, -0.175], [-24.0, 20.222, 0.0, 0.0, -0.175], [24.0, 20.222, 0.0, 0.0, -0.175], [-24.0, 30.333, 0.0, 0.0, -0.175], [24.0, 30.333, 0.0, 0.0, -0.175], [-24.0, 40.444, 0.0, 0.0, -0.175], [24.0, 40.444, 0.0, 0.0, -0.175], [-24.0, 50.556, 0.0, 0.0, -0.175], [24.0, 50.556, 0.0, 0.0, -0.175], [-24.0, 60.667, 0.0, 0.0, -0.175], [24.0, 60.667, 0.0, 0.0, -0.175], [-24.0, 70.778, 0.0, 0.0, -0.175], [24.0, 70.778, 0.0, 0.0, -0.175], [-24.0, 80.889, 0.0, 0.0, -0.175], [24.0, 80.889, 0.0, 0.0, -0.175], [-48.0, -153.0, 2.0, 2.0, 0.52], [-48.0, -123.0, 2.0, 2.0, 0.52], [-41.0, -153.0, 2.0, 2.0, 0.52], [-41.0, -123.0, 2.0, 2.0, 0.52], [-34.0, -153.0, 5.7, 3.1, 0.52], [-34.0, -123.0, 5.7, 3.1, 0.52], [-48.0, -148.0, 2.0, 2.0, 0.52], [-34.0, -148.0, 5.7, 3.1, 0.52], [-48.0, -143.0, 2.0, 2.0, 0.52], [-34.0, -143.0, 5.7, 3.1, 0.52], [-48.0, -138.0, 2.0, 2.0, 0.52], [-34.0, -138.0, 5.7, 3.1, 0.52], [-48.0, -133.0, 2.0, 2.0, 0.52], [-34.0, -133.0, 5.7, 3.1, 0.52], [-48.0, -128.0, 2.0, 2.0, 0.52], [-34.0, -128.0, 5.7, 3.1, 0.52], [-201.0, -232.0, -1.0, 1.0, -1.85], [-201.0, -176.0, -1.0, 1.0, -1.85], [-185.625, -232.0, -1.0, 1.0, -1.85], [-185.625, -176.0, -1.0, 1.0, -1.85], [-170.25, -232.0, -1.0, 1.0, -1.85], [-170.25, -176.0, -1.0, 1.0, -1.85], [-154.875, -232.0, -1.0, 1.0, -1.85], [-154.875, -176.0, -1.0, 1.0, -1.85], [-139.5, -232.0, -1.0, 1.0, -1.85], [-139.5, -176.0, -1.0, 1.0, -1.85], [-124.125, -232.0, -1.0, 1.0, -1.85], [-124.125, -176.0, -1.0, 1.0, -1.85], [-108.75, -232.0, -1.0, 1.0, -1.85], [-108.75, -176.0, -1.0, 1.0, -1.85], [-93.375, -232.0, -1.0, 1.0, -1.85], [-93.375, -176.0, -1.0, 1.0, -1.85], [-78.0, -232.0, -1.0, 1.0, -1.85], [-78.0, -176.0, -1.0, 1.0, -1.85], [-201.0, -218.0, -1.0, 1.0, -1.85], [-78.0, -218.0, -1.0, 1.0, -1.85], [-201.0, -204.0, -1.0, 1.0, -1.85], [-78.0, -204.0, -1.0, 1.0, -1.85], [-201.0, -190.0, -1.0, 1.0, -1.85], [-78.0, -190.0, -1.0, 1.0, -1.85], [46.65, -46.8, 0.0, 0.0, -0.175], [46.65, 46.8, 0.0, 0.0, -0.175], [46.1752, -53.439, 0.0, 0.0, -0.175], [46.1752, 53.439, 0.0, 0.0, -0.175], [44.7603, -59.9428, 0.0, 0.0, -0.175], [44.7603, 59.9428, 0.0, 0.0, -0.175], [42.4343, -66.1791, 0.0, 0.0, -0.175], [42.4343, 66.1791, 0.0, 0.0, -0.175], [39.2445, -72.0209, 0.0, 0.0, -0.175], [39.2445, 72.0209, 0.0, 0.0, -0.175], [35.2557, -77.3493, 0.0, 0.0, -0.175], [35.2557, 77.3493, 0.0, 0.0, -0.175], [30.5493, -82.0557, 0.0, 0.0, -0.175], [30.5493, 82.0557, 0.0, 0.0, -0.175], [25.2209, -86.0445, 0.0, 0.0, -0.175], [25.2209, 86.0445, 0.0, 0.0, -0.175], [19.3791, -89.2343, 0.0, 0.0, -0.175], [19.3791, 89.2343, 0.0, 0.0, -0.175], [13.1428, -91.5603, 0.0, 0.0, -0.175], [13.1428, 91.5603, 0.0, 0.0, -0.175], [6.639, -92.9752, 0.0, 0.0, -0.175], [6.639, 92.9752, 0.0, 0.0, -0.175], [0.0, -93.45, 0.0, 0.0, -0.175], [0.0, 93.45, 0.0, 0.0, -0.175], [-6.639, -92.9752, 0.0, 0.0, -0.175], [-6.639, 92.9752, 0.0, 0.0, -0.175], [-13.1428, -91.5603, 0.0, 0.0, -0.175], [-13.1428, 91.5603, 0.0, 0.0, -0.175], [-19.3791, -89.2343, 0.0, 0.0, -0.175], [-19.3791, 89.2343, 0.0, 0.0, -0.175], [-25.2209, -86.0445, 0.0, 0.0, -0.175], [-25.2209, 86.0445, 0.0, 0.0, -0.175], [-30.5493, -82.0557, 0.0, 0.0, -0.175], [-30.5493, 82.0557, 0.0, 0.0, -0.175], [-35.2557, -77.3493, 0.0, 0.0, -0.175], [-35.2557, 77.3493, 0.0, 0.0, -0.175], [-39.2445, -72.0209, 0.0, 0.0, -0.175], [-39.2445, 72.0209, 0.0, 0.0, -0.175], [-42.4343, -66.1791, 0.0, 0.0, -0.175], [-42.4343, 66.1791, 0.0, 0.0, -0.175], [-44.7603, -59.9428, 0.0, 0.0, -0.175], [-44.7603, 59.9428, 0.0, 0.0, -0.175], [-46.1752, -53.439, 0.0, 0.0, -0.175], [-46.1752, 53.439, 0.0, 0.0, -0.175], [-46.65, -46.8, 0.0, 0.0, -0.175], [-46.65, 46.8, 0.0, 0.0, -0.175], [-374.0, -189.0, 0.5, -2.0, -2.6], [-374.0, -167.0, 0.5, -2.0, -2.6], [-367.0, -189.0, 0.5, -2.0, -2.6], [-367.0, -167.0, 0.5, -2.0, -2.6], [-360.0, -189.0, 0.5, -2.0, -2.6], [-360.0, -167.0, 0.5, -2.0, -2.6], [-353.0, -189.0, 0.5, -2.0, -2.6], [-353.0, -167.0, 0.5, -2.0, -2.6], [-346.0, -189.0, 0.5, -2.0, -2.6], [-346.0, -167.0, 0.5, -2.0, -2.6], [-374.0, -181.667, 0.5, -2.0, -2.6], [-346.0, -181.667, 0.5, -2.0, -2.6], [-374.0, -174.333, 0.5, -2.0, -2.6], [-346.0, -174.333, 0.5, -2.0, -2.6], [-224.0, -57.0, 0.5, -2.0, -2.6], [-224.0, 53.0, 0.5, -2.0, -2.6], [-220.0, -57.0, 0.5, -2.0, -2.6], [-224.0, -52.0, 0.5, -2.0, -2.6], [-220.0, -52.0, 0.5, -2.0, -2.6], [-224.0, -47.0, 0.5, -2.0, -2.6], [-220.0, -47.0, 0.5, -2.0, -2.6], [-224.0, -42.0, 0.5, -2.0, -2.6], [-220.0, -42.0, 0.5, -2.0, -2.6], [-224.0, -37.0, 0.5, -2.0, -2.6], [-220.0, -37.0, 0.5, -2.0, -2.6], [-224.0, -32.0, 0.5, -2.0, -2.6], [-220.0, -32.0, 0.5, -2.0, -2.6], [-224.0, -27.0, 0.5, -2.0, -2.6], [-220.0, -27.0, 0.5, -2.0, -2.6], [-224.0, -22.0, 0.5, -2.0, -2.6], [-220.0, -22.0, 0.5, -2.0, -2.6], [-224.0, -17.0, 0.5, -2.0, -2.6], [-220.0, -17.0, 0.5, -2.0, -2.6], [-224.0, -12.0, 0.5, -2.0, -2.6], [-220.0, -12.0, 0.5, -2.0, -2.6], [-224.0, -7.0, 0.5, -2.0, -2.6], [-220.0, -7.0, 0.5, -2.0, -2.6], [-224.0, -2.0, 0.5, -2.0, -2.6], [-220.0, -2.0, 0.5, -2.0, -2.6], [-224.0, 3.0, 0.5, -2.0, -2.6], [-220.0, 3.0, 0.5, -2.0, -2.6], [-224.0, 8.0, 0.5, -2.0, -2.6], [-220.0, 8.0, 0.5, -2.0, -2.6], [-224.0, 13.0, 0.5, -2.0, -2.6], [-220.0, 13.0, 0.5, -2.0, -2.6], [-224.0, 18.0, 0.5, -2.0, -2.6], [-220.0, 18.0, 0.5, -2.0, -2.6], [-224.0, 23.0, 0.5, -2.0, -2.6], [-220.0, 23.0, 0.5, -2.0, -2.6], [-224.0, 28.0, 0.5, -2.0, -2.6], [-220.0, 28.0, 0.5, -2.0, -2.6], [-224.0, 33.0, 0.5, -2.0, -2.6], [-220.0, 33.0, 0.5, -2.0, -2.6], [-224.0, 38.0, 0.5, -2.0, -2.6], [-220.0, 38.0, 0.5, -2.0, -2.6], [-224.0, 43.0, 0.5, -2.0, -2.6], [-220.0, 43.0, 0.5, -2.0, -2.6], [-224.0, 48.0, 0.5, -2.0, -2.6], [-220.0, 48.0, 0.5, -2.0, -2.6], [-220.0, 53.0, 0.5, -2.0, -2.6], [27.0, 78.0, 0.0, 0.0, -0.175], [27.0, 120.0, 0.0, 1.0, 0.55], [34.333, 78.0, 0.0, 0.0, -0.175], [34.333, 120.0, 0.0, 1.0, 0.55], [41.667, 78.0, 0.0, 1.0, 0.55], [41.667, 120.0, 0.0, 1.0, 0.55], [49.0, 78.0, 0.0, 1.0, 0.55], [49.0, 120.0, 0.0, 1.0, 0.55], [27.0, 84.0, 0.0, 0.0, -0.175], [49.0, 84.0, 0.0, 1.0, 0.55], [27.0, 90.0, 0.0, 1.0, 0.55], [49.0, 90.0, 0.0, 1.0, 0.55], [27.0, 96.0, 0.0, 1.0, 0.55], [49.0, 96.0, 0.0, 1.0, 0.55], [27.0, 102.0, 0.0, 1.0, 0.55], [49.0, 102.0, 0.0, 1.0, 0.55], [27.0, 108.0, 0.0, 1.0, 0.55], [49.0, 108.0, 0.0, 1.0, 0.55], [27.0, 114.0, 0.0, 1.0, 0.55], [49.0, 114.0, 0.0, 1.0, 0.55], [-216.0, -63.0, -1.0, -3.0, -0.975], [-216.0, 49.0, -1.0, -3.0, -0.975], [-213.0, -63.0, -1.0, -3.0, -0.975], [-216.0, -59.0, -1.0, -3.0, -0.975], [-213.0, -59.0, -1.0, -3.0, -0.975], [-216.0, -55.0, -1.0, -3.0, -0.975], [-213.0, -55.0, -1.0, -3.0, -0.975], [-216.0, -51.0, -1.0, -3.0, -0.975], [-213.0, -51.0, -1.0, -3.0, -0.975], [-216.0, -47.0, -1.0, -3.0, -0.975], [-213.0, -47.0, -1.0, -3.0, -0.975], [-216.0, -43.0, -1.0, -3.0, -0.975], [-213.0, -43.0, -1.0, -3.0, -0.975], [-216.0, -39.0, -1.0, -3.0, -0.975], [-213.0, -39.0, -1.0, -3.0, -0.975], [-216.0, -35.0, -1.0, -3.0, -0.975], [-213.0, -35.0, -1.0, -3.0, -0.975], [-216.0, -31.0, -1.0, -3.0, -0.975], [-213.0, -31.0, -1.0, -3.0, -0.975], [-216.0, -27.0, -1.0, -3.0, -0.975], [-213.0, -27.0, -1.0, -3.0, -0.975], [-216.0, -23.0, -1.0, -3.0, -0.975], [-213.0, -23.0, -1.0, -3.0, -0.975], [-216.0, -19.0, -1.0, -3.0, -0.975], [-213.0, -19.0, -1.0, -3.0, -0.975], [-216.0, -15.0, -1.0, -3.0, -0.975], [-213.0, -15.0, -1.0, -3.0, -0.975], [-216.0, -11.0, -1.0, -3.0, -0.975], [-213.0, -11.0, -1.0, -3.0, -0.975], [-216.0, -7.0, -1.0, -3.0, -0.975], [-213.0, -7.0, -1.0, -3.0, -0.975], [-216.0, -3.0, -1.0, -3.0, -0.975], [-213.0, -3.0, -1.0, -3.0, -0.975], [-216.0, 1.0, -1.0, -3.0, -0.975], [-213.0, 1.0, -1.0, -3.0, -0.975], [-216.0, 5.0, -1.0, -3.0, -0.975], [-213.0, 5.0, -1.0, -3.0, -0.975], [-216.0, 9.0, -1.0, -3.0, -0.975], [-213.0, 9.0, -1.0, -3.0, -0.975], [-216.0, 13.0, -1.0, -3.0, -0.975], [-213.0, 13.0, -1.0, -3.0, -0.975], [-216.0, 17.0, -1.0, -3.0, -0.975], [-213.0, 17.0, -1.0, -3.0, -0.975], [-216.0, 21.0, -1.0, -3.0, -0.975], [-213.0, 21.0, -1.0, -3.0, -0.975], [-216.0, 25.0, -1.0, -3.0, -0.975], [-213.0, 25.0, -1.0, -3.0, -0.975], [-216.0, 29.0, -1.0, -3.0, -0.975], [-213.0, 29.0, -1.0, -3.0, -0.975], [-216.0, 33.0, -1.0, -3.0, -0.975], [-213.0, 33.0, -1.0, -3.0, -0.975], [-216.0, 37.0, -1.0, -3.0, -0.975], [-213.0, 37.0, -1.0, -3.0, -0.975], [-216.0, 41.0, -1.0, -3.0, -0.975], [-213.0, 41.0, -1.0, -3.0, -0.975], [-216.0, 45.0, -1.0, -3.0, -0.975], [-213.0, 45.0, -1.0, -3.0, -0.975], [-213.0, 49.0, -1.0, -3.0, -0.975], [-48.5, -12.0, 0.0, 0.0, -0.175], [-48.5, 12.0, 0.0, 0.0, -0.175], [-45.0, -12.0, 0.0, 0.0, -0.175], [-45.0, 12.0, 0.0, 0.0, -0.175], [-48.5, -9.0, 0.0, 0.0, -0.175], [-45.0, -9.0, 0.0, 0.0, -0.175], [-48.5, -6.0, 0.0, 0.0, -0.175], [-45.0, -6.0, 0.0, 0.0, -0.175], [-48.5, -3.0, 0.0, 0.0, -0.175], [-45.0, -3.0, 0.0, 0.0, -0.175], [-48.5, 0.0, 0.0, 0.0, -0.175], [-45.0, 0.0, 0.0, 0.0, -0.175], [-48.5, 3.0, 0.0, 0.0, -0.175], [-45.0, 3.0, 0.0, 0.0, -0.175], [-48.5, 6.0, 0.0, 0.0, -0.175], [-45.0, 6.0, 0.0, 0.0, -0.175], [-48.5, 9.0, 0.0, 0.0, -0.175], [-45.0, 9.0, 0.0, 0.0, -0.175], [-58.0, -24.0, -2.5, 1.2, -0.575], [-58.0, 22.0, -2.5, 1.2, -0.575], [-53.0, -24.0, -2.5, 1.2, -0.575], [-53.0, 22.0, -2.5, 1.2, -0.575], [-58.0, -19.818, -2.5, 1.2, -0.575], [-53.0, -19.818, -2.5, 1.2, -0.575], [-58.0, -15.636, -2.5, 1.2, -0.575], [-53.0, -15.636, -2.5, 1.2, -0.575], [-58.0, -11.455, -2.5, 1.2, -0.575], [-53.0, -11.455, -2.5, 1.2, -0.575], [-58.0, -7.273, -2.5, 1.2, -0.575], [-53.0, -7.273, -2.5, 1.2, -0.575], [-58.0, -3.091, -2.5, 1.2, -0.575], [-53.0, -3.091, -2.5, 1.2, -0.575], [-58.0, 1.091, -2.5, 1.2, -0.575], [-53.0, 1.091, -2.5, 1.2, -0.575], [-58.0, 5.273, -2.5, 1.2, -0.575], [-53.0, 5.273, -2.5, 1.2, -0.575], [-58.0, 9.455, -2.5, 1.2, -0.575], [-53.0, 9.455, -2.5, 1.2, -0.575], [-58.0, 13.636, -2.5, 1.2, -0.575], [-53.0, 13.636, -2.5, 1.2, -0.575], [-58.0, 17.818, -2.5, 1.2, -0.575], [-53.0, 17.818, -2.5, 1.2, -0.575], [46.0, -42.0, 0.0, 0.0, -0.175], [46.0, 40.0, 0.0, 0.0, -0.175], [50.0, -42.0, 0.0, 0.0, -0.175], [46.0, -36.875, 0.0, 0.0, -0.175], [50.0, -36.875, 0.0, 0.0, -0.175], [46.0, -31.75, 0.0, 0.0, -0.175], [50.0, -31.75, 0.0, 0.0, -0.175], [46.0, -26.625, 0.0, 0.0, -0.175], [50.0, -26.625, 0.0, 0.0, -0.175], [46.0, -21.5, 0.0, 0.0, -0.175], [50.0, -21.5, 0.0, 0.0, -0.175], [46.0, -16.375, 0.0, 0.0, -0.175], [50.0, -16.375, 0.0, 0.0, -0.175], [46.0, -11.25, 0.0, 0.0, -0.175], [50.0, -11.25, 0.0, 0.0, -0.175], [46.0, -6.125, 0.0, 0.0, -0.175], [50.0, -6.125, 0.0, 0.0, -0.175], [46.0, -1.0, 0.0, 0.0, -0.175], [50.0, -1.0, 0.0, 0.0, -0.175], [46.0, 4.125, 0.0, 0.0, -0.175], [50.0, 4.125, 0.0, 0.0, -0.175], [46.0, 9.25, 0.0, 0.0, -0.175], [50.0, 9.25, 0.0, 0.0, -0.175], [46.0, 14.375, 0.0, 0.0, -0.175], [50.0, 14.375, 0.0, 0.0, -0.175], [46.0, 19.5, 0.0, 0.0, -0.175], [50.0, 19.5, 0.0, 0.0, -0.175], [46.0, 24.625, 0.0, 0.0, -0.175], [50.0, 24.625, 0.0, 0.0, -0.175], [46.0, 29.75, 0.0, 0.0, -0.175], [50.0, 29.75, 0.0, 0.0, -0.175], [46.0, 34.875, 0.0, 0.0, -0.175], [50.0, 34.875, 0.0, 0.0, -0.175], [50.0, 40.0, 0.0, 0.0, -0.175], [-111.0, -146.0, -0.6, -0.3, -0.775], [-111.0, -70.0, -0.6, -0.3, -0.775], [-110.0, -146.0, -0.6, -0.3, -0.775], [-111.0, -142.0, -0.6, -0.3, -0.775], [-110.0, -142.0, -0.6, -0.3, -0.775], [-111.0, -138.0, -0.6, -0.3, -0.775], [-110.0, -138.0, -0.6, -0.3, -0.775], [-111.0, -134.0, -0.6, -0.3, -0.775], [-110.0, -134.0, -0.6, -0.3, -0.775], [-111.0, -130.0, -0.6, -0.3, -0.775], [-110.0, -130.0, -0.6, -0.3, -0.775], [-111.0, -126.0, -0.6, -0.3, -0.775], [-110.0, -126.0, -0.6, -0.3, -0.775], [-111.0, -122.0, -0.6, -0.3, -0.775], [-110.0, -122.0, -0.6, -0.3, -0.775], [-111.0, -118.0, -0.6, -0.3, -0.775], [-110.0, -118.0, -0.6, -0.3, -0.775], [-111.0, -114.0, -0.6, -0.3, -0.775], [-110.0, -114.0, -0.6, -0.3, -0.775], [-111.0, -110.0, -0.6, -0.3, -0.775], [-110.0, -110.0, -0.6, -0.3, -0.775], [-111.0, -106.0, -0.6, -0.3, -0.775], [-110.0, -106.0, -0.6, -0.3, -0.775], [-111.0, -102.0, -0.6, -0.3, -0.775], [-110.0, -102.0, -0.6, -0.3, -0.775], [-111.0, -98.0, -0.6, -0.3, -0.775], [-110.0, -98.0, -0.6, -0.3, -0.775], [-111.0, -94.0, -0.6, -0.3, -0.775], [-110.0, -94.0, -0.6, -0.3, -0.775], [-111.0, -90.0, -0.6, -0.3, -0.775], [-110.0, -90.0, -0.6, -0.3, -0.775], [-111.0, -86.0, -0.6, -0.3, -0.775], [-110.0, -86.0, -0.6, -0.3, -0.775], [-111.0, -82.0, -0.6, -0.3, -0.775], [-110.0, -82.0, -0.6, -0.3, -0.775], [-111.0, -78.0, -0.6, -0.3, -0.775], [-110.0, -78.0, -0.6, -0.3, -0.775], [-111.0, -74.0, -0.6, -0.3, -0.775], [-110.0, -74.0, -0.6, -0.3, -0.775], [-110.0, -70.0, -0.6, -0.3, -0.775], [51.0, -181.0, -13.69096, 10.06823, 0.55], [51.0, -123.0, -4.4505, 9.32741, 0.55], [56.0, -181.0, -13.75482, 9.27164, 0.55], [56.0, -123.0, -4.51436, 8.53082, 0.55], [51.0, -175.727, -12.85087, 10.00088, 0.55], [56.0, -175.727, -12.91473, 9.20429, 0.55], [51.0, -170.455, -12.01095, 9.93354, 0.55], [56.0, -170.455, -12.07481, 9.13695, 0.55], [51.0, -165.182, -11.17086, 9.86619, 0.55], [56.0, -165.182, -11.23472, 9.0696, 0.55], [51.0, -159.909, -10.33078, 9.79884, 0.55], [56.0, -159.909, -10.39464, 9.00225, 0.55], [51.0, -154.636, -9.49069, 9.73149, 0.55], [56.0, -154.636, -9.55455, 8.9349, 0.55], [51.0, -149.364, -8.65077, 9.66415, 0.55], [56.0, -149.364, -8.71463, 8.86756, 0.55], [51.0, -144.091, -7.81068, 9.5968, 0.55], [56.0, -144.091, -7.87454, 8.80021, 0.55], [51.0, -138.818, -6.9706, 9.52945, 0.55], [56.0, -138.818, -7.03446, 8.73286, 0.55], [51.0, -133.545, -6.13051, 9.4621, 0.55], [56.0, -133.545, -6.19437, 8.66551, 0.55], [51.0, -128.273, -5.29059, 9.39476, 0.55], [56.0, -128.273, -5.35445, 8.59817, 0.55], [-39.0, -164.0, 5.7, 3.1, 0.52], [-39.0, -120.0, 5.7, 3.1, 0.52], [-32.5, -164.0, 5.7, 3.1, 0.52], [-32.5, -120.0, 5.7, 3.1, 0.52], [-26.0, -164.0, 5.7, 3.1, 0.52], [-26.0, -120.0, 5.7, 3.1, 0.52], [-39.0, -158.5, 5.7, 3.1, 0.52], [-26.0, -158.5, 5.7, 3.1, 0.52], [-39.0, -153.0, 5.7, 3.1, 0.52], [-26.0, -153.0, 5.7, 3.1, 0.52], [-39.0, -147.5, 5.7, 3.1, 0.52], [-26.0, -147.5, 5.7, 3.1, 0.52], [-39.0, -142.0, 5.7, 3.1, 0.52], [-26.0, -142.0, 5.7, 3.1, 0.52], [-39.0, -136.5, 5.7, 3.1, 0.52], [-26.0, -136.5, 5.7, 3.1, 0.52], [-39.0, -131.0, 5.7, 3.1, 0.52], [-26.0, -131.0, 5.7, 3.1, 0.52], [-39.0, -125.5, 5.7, 3.1, 0.52], [-26.0, -125.5, 5.7, 3.1, 0.52], [0.04099, -102.69761, 5.7, 3.1, 0.52], [1.45009, -98.95402, 5.7, 3.1, 0.52], [6.03073, -104.95217, 5.7, 3.1, 0.52], [7.43983, -101.20858, 5.7, 3.1, 0.52], [8.84892, -97.46499, 5.7, 3.1, 0.52], [10.33586, -106.57263, 5.7, 3.1, 0.52], [11.74495, -102.82904, 5.7, 3.1, 0.52], [13.15405, -99.08545, 5.7, 3.1, 0.52], [14.64098, -108.19309, 5.7, 3.1, 0.52], [16.05008, -104.4495, 5.7, 3.1, 0.52], [17.45917, -100.70591, 5.7, 3.1, 0.52], [20.63072, -110.44764, 5.7, 3.1, 0.52], [22.03982, -106.70406, 5.7, 3.1, 0.52], [23.44891, -102.96047, 5.7, 3.1, 0.52], [35.0, 82.0, 0.0, 1.0, 0.55], [35.0, 85.0, 0.0, 1.0, 0.55], [40.0, 82.0, 0.0, 1.0, 0.55], [40.0, 85.0, 0.0, 1.0, 0.55], [49.0, 82.0, 0.0, 1.0, 0.55], [49.0, 85.0, 0.0, 1.0, 0.55], [-484.0, -25.5, 0.5, -2.0, -2.6], [-484.0, -35.5, 0.5, -2.0, -2.6], [-484.0, -44.3, 0.5, -2.0, -2.6], [-479.0, -24.40244, 0.5, -2.0, -2.6], [-479.0, -34.40244, 0.5, -2.0, -2.6], [-479.0, -43.20244, 0.5, -2.0, -2.6], [-474.0, -23.30488, 0.5, -2.0, -2.6], [-474.0, -33.30488, 0.5, -2.0, -2.6], [-474.0, -42.10488, 0.5, -2.0, -2.6], [-469.0, -22.20732, 0.5, -2.0, -2.6], [-469.0, -32.20732, 0.5, -2.0, -2.6], [-469.0, -41.00732, 0.5, -2.0, -2.6], [-464.0, -21.10976, 0.5, -2.0, -2.6], [-464.0, -31.10976, 0.5, -2.0, -2.6], [-464.0, -39.90976, 0.5, -2.0, -2.6], [-459.0, -20.0122, 0.5, -2.0, -2.6], [-459.0, -30.0122, 0.5, -2.0, -2.6], [-459.0, -38.8122, 0.5, -2.0, -2.6], [-454.0, -18.91463, 0.5, -2.0, -2.6], [-454.0, -28.91463, 0.5, -2.0, -2.6], [-454.0, -37.71463, 0.5, -2.0, -2.6], [-449.0, -17.81707, 0.5, -2.0, -2.6], [-449.0, -27.81707, 0.5, -2.0, -2.6], [-449.0, -36.61707, 0.5, -2.0, -2.6], [-444.0, -16.71951, 0.5, -2.0, -2.6], [-444.0, -26.71951, 0.5, -2.0, -2.6], [-444.0, -35.51951, 0.5, -2.0, -2.6], [-443.0, -16.5, 0.5, -2.0, -2.6], [-443.0, -26.5, 0.5, -2.0, -2.6], [-443.0, -35.3, 0.5, -2.0, -2.6], [-439.0, -16.40244, 0.5, -2.0, -2.6], [-439.0, -26.40244, 0.5, -2.0, -2.6], [-439.0, -35.20244, 0.5, -2.0, -2.6], [-434.0, -16.28049, 0.5, -2.0, -2.6], [-434.0, -26.28049, 0.5, -2.0, -2.6], [-434.0, -35.08049, 0.5, -2.0, -2.6], [-429.0, -16.15854, 0.5, -2.0, -2.6], [-429.0, -26.15854, 0.5, -2.0, -2.6], [-429.0, -34.95854, 0.5, -2.0, -2.6], [-424.0, -16.03659, 0.5, -2.0, -2.6], [-424.0, -26.03659, 0.5, -2.0, -2.6], [-424.0, -34.83659, 0.5, -2.0, -2.6], [-419.0, -15.91463, 0.5, -2.0, -2.6], [-419.0, -25.91463, 0.5, -2.0, -2.6], [-419.0, -34.71463, 0.5, -2.0, -2.6], [-414.0, -15.79268, 0.5, -2.0, -2.6], [-414.0, -25.79268, 0.5, -2.0, -2.6], [-414.0, -34.59268, 0.5, -2.0, -2.6], [-409.0, -15.67073, 0.5, -2.0, -2.6], [-409.0, -25.67073, 0.5, -2.0, -2.6], [-409.0, -34.47073, 0.5, -2.0, -2.6], [-404.0, -15.54878, 0.5, -2.0, -2.6], [-404.0, -25.54878, 0.5, -2.0, -2.6], [-404.0, -34.34878, 0.5, -2.0, -2.6], [-402.0, -15.5, 0.5, -2.0, -2.6], [-402.0, -25.5, 0.5, -2.0, -2.6], [-402.0, -34.3, 0.5, -2.0, -2.6], [-399.0, -14.68182, 0.5, -2.0, -2.6], [-399.0, -24.68182, 0.5, -2.0, -2.6], [-399.0, -33.48182, 0.5, -2.0, -2.6], [-394.0, -13.31818, 0.5, -2.0, -2.6], [-394.0, -23.31818, 0.5, -2.0, -2.6], [-394.0, -32.11818, 0.5, -2.0, -2.6], [-391.0, -12.5, 0.5, -2.0, -2.6], [-391.0, -22.5, 0.5, -2.0, -2.6], [-391.0, -31.3, 0.5, -2.0, -2.6], [-389.0, -11.71429, 0.5, -2.0, -2.6], [-389.0, -21.71429, 0.5, -2.0, -2.6], [-389.0, -30.51429, 0.5, -2.0, -2.6], [-384.0, -9.75, 0.5, -2.0, -2.6], [-384.0, -19.75, 0.5, -2.0, -2.6], [-384.0, -28.55, 0.5, -2.0, -2.6], [-379.0, -7.78571, 0.5, -2.0, -2.6], [-379.0, -17.78571, 0.5, -2.0, -2.6], [-379.0, -26.58571, 0.5, -2.0, -2.6], [-377.0, -7.0, 0.5, -2.0, -2.6], [-377.0, -17.0, 0.5, -2.0, -2.6], [-377.0, -25.8, 0.5, -2.0, -2.6], [-374.0, -5.5, 0.5, -2.0, -2.6], [-374.0, -15.5, 0.5, -2.0, -2.6], [-374.0, -24.3, 0.5, -2.0, -2.6], [-369.0, -3.0, 0.5, -2.0, -2.6], [-369.0, -13.0, 0.5, -2.0, -2.6], [-369.0, -21.8, 0.5, -2.0, -2.6], [-364.0, -0.5, 0.5, -2.0, -2.6], [-364.0, -10.5, 0.5, -2.0, -2.6], [-364.0, -19.3, 0.5, -2.0, -2.6], [-359.0, 2.0, 0.5, -2.0, -2.6], [-359.0, -8.0, 0.5, -2.0, -2.6], [-359.0, -16.8, 0.5, -2.0, -2.6], [-354.0, 4.5, 0.5, -2.0, -2.6], [-354.0, -5.5, 0.5, -2.0, -2.6], [-354.0, -14.3, 0.5, -2.0, -2.6], [-349.0, 7.0, 0.5, -2.0, -2.6], [-349.0, -3.0, 0.5, -2.0, -2.6], [-349.0, -11.8, 0.5, -2.0, -2.6], [-344.0, 9.5, 0.5, -2.0, -2.6], [-344.0, -0.5, 0.5, -2.0, -2.6], [-344.0, -9.3, 0.5, -2.0, -2.6], [-339.0, 12.0, 0.5, -2.0, -2.6], [-339.0, 2.0, 0.5, -2.0, -2.6], [-339.0, -6.8, 0.5, -2.0, -2.6], [-335.0, 14.0, 0.5, -2.0, -2.6], [-335.0, 4.0, 0.5, -2.0, -2.6], [-335.0, -4.8, 0.5, -2.0, -2.6], [-334.0, 14.51974, 0.5, -2.0, -2.6], [-334.0, 4.51974, 0.5, -2.0, -2.6], [-334.0, -4.28026, 0.5, -2.0, -2.6], [-329.0, 17.11842, 0.5, -2.0, -2.6], [-329.0, 7.11842, 0.5, -2.0, -2.6], [-329.0, -1.68158, 0.5, -2.0, -2.6], [-324.0, 19.71711, 0.5, -2.0, -2.6], [-324.0, 9.71711, 0.5, -2.0, -2.6], [-324.0, 0.91711, 0.5, -2.0, -2.6], [-319.0, 22.31579, 0.5, -2.0, -2.6], [-319.0, 12.31579, 0.5, -2.0, -2.6], [-319.0, 3.51579, 0.5, -2.0, -2.6], [-314.0, 24.91447, 0.5, -2.0, -2.6], [-314.0, 14.91447, 0.5, -2.0, -2.6], [-314.0, 6.11447, 0.5, -2.0, -2.6], [-309.0, 27.51316, 0.5, -2.0, -2.6], [-309.0, 17.51316, 0.5, -2.0, -2.6], [-309.0, 8.71316, 0.5, -2.0, -2.6], [-304.0, 30.11184, 0.5, -2.0, -2.6], [-304.0, 20.11184, 0.5, -2.0, -2.6], [-304.0, 11.31184, 0.5, -2.0, -2.6], [-299.0, 32.71053, 0.5, -2.0, -2.6], [-299.0, 22.71053, 0.5, -2.0, -2.6], [-299.0, 13.91053, 0.5, -2.0, -2.6], [-294.0, 35.30921, 0.5, -2.0, -2.6], [-294.0, 25.30921, 0.5, -2.0, -2.6], [-294.0, 16.50921, 0.5, -2.0, -2.6], [-289.0, 37.90789, 0.5, -2.0, -2.6], [-289.0, 27.90789, 0.5, -2.0, -2.6], [-289.0, 19.10789, 0.5, -2.0, -2.6], [-284.0, 40.50658, 0.5, -2.0, -2.6], [-284.0, 30.50658, 0.5, -2.0, -2.6], [-284.0, 21.70658, 0.5, -2.0, -2.6], [-279.0, 43.10526, 0.5, -2.0, -2.6], [-279.0, 33.10526, 0.5, -2.0, -2.6], [-279.0, 24.30526, 0.5, -2.0, -2.6], [-274.0, 45.70395, 0.5, -2.0, -2.6], [-274.0, 35.70395, 0.5, -2.0, -2.6], [-274.0, 26.90395, 0.5, -2.0, -2.6], [-269.0, 48.30263, 0.5, -2.0, -2.6], [-269.0, 38.30263, 0.5, -2.0, -2.6], [-269.0, 29.50263, 0.5, -2.0, -2.6], [-264.0, 50.90132, 0.5, -2.0, -2.6], [-264.0, 40.90132, 0.5, -2.0, -2.6], [-264.0, 32.10132, 0.5, -2.0, -2.6], [-259.0, 53.5, 0.5, -2.0, -2.6], [-259.0, 43.5, 0.5, -2.0, -2.6], [-259.0, 34.7, 0.5, -2.0, -2.6], [-254.0, 56.09868, 0.5, -2.0, -2.6], [-254.0, 46.09868, 0.5, -2.0, -2.6], [-254.0, 37.29868, 0.5, -2.0, -2.6], [-249.0, 58.69737, 0.5, -2.0, -2.6], [-249.0, 48.69737, 0.5, -2.0, -2.6], [-249.0, 39.89737, 0.5, -2.0, -2.6], [-244.0, 61.29605, 0.5, -2.0, -2.6], [-244.0, 51.29605, 0.5, -2.0, -2.6], [-244.0, 42.49605, 0.5, -2.0, -2.6], [-239.0, 63.89474, 0.5, -2.0, -2.6], [-239.0, 53.89474, 0.5, -2.0, -2.6], [-239.0, 45.09474, 0.5, -2.0, -2.6], [-234.0, 66.49342, 0.5, -2.0, -2.6], [-234.0, 56.49342, 0.5, -2.0, -2.6], [-234.0, 47.69342, 0.5, -2.0, -2.6], [-229.0, 69.09211, 0.5, -2.0, -2.6], [-229.0, 59.09211, 0.5, -2.0, -2.6], [-229.0, 50.29211, 0.5, -2.0, -2.6], [-224.0, 71.69079, 0.5, -2.0, -2.6], [-224.0, 61.69079, 0.5, -2.0, -2.6], [-224.0, 52.89079, 0.5, -2.0, -2.6], [-223.0, 72.21053, 0.5, -2.0, -2.6], [-223.0, 62.21053, 0.5, -2.0, -2.6], [-223.0, 53.41053, 0.5, -2.0, -2.6], [-219.0, 74.28947, 0.39865, -1.87838, -2.4864], [-219.0, 64.28947, 0.39865, -1.87838, -2.4864], [-219.0, 55.48947, 0.39865, -1.87838, -2.4864], [-214.0, 76.88816, 0.22973, -1.67568, -2.3444], [-214.0, 66.88816, 0.22973, -1.67568, -2.3444], [-214.0, 58.08816, 0.22973, -1.67568, -2.3444], [-209.0, 79.48684, 0.06081, -1.47297, -2.2024], [-209.0, 69.48684, 0.06081, -1.47297, -2.2024], [-209.0, 60.68684, 0.06081, -1.47297, -2.2024], [-204.0, 82.08553, -0.10811, -1.27027, -2.0604], [-204.0, 72.08553, -0.10811, -1.27027, -2.0604], [-204.0, 63.28553, -0.10811, -1.27027, -2.0604], [-199.0, 84.68421, -0.27703, -1.06757, -1.9184], [-199.0, 74.68421, -0.27703, -1.06757, -1.9184], [-199.0, 65.88421, -0.27703, -1.06757, -1.9184], [-194.0, 87.28289, -0.44595, -0.86486, -1.7764], [-194.0, 77.28289, -0.44595, -0.86486, -1.7764], [-194.0, 68.48289, -0.44595, -0.86486, -1.7764], [-189.0, 89.88158, -0.61486, -0.66216, -1.6344], [-189.0, 79.88158, -0.61486, -0.66216, -1.6344], [-189.0, 71.08158, -0.61486, -0.66216, -1.6344], [-184.0, 92.48026, -0.78378, -0.45946, -1.4924], [-184.0, 82.48026, -0.78378, -0.45946, -1.4924], [-184.0, 73.68026, -0.78378, -0.45946, -1.4924], [-183.0, 93.0, -0.81757, -0.41892, -1.464], [-183.0, 83.0, -0.81757, -0.41892, -1.464], [-183.0, 74.2, -0.81757, -0.41892, -1.464], [-179.0, 94.35294, -0.9527, -0.25676, -1.3504], [-179.0, 84.35294, -0.9527, -0.25676, -1.3504], [-179.0, 75.55294, -0.9527, -0.25676, -1.3504], [-174.0, 96.04412, -1.12162, -0.05405, -1.2084], [-174.0, 86.04412, -1.12162, -0.05405, -1.2084], [-174.0, 77.24412, -1.12162, -0.05405, -1.2084], [-169.0, 97.73529, -1.29054, 0.14865, -1.0664], [-169.0, 87.73529, -1.29054, 0.14865, -1.0664], [-169.0, 78.93529, -1.29054, 0.14865, -1.0664], [-164.0, 99.42647, -1.45946, 0.35135, -0.9244], [-164.0, 89.42647, -1.45946, 0.35135, -0.9244], [-164.0, 80.62647, -1.45946, 0.35135, -0.9244], [-159.0, 101.11765, -1.62838, 0.55405, -0.7824], [-159.0, 91.11765, -1.62838, 0.55405, -0.7824], [-159.0, 82.31765, -1.62838, 0.55405, -0.7824], [-154.0, 102.80882, -1.7973, 0.75676, -0.6404], [-154.0, 92.80882, -1.7973, 0.75676, -0.6404], [-154.0, 84.00882, -1.7973, 0.75676, -0.6404], [-149.0, 104.5, -1.96622, 0.95946, -0.4984], [-149.0, 94.5, -1.96622, 0.95946, -0.4984], [-149.0, 85.7, -1.96622, 0.95946, -0.4984], [-148.0, 104.71034, -2.0, 1.0, -0.47], [-148.0, 94.71034, -2.0, 1.0, -0.47], [-148.0, 85.91034, -2.0, 1.0, -0.47], [-144.0, 105.55172, -2.0, 1.0, -0.47], [-144.0, 95.55172, -2.0, 1.0, -0.47], [-144.0, 86.75172, -2.0, 1.0, -0.47], [-139.0, 106.60345, -2.0, 1.0, -0.47], [-139.0, 96.60345, -2.0, 1.0, -0.47], [-139.0, 87.80345, -2.0, 1.0, -0.47], [-134.0, 107.65517, -2.0, 1.0, -0.47], [-134.0, 97.65517, -2.0, 1.0, -0.47], [-134.0, 88.85517, -2.0, 1.0, -0.47], [-129.0, 108.7069, -2.0, 1.0, -0.47], [-129.0, 98.7069, -2.0, 1.0, -0.47], [-129.0, 89.9069, -2.0, 1.0, -0.47], [-124.0, 109.75862, -2.0, 1.0, -0.47], [-124.0, 99.75862, -2.0, 1.0, -0.47], [-124.0, 90.95862, -2.0, 1.0, -0.47], [-120.0, 110.6, -2.0, 1.0, -0.47], [-120.0, 100.6, -2.0, 1.0, -0.47], [-120.0, 91.8, -2.0, 1.0, -0.47], [-119.0, 110.76951, -2.0, 1.0, -0.47], [-119.0, 100.76951, -2.0, 1.0, -0.47], [-119.0, 91.96951, -2.0, 1.0, -0.47], [-114.0, 111.61707, -2.0, 1.0, -0.47], [-114.0, 101.61707, -2.0, 1.0, -0.47], [-114.0, 92.81707, -2.0, 1.0, -0.47], [-109.0, 112.46463, -2.0, 1.0, -0.47], [-109.0, 102.46463, -2.0, 1.0, -0.47], [-109.0, 93.66463, -2.0, 1.0, -0.47], [-104.0, 113.3122, -2.0, 1.0, -0.47], [-104.0, 103.3122, -2.0, 1.0, -0.47], [-104.0, 94.5122, -2.0, 1.0, -0.47], [-99.0, 114.15976, -2.0, 1.0, -0.47], [-99.0, 104.15976, -2.0, 1.0, -0.47], [-99.0, 95.35976, -2.0, 1.0, -0.47], [-94.0, 115.00732, -2.0, 1.0, -0.47], [-94.0, 105.00732, -2.0, 1.0, -0.47], [-94.0, 96.20732, -2.0, 1.0, -0.47], [-89.0, 115.85488, -2.0, 1.0, -0.47], [-89.0, 105.85488, -2.0, 1.0, -0.47], [-89.0, 97.05488, -2.0, 1.0, -0.47], [-84.0, 116.70244, -2.0, 1.0, -0.47], [-84.0, 106.70244, -2.0, 1.0, -0.47], [-84.0, 97.90244, -2.0, 1.0, -0.47], [-79.0, 117.55, -2.0, 1.0, -0.47], [-79.0, 107.55, -2.0, 1.0, -0.47], [-79.0, 98.75, -2.0, 1.0, -0.47], [-74.0, 118.39756, -2.0, 1.0, -0.47], [-74.0, 108.39756, -2.0, 1.0, -0.47], [-74.0, 99.59756, -2.0, 1.0, -0.47], [-69.0, 119.24512, -2.0, 1.0, -0.47], [-69.0, 109.24512, -2.0, 1.0, -0.47], [-69.0, 100.44512, -2.0, 1.0, -0.47], [-68.0, 119.41463, -2.0, 1.0, -0.47], [-68.0, 109.41463, -2.0, 1.0, -0.47], [-68.0, 100.61463, -2.0, 1.0, -0.47], [-64.0, 120.09268, -1.91429, 1.0, -0.3993], [-64.0, 110.09268, -1.91429, 1.0, -0.3993], [-64.0, 101.29268, -1.91429, 1.0, -0.3993], [-59.0, 120.94024, -1.77143, 1.0, -0.311], [-59.0, 110.94024, -1.77143, 1.0, -0.311], [-59.0, 102.14024, -1.77143, 1.0, -0.311], [-54.0, 121.7878, -1.62857, 1.0, -0.2227], [-54.0, 111.7878, -1.62857, 1.0, -0.2227], [-54.0, 102.9878, -1.62857, 1.0, -0.2227], [-49.0, 122.63537, -1.48571, 1.0, -0.1343], [-49.0, 112.63537, -1.48571, 1.0, -0.1343], [-49.0, 103.83537, -1.48571, 1.0, -0.1343], [-44.0, 123.48293, -1.34286, 1.0, -0.046], [-44.0, 113.48293, -1.34286, 1.0, -0.046], [-44.0, 104.68293, -1.34286, 1.0, -0.046], [-39.0, 124.33049, -1.2, 1.0, 0.0423], [-39.0, 114.33049, -1.2, 1.0, 0.0423], [-39.0, 105.53049, -1.2, 1.0, 0.0423], [-38.0, 124.5, -1.17143, 1.0, 0.06], [-38.0, 114.5, -1.17143, 1.0, 0.06], [-38.0, 105.7, -1.17143, 1.0, 0.06], [-34.0, 125.20545, -1.05714, 1.0, 0.0956], [-34.0, 115.20545, -1.05714, 1.0, 0.0956], [-34.0, 106.40545, -1.05714, 1.0, 0.0956], [-29.0, 126.08727, -0.91429, 1.0, 0.1402], [-29.0, 116.08727, -0.91429, 1.0, 0.1402], [-29.0, 107.28727, -0.91429, 1.0, 0.1402], [-24.0, 126.96909, -0.77143, 1.0, 0.1847], [-24.0, 116.96909, -0.77143, 1.0, 0.1847], [-24.0, 108.16909, -0.77143, 1.0, 0.1847], [-19.0, 127.85091, -0.62857, 1.0, 0.2293], [-19.0, 117.85091, -0.62857, 1.0, 0.2293], [-19.0, 109.05091, -0.62857, 1.0, 0.2293], [-14.0, 128.73273, -0.48571, 1.0, 0.2738], [-14.0, 118.73273, -0.48571, 1.0, 0.2738], [-14.0, 109.93273, -0.48571, 1.0, 0.2738], [-9.0, 129.61455, -0.34286, 1.0, 0.3184], [-9.0, 119.61455, -0.34286, 1.0, 0.3184], [-9.0, 110.81455, -0.34286, 1.0, 0.3184], [-4.0, 130.49636, -0.2, 1.0, 0.3629], [-4.0, 120.49636, -0.2, 1.0, 0.3629], [-4.0, 111.69636, -0.2, 1.0, 0.3629], [1.0, 131.37818, -0.05714, 1.0, 0.4075], [1.0, 121.37818, -0.05714, 1.0, 0.4075], [1.0, 112.57818, -0.05714, 1.0, 0.4075], [6.0, 132.26, 0.0, 1.0, 0.452], [6.0, 122.26, 0.0, 1.0, 0.452], [6.0, 113.46, 0.0, 1.0, 0.452], [11.0, 133.14182, 0.0, 1.0, 0.4965], [11.0, 123.14182, 0.0, 1.0, 0.4965], [11.0, 114.34182, 0.0, 1.0, 0.4965], [16.0, 134.02364, 0.0, 1.0, 0.5411], [16.0, 124.02364, 0.0, 1.0, 0.5411], [16.0, 115.22364, 0.0, 1.0, 0.5411], [17.0, 134.2, 0.0, 1.0, 0.55], [17.0, 124.2, 0.0, 1.0, 0.55], [17.0, 115.4, 0.0, 1.0, 0.55], [21.0, 134.81714, 0.0, 1.0, 0.55], [21.0, 124.81714, 0.0, 1.0, 0.55], [21.0, 116.01714, 0.0, 1.0, 0.55], [26.0, 135.58857, 0.0, 1.0, 0.55], [26.0, 125.58857, 0.0, 1.0, 0.55], [26.0, 116.78857, 0.0, 1.0, 0.55], [31.0, 136.36, 0.0, 1.0, 0.55], [31.0, 126.36, 0.0, 1.0, 0.55], [31.0, 117.56, 0.0, 1.0, 0.55], [36.0, 137.13143, 0.0, 1.0, 0.55], [36.0, 127.13143, 0.0, 1.0, 0.55], [36.0, 118.33143, 0.0, 1.0, 0.55], [41.0, 137.90286, 0.0, 1.0, 0.55], [41.0, 127.90286, 0.0, 1.0, 0.55], [41.0, 119.10286, 0.0, 1.0, 0.55], [46.0, 138.67429, 0.0, 1.0, 0.55], [46.0, 128.67429, 0.0, 1.0, 0.55], [46.0, 119.87429, 0.0, 1.0, 0.55], [51.0, 139.44571, 0.0, 1.0, 0.55], [51.0, 129.44571, 0.0, 1.0, 0.55], [51.0, 120.64571, 0.0, 1.0, 0.55], [56.0, 140.21714, 0.0, 1.0, 0.55], [56.0, 130.21714, 0.0, 1.0, 0.55], [56.0, 121.41714, 0.0, 1.0, 0.55], [61.0, 140.98857, 0.0, 1.0, 0.55], [61.0, 130.98857, 0.0, 1.0, 0.55], [61.0, 122.18857, 0.0, 1.0, 0.55], [66.0, 141.76, 0.0, 1.0, 0.55], [66.0, 131.76, 0.0, 1.0, 0.55], [66.0, 122.96, 0.0, 1.0, 0.55], [71.0, 142.53143, 0.0, 1.0, 0.55], [71.0, 132.53143, 0.0, 1.0, 0.55], [71.0, 123.73143, 0.0, 1.0, 0.55], [76.0, 143.30286, 0.0, 1.0, 0.55], [76.0, 133.30286, 0.0, 1.0, 0.55], [76.0, 124.50286, 0.0, 1.0, 0.55], [81.0, 144.07429, 0.0, 1.0, 0.55], [81.0, 134.07429, 0.0, 1.0, 0.55], [81.0, 125.27429, 0.0, 1.0, 0.55], [86.0, 144.84571, 0.0, 1.0, 0.55], [86.0, 134.84571, 0.0, 1.0, 0.55], [86.0, 126.04571, 0.0, 1.0, 0.55], [87.0, 145.0, 0.0, 1.0, 0.55], [87.0, 135.0, 0.0, 1.0, 0.55], [87.0, 126.2, 0.0, 1.0, 0.55]],cells=[[187, 1, 0], [2, 310, 0], [225, 310, 2], [3, 895, 2], [1606, 1609, 1], [215, 185, 0], [697, 699, 187], [695, 697, 187], [699, 697, 200], [697, 695, 200], [185, 216, 623], [215, 216, 185], [221, 310, 225], [886, 888, 107], [186, 187, 0], [185, 186, 0], [186, 691, 187], [701, 699, 200], [201, 701, 200], [699, 701, 187], [216, 625, 623], [719, 216, 215], [221, 311, 310], [694, 692, 552], [692, 694, 184], [694, 167, 184], [903, 901, 2], [894, 249, 2], [935, 895, 3], [935, 933, 895], [1669, 3, 1], [693, 695, 187], [691, 693, 187], [695, 693, 200], [693, 190, 200], [190, 693, 691], [689, 186, 687], [186, 689, 691], [681, 185, 623], [681, 683, 185], [625, 681, 623], [685, 186, 185], [683, 685, 185], [186, 685, 687], [217, 719, 215], [217, 215, 0], [312, 217, 0], [629, 685, 683], [229, 225, 2], [233, 229, 2], [229, 1020, 225], [229, 233, 1024], [929, 927, 895], [927, 929, 922], [955, 953, 3], [915, 913, 2], [909, 907, 2], [111, 108, 901], [903, 111, 901], [111, 909, 110], [909, 111, 907], [892, 249, 894], [897, 894, 2], [897, 892, 894], [892, 897, 108], [886, 250, 888], [250, 249, 888], [982, 16, 984], [16, 982, 983], [193, 202, 190], [636, 638, 1], [630, 713, 632], [628, 630, 1], [630, 632, 1], [219, 217, 312], [259, 219, 312], [627, 625, 216], [629, 627, 216], [627, 629, 683], [681, 627, 683], [627, 681, 625], [685, 189, 687], [629, 189, 685], [189, 689, 687], [189, 190, 691], [689, 189, 691], [228, 227, 1042], [227, 228, 677], [515, 513, 552], [554, 694, 552], [554, 556, 694], [513, 554, 552], [556, 554, 511], [554, 513, 511], [509, 556, 511], [509, 1170, 55], [556, 696, 694], [696, 167, 694], [654, 656, 1], [656, 658, 1], [660, 1606, 1], [658, 660, 1], [175, 749, 755], [666, 1537, 668], [666, 1594, 664], [1591, 1594, 666], [1594, 1597, 664], [375, 982, 984], [933, 931, 895], [931, 929, 895], [924, 927, 922], [120, 924, 922], [927, 924, 895], [113, 1359, 110], [909, 113, 110], [117, 120, 922], [117, 893, 895], [924, 117, 895], [117, 924, 120], [991, 16, 989], [16, 991, 990], [955, 131, 953], [131, 128, 949], [959, 961, 1791], [961, 959, 3], [957, 1779, 956], [957, 955, 3], [959, 957, 3], [895, 917, 2], [917, 915, 2], [893, 917, 895], [913, 911, 2], [911, 909, 2], [911, 113, 909], [111, 905, 907], [905, 111, 903], [907, 905, 2], [905, 903, 2], [890, 892, 108], [890, 108, 107], [888, 890, 107], [249, 890, 888], [892, 890, 249], [108, 899, 901], [897, 899, 108], [901, 899, 2], [899, 897, 2], [110, 1346, 107], [884, 886, 107], [884, 250, 886], [231, 230, 1024], [1040, 231, 1042], [227, 1040, 1042], [241, 237, 2], [237, 233, 2], [237, 1030, 233], [245, 241, 2], [249, 245, 2], [1036, 237, 241], [1272, 142, 932], [941, 125, 126], [142, 121, 932], [121, 934, 932], [16, 21, 989], [16, 11, 984], [1720, 1723, 3], [1723, 1720, 1724], [1720, 1721, 1724], [1722, 1721, 1718], [1725, 1721, 1722], [1721, 1725, 1724], [1621, 1624, 1], [796, 1085, 798], [39, 445, 447], [1657, 1660, 1], [1660, 1663, 1], [1666, 1669, 1], [1663, 1666, 1], [707, 705, 201], [705, 707, 187], [709, 707, 201], [187, 709, 1], [707, 709, 187], [715, 630, 628], [630, 715, 713], [713, 715, 1], [219, 725, 217], [631, 189, 629], [189, 631, 188], [631, 633, 188], [633, 631, 719], [719, 631, 216], [631, 629, 216], [720, 188, 747], [720, 189, 188], [224, 675, 320], [675, 224, 677], [1020, 226, 225], [513, 456, 511], [1170, 753, 55], [696, 558, 55], [558, 696, 556], [558, 509, 55], [509, 558, 556], [183, 696, 55], [696, 183, 167], [660, 662, 1606], [662, 660, 1519], [169, 704, 176], [704, 169, 175], [166, 1548, 1545], [1548, 173, 1551], [313, 314, 317], [313, 259, 312], [314, 313, 310], [310, 313, 0], [313, 312, 0], [224, 223, 677], [223, 227, 677], [178, 716, 718], [716, 178, 714], [178, 177, 714], [6, 1237, 379], [445, 1266, 447], [1265, 1263, 1242], [1242, 1263, 1240], [404, 537, 406], [915, 114, 913], [114, 911, 913], [911, 114, 113], [917, 114, 915], [114, 917, 893], [117, 891, 893], [891, 114, 893], [113, 891, 889], [114, 891, 113], [128, 947, 949], [947, 945, 3], [949, 947, 3], [954, 131, 955], [131, 132, 953], [132, 131, 949], [131, 948, 128], [948, 127, 128], [948, 131, 130], [948, 950, 140], [950, 948, 130], [1729, 1732, 3], [1752, 1749, 1168], [1748, 1745, 1749], [1785, 957, 959], [1783, 1786, 3], [1786, 1789, 3], [1789, 135, 3], [1765, 1768, 3], [1778, 1775, 1779], [113, 1361, 1359], [1346, 106, 107], [106, 1346, 898], [106, 884, 107], [109, 1346, 110], [898, 1344, 252], [1346, 1344, 898], [229, 1022, 1020], [1022, 229, 1024], [230, 1022, 1024], [239, 1030, 238], [1036, 1034, 237], [1034, 239, 238], [242, 1036, 241], [1043, 1041, 243], [239, 1041, 1043], [945, 943, 3], [943, 941, 3], [128, 943, 945], [125, 943, 128], [943, 125, 941], [125, 939, 126], [939, 941, 126], [941, 939, 3], [1274, 1272, 932], [934, 1274, 932], [1276, 1274, 934], [935, 123, 933], [121, 122, 934], [122, 123, 935], [122, 931, 933], [123, 122, 933], [931, 122, 929], [122, 142, 930], [122, 121, 142], [985, 16, 983], [985, 21, 16], [376, 985, 983], [988, 16, 990], [988, 11, 16], [374, 376, 983], [374, 981, 372], [981, 374, 983], [942, 125, 128], [125, 942, 124], [127, 942, 128], [1706, 143, 1703], [143, 1708, 1705], [1714, 1715, 1718], [1719, 1722, 1718], [1715, 1719, 1718], [1725, 1728, 1724], [1726, 1729, 3], [1723, 1726, 3], [1726, 1730, 1729], [1609, 1612, 1], [1612, 1615, 1], [1618, 1621, 1], [1615, 1618, 1], [1627, 1630, 1], [1624, 1627, 1], [1654, 1657, 1], [1651, 1654, 1], [1645, 1648, 1], [1648, 1651, 1], [1636, 1639, 1], [1642, 1645, 1], [1639, 1642, 1], [796, 1087, 1085], [1087, 43, 1089], [448, 446, 39], [465, 1214, 48], [465, 463, 1214], [463, 1216, 1214], [1709, 1706, 1710], [143, 1709, 1712], [1709, 143, 1706], [1707, 963, 1710], [1706, 1707, 1710], [1707, 1706, 1703], [1667, 1666, 1663], [1696, 1699, 3], [1693, 1696, 3], [1675, 1678, 3], [1678, 1681, 3], [1681, 1678, 1682], [190, 1410, 200], [202, 1410, 190], [1410, 201, 200], [1411, 634, 632], [632, 634, 1], [634, 636, 1], [204, 202, 193], [1452, 204, 1455], [196, 204, 193], [703, 701, 201], [705, 703, 201], [701, 703, 187], [703, 705, 187], [713, 711, 632], [711, 713, 1], [709, 711, 1], [717, 715, 628], [717, 624, 1], [715, 717, 1], [220, 647, 645], [725, 723, 217], [188, 637, 747], [720, 722, 189], [722, 720, 747], [682, 675, 677], [213, 688, 184], [686, 688, 213], [226, 1038, 227], [1038, 1040, 227], [1038, 226, 1020], [1022, 1038, 1020], [1038, 1022, 230], [1038, 230, 231], [1040, 1038, 231], [525, 468, 58], [424, 404, 406], [474, 50, 477], [50, 474, 531], [517, 460, 515], [1175, 1177, 760], [47, 466, 48], [483, 466, 468], [468, 466, 58], [710, 177, 176], [704, 706, 176], [753, 751, 55], [749, 751, 755], [175, 698, 749], [183, 698, 175], [698, 183, 55], [751, 698, 55], [698, 751, 749], [662, 1525, 664], [662, 1603, 1606], [1523, 1519, 1520], [1523, 1527, 1526], [638, 640, 1], [640, 642, 1], [644, 646, 1], [642, 644, 1], [646, 644, 1450], [652, 654, 1], [650, 652, 1], [652, 154, 654], [652, 650, 154], [1453, 646, 1450], [1453, 1456, 646], [1456, 648, 646], [650, 648, 154], [646, 648, 1], [648, 650, 1], [702, 704, 175], [172, 169, 176], [165, 172, 166], [172, 165, 169], [170, 1548, 166], [1548, 170, 173], [170, 172, 173], [172, 170, 166], [315, 314, 310], [301, 318, 314], [263, 262, 313], [271, 313, 317], [223, 300, 222], [663, 206, 661], [1588, 666, 668], [1588, 1591, 666], [461, 1218, 463], [1594, 1598, 1597], [1575, 178, 718], [672, 1567, 1570], [1567, 678, 1570], [790, 804, 792], [1698, 8, 1701], [963, 1077, 1075], [1707, 1077, 963], [400, 402, 1085], [1085, 402, 798], [402, 800, 798], [800, 402, 8], [1244, 1265, 1242], [394, 392, 994], [453, 392, 1089], [392, 394, 1089], [392, 992, 994], [992, 392, 390], [1239, 1237, 6], [1241, 1239, 6], [443, 445, 39], [239, 1035, 1033], [1035, 239, 1043], [57, 521, 519], [57, 525, 58], [517, 57, 519], [525, 57, 527], [51, 493, 48], [472, 474, 477], [129, 128, 945], [947, 129, 945], [129, 947, 128], [952, 950, 130], [950, 952, 1156], [131, 952, 130], [954, 952, 131], [132, 951, 953], [951, 132, 949], [953, 951, 3], [951, 949, 3], [1754, 1757, 1753], [138, 1745, 1748], [1788, 959, 1791], [1788, 1785, 959], [957, 1782, 1779], [1785, 1782, 957], [1782, 1778, 1779], [1782, 1781, 1778], [1781, 1782, 1785], [1790, 135, 1789], [961, 1790, 1791], [925, 961, 3], [135, 925, 3], [925, 1790, 961], [1790, 925, 135], [1757, 1756, 1753], [1753, 1756, 3], [1760, 1756, 1757], [1765, 919, 1768], [1774, 1777, 3], [1768, 1771, 3], [1771, 1774, 3], [1761, 1758, 1167], [1776, 1775, 1772], [1773, 1776, 1772], [1775, 1776, 1779], [1779, 1776, 956], [958, 1773, 1770], [958, 1167, 956], [1776, 958, 956], [958, 1776, 1773], [1767, 958, 1770], [919, 1769, 1772], [928, 122, 930], [122, 928, 929], [353, 975, 973], [20, 347, 975], [347, 20, 15], [980, 15, 981], [15, 980, 978], [978, 980, 369], [880, 251, 250], [1359, 1357, 110], [233, 1026, 1024], [1030, 1028, 233], [1028, 1026, 233], [1026, 1028, 234], [248, 247, 252], [247, 251, 252], [858, 860, 863], [858, 248, 252], [860, 858, 252], [1032, 1034, 238], [1034, 1032, 237], [1030, 1032, 238], [237, 1032, 1030], [1039, 242, 243], [1041, 1039, 243], [242, 1039, 1036], [1039, 1034, 1036], [1034, 1039, 239], [1039, 1041, 239], [992, 17, 994], [994, 17, 12], [17, 995, 22], [937, 122, 935], [122, 937, 125], [937, 939, 125], [937, 935, 3], [939, 937, 3], [987, 985, 380], [985, 987, 21], [21, 987, 989], [987, 383, 989], [985, 378, 380], [378, 985, 376], [988, 986, 11], [11, 986, 984], [986, 379, 984], [986, 6, 379], [382, 1241, 6], [986, 382, 6], [382, 986, 988], [382, 384, 1245], [382, 988, 384], [1275, 1277, 372], [1277, 374, 372], [141, 938, 124], [1045, 948, 140], [1071, 1725, 1722], [1717, 1714, 1718], [1721, 1717, 1718], [1717, 1721, 1720], [1717, 1720, 3], [1714, 1717, 3], [1714, 1711, 1715], [1715, 1711, 1712], [1711, 143, 1712], [1711, 1708, 143], [1711, 1714, 3], [1705, 1711, 3], [1708, 1711, 1705], [1716, 1715, 1712], [1716, 1719, 1715], [1719, 1716, 963], [1727, 1723, 1724], [1727, 1726, 1723], [1726, 1727, 1730], [1728, 1727, 1724], [1730, 1727, 1731], [1727, 1728, 1731], [1660, 1664, 1663], [1664, 1667, 1663], [1630, 1633, 1], [1633, 1636, 1], [787, 789, 798], [800, 787, 798], [1678, 1679, 1682], [1675, 1679, 1678], [1679, 1675, 1676], [398, 400, 1085], [1087, 398, 1085], [398, 998, 400], [1247, 449, 447], [449, 39, 447], [789, 88, 798], [88, 796, 798], [39, 444, 442], [446, 444, 39], [493, 495, 48], [495, 493, 442], [444, 495, 442], [539, 408, 406], [537, 539, 406], [1625, 1624, 1621], [1218, 500, 463], [500, 1216, 463], [1139, 716, 714], [1217, 500, 1218], [786, 1671, 784], [1671, 786, 1674], [1702, 1705, 3], [1699, 1702, 3], [1702, 143, 1705], [143, 1702, 1703], [1702, 1699, 1703], [1687, 1690, 3], [1690, 1693, 3], [1669, 1672, 3], [1672, 1675, 3], [1673, 1672, 1669], [1675, 1672, 1676], [1672, 1673, 1676], [1684, 1687, 3], [1681, 1684, 3], [1684, 1688, 1687], [647, 730, 645], [730, 647, 732], [192, 730, 732], [730, 192, 728], [192, 726, 728], [726, 192, 724], [192, 722, 724], [722, 192, 189], [647, 734, 732], [649, 220, 733], [220, 649, 647], [649, 734, 647], [1408, 709, 201], [1408, 711, 709], [1408, 1411, 632], [711, 1408, 632], [1413, 1410, 202], [626, 717, 628], [717, 626, 624], [626, 628, 1], [624, 626, 1], [220, 731, 733], [727, 220, 645], [727, 725, 219], [217, 721, 719], [723, 721, 217], [633, 635, 188], [635, 637, 188], [745, 637, 743], [639, 745, 743], [637, 745, 747], [745, 639, 747], [726, 191, 728], [191, 726, 724], [191, 730, 728], [730, 191, 645], [191, 643, 645], [643, 727, 645], [727, 643, 725], [228, 679, 677], [675, 684, 320], [682, 684, 675], [684, 686, 320], [57, 54, 548], [688, 690, 184], [690, 688, 548], [54, 690, 548], [690, 692, 184], [424, 35, 404], [35, 424, 477], [50, 35, 477], [426, 424, 406], [408, 426, 406], [426, 408, 428], [474, 529, 531], [529, 57, 531], [57, 529, 527], [529, 472, 527], [472, 529, 474], [462, 517, 519], [462, 460, 517], [1174, 456, 476], [1174, 44, 456], [509, 1172, 1170], [1172, 44, 1170], [1172, 509, 511], [456, 1172, 511], [44, 1172, 456], [1177, 1108, 760], [762, 1108, 1177], [1176, 1175, 476], [456, 1176, 476], [462, 1184, 460], [1180, 458, 460], [458, 456, 513], [458, 1176, 456], [458, 513, 515], [460, 458, 515], [1179, 762, 1177], [1179, 1181, 764], [177, 712, 714], [710, 712, 177], [1525, 1522, 1526], [1523, 1522, 1519], [1522, 1523, 1526], [1522, 662, 1519], [1522, 1525, 662], [1600, 1603, 662], [1597, 1600, 664], [1600, 662, 664], [155, 199, 208], [163, 214, 167], [167, 214, 184], [214, 213, 184], [211, 214, 163], [1530, 162, 1533], [1530, 1527, 162], [1527, 1530, 1526], [1524, 1523, 1520], [1524, 1527, 1523], [1527, 1524, 162], [152, 204, 196], [208, 198, 207], [199, 198, 208], [198, 206, 207], [1489, 1492, 154], [1486, 1489, 154], [1489, 1486, 1490], [1560, 173, 174], [1560, 1557, 173], [1554, 1557, 1553], [173, 1554, 1551], [1557, 1554, 173], [759, 761, 175], [761, 702, 175], [751, 1104, 755], [1104, 757, 755], [757, 1104, 179], [758, 1175, 760], [179, 758, 760], [169, 171, 175], [168, 171, 169], [171, 168, 167], [183, 171, 167], [171, 183, 175], [1541, 1542, 1545], [1542, 166, 1545], [1542, 1539, 166], [670, 1579, 668], [670, 1576, 1579], [1541, 1540, 1537], [1537, 1540, 668], [304, 301, 314], [315, 304, 314], [304, 305, 301], [305, 304, 308], [308, 307, 311], [311, 307, 310], [307, 315, 310], [304, 307, 308], [307, 304, 315], [313, 260, 259], [262, 260, 313], [260, 219, 259], [268, 263, 313], [271, 268, 313], [268, 269, 266], [269, 268, 271], [669, 667, 288], [673, 223, 224], [673, 671, 223], [673, 224, 320], [671, 294, 223], [663, 209, 206], [665, 209, 663], [209, 665, 667], [669, 209, 667], [667, 285, 288], [665, 285, 667], [319, 665, 663], [319, 663, 661], [1588, 1585, 1589], [1585, 1588, 668], [1586, 1583, 1587], [1585, 1586, 1589], [1576, 147, 1579], [147, 1586, 1579], [1586, 147, 1583], [459, 1593, 457], [1593, 459, 1596], [1220, 459, 1222], [459, 1220, 461], [1595, 1594, 1591], [1595, 1598, 1594], [1599, 1595, 1596], [1595, 1599, 1598], [459, 1599, 1596], [1599, 459, 461], [1571, 1567, 1568], [1567, 1571, 678], [1575, 1572, 178], [1572, 1571, 1568], [1571, 1572, 1575], [1567, 676, 1568], [676, 1567, 1564], [1549, 1552, 672], [670, 1549, 672], [1549, 670, 1546], [1563, 173, 177], [173, 1563, 174], [178, 1563, 177], [1556, 1560, 174], [1557, 1556, 1553], [1560, 1556, 1557], [1692, 794, 1695], [794, 1698, 1695], [794, 804, 8], [1698, 794, 8], [802, 800, 8], [804, 802, 8], [802, 804, 790], [1693, 1697, 1696], [1697, 1698, 1701], [8, 1079, 1701], [1079, 8, 1081], [1704, 1077, 1707], [1704, 1707, 1703], [1079, 1704, 1701], [1704, 1079, 1077], [1077, 1002, 1075], [451, 392, 453], [451, 449, 1247], [443, 441, 1262], [1258, 441, 42], [42, 441, 39], [441, 443, 39], [1264, 1266, 445], [443, 1264, 445], [1264, 443, 1262], [1261, 1238, 1240], [1263, 1261, 1240], [1266, 1268, 447], [1268, 1247, 447], [386, 988, 990], [988, 386, 384], [388, 386, 990], [992, 388, 990], [388, 992, 390], [244, 1043, 243], [535, 537, 404], [35, 535, 404], [535, 35, 50], [1029, 1031, 532], [688, 546, 548], [523, 57, 58], [57, 523, 521], [466, 523, 58], [523, 47, 521], [523, 466, 47], [57, 1329, 531], [489, 491, 48], [491, 51, 48], [436, 491, 489], [51, 36, 493], [434, 436, 489], [436, 434, 39], [434, 432, 39], [430, 483, 428], [432, 430, 39], [487, 489, 48], [487, 434, 489], [434, 487, 432], [470, 525, 527], [472, 470, 527], [525, 470, 468], [1734, 1730, 1731], [323, 137, 1063], [1749, 137, 1168], [952, 1406, 1156], [1047, 1045, 140], [950, 1049, 140], [1049, 1047, 140], [1751, 138, 1748], [1755, 1752, 1168], [138, 1741, 1745], [1738, 1741, 3], [1750, 1754, 1753], [138, 1750, 1747], [1750, 1751, 1754], [1751, 1750, 138], [1750, 1753, 3], [1747, 1750, 3], [1786, 923, 1789], [923, 1790, 1789], [923, 1786, 1783], [1762, 1765, 3], [1780, 1783, 3], [1777, 1780, 3], [1781, 921, 1778], [921, 1777, 1774], [1780, 921, 1781], [921, 1780, 1777], [921, 1775, 1778], [1771, 133, 1774], [133, 921, 1774], [921, 133, 1775], [1775, 133, 1772], [133, 919, 1772], [919, 133, 1768], [133, 1771, 1768], [1761, 1169, 1764], [1169, 1761, 1167], [958, 1169, 1167], [1169, 958, 1767], [1760, 1155, 1764], [1155, 1761, 1764], [1155, 1760, 1757], [1763, 1760, 1764], [928, 24, 926], [1363, 1361, 113], [347, 349, 975], [345, 15, 14], [345, 347, 15], [347, 345, 966], [15, 979, 981], [20, 979, 15], [368, 979, 366], [1064, 1392, 966], [884, 882, 250], [882, 880, 250], [106, 882, 884], [880, 882, 106], [880, 896, 251], [896, 898, 252], [251, 896, 252], [896, 106, 898], [896, 880, 106], [1355, 109, 110], [1357, 1355, 110], [908, 1357, 1359], [109, 1349, 1346], [1350, 860, 252], [1031, 235, 239], [235, 1031, 1029], [239, 235, 1030], [235, 1028, 1030], [1028, 235, 234], [1027, 235, 1029], [235, 1026, 234], [235, 1025, 231], [235, 1027, 1025], [235, 231, 1024], [1026, 235, 1024], [1372, 247, 248], [17, 346, 18], [17, 993, 995], [993, 393, 995], [993, 17, 992], [389, 993, 991], [382, 1243, 1241], [1243, 382, 1245], [1278, 1276, 934], [1281, 378, 376], [940, 141, 124], [942, 940, 124], [1302, 944, 127], [1300, 944, 1302], [944, 1300, 1298], [942, 944, 1298], [944, 942, 127], [995, 395, 397], [393, 395, 995], [395, 1045, 397], [946, 1302, 127], [948, 946, 127], [1045, 946, 948], [940, 1294, 1292], [1294, 940, 942], [383, 385, 989], [385, 1291, 1293], [1291, 385, 383], [30, 1071, 1722], [1719, 30, 1722], [30, 1719, 963], [1069, 1728, 1725], [1071, 1069, 1725], [1728, 1069, 1731], [1083, 402, 400], [998, 1083, 400], [8, 1083, 1081], [402, 1083, 8], [1713, 1716, 1712], [1713, 1709, 1710], [1709, 1713, 1712], [963, 1713, 1710], [1716, 1713, 963], [1642, 1646, 1645], [780, 86, 87], [782, 86, 784], [86, 782, 87], [1689, 1692, 1688], [1689, 794, 1692], [1680, 1679, 1676], [1680, 790, 792], [998, 996, 12], [398, 996, 998], [996, 994, 12], [7, 1087, 1089], [7, 398, 1087], [7, 996, 398], [88, 793, 796], [793, 1087, 796], [793, 43, 1087], [793, 423, 43], [423, 455, 43], [455, 453, 1089], [43, 455, 1089], [791, 88, 789], [791, 793, 88], [793, 791, 423], [499, 446, 448], [499, 467, 48], [414, 416, 39], [408, 410, 428], [410, 430, 428], [430, 410, 39], [539, 1305, 408], [1305, 410, 408], [1305, 1341, 61], [1305, 539, 1341], [37, 454, 405], [1618, 1622, 1621], [1622, 1625, 1621], [1625, 1622, 1626], [1627, 145, 1630], [145, 1633, 1630], [1633, 145, 1636], [471, 473, 1626], [473, 471, 505], [1617, 1614, 467], [1141, 182, 716], [1139, 1141, 716], [1137, 1139, 714], [1138, 1215, 1140], [1215, 1217, 1140], [1217, 1215, 500], [500, 1215, 1216], [1213, 1215, 1138], [786, 788, 1674], [788, 802, 790], [802, 788, 800], [788, 787, 800], [1664, 1668, 1667], [1668, 1671, 1667], [782, 1668, 87], [1671, 1668, 784], [1668, 782, 784], [1670, 1671, 1674], [1673, 1670, 1674], [1671, 1670, 1667], [1670, 1673, 1669], [1666, 1670, 1669], [1667, 1670, 1666], [1684, 1685, 1688], [1685, 1684, 1681], [1685, 1681, 1682], [1685, 1689, 1688], [742, 649, 733], [734, 194, 736], [649, 194, 734], [1413, 1409, 1410], [1410, 1409, 201], [1409, 1408, 201], [1444, 644, 642], [1446, 1449, 1445], [1449, 204, 1452], [1449, 1446, 204], [729, 731, 220], [727, 729, 220], [731, 729, 219], [729, 727, 219], [641, 723, 725], [643, 641, 725], [641, 643, 191], [641, 191, 724], [722, 641, 724], [639, 641, 747], [641, 722, 747], [637, 741, 743], [635, 741, 637], [741, 639, 743], [741, 641, 639], [741, 721, 723], [641, 741, 723], [255, 679, 228], [255, 682, 677], [679, 255, 677], [692, 550, 552], [550, 54, 57], [690, 550, 692], [550, 690, 54], [550, 57, 517], [550, 515, 552], [550, 517, 515], [424, 479, 477], [426, 479, 424], [479, 472, 477], [479, 470, 472], [1186, 464, 48], [462, 464, 1186], [464, 47, 48], [464, 462, 519], [521, 464, 519], [47, 464, 521], [1173, 753, 1170], [1175, 1173, 476], [1173, 1174, 476], [44, 1173, 1170], [1174, 1173, 44], [458, 1178, 1176], [702, 750, 704], [1184, 482, 1183], [482, 462, 1186], [482, 1184, 462], [1114, 754, 1183], [1184, 1182, 460], [708, 710, 176], [706, 708, 176], [1185, 1114, 1183], [1185, 482, 1186], [482, 1185, 1183], [1117, 706, 704], [1115, 1117, 704], [1531, 666, 664], [1538, 1541, 1537], [1538, 1542, 1541], [1538, 1535, 1539], [1542, 1538, 1539], [1535, 1536, 1539], [162, 1536, 1533], [1536, 162, 166], [1539, 1536, 166], [1531, 1532, 1535], [1536, 1532, 1533], [1532, 1536, 1535], [1598, 1601, 1597], [1601, 1600, 1597], [211, 159, 208], [159, 155, 208], [159, 211, 163], [199, 151, 196], [151, 152, 196], [155, 151, 199], [195, 734, 736], [195, 192, 732], [734, 195, 732], [195, 738, 198], [738, 195, 736], [660, 1516, 1519], [1519, 1516, 1520], [1516, 149, 1520], [157, 1509, 1506], [1518, 157, 161], [656, 1504, 658], [1501, 1504, 656], [1509, 1505, 1506], [1505, 1504, 1501], [1489, 1493, 1492], [1493, 1496, 1492], [1493, 1489, 1490], [1487, 1484, 1488], [153, 1479, 152], [1454, 1453, 1450], [1451, 1454, 1450], [1107, 1108, 762], [1107, 761, 759], [757, 1107, 759], [1107, 757, 179], [1107, 179, 760], [1108, 1107, 760], [1110, 1179, 764], [1179, 1110, 762], [1109, 1110, 764], [1110, 1109, 762], [1109, 1107, 762], [1107, 1109, 761], [700, 759, 175], [700, 757, 759], [700, 175, 755], [757, 700, 755], [670, 1573, 1576], [1573, 147, 1576], [1573, 672, 1570], [1573, 670, 672], [1540, 1543, 668], [1543, 670, 668], [670, 1543, 1546], [309, 305, 308], [309, 221, 225], [309, 226, 222], [226, 309, 225], [309, 311, 221], [309, 308, 311], [305, 302, 301], [314, 316, 317], [318, 316, 314], [1092, 737, 266], [260, 261, 219], [261, 260, 262], [261, 731, 219], [731, 261, 733], [261, 263, 733], [261, 262, 263], [265, 268, 266], [737, 265, 266], [265, 737, 264], [265, 264, 263], [268, 265, 263], [269, 272, 270], [272, 269, 271], [279, 319, 661], [319, 279, 331], [285, 287, 288], [212, 669, 671], [212, 209, 669], [686, 212, 320], [212, 686, 213], [212, 673, 320], [673, 212, 671], [297, 300, 223], [294, 297, 223], [669, 291, 671], [291, 294, 671], [291, 669, 288], [287, 284, 286], [284, 287, 285], [330, 285, 665], [319, 330, 665], [330, 332, 285], [1590, 1586, 1587], [46, 1590, 1587], [1590, 1593, 1589], [1586, 1590, 1589], [1590, 46, 457], [1593, 1590, 457], [1586, 1582, 1579], [1582, 1586, 1585], [1579, 1582, 668], [1582, 1585, 668], [461, 502, 1218], [1220, 502, 461], [502, 1217, 1218], [1226, 506, 457], [1224, 459, 457], [506, 1224, 457], [1588, 1592, 1591], [1592, 1595, 1591], [1592, 1588, 1589], [1595, 1592, 1596], [1593, 1592, 1589], [1592, 1593, 1596], [676, 1565, 1568], [674, 1567, 672], [1567, 674, 1564], [1572, 1569, 178], [1569, 1572, 1568], [1565, 1569, 1568], [1556, 148, 1553], [148, 1549, 1553], [1549, 148, 1552], [804, 89, 792], [794, 89, 804], [1700, 1699, 1696], [1697, 1700, 1696], [1699, 1700, 1703], [1700, 1697, 1701], [1700, 1704, 1703], [1704, 1700, 1701], [1690, 1694, 1693], [1694, 1697, 1693], [1698, 1694, 1695], [1697, 1694, 1698], [334, 1079, 1081], [1083, 334, 1081], [1079, 336, 1077], [334, 336, 1079], [336, 998, 1000], [336, 1083, 998], [336, 334, 1083], [17, 342, 12], [342, 998, 12], [392, 1249, 390], [451, 1249, 392], [1249, 451, 1247], [1249, 388, 390], [386, 1249, 1269], [388, 1249, 386], [441, 1260, 1262], [1260, 441, 1258], [1234, 1259, 1257], [1261, 1259, 1238], [439, 42, 39], [437, 439, 39], [439, 1258, 42], [433, 435, 39], [435, 437, 39], [373, 980, 982], [375, 373, 982], [1229, 1267, 1265], [1244, 1229, 1265], [1267, 1229, 1269], [1229, 386, 1269], [819, 422, 420], [1037, 1035, 1043], [244, 1037, 1043], [1329, 533, 531], [533, 1329, 1331], [533, 50, 531], [533, 535, 50], [66, 576, 564], [598, 576, 66], [240, 239, 1033], [240, 1031, 239], [1327, 1329, 57], [438, 36, 51], [438, 491, 436], [491, 438, 51], [438, 436, 39], [36, 438, 39], [493, 440, 442], [36, 440, 493], [440, 39, 442], [440, 36, 39], [485, 487, 48], [466, 485, 48], [485, 466, 483], [430, 485, 483], [485, 430, 432], [487, 485, 432], [1739, 1742, 1738], [1742, 1741, 1738], [1741, 1742, 1745], [1735, 1739, 1738], [1735, 1738, 3], [1732, 1735, 3], [1736, 1735, 1732], [1735, 1736, 1739], [1758, 329, 1167], [1740, 1736, 1737], [1736, 1740, 1739], [999, 1051, 354], [1051, 999, 401], [999, 399, 401], [399, 1049, 401], [1049, 399, 1047], [1001, 999, 354], [1153, 1755, 1758], [1754, 1153, 1757], [1153, 1155, 1757], [1761, 1153, 1758], [1155, 1153, 1761], [1751, 1151, 1754], [1151, 1153, 1754], [1153, 1151, 1755], [1755, 1151, 1752], [1151, 1751, 1748], [1151, 1748, 1749], [1752, 1151, 1749], [1744, 138, 1747], [1744, 1741, 138], [1744, 1747, 3], [1741, 1744, 3], [1784, 1781, 1785], [1788, 1784, 1785], [1760, 1759, 1756], [1756, 1759, 3], [1759, 1762, 3], [1763, 1759, 1760], [1759, 1763, 1762], [1169, 1157, 1764], [1157, 1169, 1767], [1157, 1763, 1764], [1763, 1157, 1767], [1766, 1763, 1767], [1766, 919, 1765], [1766, 1769, 919], [1762, 1766, 1765], [1763, 1766, 1762], [1056, 1054, 353], [918, 1054, 1056], [1054, 918, 926], [24, 1054, 926], [1054, 24, 357], [971, 349, 347], [975, 19, 973], [349, 19, 975], [971, 19, 349], [1044, 368, 366], [25, 1044, 366], [1272, 1044, 142], [142, 1044, 930], [370, 368, 1273], [1275, 370, 1273], [370, 1275, 372], [370, 979, 368], [981, 370, 372], [979, 370, 981], [1048, 928, 930], [979, 977, 366], [977, 979, 20], [977, 20, 975], [841, 1076, 82], [1068, 849, 851], [1398, 1395, 857], [1355, 1353, 109], [900, 1344, 1346], [1349, 900, 1346], [1348, 1349, 902], [1350, 1348, 902], [900, 1348, 1344], [1348, 900, 1349], [1344, 1348, 252], [1348, 1350, 252], [848, 846, 248], [846, 1372, 248], [247, 1370, 243], [1372, 1370, 247], [1003, 348, 350], [348, 999, 350], [999, 348, 22], [348, 17, 22], [348, 346, 17], [391, 993, 389], [993, 391, 393], [1297, 391, 389], [141, 1288, 938], [1288, 1286, 938], [1286, 1284, 938], [936, 1278, 934], [1284, 936, 938], [936, 1284, 1282], [122, 936, 934], [936, 122, 125], [936, 125, 124], [938, 936, 124], [1277, 1279, 374], [374, 1279, 376], [1279, 1281, 376], [946, 1303, 1302], [1303, 946, 1045], [1295, 1297, 389], [1073, 963, 1075], [1073, 30, 963], [1002, 1073, 1075], [30, 1073, 1071], [342, 1073, 1002], [1067, 1734, 1731], [1069, 1067, 1731], [1649, 1648, 1645], [1646, 1649, 1645], [1643, 1642, 1639], [1643, 1646, 1642], [775, 409, 777], [775, 773, 409], [780, 779, 86], [773, 407, 409], [454, 407, 405], [473, 797, 1626], [797, 799, 1626], [795, 797, 473], [799, 797, 773], [409, 411, 777], [411, 779, 777], [779, 411, 413], [411, 450, 448], [450, 411, 409], [411, 448, 39], [413, 411, 39], [1679, 1683, 1682], [1680, 1683, 1679], [1683, 1680, 792], [89, 1683, 792], [394, 396, 1089], [396, 7, 1089], [7, 396, 996], [396, 394, 994], [996, 396, 994], [497, 444, 446], [499, 497, 446], [497, 495, 444], [495, 497, 48], [497, 499, 48], [1248, 429, 369], [429, 810, 369], [429, 808, 810], [808, 429, 427], [410, 412, 39], [67, 565, 66], [565, 67, 416], [67, 418, 416], [418, 429, 416], [427, 418, 420], [429, 418, 427], [535, 1335, 537], [1329, 553, 1331], [615, 553, 1329], [507, 473, 505], [454, 507, 505], [507, 454, 37], [1619, 1618, 1615], [1619, 1622, 1618], [471, 503, 505], [469, 503, 471], [146, 1612, 1609], [1606, 146, 1609], [1603, 146, 1606], [1607, 146, 1603], [146, 1607, 1610], [1607, 1614, 1610], [1614, 49, 467], [467, 49, 48], [49, 465, 48], [1141, 1142, 182], [1142, 1144, 182], [1217, 1142, 1140], [1680, 1677, 790], [1677, 788, 790], [788, 1677, 1674], [1677, 1680, 1676], [1677, 1673, 1674], [1673, 1677, 1676], [742, 651, 649], [651, 194, 649], [1093, 653, 1091], [198, 197, 206], [738, 197, 198], [1444, 1441, 1445], [1438, 1441, 642], [1441, 1444, 642], [1447, 1451, 1450], [644, 1447, 1450], [1444, 1447, 644], [1440, 1434, 202], [204, 1440, 202], [1440, 1443, 1439], [1446, 1443, 204], [1443, 1440, 204], [205, 1449, 1452], [205, 1452, 1455], [1454, 205, 1455], [205, 1454, 1451], [739, 741, 635], [739, 635, 633], [741, 739, 721], [481, 479, 426], [483, 481, 428], [481, 426, 428], [479, 481, 470], [481, 483, 468], [470, 481, 468], [1173, 756, 753], [756, 751, 753], [756, 1104, 751], [478, 458, 1180], [478, 1178, 458], [1179, 478, 1180], [478, 1179, 1177], [1178, 478, 1177], [1113, 1115, 704], [750, 1113, 704], [1111, 1109, 764], [480, 1180, 460], [1182, 480, 460], [480, 1179, 1180], [1179, 480, 1181], [480, 1182, 1181], [1188, 1186, 48], [484, 1188, 48], [1190, 484, 48], [1185, 1116, 1114], [1194, 1192, 48], [1534, 1537, 666], [1531, 1534, 666], [1534, 1538, 1537], [1534, 1531, 1535], [1538, 1534, 1535], [1529, 1525, 1526], [1532, 1529, 1533], [1529, 1530, 1533], [1530, 1529, 1526], [1528, 1532, 1531], [1525, 1528, 664], [1528, 1531, 664], [1529, 1528, 1525], [1528, 1529, 1532], [1599, 1602, 1598], [1602, 1601, 1598], [1602, 461, 463], [1602, 1599, 461], [149, 1513, 1510], [1516, 1513, 149], [1513, 1516, 660], [1513, 660, 658], [1510, 1513, 658], [1521, 1518, 161], [1521, 161, 162], [1524, 1521, 162], [1521, 1524, 1520], [1518, 1515, 157], [1492, 1495, 154], [1496, 1495, 1492], [1499, 1495, 1496], [154, 1495, 654], [1502, 1505, 1501], [1505, 1502, 1506], [1493, 1497, 1496], [1477, 1480, 154], [1487, 1480, 1484], [1481, 1480, 1477], [1480, 1481, 1484], [1484, 1481, 1488], [1467, 152, 1470], [1457, 1461, 1460], [1457, 1460, 1456], [1453, 1457, 1456], [1454, 1457, 1453], [1460, 1459, 1456], [761, 763, 702], [1109, 763, 761], [1111, 763, 1109], [1554, 1550, 1551], [1550, 1554, 1553], [1549, 1550, 1553], [1550, 1549, 1546], [1544, 1540, 1541], [1544, 1543, 1540], [1548, 1544, 1545], [1544, 1541, 1545], [306, 302, 305], [306, 309, 222], [309, 306, 305], [264, 735, 263], [737, 735, 264], [263, 735, 733], [740, 735, 737], [735, 742, 733], [735, 740, 742], [1094, 1096, 1101], [1096, 1094, 270], [269, 267, 266], [267, 1094, 1092], [267, 1092, 266], [267, 269, 270], [1094, 267, 270], [274, 272, 271], [272, 274, 275], [274, 277, 275], [274, 271, 317], [277, 274, 317], [1096, 1098, 1101], [1098, 1096, 270], [289, 287, 286], [292, 289, 318], [289, 316, 318], [316, 289, 286], [293, 297, 294], [291, 293, 294], [282, 284, 285], [332, 282, 285], [282, 281, 284], [282, 332, 331], [279, 282, 331], [281, 282, 279], [1578, 1575, 718], [1573, 1577, 147], [1584, 1149, 1587], [1584, 1148, 1149], [459, 504, 1222], [1224, 504, 459], [1144, 1143, 182], [716, 1143, 718], [182, 1143, 716], [1565, 1561, 1562], [1561, 1565, 676], [1561, 676, 1564], [674, 1561, 1564], [1552, 1555, 672], [1555, 674, 672], [148, 1555, 1552], [1566, 1563, 178], [1569, 1566, 178], [1563, 1566, 1562], [1566, 1565, 1562], [1566, 1569, 1565], [1559, 148, 1556], [1559, 1556, 174], [1559, 1555, 148], [1563, 1559, 174], [1559, 1563, 1562], [1691, 1694, 1690], [1688, 1691, 1687], [1691, 1690, 1687], [1692, 1691, 1688], [1691, 1692, 1695], [1694, 1691, 1695], [338, 1002, 1077], [336, 338, 1077], [338, 336, 1000], [344, 17, 18], [344, 342, 17], [340, 342, 1002], [342, 340, 998], [1259, 1236, 1238], [1236, 1259, 1234], [1237, 1235, 379], [980, 371, 369], [373, 371, 980], [371, 1248, 369], [371, 373, 1248], [1253, 1251, 375], [1251, 373, 375], [373, 1251, 1248], [379, 377, 984], [377, 375, 984], [1228, 1253, 375], [384, 1231, 1245], [386, 1231, 384], [1229, 1231, 386], [425, 427, 420], [422, 425, 420], [80, 831, 587], [831, 80, 838], [10, 15, 978], [10, 341, 15], [341, 10, 974], [1009, 1019, 1387], [1005, 1369, 100], [1371, 1009, 1387], [579, 581, 66], [581, 579, 1005], [568, 566, 1037], [850, 848, 248], [597, 576, 598], [62, 240, 1033], [240, 62, 1031], [516, 57, 548], [565, 614, 66], [1734, 1733, 1730], [1733, 1736, 1732], [1733, 1734, 1737], [1736, 1733, 1737], [1730, 1733, 1729], [1733, 1732, 1729], [137, 1166, 1168], [1166, 1755, 1168], [1164, 1166, 323], [1166, 137, 323], [1755, 1166, 1758], [1166, 329, 1758], [1163, 954, 956], [1743, 1740, 137], [1743, 1742, 1739], [1740, 1743, 1739], [1051, 356, 354], [1049, 403, 401], [403, 1051, 401], [403, 1049, 950], [969, 1061, 1059], [1061, 1003, 1059], [1061, 348, 1003], [27, 399, 397], [399, 27, 1047], [1045, 27, 397], [1047, 27, 1045], [399, 997, 397], [995, 997, 22], [997, 995, 397], [997, 999, 22], [997, 399, 999], [999, 23, 350], [1001, 23, 999], [23, 1003, 350], [352, 1001, 354], [352, 23, 1001], [923, 1787, 1790], [1784, 1787, 923], [1787, 1784, 1788], [1787, 1788, 1791], [1790, 1787, 1791], [134, 1784, 923], [134, 923, 1783], [1780, 134, 1783], [134, 1780, 1781], [1784, 134, 1781], [960, 1767, 1770], [960, 1766, 1767], [1766, 960, 1769], [1773, 960, 1770], [960, 1773, 1772], [1769, 960, 1772], [918, 118, 926], [918, 105, 861], [105, 918, 1056], [105, 859, 861], [971, 1058, 1056], [1058, 105, 1056], [105, 1058, 968], [33, 1398, 859], [105, 33, 859], [33, 105, 968], [33, 1395, 1398], [891, 116, 889], [116, 891, 117], [119, 116, 922], [116, 117, 922], [112, 1363, 113], [885, 112, 113], [873, 875, 94], [867, 869, 94], [865, 858, 863], [1362, 869, 867], [19, 351, 973], [351, 19, 971], [351, 353, 973], [351, 1056, 353], [351, 971, 1056], [1270, 1044, 1272], [1044, 1270, 368], [368, 1270, 1273], [1046, 1048, 930], [1044, 1046, 930], [1046, 1044, 25], [360, 24, 928], [1048, 360, 928], [24, 360, 357], [339, 341, 974], [15, 343, 14], [341, 343, 15], [962, 1076, 841], [31, 345, 14], [343, 31, 14], [31, 1064, 966], [345, 31, 966], [92, 847, 845], [847, 962, 845], [1070, 849, 1068], [1070, 847, 849], [1393, 95, 94], [849, 95, 851], [31, 1066, 1064], [1066, 1068, 851], [1066, 31, 1068], [1351, 1350, 902], [1353, 1351, 109], [1351, 1349, 109], [1349, 1351, 902], [860, 96, 863], [1354, 96, 860], [96, 865, 863], [1350, 1352, 860], [1352, 1354, 860], [906, 1354, 1355], [906, 1355, 1357], [1299, 391, 1297], [381, 987, 380], [987, 381, 383], [1290, 940, 1292], [940, 1290, 141], [1290, 1288, 141], [1281, 1283, 378], [378, 1283, 380], [1283, 1285, 380], [1280, 936, 1282], [936, 1280, 1278], [1271, 395, 393], [395, 1271, 1045], [1271, 1303, 1045], [1296, 942, 1298], [1296, 1294, 942], [387, 1295, 389], [387, 389, 991], [1295, 387, 1293], [387, 385, 1293], [387, 991, 989], [385, 387, 989], [1065, 1740, 1737], [1734, 1065, 1737], [1067, 1065, 1734], [137, 1065, 1063], [1740, 1065, 137], [32, 1067, 1069], [32, 344, 18], [32, 1065, 1067], [346, 32, 18], [1648, 144, 1651], [1649, 144, 1648], [144, 1654, 1651], [1654, 144, 1657], [1650, 1649, 1646], [1636, 1640, 1639], [1640, 1643, 1639], [452, 450, 409], [407, 452, 409], [452, 407, 454], [452, 454, 505], [503, 452, 505], [452, 503, 450], [475, 795, 473], [507, 475, 473], [769, 37, 405], [419, 451, 453], [785, 419, 787], [40, 413, 39], [415, 40, 39], [86, 783, 784], [1683, 1686, 1682], [1686, 1685, 1682], [1685, 1686, 1689], [1689, 1686, 794], [1686, 89, 794], [1686, 1683, 89], [429, 431, 416], [431, 433, 39], [416, 431, 39], [38, 414, 39], [412, 38, 39], [569, 819, 420], [815, 569, 571], [614, 563, 616], [563, 614, 565], [563, 416, 414], [563, 565, 416], [617, 1333, 1331], [1333, 1335, 535], [1333, 533, 1331], [533, 1333, 535], [1335, 1337, 537], [1332, 617, 1331], [553, 1332, 1331], [1620, 1617, 467], [469, 1620, 467], [1622, 1623, 1626], [1619, 1623, 1622], [1620, 1623, 1619], [1623, 471, 1626], [1623, 469, 471], [1623, 1620, 469], [501, 503, 469], [499, 501, 467], [501, 469, 467], [501, 499, 448], [450, 501, 448], [503, 501, 450], [1620, 1616, 1617], [1616, 1620, 1619], [1612, 1616, 1615], [1616, 1619, 1615], [1601, 1604, 1600], [1600, 1604, 1603], [1604, 1607, 1603], [1219, 1142, 1217], [502, 1219, 1217], [1219, 502, 1220], [1136, 1213, 1138], [651, 744, 1091], [744, 651, 742], [653, 746, 1091], [746, 651, 1091], [651, 746, 194], [1102, 1093, 1091], [744, 1102, 1091], [1102, 744, 742], [1093, 1102, 1095], [197, 657, 206], [1103, 659, 1099], [206, 659, 661], [659, 1103, 1101], [659, 1101, 661], [657, 659, 206], [659, 657, 1099], [1415, 1419, 1418], [1439, 1442, 1438], [1442, 1441, 1438], [1441, 1442, 1445], [1443, 1442, 1439], [1442, 1446, 1445], [1442, 1443, 1446], [1440, 1437, 1434], [1428, 1425, 202], [1428, 1424, 1425], [1432, 640, 638], [1449, 1448, 1445], [205, 1448, 1449], [1448, 1444, 1445], [1448, 1447, 1444], [1447, 1448, 1451], [1448, 205, 1451], [218, 633, 719], [218, 739, 633], [721, 218, 719], [739, 218, 721], [1106, 756, 1173], [758, 1106, 1175], [1106, 1173, 1175], [756, 1106, 1104], [1104, 1106, 179], [1106, 758, 179], [1113, 752, 1114], [752, 754, 1114], [752, 1113, 750], [1111, 752, 750], [765, 750, 702], [765, 1111, 750], [763, 765, 702], [765, 763, 1111], [766, 1111, 764], [1181, 766, 764], [494, 1206, 48], [492, 1202, 48], [708, 1125, 710], [1125, 708, 1123], [1131, 712, 710], [1192, 486, 48], [486, 1190, 48], [1187, 1116, 1185], [1187, 1188, 484], [1196, 488, 48], [488, 1194, 48], [1117, 1119, 706], [157, 1512, 1509], [1515, 1512, 157], [1521, 1517, 1518], [1517, 1514, 1518], [1517, 1521, 1520], [149, 1517, 1520], [1517, 149, 1510], [1514, 1517, 1510], [1507, 1514, 1510], [1507, 1510, 658], [1504, 1507, 658], [1498, 1502, 1501], [1495, 1498, 654], [1498, 1495, 1499], [1502, 1498, 1499], [1498, 656, 654], [1498, 1501, 656], [1503, 157, 1506], [1502, 1503, 1506], [1503, 1502, 1499], [1497, 1494, 157], [1494, 1493, 1490], [1494, 1497, 1493], [1483, 1480, 1487], [1483, 1486, 154], [1480, 1483, 154], [1482, 1479, 153], [1461, 1464, 1460], [1467, 1464, 152], [152, 1464, 204], [1464, 1461, 204], [1457, 1458, 1461], [204, 1458, 1455], [1461, 1458, 204], [1458, 1454, 1455], [1458, 1457, 1454], [1479, 1476, 152], [1466, 1467, 1470], [648, 1468, 154], [1478, 1481, 1477], [1482, 1478, 1479], [1478, 1482, 1481], [1544, 1547, 1543], [1543, 1547, 1546], [1547, 1550, 1546], [1550, 1547, 1551], [1547, 1548, 1551], [1547, 1544, 1548], [299, 303, 300], [300, 303, 222], [303, 306, 222], [306, 303, 302], [298, 318, 301], [302, 298, 301], [303, 298, 302], [298, 303, 299], [1090, 737, 1092], [1090, 740, 737], [273, 272, 275], [272, 273, 270], [273, 1098, 270], [296, 293, 292], [296, 299, 300], [297, 296, 300], [293, 296, 297], [290, 289, 292], [293, 290, 292], [287, 290, 288], [289, 290, 287], [290, 291, 288], [290, 293, 291], [278, 281, 279], [277, 278, 275], [280, 277, 317], [280, 278, 277], [278, 280, 281], [678, 1574, 1570], [1574, 1573, 1570], [1574, 1577, 1573], [1578, 1574, 1575], [1574, 1578, 680], [1577, 1574, 680], [1571, 1574, 678], [1574, 1571, 1575], [1580, 1577, 680], [1584, 1580, 680], [147, 1580, 1583], [1577, 1580, 147], [1583, 1580, 1587], [1580, 1584, 1587], [1148, 1171, 1149], [1171, 46, 1587], [1149, 1171, 1587], [1147, 1578, 718], [1147, 1148, 1584], [504, 1221, 1222], [1142, 1221, 1144], [1219, 1221, 1142], [1561, 1558, 1562], [1558, 1561, 674], [1555, 1558, 674], [1558, 1559, 1562], [1559, 1558, 1555], [344, 965, 342], [1073, 965, 1071], [965, 1073, 342], [965, 1069, 1071], [965, 32, 1069], [32, 965, 344], [13, 338, 1000], [998, 13, 1000], [340, 13, 998], [338, 13, 1002], [13, 340, 1002], [1228, 1255, 1253], [1235, 1233, 379], [1233, 377, 379], [439, 1256, 1258], [1256, 439, 437], [1254, 1256, 437], [431, 1246, 433], [1246, 429, 1248], [1246, 431, 429], [435, 1252, 437], [1252, 1254, 437], [823, 41, 422], [41, 425, 422], [821, 422, 819], [821, 823, 422], [806, 808, 427], [425, 806, 427], [591, 831, 838], [811, 834, 836], [834, 811, 832], [101, 841, 82], [835, 101, 82], [101, 878, 841], [878, 101, 100], [101, 1005, 100], [808, 76, 810], [73, 76, 808], [976, 10, 978], [10, 976, 974], [66, 585, 587], [585, 101, 587], [101, 585, 1005], [878, 843, 841], [843, 878, 92], [843, 92, 845], [962, 843, 845], [843, 962, 841], [876, 1371, 92], [876, 878, 100], [878, 876, 92], [1369, 876, 100], [1371, 874, 1009], [874, 876, 1369], [876, 874, 1371], [1373, 1371, 1387], [1371, 1373, 92], [1373, 1387, 94], [95, 1373, 94], [1373, 95, 849], [1373, 847, 92], [847, 1373, 849], [1368, 1370, 840], [1368, 244, 243], [1370, 1368, 243], [68, 1010, 573], [579, 1018, 1005], [1035, 65, 564], [65, 66, 564], [65, 566, 66], [1037, 65, 1035], [566, 65, 1037], [854, 852, 248], [852, 850, 248], [562, 1035, 564], [62, 536, 1031], [254, 1029, 532], [530, 254, 532], [1027, 254, 1025], [254, 256, 1025], [518, 520, 57], [516, 518, 57], [518, 256, 520], [256, 518, 516], [546, 514, 548], [514, 516, 548], [1321, 1323, 57], [1319, 530, 532], [530, 1319, 57], [1319, 1321, 57], [1330, 614, 616], [615, 1330, 616], [1330, 615, 1329], [1327, 613, 1329], [613, 1330, 1329], [1330, 613, 614], [326, 1166, 1164], [1166, 326, 329], [1167, 1165, 956], [1165, 1163, 956], [329, 1165, 1167], [1163, 1165, 329], [1163, 1161, 954], [326, 1162, 325], [1745, 1746, 1749], [1746, 137, 1749], [1746, 1743, 137], [1742, 1746, 1745], [1743, 1746, 1742], [403, 358, 1051], [34, 323, 1063], [1061, 34, 1063], [34, 1061, 969], [1003, 1158, 1059], [324, 1158, 1057], [1150, 352, 354], [1152, 1150, 354], [1150, 1152, 1057], [1150, 1158, 1003], [1158, 1150, 1057], [23, 1150, 1003], [352, 1150, 23], [118, 920, 926], [920, 119, 922], [920, 116, 119], [920, 928, 926], [115, 918, 881], [115, 118, 918], [116, 115, 885], [115, 920, 118], [920, 115, 116], [1395, 1394, 857], [1394, 103, 857], [1058, 1060, 968], [1060, 33, 968], [1060, 1058, 971], [1060, 347, 966], [1060, 971, 347], [33, 1062, 1395], [1395, 1062, 1392], [1392, 1062, 966], [1062, 1060, 966], [1060, 1062, 33], [116, 887, 889], [887, 116, 885], [887, 113, 889], [887, 885, 113], [112, 1365, 1363], [1396, 1393, 94], [875, 1396, 94], [1399, 1396, 875], [877, 1399, 875], [869, 871, 94], [871, 869, 97], [871, 873, 94], [873, 871, 97], [865, 856, 858], [858, 856, 248], [856, 854, 248], [1360, 1362, 867], [364, 1046, 25], [1046, 364, 1048], [364, 25, 366], [977, 364, 366], [364, 977, 975], [1054, 355, 353], [362, 360, 1048], [362, 364, 975], [364, 362, 1048], [9, 339, 974], [1076, 839, 82], [83, 839, 1076], [839, 835, 82], [835, 839, 836], [839, 83, 836], [335, 1076, 337], [837, 83, 1076], [83, 837, 836], [964, 341, 1072], [1070, 964, 1072], [964, 343, 341], [964, 1070, 1068], [31, 964, 1068], [964, 31, 343], [29, 1070, 1072], [1070, 29, 847], [962, 29, 1072], [847, 29, 962], [904, 1351, 1353], [1351, 904, 1350], [904, 1352, 1350], [904, 1353, 1355], [1354, 904, 1355], [1352, 904, 1354], [1301, 1271, 393], [391, 1301, 393], [1299, 1301, 391], [1289, 1291, 383], [381, 1289, 383], [1065, 967, 1063], [348, 967, 346], [967, 32, 346], [32, 967, 1065], [967, 1061, 1063], [1061, 967, 348], [144, 1658, 1657], [1643, 1647, 1646], [1647, 1650, 1646], [1650, 1647, 772], [1650, 1653, 1649], [145, 1637, 1636], [1637, 1640, 1636], [52, 507, 37], [52, 475, 507], [84, 797, 795], [769, 84, 37], [421, 419, 453], [455, 421, 453], [421, 455, 423], [421, 791, 789], [791, 421, 423], [787, 421, 789], [419, 421, 787], [417, 419, 785], [783, 417, 785], [417, 783, 415], [449, 417, 39], [417, 415, 39], [451, 417, 449], [419, 417, 451], [781, 783, 86], [783, 781, 415], [781, 40, 415], [40, 781, 413], [779, 781, 86], [781, 779, 413], [1343, 38, 412], [1343, 1305, 61], [38, 1343, 414], [1305, 1343, 410], [1343, 412, 410], [563, 1343, 61], [1343, 563, 414], [567, 66, 587], [569, 567, 587], [567, 67, 66], [567, 569, 420], [418, 567, 420], [567, 418, 67], [569, 817, 819], [815, 817, 569], [817, 75, 819], [817, 71, 807], [71, 817, 815], [539, 1339, 1341], [1339, 539, 537], [1337, 1339, 537], [557, 1337, 1335], [1613, 146, 1610], [1616, 1613, 1617], [146, 1613, 1612], [1613, 1616, 1612], [1613, 1614, 1617], [1614, 1613, 1610], [1607, 1611, 1614], [1604, 1611, 1607], [1611, 49, 1614], [1213, 498, 1214], [1214, 498, 48], [498, 1212, 48], [712, 1135, 714], [1135, 1137, 714], [1136, 1211, 1213], [1211, 498, 1213], [498, 1211, 1212], [1211, 1134, 1209], [1134, 1211, 1136], [746, 748, 194], [194, 748, 736], [748, 738, 736], [748, 197, 738], [197, 748, 653], [748, 746, 653], [1100, 1102, 742], [740, 1100, 742], [1094, 1100, 1092], [1100, 1090, 1092], [1090, 1100, 740], [655, 1093, 1095], [1093, 655, 653], [655, 197, 653], [1103, 1097, 1095], [1097, 655, 1095], [1097, 1103, 1099], [657, 1097, 1099], [1097, 657, 197], [655, 1097, 197], [1419, 1422, 1418], [1425, 1422, 202], [1422, 1419, 202], [1416, 1413, 202], [1419, 1416, 202], [1415, 1416, 1419], [1412, 1409, 1413], [1416, 1412, 1413], [1412, 1416, 1415], [1412, 1415, 1411], [1408, 1412, 1411], [1409, 1412, 1408], [1433, 1430, 1434], [1437, 1433, 1434], [1434, 1431, 202], [1431, 1428, 202], [1430, 1431, 1434], [1427, 1424, 1428], [1427, 1431, 1430], [1431, 1427, 1428], [1432, 1435, 640], [640, 1435, 642], [1435, 1438, 642], [1435, 1439, 1438], [752, 1112, 754], [754, 1112, 1183], [1112, 752, 1111], [766, 1112, 1111], [1112, 1181, 1183], [1112, 766, 1181], [492, 1204, 1203], [1204, 492, 48], [1206, 1204, 48], [1207, 496, 1209], [1134, 1207, 1209], [1207, 1134, 1132], [1205, 1207, 1132], [1205, 1206, 494], [1207, 1205, 494], [45, 1200, 48], [1202, 45, 48], [1128, 1201, 1203], [1201, 492, 1203], [1201, 1202, 492], [1201, 1128, 1126], [1201, 45, 1202], [1125, 1127, 710], [1200, 1198, 48], [1190, 1189, 484], [1189, 1187, 484], [486, 1189, 1190], [1505, 1508, 1504], [1508, 1507, 1504], [1500, 1497, 157], [1503, 1500, 157], [1497, 1500, 1496], [1500, 1499, 1496], [1500, 1503, 1499], [157, 1491, 153], [1494, 1491, 157], [153, 1491, 1488], [1491, 1487, 1488], [1487, 1491, 1490], [1491, 1494, 1490], [1485, 153, 1488], [1485, 1482, 153], [1481, 1485, 1488], [1482, 1485, 1481], [152, 1473, 1470], [1476, 1473, 152], [1469, 1466, 1470], [1473, 1469, 1470], [1468, 1469, 1472], [1469, 1476, 1472], [1469, 1473, 1476], [1466, 1463, 1467], [1464, 1463, 1460], [1463, 1464, 1467], [1463, 1466, 1462], [1463, 1459, 1460], [1459, 1463, 1462], [150, 1468, 1472], [295, 298, 299], [295, 296, 292], [296, 295, 299], [295, 292, 318], [298, 295, 318], [1098, 276, 1101], [273, 276, 1098], [1101, 276, 661], [276, 279, 661], [276, 273, 275], [278, 276, 275], [276, 278, 279], [316, 283, 317], [283, 280, 317], [283, 316, 286], [284, 283, 286], [281, 283, 284], [280, 283, 281], [1171, 1227, 46], [46, 1227, 457], [1227, 1226, 457], [1223, 1224, 506], [1223, 504, 1224], [1223, 1221, 504], [1223, 1146, 1144], [1221, 1223, 1144], [1225, 1171, 1148], [1146, 1225, 1148], [1223, 1225, 1146], [1226, 1225, 506], [1225, 1223, 506], [1145, 1147, 718], [1143, 1145, 718], [1147, 1581, 1578], [1581, 1147, 1584], [1578, 1581, 680], [1232, 1234, 1257], [1255, 1232, 1257], [1232, 1255, 1228], [1233, 1230, 377], [377, 1230, 375], [1230, 1228, 375], [1250, 1252, 435], [1250, 435, 433], [1246, 1250, 433], [72, 75, 823], [821, 72, 823], [75, 72, 819], [72, 821, 819], [829, 806, 425], [41, 829, 425], [829, 73, 808], [806, 829, 808], [73, 829, 827], [829, 41, 827], [832, 70, 838], [70, 591, 838], [70, 832, 807], [591, 70, 571], [569, 589, 571], [589, 591, 571], [589, 569, 587], [831, 589, 587], [591, 589, 831], [81, 832, 838], [834, 81, 838], [81, 834, 832], [833, 834, 838], [80, 833, 838], [833, 101, 835], [833, 80, 587], [101, 833, 587], [826, 76, 75], [812, 1088, 810], [76, 812, 810], [75, 825, 823], [76, 825, 75], [41, 825, 827], [825, 41, 823], [825, 73, 827], [825, 76, 73], [367, 978, 369], [810, 367, 369], [1088, 367, 810], [872, 1019, 1009], [874, 872, 1009], [1386, 872, 1369], [872, 874, 1369], [1007, 1369, 1005], [1007, 1386, 1369], [1018, 1007, 1005], [1007, 1018, 1386], [583, 585, 66], [585, 583, 1005], [1010, 1012, 573], [1012, 575, 573], [842, 1370, 1372], [846, 844, 1372], [1017, 1019, 870], [1382, 1017, 870], [1018, 577, 1016], [577, 1018, 579], [577, 579, 66], [566, 577, 66], [577, 566, 568], [575, 577, 568], [1004, 1006, 1010], [1006, 1004, 258], [68, 1004, 1010], [1004, 68, 258], [862, 842, 90], [1370, 862, 840], [842, 862, 1370], [68, 257, 258], [1368, 257, 244], [257, 1368, 258], [257, 1037, 244], [852, 93, 850], [93, 852, 854], [850, 93, 848], [93, 1379, 848], [93, 867, 94], [856, 93, 854], [93, 865, 867], [93, 856, 865], [256, 522, 520], [520, 522, 57], [254, 526, 524], [524, 526, 57], [236, 1027, 1029], [510, 255, 228], [1021, 228, 1042], [1021, 510, 228], [1021, 256, 516], [514, 1021, 516], [1158, 1160, 1059], [1160, 1158, 324], [1053, 356, 1051], [358, 1053, 1051], [1053, 358, 1154], [358, 139, 1154], [1406, 139, 1156], [139, 1404, 1154], [1404, 139, 1406], [322, 1162, 323], [34, 322, 323], [322, 34, 969], [1055, 1053, 1154], [1053, 1055, 356], [1404, 1055, 1154], [356, 1055, 354], [1055, 1152, 354], [883, 115, 881], [115, 883, 885], [1347, 883, 881], [883, 112, 885], [883, 1347, 112], [912, 1362, 1363], [1365, 912, 1363], [1364, 1366, 97], [912, 1364, 1362], [1364, 912, 1365], [869, 1364, 97], [1362, 1364, 869], [1345, 877, 875], [873, 1345, 875], [1366, 1345, 97], [1345, 873, 97], [1367, 1365, 112], [1347, 1367, 112], [1398, 1397, 859], [1397, 1398, 857], [103, 1397, 857], [1394, 1397, 103], [859, 104, 861], [1401, 104, 859], [879, 104, 1401], [104, 879, 861], [1358, 908, 1359], [96, 1358, 865], [865, 1358, 867], [1358, 1360, 867], [1362, 910, 1363], [1363, 910, 1361], [1360, 910, 1362], [1361, 910, 1359], [1358, 910, 1360], [910, 1358, 1359], [1052, 1054, 357], [1052, 355, 1054], [362, 1050, 360], [1052, 1050, 355], [355, 1050, 353], [360, 1050, 357], [1050, 1052, 357], [353, 1050, 975], [1050, 362, 975], [9, 972, 337], [972, 9, 974], [972, 335, 337], [335, 972, 974], [9, 970, 339], [341, 970, 1072], [339, 970, 341], [1076, 970, 337], [970, 9, 337], [335, 1078, 1076], [1078, 335, 333], [1078, 837, 1076], [976, 363, 974], [363, 361, 974], [361, 363, 1084], [818, 820, 75], [1390, 1388, 95], [1390, 95, 1393], [1389, 1066, 851], [1389, 1392, 1064], [1066, 1389, 1064], [1287, 381, 380], [1285, 1287, 380], [1661, 1660, 1657], [1658, 1661, 1657], [1661, 1664, 1660], [1655, 1658, 144], [1640, 1644, 1643], [1644, 1647, 1643], [774, 776, 1656], [1653, 774, 1656], [774, 1650, 772], [774, 1653, 1650], [774, 799, 773], [1625, 1628, 1624], [1628, 1627, 1624], [1628, 145, 1627], [767, 84, 795], [475, 767, 795], [52, 767, 475], [767, 52, 37], [84, 767, 37], [797, 771, 773], [84, 771, 797], [771, 84, 769], [771, 769, 405], [407, 771, 405], [771, 407, 773], [1333, 619, 1335], [1334, 1333, 617], [557, 1338, 1337], [588, 1332, 553], [563, 588, 616], [588, 615, 616], [588, 553, 615], [1332, 618, 617], [588, 618, 1332], [561, 618, 563], [618, 588, 563], [561, 622, 620], [1339, 559, 1341], [465, 1605, 463], [1605, 1602, 463], [1602, 1605, 1601], [1605, 1604, 1601], [496, 1210, 1209], [1212, 1210, 48], [1210, 496, 48], [1208, 494, 48], [496, 1208, 48], [1208, 1207, 494], [1207, 1208, 496], [1131, 181, 712], [181, 1131, 1132], [1134, 181, 1132], [1133, 1135, 712], [181, 1133, 712], [1133, 181, 1134], [1422, 1421, 1418], [1424, 1421, 1425], [1421, 1422, 1425], [1436, 1433, 1437], [1436, 1440, 1439], [1436, 1437, 1440], [1435, 1436, 1439], [1433, 1436, 1432], [1436, 1435, 1432], [1421, 1417, 1418], [1417, 1421, 1420], [634, 1417, 636], [1417, 1420, 636], [1420, 1423, 636], [1129, 1131, 710], [1127, 1129, 710], [45, 1199, 1200], [1201, 1199, 45], [1199, 1201, 1126], [1197, 1199, 1126], [490, 1198, 1197], [490, 1196, 48], [1198, 490, 48], [1187, 1118, 1116], [1189, 1118, 1187], [1195, 488, 1196], [490, 1195, 1196], [1195, 490, 1197], [1124, 1197, 1126], [1124, 1195, 1197], [1195, 1124, 1122], [1121, 708, 706], [708, 1121, 1123], [1119, 1121, 706], [1191, 1118, 1189], [1191, 486, 1192], [1191, 1189, 486], [158, 1512, 1515], [1508, 158, 1515], [1512, 158, 1509], [158, 1505, 1509], [158, 1508, 1505], [1507, 1511, 1514], [1508, 1511, 1507], [1511, 1508, 1515], [1511, 1515, 1518], [1514, 1511, 1518], [1466, 1465, 1462], [1469, 1465, 1466], [1465, 1469, 1468], [1465, 1459, 1462], [1465, 1468, 648], [1465, 648, 1456], [1459, 1465, 1456], [1475, 150, 1472], [150, 1475, 1478], [1478, 1475, 1479], [1475, 1476, 1479], [1476, 1475, 1472], [1474, 1477, 154], [1468, 1474, 154], [1474, 1478, 1477], [1474, 150, 1478], [1105, 1584, 680], [1581, 1105, 680], [1105, 1581, 1584], [71, 805, 807], [805, 70, 807], [70, 805, 571], [805, 815, 571], [805, 71, 815], [1384, 872, 1386], [1018, 1384, 1386], [1019, 1384, 870], [872, 1384, 1019], [1384, 1018, 1016], [1384, 1382, 870], [1382, 1384, 1016], [69, 581, 1005], [583, 69, 1005], [581, 69, 66], [69, 583, 66], [1012, 1014, 575], [577, 1014, 1016], [1014, 577, 575], [1014, 1382, 1016], [1382, 1014, 1380], [1014, 1012, 1380], [1375, 842, 1372], [842, 1375, 90], [844, 1375, 1372], [1375, 844, 846], [1383, 1381, 94], [1381, 93, 94], [93, 1381, 1379], [1019, 91, 1387], [1017, 91, 1019], [868, 1382, 1380], [868, 1017, 1382], [99, 866, 1380], [99, 1012, 1010], [1012, 99, 1380], [1374, 1368, 840], [862, 1374, 840], [1368, 1374, 258], [1374, 1006, 258], [570, 568, 1037], [257, 570, 1037], [570, 257, 68], [570, 68, 573], [575, 570, 573], [570, 575, 568], [594, 560, 562], [560, 62, 1033], [1035, 560, 1033], [562, 560, 1035], [56, 522, 256], [56, 254, 524], [254, 56, 256], [56, 524, 57], [522, 56, 57], [528, 530, 57], [526, 528, 57], [528, 254, 530], [528, 526, 254], [253, 254, 1027], [236, 253, 1027], [254, 253, 1029], [253, 236, 1029], [544, 688, 686], [544, 546, 688], [684, 540, 686], [1023, 1021, 1042], [231, 1023, 1042], [1025, 1023, 231], [614, 586, 66], [586, 612, 66], [1325, 1327, 57], [1323, 1325, 57], [534, 1315, 532], [1031, 534, 532], [536, 534, 1031], [1317, 1319, 532], [1315, 1317, 532], [1313, 534, 536], [534, 1313, 1315], [608, 582, 66], [1161, 1407, 954], [1407, 952, 954], [321, 969, 1059], [1160, 321, 1059], [321, 322, 969], [1162, 136, 325], [136, 1160, 324], [1160, 136, 1162], [327, 136, 324], [328, 1163, 329], [136, 328, 325], [328, 136, 327], [327, 1405, 1161], [1405, 1407, 1161], [1403, 324, 1057], [1403, 327, 324], [1403, 1405, 327], [139, 28, 1156], [28, 139, 358], [28, 950, 1156], [28, 403, 950], [28, 358, 403], [914, 1364, 1365], [1364, 914, 1366], [1367, 914, 1365], [914, 1367, 1366], [1367, 916, 1366], [916, 1345, 1366], [916, 1367, 1347], [916, 1347, 881], [1345, 916, 881], [1400, 1401, 859], [1397, 1400, 859], [879, 1400, 1399], [1400, 879, 1401], [877, 98, 1399], [98, 879, 1399], [98, 1345, 881], [1345, 98, 877], [879, 98, 861], [98, 918, 861], [918, 98, 881], [908, 1356, 1357], [1358, 1356, 908], [1356, 906, 1357], [906, 1356, 1354], [1356, 96, 1354], [1356, 1358, 96], [1074, 962, 1072], [970, 1074, 1072], [962, 1074, 1076], [1074, 970, 1076], [365, 367, 1088], [365, 976, 978], [367, 365, 978], [830, 812, 76], [820, 822, 75], [822, 78, 75], [826, 824, 1084], [824, 361, 1084], [824, 78, 361], [824, 826, 75], [78, 824, 75], [818, 4, 820], [74, 817, 807], [817, 74, 75], [74, 818, 75], [102, 1389, 851], [95, 102, 851], [1388, 102, 95], [855, 1390, 1391], [855, 1391, 1392], [1389, 855, 1392], [26, 1287, 1289], [26, 1289, 381], [1287, 26, 381], [1662, 778, 780], [1662, 1661, 1658], [1653, 1652, 1649], [1652, 144, 1649], [1652, 1655, 144], [1652, 1653, 1656], [1655, 1652, 1656], [1637, 1641, 1640], [1641, 1644, 1640], [1644, 85, 1647], [1628, 1631, 145], [619, 555, 620], [555, 619, 1333], [1334, 555, 1333], [590, 561, 620], [590, 618, 561], [555, 590, 620], [590, 555, 1334], [590, 1334, 617], [618, 590, 617], [64, 622, 561], [64, 1338, 557], [1338, 64, 561], [622, 1336, 620], [619, 1336, 1335], [1336, 619, 620], [621, 557, 1335], [1336, 621, 1335], [621, 1336, 622], [621, 64, 557], [64, 621, 622], [1341, 1342, 61], [559, 1342, 1341], [1342, 559, 561], [1342, 563, 61], [1342, 561, 563], [1340, 559, 1339], [1340, 1338, 561], [559, 1340, 561], [1608, 1605, 465], [49, 1608, 465], [1611, 1608, 49], [1608, 1611, 1604], [1605, 1608, 1604], [203, 1421, 1424], [1421, 203, 1420], [203, 1423, 1420], [1427, 203, 1424], [1423, 203, 1427], [1414, 634, 1411], [1414, 1417, 634], [1415, 1414, 1411], [1414, 1415, 1418], [1417, 1414, 1418], [1433, 1429, 1430], [1429, 1433, 1432], [1429, 1432, 638], [1130, 1128, 1203], [1205, 1130, 1203], [1130, 1205, 1132], [1195, 1193, 488], [1193, 1195, 1122], [488, 1193, 1194], [180, 1124, 1123], [1124, 180, 1122], [180, 1121, 1122], [1121, 180, 1123], [1191, 1120, 1118], [1193, 1120, 1191], [1120, 1193, 1122], [150, 1471, 1468], [1471, 1474, 1468], [1474, 1471, 150], [1375, 1377, 90], [1377, 1379, 1011], [1377, 1375, 846], [1377, 846, 848], [1379, 1377, 848], [1385, 1017, 1383], [1385, 91, 1017], [1385, 1383, 94], [1387, 1385, 94], [91, 1385, 1387], [866, 1013, 1380], [1013, 868, 1380], [1013, 866, 1011], [1379, 1013, 1011], [1381, 1013, 1379], [1374, 1376, 1006], [1376, 1374, 862], [1008, 862, 90], [1377, 1008, 90], [1008, 1376, 862], [1376, 1008, 864], [864, 1008, 1011], [1008, 1377, 1011], [1006, 1378, 1010], [1378, 99, 1010], [1376, 1378, 1006], [1378, 1376, 864], [99, 1378, 866], [866, 1378, 1011], [1378, 864, 1011], [560, 572, 62], [538, 536, 62], [512, 544, 510], [512, 1021, 514], [1021, 512, 510], [512, 514, 546], [544, 512, 546], [255, 508, 682], [510, 508, 255], [542, 544, 686], [540, 542, 686], [544, 542, 510], [542, 508, 510], [508, 542, 540], [256, 232, 1025], [232, 1023, 1025], [1021, 232, 256], [1023, 232, 1021], [551, 613, 1327], [613, 551, 614], [551, 586, 614], [1325, 611, 1327], [611, 586, 1327], [586, 611, 612], [60, 1325, 1323], [1311, 1313, 536], [601, 1317, 1315], [608, 1322, 582], [1159, 1406, 952], [1407, 1159, 952], [1159, 1404, 1406], [1405, 1159, 1407], [1159, 1405, 1404], [1152, 1402, 1057], [1402, 1403, 1057], [1055, 1402, 1152], [1402, 1055, 1404], [812, 814, 1088], [830, 814, 812], [814, 365, 1088], [5, 363, 976], [365, 5, 976], [814, 5, 365], [5, 814, 830], [826, 828, 76], [828, 826, 1084], [363, 828, 1084], [335, 1082, 333], [1082, 335, 974], [361, 1082, 974], [1080, 1078, 333], [1082, 1080, 333], [1080, 1082, 4], [1078, 813, 837], [1080, 813, 1078], [813, 1080, 4], [813, 811, 836], [837, 813, 836], [809, 74, 807], [74, 809, 811], [832, 809, 807], [811, 809, 832], [853, 102, 1388], [102, 853, 1389], [853, 855, 1389], [1390, 853, 1388], [855, 853, 1390], [1665, 1668, 1664], [1661, 1665, 1664], [1662, 1665, 1661], [1665, 1662, 780], [1665, 780, 87], [1668, 1665, 87], [1659, 1662, 1658], [1659, 1655, 1656], [1655, 1659, 1658], [776, 1659, 1656], [778, 1659, 776], [1662, 1659, 778], [1629, 1625, 1626], [1629, 1628, 1625], [799, 1629, 1626], [1647, 770, 772], [85, 770, 1647], [1641, 768, 1644], [768, 85, 1644], [1634, 1637, 145], [1631, 1634, 145], [1426, 1427, 1430], [1429, 1426, 1430], [1426, 1423, 1427], [1426, 1429, 638], [636, 1426, 638], [1423, 1426, 636], [1015, 1381, 1383], [1015, 1013, 1381], [1013, 1015, 868], [1017, 1015, 1383], [868, 1015, 1017], [592, 560, 594], [592, 572, 560], [1304, 538, 62], [538, 1304, 1307], [53, 684, 682], [508, 53, 682], [53, 540, 684], [53, 508, 540], [586, 1328, 1327], [1328, 551, 1327], [551, 1328, 586], [60, 1326, 1325], [611, 1326, 612], [1326, 611, 1325], [610, 608, 66], [597, 1312, 576], [1311, 1312, 597], [543, 1314, 1313], [543, 1311, 597], [1311, 543, 1313], [543, 597, 598], [1314, 543, 598], [602, 578, 66], [63, 604, 66], [580, 602, 66], [604, 580, 66], [603, 580, 604], [582, 549, 1321], [549, 1322, 1321], [1322, 549, 582], [1322, 607, 1321], [607, 1322, 608], [607, 1323, 1321], [79, 830, 76], [828, 79, 76], [822, 359, 78], [78, 359, 361], [359, 1082, 361], [359, 822, 820], [4, 359, 820], [1082, 359, 4], [816, 4, 818], [74, 816, 818], [801, 1629, 799], [801, 774, 772], [774, 801, 799], [1635, 1634, 1631], [1308, 592, 594], [593, 1308, 594], [1308, 593, 1307], [572, 1306, 62], [1306, 1304, 62], [1304, 59, 1307], [59, 1308, 1307], [1308, 59, 592], [1306, 59, 1304], [592, 59, 572], [59, 1306, 572], [610, 1324, 608], [607, 1324, 1323], [1324, 607, 608], [609, 60, 1323], [1324, 609, 1323], [609, 1324, 610], [612, 584, 66], [584, 610, 66], [584, 1326, 60], [1326, 584, 612], [609, 584, 60], [584, 609, 610], [1312, 596, 576], [576, 596, 564], [596, 562, 564], [1316, 601, 1315], [601, 1316, 602], [1316, 578, 602], [1313, 599, 1315], [1314, 599, 1313], [1319, 605, 1321], [605, 582, 1321], [580, 1318, 602], [601, 1318, 1317], [1318, 601, 602], [1318, 603, 1317], [603, 1318, 580], [1320, 605, 1319], [1086, 828, 363], [1086, 79, 828], [79, 1086, 830], [5, 1086, 363], [1086, 5, 830], [77, 813, 4], [816, 77, 4], [813, 77, 811], [77, 74, 811], [77, 816, 74], [803, 768, 1641], [768, 803, 85], [803, 770, 85], [770, 803, 772], [803, 801, 772], [1632, 1631, 1628], [1632, 1635, 1631], [1629, 1632, 1628], [801, 1632, 1629], [1635, 1632, 801], [574, 594, 562], [596, 574, 562], [574, 593, 594], [595, 1312, 1311], [595, 596, 1312], [545, 1316, 1315], [1316, 545, 578], [599, 545, 1315], [545, 599, 578], [600, 599, 1314], [599, 600, 578], [600, 1314, 598], [600, 598, 66], [578, 600, 66], [605, 606, 582], [582, 606, 66], [606, 63, 66], [547, 603, 604], [63, 547, 604], [1320, 547, 63], [547, 1320, 1319], [1317, 547, 1319], [603, 547, 1317], [1638, 1635, 801], [803, 1638, 801], [1638, 803, 1641], [1638, 1641, 1637], [1634, 1638, 1637], [1635, 1638, 1634], [593, 1309, 1307], [1309, 538, 1307], [1309, 595, 1311], [538, 1309, 536], [1309, 1311, 536], [574, 541, 593], [541, 1309, 593], [1310, 574, 596], [1310, 541, 574], [595, 1310, 596], [1309, 1310, 595], [541, 1310, 1309], [108, 111, 107], [111, 110, 107], [246, 245, 249], [250, 246, 249], [226, 223, 222], [223, 226, 227], [957, 954, 955], [954, 957, 956], [246, 242, 245], [245, 242, 241], [1275, 1274, 1276], [1274, 1275, 1273], [173, 172, 177], [177, 172, 176], [161, 165, 162], [162, 165, 166], [1239, 1241, 1240], [1238, 1239, 1240], [980, 981, 983], [982, 980, 983], [247, 242, 246], [242, 247, 243], [247, 246, 250], [251, 247, 250], [189, 192, 190], [192, 193, 190], [210, 211, 207], [211, 208, 207], [211, 210, 213], [214, 211, 213], [209, 210, 207], [206, 209, 207], [1264, 1263, 1265], [1263, 1264, 1262], [1267, 1264, 1265], [1264, 1267, 1266], [1267, 1268, 1266], [1268, 1267, 1269], [993, 992, 990], [991, 993, 990], [1241, 1243, 1240], [1243, 1242, 1240], [1244, 1243, 1245], [1243, 1244, 1242], [1278, 1275, 1276], [1278, 1277, 1275], [1291, 1294, 1293], [1294, 1291, 1292], [1137, 1138, 1140], [1139, 1137, 1140], [1215, 1213, 1214], [1216, 1215, 1214], [785, 788, 786], [788, 785, 787], [1175, 1178, 1177], [1176, 1178, 1175], [1182, 1184, 1183], [1181, 1182, 1183], [159, 160, 156], [155, 159, 156], [151, 155, 156], [152, 151, 156], [195, 198, 199], [195, 199, 196], [192, 195, 193], [195, 196, 193], [160, 157, 156], [157, 160, 161], [157, 152, 156], [157, 153, 152], [164, 168, 169], [165, 164, 169], [164, 165, 161], [160, 164, 161], [164, 163, 167], [168, 164, 167], [159, 164, 160], [164, 159, 163], [210, 212, 213], [209, 212, 210], [332, 330, 331], [330, 319, 331], [1249, 1268, 1269], [1268, 1249, 1247], [1260, 1263, 1262], [1260, 1261, 1263], [1260, 1259, 1261], [1259, 1260, 1258], [1142, 1139, 1140], [1142, 1141, 1139], [1094, 1103, 1095], [1103, 1094, 1101], [1113, 1116, 1115], [1116, 1113, 1114], [1236, 1239, 1238], [1239, 1236, 1237], [1236, 1235, 1237], [1235, 1236, 1234], [1231, 1244, 1245], [1231, 1229, 1244], [1270, 1274, 1273], [1274, 1270, 1272], [1299, 1297, 1298], [1300, 1299, 1298], [1284, 1283, 1282], [1283, 1281, 1282], [1283, 1284, 1286], [1285, 1283, 1286], [1281, 1280, 1282], [1279, 1280, 1281], [1278, 1280, 1277], [1280, 1279, 1277], [1297, 1296, 1298], [1295, 1296, 1297], [1294, 1296, 1293], [1296, 1295, 1293], [783, 785, 786], [783, 786, 784], [1188, 1187, 1186], [1187, 1185, 1186], [1483, 1487, 1490], [1486, 1483, 1490], [1221, 1219, 1220], [1221, 1220, 1222], [1256, 1259, 1258], [1259, 1256, 1257], [1256, 1255, 1257], [1255, 1256, 1254], [1252, 1255, 1254], [1255, 1252, 1253], [1162, 326, 1164], [1162, 1164, 323], [928, 920, 929], [929, 920, 922], [1391, 1394, 1392], [1394, 1395, 1392], [1301, 1299, 1300], [1301, 1300, 1302], [1303, 1301, 1302], [1271, 1301, 1303], [1291, 1289, 1292], [1289, 1290, 1292], [1137, 1135, 1138], [1135, 1136, 1138], [1100, 1094, 1095], [1102, 1100, 1095], [1204, 1205, 1203], [1205, 1204, 1206], [1127, 1125, 1126], [1128, 1127, 1126], [1225, 1227, 1171], [1227, 1225, 1226], [1147, 1145, 1148], [1145, 1146, 1148], [1145, 1143, 1144], [1146, 1145, 1144], [1232, 1235, 1234], [1232, 1233, 1235], [1232, 1230, 1233], [1230, 1232, 1228], [1250, 1246, 1248], [1251, 1250, 1248], [1252, 1250, 1253], [1250, 1251, 1253], [834, 833, 836], [833, 835, 836], [1396, 1397, 1393], [1397, 1394, 1393], [1390, 1394, 1391], [1394, 1390, 1393], [1289, 1287, 1290], [1290, 1287, 1288], [1287, 1285, 1286], [1288, 1287, 1286], [778, 779, 780], [779, 778, 777], [778, 775, 777], [778, 776, 775], [776, 774, 775], [775, 774, 773], [1211, 1210, 1212], [1210, 1211, 1209], [1135, 1133, 1136], [1133, 1134, 1136], [1198, 1199, 1197], [1199, 1198, 1200], [1116, 1118, 1115], [1118, 1117, 1115], [1125, 1124, 1126], [1124, 1125, 1123], [321, 1160, 1162], [322, 321, 1162], [328, 327, 1161], [328, 1161, 1163], [328, 326, 325], [326, 328, 329], [1400, 1397, 1396], [1400, 1396, 1399], [1338, 1340, 1337], [1340, 1339, 1337], [1130, 1127, 1128], [1130, 1129, 1127], [1131, 1130, 1132], [1129, 1130, 1131], [1193, 1191, 1192], [1194, 1193, 1192], [1121, 1120, 1122], [1120, 1121, 1119], [1118, 1120, 1117], [1120, 1119, 1117], [1403, 1402, 1405], [1405, 1402, 1404], [606, 1320, 63], [1320, 606, 605]];
// Piecewise affine TIN. Controls = x, south, east correction, south correction, height correction.
// Clip crossing polygons at shared break lines so that paths and markings follow their ground.
const grid29=new Map(),index29=(x,z)=>Math.floor(x/24)*1000+Math.floor(z/24);
const facets29=cells.map(ids=>{
 const pts=ids.map(i=>controls[i]),[a,b,c]=pts;
 const edges=pts.map(([x,z],i)=>{let [u,v]=pts[(i+1)%3];return p=>(u-x)*(p[2]-z)-(v-z)*(p[0]-x)});
 let d=edges[0]([c[0],0,c[1]]);
 const spans=[0,1].map(k=>pts.map(p=>p[k])),[x0,x1,z0,z1]=spans.flatMap(l=>[Math.min(...l),Math.max(...l)]);
 const f={x0,x1,z0,z1,edges,inside:p=>edges[0](p)>=-1e-7&&edges[1](p)>=-1e-7&&edges[2](p)>=-1e-7,
 map:p=>{
 let v=edges[2](p)/d,w=edges[0](p)/d,u=1-v-w;
 const mix=k=>u*a[k]+v*b[k]+w*c[k];
 let h=mix(4),y=p[1];
 return [p[0]+mix(2),y<=-4.59?-7.6:y<-.89?y+h*(y+4.6)/3.7:y+h,p[2]+mix(3)]
 }};
 for(let x=Math.floor(x0/24);x<=Math.floor(x1/24);x++)for(let z=Math.floor(z0/24);z<=Math.floor(z1/24);z++){
 let n=x*1000+z;if(!grid29.has(n))grid29.set(n,[]);grid29.get(n).push(f)}
 return f
});
function survey29(p){
 let f=grid29.get(index29(p[0],p[2]))?.find(t=>t.inside(p));return f?f.map(p):p.slice(0,3)
}
{
// Kurver i ferdig terreng. Før kantene tilbake til trekantnettet slik at de følger underlaget.
frame();group="Flerbrukshuset";
const local=(x,y)=>{const p=verandaPoint(x,y);return [p[0]+5.7,p[1]+3.1]};
function pre([x,y]){
 for(const ids of cells){
  const [a,b,c]=ids.map(i=>controls[i]);
  const dx=b[0]+b[2]-a[0]-a[2],dy=b[1]+b[3]-a[1]-a[3],ex=c[0]+c[2]-a[0]-a[2],ey=c[1]+c[3]-a[1]-a[3];
  const l=x-a[0]-a[2],m=y-a[1]-a[3],det=dx*ey-dy*ex,u=(l*ey-m*ex)/det,v=(m*dx-l*dy)/det;
  if(u>=-1e-7&&v>=-1e-7&&u+v<=1.0000001)return [0,1].map(j=>a[j]+u*(b[j]-a[j])+v*(c[j]-a[j]))
 }
 throw Error('Trasé utenfor kartet')
}
const ring=i=>[46.62*cos(P*i/56),-straight-46.62*sin(P*i/56)];
const edge=(k,t)=>{
 const e=ring(k<0?22:18),[x,,y]=survey29([e[0],0,e[1]]);
 const a=local(k*4.6,17.99),b=local(k*4.6,k<0?19.6:23),c=local(k<0?-4.74:4.24,k<0?20.8:26.12),r=1-t;
 return pre(a.map((v,j)=>v*r*r*r+3*b[j]*t*r*r+3*c[j]*t*t*r+[x,y][j]*t*t*t))
};
const at=(p,h)=>[...p,h];
for(let i=0;i<36;i++){
 const t=i/36,u=(i+1)/36,l=edge(-1,t),r=edge(1,t),ll=edge(-1,u),rr=edge(1,u);
 flat(0x666a69,.117,l,r,rr,ll);
 const left=s=>{const p=25-3*s,i=Math.floor(p);return ring(i).map((v,j)=>v+(ring(i+1)[j]-v)*(p-i))};
 const right=s=>{
  const end=ring(18),[x,,y]=survey29([end[0],0,end[1]]),v=1-s;
  return pre(local(11,18).map((a,j)=>v*v*a+2*s*v*local(10.7,23.15)[j]+s*s*[x,y][j]))
 };
 for(const [a,b,c,d] of [[l,ll,left(u),left(t)],[r,rr,right(u),right(t)]]){
  mulch33(at(a,.046),at(b,.046),at(d,.046));
  if(i<35)mulch33(at(b,.046),at(c,.046),at(d,.046))
 }
}
{
 const a=at(verandaPoint(-11,10),3.65),b=at(ring(25),.046),c=at(verandaPoint(-4.6,18),.046),d=at(verandaPoint(-4.6,12.04),.09);
 const f=at(foot[2],.01),g=at(top[2],3.65);
 face(0x94ae79,f,a,g);
 const p0=local(-11,10),[x,,y]=survey29([b[0],0,b[1]]);
 function rim(t){return at(pre(p0.map((v,j)=>v*(1-t)+[x,y][j]*t)),3.65-3.604*t)}
 for(let i=0;i<20;i++){
 const u=rim(i/20),v=rim((i+1)/20);
 face(0x94ae79,f,u,v);
 if(i<5)face(0x94ae79,u,v,d);else mulch33(u,v,d)
 }
 mulch33(b,c,d)
}

 const old=tri;tri=[];
// A building is translated once. All components share the same datum and rotation.
const base30={
 hall:[.5,-2.6,-2],farm:[5.7,.52,3.1],bridge:[2,.52,2],homes:[0,.55,1],
 oval:[0,-.175,0],club:[-2.5,-.175,1.2],hut:[-4.5,-.1,-6.1],
 elkem:[-1,-.975,-3],mardahl:[-.6,-.775,-.3],bank:[-.6,-.175,-.3],
 slite:[-2.5,-.575,1.2],cages:[-2,-.47,1]
};
function built30(p,key){
 if(key==='parking'){
 const x=p[0]-85,z=p[2]+130;
 return [79+x*cos(.16)+z*sin(.16),p[1]+.55,-126-x*sin(.16)+z*cos(.16)]
 }
 const d=base30[key]||survey29(key).map((v,k)=>v-key[k]);
 return [p[0]+d[0],p[1]+d[1],p[2]+d[2]]
}
 let prev;
 for(let item of old){
 const [color,name,a,b,c]=item;
 const anchor=fixed30.get(item);if(anchor){for(let i=2;i<5;i++)item[i]=built30(item[i],anchor);tri.push(item);continue}
 let f=prev?.inside(a)?prev:grid29.get(index29(a[0],a[2]))?.find(t=>t.inside(a));
 if(!f)throw Error('Utenfor terrenget '+a);
 prev=f;
 if(f.inside(b)&&f.inside(c)){
 item[2]=f.map(a);item[3]=f.map(b);item[4]=f.map(c);tri.push(item);continue}
 let x=Math.min(a[0],b[0],c[0]),u=Math.max(a[0],b[0],c[0]),z=Math.min(a[2],b[2],c[2]),v=Math.max(a[2],b[2],c[2]);
 let list=index29(x,z)===index29(u,v)?grid29.get(index29(x,z)):facets29;
 for(let t of list){
 if(t.x1<x||t.x0>u||t.z1<z||t.z0>v)continue;
 let q=[a,b,c];
 for(let edge of t.edges){
 let l=[],p=q.at(-1),h=edge(p);
 for(let r of q){
 let k=edge(r);
 if((k<0)!==(h<0)&&k!==0&&h!==0){let w=h/(h-k);l.push([p[0]+w*(r[0]-p[0]),p[1]+w*(r[1]-p[1]),p[2]+w*(r[2]-p[2])])}
 if(k>=0)l.push(r);h=k;p=r}
 q=l;if(q.length<3)break}
 if(q.length<3)continue;
 q=q.map(t.map);
 for(let i=2;i<q.length;i++){
 let o=[color,name,q[0],q[i-1],q[i]];
 if(litGlass.has(item))litGlass.add(o);tri.push(o)}
 }
 }
 for(let p of fixtures)p.splice(0,3,...(fixed30.has(p)?built30(p,fixed30.get(p)):survey29(p)));
}

const N=tri.length,pts=new Float32Array(N*9),colors=new Uint32Array(N),norm=new Float32Array(N*3);
const minus=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function cross(a,b){let n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],d=H(...n)||1;return n.map(v=>v/d)}
for(let i=0;i<N;i++){let [c,g,a,b,d]=tri[i];colors[i]=c;pts.set(a,i*9);pts.set(b,i*9+3);pts.set(d,i*9+6);norm.set(cross(minus(b,a),minus(d,a)),i*3)}
function axes(a,e){let c=cos(a),s=sin(a),l=cos(e),k=sin(e);return [[c,0,s],[-s*k,-l,c*k],[-s*l,k,c*l]]}
let uv=new Float32Array(pts.length);
function raster(w,h,R,C,g,ids,groundOnly=false){
let depth=new Float32Array(w*h).fill(-10000);
let [[a,b,c],[d,e,f],[i,j,k]]=R;
for(let n=0;n<pts.length;n+=3){
let x=pts[n]-C[0],y=pts[n+1]-C[1],z=pts[n+2]-C[2];
uv[n]=(a*x+c*z)*g+w/2;uv[n+1]=(d*x+e*y+f*z)*g+h/2;uv[n+2]=i*x+j*y+k*z}
for(let n=0;n<pts.length;n+=9){
if(groundOnly&&!floorColors.has(colors[n/9]))continue;
let x=uv[n],y=uv[n+1],z=uv[n+2],x1=uv[n+3],y1=uv[n+4],x2=uv[n+6],y2=uv[n+7],
l=Math.max(0,Math.ceil(Math.min(x,x1,x2))),r=Math.min(w-1,Math.floor(Math.max(x,x1,x2))),t=Math.max(0,Math.ceil(Math.min(y,y1,y2))),b=Math.min(h-1,Math.floor(Math.max(y,y1,y2)));
if(l>r||t>b)continue;
let u=x1-x,v=y1-y,p=x2-x,q=y2-y,s=u*q-v*p;
if(!s)continue;
let za=uv[n+5]-z,zb=uv[n+8]-z;
for(let j=t;j<=b;j++){let m=((l-x)*q-(j-y)*p)/s,k=((j-y)*u-(l-x)*v)/s;
for(let i=l;i<=r;i++,m+=q/s,k-=v/s){if(m<-.000001||k<-.000001||m+k>1.000001)continue;
let a=z+m*za+k*zb,off=j*w+i;
if(a>depth[off]){depth[off]=a;if(ids)ids[off]=n/9}}}}
return depth}
// Lys beregnes én gang i modellkoordinater, uavhengig av kameraet.
const emissive=new Uint8Array(N),windows26=[];
for(let i=0;i<N;i++){
 const t=tri[i];
 if(t[0]===0xeee5cd){emissive[i]=255;continue}
 if(!litGlass.has(t)&&t[0]!==0x324e5c)continue;
 const mid=k=>(Math.min(t[2][k],t[3][k],t[4][k])+Math.max(t[2][k],t[3][k],t[4][k]))*.5;
 const x=mid(0),z=mid(2);
 emissive[i]=Math.round(178+60*(.5+.5*sin(Math.floor(x*.42)*8+Math.floor(z*.5)*3+Math.floor(mid(1)/3))));
 if(i%2===0&&t[2][1]<4)windows26.push([x,z]);
}
const lw=1536,lh=1152;
let lighting;
function lights(){
 if(lighting)return lighting;
 const map=lighting=new Uint8Array(lw*lh*4);
 function pool(x,z,rx,rz,u,v,channel,power){
  const cx=768+(x+201)*2,cy=576+(z+30)*2,r=Math.ceil(Math.max(rx,rz)*4);
  for(let j=Math.max(0,Math.floor(cy-r));j<=Math.min(lh-1,cy+r);j++)
   for(let i=Math.max(0,Math.floor(cx-r));i<=Math.min(lw-1,cx+r);i++){
    const a=(i-cx)*.5,b=(j-cy)*.5,l=(a*u+b*v)/rx,k=(a*v-b*u)/rz;
    const m=(j*lw+i)*4+channel;
    map[m]=Math.min(255,map[m]+Math.round(power*Math.exp(-1.43*(l*l+k*k))))
   }
 }
 for(const [x,y,z,h,u,v] of fixtures){
  if(h<0){pool(x,z,2.9,2.9,1,0,1,159);pool(x,z,1,1,1,0,1,106)}else if(h){
   pool(x+u*h*1.48,z+v*h*1.48,h*1.82,h*1.62,u,v,0,134);
   pool(x+u*8,z+v*8,14,13,u,v,0,78);
  }else{
   pool(x,z,12,12,1,0,1,126);pool(x,z,4.7,4.7,1,0,1,78)
  }
 }
 for(const [x,z] of windows26)pool(x,z,3.7,3.7,1,0,2,9);
 return map
}
const light=axes(-.56,.98),origin=[-201,0,-30],sw=2440,sh=2240,sg=3.8,shadow=raster(sw,sh,light,origin,sg);
function flyRender(w,h,v){
let [cx,cz,span,az,el,cy]=v,C=[cx,cy,cz],R=axes(az*deg,el*deg),[right,down,back]=R,
f=Math.max(w*.725,h*.78),D=new Float32Array(w*h),ids=new Uint32Array(w*h),out=new Uint8ClampedArray(4*w*h),near=.075;
function paint(n,x,y,z,u,b,d,l,r,t){
let A=1/z,B=1/d,E=1/t;
x=x*f*A+w/2;y=y*f*A+h/2;u=u*f*B+w/2;b=b*f*B+h/2;l=l*f*E+w/2;r=r*f*E+h/2;
let left=Math.max(0,Math.ceil(Math.min(x,u,l))),last=Math.min(w-1,Math.floor(Math.max(x,u,l)));
if(left>last)return;
let top=Math.max(0,Math.ceil(Math.min(y,b,r))),bottom=Math.min(h-1,Math.floor(Math.max(y,b,r)));
if(top>bottom)return;
u-=x;b-=y;l-=x;r-=y;
let det=u*r-b*l;if(Math.abs(det)<1e-8)return;
let du=r/det,dv=-b/det;
for(let j=top;j<=bottom;j++){
let p=(left-x)*du-(j-y)*l/det,q=(left-x)*dv+(j-y)*u/det;
for(let i=left;i<=last;i++,p+=du,q+=dv){
if(p<-.0000001||q<-.0000001||p+q>1.0000001)continue;
let dep=A+p*(B-A)+q*(E-A),k=j*w+i;
if(dep>D[k]){D[k]=dep;ids[k]=n/9}}}}
for(let j=0;j<pts.length;j+=3){
let x=pts[j]-cx,y=pts[j+1]-cy,z=pts[j+2]-cz;
uv[j]=right[0]*x+right[2]*z;uv[j+1]=down[0]*x+down[1]*y+down[2]*z;uv[j+2]=-back[0]*x-back[1]*y-back[2]*z}
for(let j=0;j<pts.length;j+=9){
let a=uv[j+2],b=uv[j+5],c=uv[j+8];
if(Math.max(a,b,c)<near)continue;
if(Math.min(a,b,c)>=near)paint(j,uv[j],uv[j+1],a,uv[j+3],uv[j+4],b,uv[j+6],uv[j+7],c);
else{
let pp=[];
for(let i=j;i<j+9;i+=3){
let k=i===j+6?j:i+3,p=uv[i+2],q=uv[k+2];
if(p>=near)pp.push(uv[i],uv[i+1],p);
if((p>=near)!==(q>=near)){let t=(near-p)/(q-p);pp.push(uv[i]+t*(uv[k]-uv[i]),uv[i+1]+t*(uv[k+1]-uv[i+1]),near)}}
paint(j,...pp);if(pp.length===12)paint(j,...pp.slice(0,3),...pp.slice(6))}
}
let a=light.map(r=>[dot(r,right)/f,dot(r,down)/f,-dot(r,back),dot(r,minus(C,origin))]),[m,n,o]=a;
for(let j=0;j<h;j++){
let y=j-h/2,k0=j*w;
for(let i=0;i<w;i++){
let k=k0+i,q=k*4,sky=Math.min(1,Math.max(0,1+2*((y/f)*down[1]-back[1])));
out[q+3]=255;
if(!D[k]){out[q]=237;out[q+1]=241;out[q+2]=243;out[q+3]=0;continue}
let x=i-w/2,d=1/D[k],index=ids[k],c=colors[index],u=index*3,t=index*9,
nx=norm[u],ny=norm[u+1],nz=norm[u+2],
s=(nx*(cx-pts[t])+ny*(cy-pts[t+1])+nz*(cz-pts[t+2]))>0?1:-1,
sx=Math.round(sw/2+sg*(m[3]+d*(m[0]*x+m[1]*y+m[2]))),sy=Math.round(sh/2+sg*(n[3]+d*(n[0]*x+n[1]*y+n[2]))),sz=o[3]+d*(o[0]*x+o[1]*y+o[2])+.46,idx=sy*sw+sx,
shade=((shadow[idx]>sz)+(shadow[idx-1]>sz)+(shadow[idx+1]>sz)+(shadow[idx-sw]>sz)+(shadow[idx+sw]>sz))*.2,
brightness=.705+.048*ny*s+.36*Math.max(0,s*(nx*light[2][0]+ny*light[2][1]+nz*light[2][2]))*(1-.73*shade),mist=Math.min(.2,d*.00021);
if(night){
 const xx=cx+d*(right[0]*x/f+down[0]*y/f-back[0]),zz=cz+d*(right[2]*x/f+down[2]*y/f-back[2]),yy=cy+d*(down[1]*y/f-back[1]);
 const fx=768+(xx+201)*2,fz=576+(zz+30)*2,ix=Math.floor(fx),iz=Math.floor(fz),m=4*(ix+lw*iz),map=lights(),u=fx-ix,vv=fz-iz;
 const warm=((1-u)*map[m+1]+u*map[m+5])*(1-vv)+((1-u)*map[m+1+4*lw]+u*map[m+5+4*lw])*vv;
 const l=(1-Math.exp(-2.32*map[m]/255))*Math.min(1,Math.max(0,(22-yy)/20)),a=warm/255,b=map[m+2]/255;
 if(emissive[index]){out[q]=emissive[index]+28;out[q+1]=emissive[index]*.765+20;out[q+2]=emissive[index]*.423+15}
 else{out[q]=4+(c>>16)*(.153+.81*l+a+.59*b);out[q+1]=8+((c>>8)&255)*(.226+.85*l+.8*a+.37*b);out[q+2]=17+(c&255)*(.407+.94*l+.38*a+.15*b)}
 continue
}
out[q]=(c>>16)*brightness*(1-mist)+mist*213;out[q+1]=((c>>8)&255)*brightness*(1-mist)+mist*228;out[q+2]=(c&255)*(brightness+.034*shade)*(1-mist)+mist*242}}
if(night)for(const [x,y,z,hf] of fixtures){
 const p=[x-cx,y-cy,z-cz],distance=-dot(p,back);
 if(distance<.4)continue;
 const xx=w/2+dot(p,right)*f/distance,yy=h/2+dot(p,down)*f/distance;
 const radius=Math.min(54,(hf<0?4:hf?12:7)*w/W+(hf<0?.65:1.5)*f/distance);
 if(xx<0||yy<0||xx>=w||yy>=h)continue;
 const depth=D[Math.floor(yy)*w+Math.floor(xx)];
 if(depth>0&&1/depth<distance-1.4)continue;
 for(let j=Math.max(0,Math.floor(yy-radius));j<Math.min(h,yy+radius);j++)
 for(let i=Math.max(0,Math.floor(xx-radius));i<Math.min(w,xx+radius);i++){
 const r=((i-xx)**2+(j-yy)**2)/radius**2;
 if(r>1)continue;
 let k=4*(j*w+i),glow=73*Math.exp(-5*r)+205*Math.exp(-57*r);
 out[k]+=glow*(hf>0?.75:1);out[k+1]+=glow*(hf>0?.9:.68);out[k+2]+=glow*(hf>0?1:.31)
 }
}
return out}
function render(w,h,view){if(view[6])return flyRender(w,h,view);
let [cx,cz,span,az,el,cy=1.5]=view,R=axes(az*deg,el*deg),C=[cx,cy,cz],g=w/span,ids=new Int32Array(w*h),D=raster(w,h,R,C,g,ids),out=new Uint8ClampedArray(4*w*h),L=light.map(row=>[dot(row,R[0])/g,dot(row,R[1])/g,dot(row,R[2]),dot(row,minus(C,origin))]);
let [a,b,c]=L,sun=new Float32Array(N),amb=new Float32Array(N);
for(let i=0;i<N;i++){let n=norm.subarray(i*3,i*3+3),s=dot(n,R[2])>0?1:-1;
sun[i]=Math.max(0,dot(n,light[2])*s)*.465;amb[i]=.638+.046*n[1]*s}
for(let j=0;j<h;j++){let y=j-h/2,xx=a[3]+a[1]*y-a[0]*w/2,yy=b[3]+b[1]*y-b[0]*w/2,zz=c[3]+c[1]*y-c[0]*w/2;
for(let i=0;i<w;i++,xx+=a[0],yy+=b[0],zz+=c[0]){
let k=j*w+i,d=D[k];if(d<-9000)continue;
let index=ids[k],color=colors[index],sx=Math.round(sw/2+sg*(xx+d*a[2])),sy=Math.round(sh/2+sg*(yy+d*b[2])),sd=zz+d*c[2]+.44,ii=sy*sw+sx;
let shade=((shadow[ii]>sd)+(shadow[ii+1]>sd)+(shadow[ii-1]>sd)+(shadow[ii+sw]>sd)+(shadow[ii-sw]>sd))*.2;
let ao=0;
for(let m=1;m<=4;m*=2){let t=d+m*1.36/g;ao+=(D[k+m]>t)+(D[k-m]>t)+(D[k+m*w]>t)+(D[k-m*w]>t)}
let dim=amb[index]+sun[index]*(1-.88*shade)-ao*.016;
let o=k*4;out[o]=(color>>16)*dim;out[o+1]=((color>>8)&255)*(dim+.009*shade);out[o+2]=(color&255)*(dim+.047*shade);out[o+3]=255}}
return out}

function batches(){
let groups=names.map(n=>new Map());
for(let i=0;i<N;i++){let [c,n]=tri[i],m=groups[names.indexOf(n)];if(!m.has(c))m.set(c,[]);m.get(c).push(i)}
return groups}
const rgb=c=>[c>>16,c>>8&255,c&255].map(n=>+(n/255<=.04045?n/3294.6:((n/255+.055)/1.055)**2.4).toFixed(5));
function bytes(t){let a=[];for(let s of t){let i=s.charCodeAt(0);if(i>127)a.push(192|(i>>6),128|(i&63));else a.push(i)}return new Uint8Array(a)}
function glb(){
let j={asset:{version:"2.0",generator:"Orkanger Idrettspark",extras:{horizontal:"EUREF89 UTM33, approximate",eastAtPitch:241816.3,northAtPitch:7029924,rotationDegrees:41.4,height:"DTM, interpolated metres",pitchOrigin:[201,5.5,30]}},scene:0,scenes:[{name:"Orkanger",nodes:[]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[],buffers:[]},mats=new Map(),parts=[],offset=0;
function buf(array,lo,hi){let id=parts.length;j.bufferViews.push({buffer:0,byteOffset:offset,byteLength:array.byteLength,target:34962});j.accessors.push({bufferView:id,componentType:5126,count:array.length/3,type:"VEC3",min:lo,max:hi});parts.push(array);offset+=array.byteLength;return id}
batches().forEach((m,g)=>{
let primitives=[];
for(let [c,faces] of m){if(!mats.has(c)){mats.set(c,j.materials.length);j.materials.push({name:"M"+c.toString(16),doubleSided:true,pbrMetallicRoughness:{baseColorFactor:[...rgb(c),1],metallicFactor:0,roughnessFactor:.83}})}
let xyz=new Float32Array(faces.length*9),ns=new Float32Array(xyz.length),lo=[1e4,1e4,1e4],hi=[-1e4,-1e4,-1e4],k=0;
for(let i of faces){for(let p of [0,1,2])for(let a=0;a<3;a++){let x=pts[i*9+3*p+a]+(a===0?201:a===2?30:5.5);xyz[k]=x;ns[k]=norm[3*i+a];lo[a]=Math.min(lo[a],xyz[k]);hi[a]=Math.max(hi[a],xyz[k]);k++}}
primitives.push({attributes:{POSITION:buf(xyz,lo,hi),NORMAL:buf(ns)},material:mats.get(c)})}
j.scenes[0].nodes.push(g);j.nodes.push({name:names[g],mesh:g});j.meshes.push({name:names[g],primitives})});
j.buffers.push({byteLength:offset});
let data=bytes(JSON.stringify(j)),n=(data.length+3)&~3,res=new Uint8Array(28+n+offset);
res.set(new Uint8Array(new Uint32Array([0x46546c67,2,res.length,n,0x4e4f534a]).buffer));
res.fill(32,20,20+n);res.set(data,20);res.set(new Uint8Array(new Uint32Array([offset,0x004e4942]).buffer),20+n);
let k=28+n;for(let a of parts){res.set(new Uint8Array(a.buffer),k);k+=a.byteLength}
return res}
function usdz(){
let root="Idrettsparken",txt='#usda 1.0\n(\n    defaultPrim = "Idrettsparken"\n    metersPerUnit = 1\n    upAxis = "Y"\n)\ndef Xform "Idrettsparken"\n{\n';
for(let c of new Set(colors)){let a='M'+c;txt+=' def Material "'+a+'"\n {\n  token outputs:surface.connect = </'+root+'/'+a+'/Shader.outputs:surface>\n  def Shader "Shader"\n  {\n   uniform token info:id = "UsdPreviewSurface"\n   color3f inputs:diffuseColor = ('+rgb(c).join(', ')+')\n   float inputs:roughness = 0.83\n   token outputs:surface\n  }\n }\n'}
batches().forEach((m,g)=>{txt+=' def Xform "Del'+g+'_'+names[g].replace(/[^a-zA-Z0-9]/g,'_')+'"\n {\n';
for(let [c,faces] of m){let points=[],idx=[],map=new Map();
for(let i of faces)for(let p=0;p<3;p++){let k=i*9+p*3,pt='('+[pts[k]+201,pts[k+1]+5.5,pts[k+2]+30].map(a=>Math.round(a*10000)/10000).join(',')+')';if(!map.has(pt)){map.set(pt,points.length);points.push(pt)}idx.push(map.get(pt))}
txt+='  def Mesh "Mesh'+c+'" (\n   prepend apiSchemas = ["MaterialBindingAPI"]\n  )\n  {\n   rel material:binding = </'+root+'/M'+c+'>\n   bool doubleSided = true\n   uniform token subdivisionScheme = "none"\n   point3f[] points = ['+points.join(',')+']\n   int[] faceVertexCounts = ['+Array(faces.length).fill(3).join(',')+']\n   int[] faceVertexIndices = ['+idx.join(',')+']\n  }\n'}
txt+=' }\n'});txt+='}\n';
let b=bytes(txt),s=bytes("Orkanger.usda"),l=b.length,n=s.length,o=64+l,r=new Uint8Array(o+46+n+22),dv=new DataView(r.buffer);
let crc=-1;for(let x of b){crc^=x;for(let j=0;j<8;j++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}crc=~crc;
let pos=0;function put(...xs){for(let x of xs){dv.setUint16(pos,x,true);pos+=2}}
function long(x){dv.setUint32(pos,x,true);pos+=4}
function header(){put(20,0,0,0,33);long(crc);long(l);long(l);put(n)}
long(0x04034b50);header();put(34-n);r.set(s,pos);pos+=n;put(0x1986,30-n);r.set(b,64);pos=o;
long(0x02014b50);put(20);header();put(0,0,0,0);long(0);long(0);r.set(s,pos);pos+=n;long(0x06054b50);put(0,0,1,1);long(46+n);long(o);put(0);
return r}

// WebGL 2 with the same geometry and sun map as the offline renderer.
function setupGPU(canvas){
const g=canvas.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:false});
if(!g||g.getParameter(g.MAX_TEXTURE_SIZE)<Math.max(sw,sh))throw Error('WebGL2');
const program=g.createProgram();
function add(type,src){
const shader=g.createShader(type);g.shaderSource(shader,'#version 300 es\n'+src);g.compileShader(shader);
if(!g.getShaderParameter(shader,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(shader));
g.attachShader(program,shader)}
add(g.VERTEX_SHADER,`
layout(location=0) in vec3 pos;
layout(location=1) in vec3 rgb;
layout(location=2) in vec3 normal;
layout(location=3) in float glow;
uniform float focalPx,screenScale;
flat out float emission;
uniform vec3 eye,side,down,back,sun;
uniform vec4 proj;
uniform ivec2 selected;
flat out float focus;
out vec3 color,wp;
out float sunlit;
void main(){
 emission=glow;
 vec3 p=pos-eye;
 float d=-dot(back,p);
 float w=proj.z>0.5?d:1.;
 vec3 n=normal*sign(dot(normal,proj.z>0.5?-p:back));
 focus=gl_VertexID>=selected.x && gl_VertexID<selected.y ? 1.:0.;
 color=rgb*(.713+.049*n.y)*vec3(.984,.998,1.025);
 sunlit=.46*max(0.,dot(n,sun));
 wp=pos;
 gl_Position=vec4(dot(side,p)*proj.x,-dot(down,p)*proj.y,proj.z>0.5?(1.+proj.w/1600.)*d-2.*proj.w:d/2400.,w);
 if(glow<0.){
  gl_PointSize=clamp((glow>-.75?8.:glow< -1.5?26.:16.)*screenScale+focalPx*(glow>-.75?1.2:3.)/max(1.,d),8.,108.);
  gl_Position.z-=min(.025,2.*proj.w*1.15/max(1.,d));
 }

}`);
add(g.FRAGMENT_SHADER,`precision highp float;
uniform highp sampler2D depths,roof;
uniform bool interactive,isNight;
uniform highp sampler2D pools;
flat in float emission;
flat in float focus;
uniform vec3 sx,sy,sun,org;
in vec3 color,wp;
in float sunlit;
out vec4 outColor;
void main(){
 if(emission<0.){
  float r=length(gl_PointCoord-.5)*2.;
  float flare=.28*exp(-4.8*r*r)+.59*exp(-42.*r*r)+.92*exp(-280.*r*r);
  outColor=vec4((emission< -1.5?vec3(.75,.9,1.):vec3(1.,.68,.31))*flare,0.);
  return;
 }
 vec3 p=wp-org;
 if(isNight){
  vec3 lux=texture(pools,(p.xz*2.+vec2(768.5,576.5))/vec2(1536.,1152.)).rgb;
  float field=(1.-exp(-2.32*lux.r))*(1.-smoothstep(2.,22.,wp.y));
  float street=1.-smoothstep(4.,12.,wp.y);
  vec3 base=color*vec3(.22,.31,.54)+vec3(.014,.03,.069);
  vec3 c=base+color*(field*vec3(1.08,1.16,1.20)+street*(lux.g*vec3(1.52,1.10,.52)+lux.b*vec3(.87,.52,.20)));
  c+=focus*vec3(.057,.052,.016);
  if(emission>.0)c=vec3(1.,.80,.49)*emission*(.944+.056*cos(wp.y*2.))+vec3(.115,.077,.06);
  outColor=vec4(mix(c,vec3(.044,.088,.164),min(.145,.000144/gl_FragCoord.w)),1.);
  return;
 }
 vec2 uv=vec2(dot(p,sx),dot(p,sy))*3.8+vec2(1220.,1120.);
 ivec2 q=clamp(ivec2(floor(uv)),ivec2(2),textureSize(depths,0)-ivec2(3));
 vec2 f=fract(uv);
 float t=dot(p,sun)+.44;
 float shade=0.;
 if(interactive){shade=.86*smoothstep(.0,.6,texelFetch(depths,q,0).r-t);}else for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){
  vec2 delta=vec2(i,j)-f;
  float occ=smoothstep(.0,.62,texelFetch(depths,q+ivec2(i,j),0).r-t);
  shade+=occ*max(0.,2.-abs(delta.x))*max(0.,2.-abs(delta.y))/16.;
 }
 // Nærskygge langs terreng, fasader og møbler.
 ivec2 cell=clamp(ivec2(round(p.xz*3.+vec2(1024.,768.))),ivec2(3),ivec2(2044,1532));
 float ao=0.;
 if(!interactive)for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  if(i==0&&j==0)continue;
  float h=texelFetch(roof,cell+ivec2(i,j)*2,0).r-wp.y;
  ao+=smoothstep(.23,1.55,h)*.022;
 }
 vec3 c=color*(1.+sunlit*vec3(1.048,1.,.914)*(1.-.82*shade))*(1.-ao);
 c=mix(c,c*vec3(1.09,1.065,.97)+vec3(.02,.013,0.),focus);
 outColor=vec4(mix(c,vec3(.86,.9,.93),min(.18,.000158/gl_FragCoord.w)),1.);

}`);
g.linkProgram(program);if(!g.getProgramParameter(program,g.LINK_STATUS))throw Error(g.getProgramInfoLog(program));
g.useProgram(program);
function buffer(index,data){
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,data,g.STATIC_DRAW);g.enableVertexAttribArray(index);g.vertexAttribPointer(index,3,g.FLOAT,false,0,0)}
let rgb=new Float32Array(N*9),nn=new Float32Array(N*9);
for(let i=0;i<N;i++)for(let j=0;j<9;j++){rgb[9*i+j]=((colors[i]>>(16-8*(j%3)))&255)/255;nn[9*i+j]=norm[3*i+j%3]}
const pos=new Float32Array(pts.length+fixtures.length*3),energy=new Float32Array(N*3+fixtures.length);
pos.set(pts);
for(let i=0;i<N;i++)if(emissive[i])energy.fill(emissive[i]/255,i*3,i*3+3);
fixtures.forEach(([x,y,z,h],i)=>{pos.set([x,y,z],pts.length+i*3);energy[N*3+i]=h<0?-.5:h?-2:-1});
buffer(0,pos);buffer(1,new Float32Array(pos.length));buffer(2,new Float32Array(pos.length));
function fillAttrib(i,data){g.bindBuffer(g.ARRAY_BUFFER,g.getVertexAttrib(i,g.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING));g.bufferSubData(g.ARRAY_BUFFER,0,data)}
fillAttrib(1,rgb);fillAttrib(2,nn);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,energy,g.STATIC_DRAW);g.enableVertexAttribArray(3);g.vertexAttribPointer(3,1,g.FLOAT,false,0,0);

g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.R32F,sw,sh,0,g.RED,g.FLOAT,shadow);
for(let f of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,f,g.NEAREST);
const roof=raster(2048,1536,axes(0,P/2),origin,3);
g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,g.createTexture());
g.texImage2D(g.TEXTURE_2D,0,g.R32F,2048,1536,0,g.RED,g.FLOAT,roof);
for(let f of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,f,g.NEAREST);
g.uniform1i(g.getUniformLocation(program,'roof'),1);g.activeTexture(g.TEXTURE0);
let uploaded=false;
g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,g.createTexture());
g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));
for(let k of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.LINEAR);
g.uniform1i(g.getUniformLocation(program,'pools'),2);g.activeTexture(g.TEXTURE0);
const ranges=new Map();
for(let j=0;j<N;j++){
 const key=tri[j][1],r=ranges.get(key);
 if(!r)ranges.set(key,[3*j,3*j+3]);else if(r[1]===3*j)r[1]+=3;
}
const loc=k=>g.getUniformLocation(program,k),vec=(k,v)=>g.uniform3fv(loc(k),v);
vec('org',origin);vec('sx',light[0]);vec('sy',light[1]);vec('sun',light[2]);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);
return (w,h,[x,z,l,a,e,y=1.5,fly])=>{
g.uniform1i(loc('interactive'),moving?1:0);g.uniform2iv(loc('selected'),ranges.get(activeName)||[0,0]);
if(night&&!uploaded){
 g.activeTexture(g.TEXTURE2);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,lw,lh,0,g.RGBA,g.UNSIGNED_BYTE,lights());g.activeTexture(g.TEXTURE0);uploaded=true
}
g.uniform1i(loc('isNight'),night?1:0);
g.viewport(0,0,w,h);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
let r=axes(a*deg,e*deg),f=fly?Math.max(.725*w,.78*h):w/l;
vec('eye',[x,y,z]);vec('side',r[0]);vec('down',r[1]);vec('back',r[2]);
g.uniform4f(loc('proj'),2*f/w,2*f/h,fly?1:0,Math.min(10,Math.max(.07,(y-22)*.12)));g.drawArrays(g.TRIANGLES,0,N*3);
if(night){
 g.uniform1f(loc('focalPx'),f);g.uniform1f(loc('screenScale'),w/W);
 g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.depthMask(false);
 g.drawArrays(g.POINTS,N*3,fixtures.length);
 g.depthMask(true);g.disable(g.BLEND)
}
}}

const root=document.getElementById("orkanger-park");
const Q=s=>root.querySelector(s);
let cv=Q('canvas'),ctx,gpu;
try{gpu=setupGPU(cv)}catch(error){console.warn(error);let next=cv.cloneNode();cv.replaceWith(next);cv=next;ctx=cv.getContext('2d')}
cv.addEventListener('webglcontextrestored',()=>{gpu=setupGPU(cv);draw(false)});
cv.addEventListener('webglcontextlost',e=>e.preventDefault());
let lastPlace=28,current=[-191,-31,640,-22,46],moving=false,pending=0,detail=0,W=1,hgt=1,mode=28;
const fit=(az,el)=>{
let r=axes(az*deg,el*deg),x0=1e4,y0=1e4,x1=-1e4,y1=-1e4;
for(let [x,p,q] of [...boundary5.map(([a,b])=>[a,b,b])])for(let z of [p,q]){let a=dot(r[0],[x,0,z]),b=dot(r[1],[x,-1,z]);x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}
let u=(x1+x0)*.5,v=(y0+y1)*.5/sin(el*deg);
return [r[0][0]*u-r[0][2]*v,r[0][2]*u+r[0][0]*v,Math.max((x1-x0)*1.075,(y1-y0)*1.09*W/hgt),az,el,1]};
function localView(x,y,w,a,e,h){return [bx+cos(ba)*x-sin(ba)*y,by+sin(ba)*x+cos(ba)*y,w,a-55.348,e,h]}
function overview(){
 const portrait=W/hgt<1.1,az=portrait?-74:-15,el=portrait?70:42;
 const axes3=axes(az*deg,el*deg),f=Math.max(W*.725,hgt*.78);
 const margin=[(portrait?.456:.447)*W/f,(portrait?.365:.398)*hgt/f],lo=[Infinity,Infinity],hi=[-Infinity,-Infinity];
 for(const [x,,z] of boundary5.map(([x,z])=>survey29([x,0,z])))for(const y of [-7.6,5]){
  const p=[x,y,z],depth=dot(axes3[2],p);
  for(let j=0;j<2;j++){
   const v=dot(axes3[j],p),pad=margin[j]*depth;
   lo[j]=Math.min(lo[j],v-pad);hi[j]=Math.max(hi[j],v+pad)
  }
 }
 const d=Math.max(...margin.map((m,j)=>(hi[j]-lo[j])/(2*m)));
 const center=lo.map((v,j)=>(v+hi[j])/2);
 const [x,y,z]=axes3[2].map((v,j)=>v*d+axes3[0][j]*center[0]+axes3[1][j]*center[1]);
 return [x,z,1,az,el,y,true]
}
function preset(i){
clearMoves();priorTap=null;mode=i;
if(i===28||i===29||i===30){
current=i===29?[4,-68,1,0,0,1.8,true]:i===30?[W<hgt?-92:-76,-49,1,W<hgt?69:57,10,6.4,true]:overview();
toFly();choose(i===29||i===30?'look':'free');lastPlace=i;draw(false);return}
if(i===43||i===44){const [x,z]=i===43?jo(74,-19):nw(170,383);
 current=[x,z,Math.max(112,121*W/hgt),-24,66,3];toFly();choose('free');lastPlace=i;draw(false);return}
if(i>=38||i===7){
 let [x,y,l,a]=({41:[-329,-212,133,-37],42:[-328,-206,114,-37],38:[-102,71,80,-34],39:[-272,-.4,61,-37],40:[-239,24,76,-37],7:[-255,7,57,-28]})[i];
 current=[x,y,Math.max(l,l*(i===40?1.14:i===38?1.02:.83)*W/hgt),a,64,1];toFly();choose('free');lastPlace=i;draw(false);return}
if(i>=35){
let portrait=W<hgt;
current=i===35?(portrait?[-68,-80,66,13,6]:[-60,-83,63,14,4.8]):i===36?[-1,-125,-41,5,7.5]:[34,26,34,12,5.5];
current.splice(2,0,1);current.push(true);let [ex,ey,ez]=survey29([current[0],current[5],current[1]]);current[0]=ex;current[1]=ez;current[5]=ey;choose('look');lastPlace=i;draw(false);return}
if(i>=31){let [x,z,a]=[[-166,-108,W<hgt?88:-2],[-176,-6,W<hgt?3:88],[-99.6,-3,W<hgt?3:88],[-86,-118,9]][i-31];if(i===34){x=-86;z=-118;a=W<hgt?1:89}current=[x,z,Math.max(132,107*W/hgt)*(i===34?.69:1),a,65,1];toFly();choose(i===29||i===30?'look':'free');lastPlace=i;draw(false);return}
let ar=W/hgt,phone=ar<1.1;
current=[fit(phone?-61:-22,phone?49:46),fit(-36.87,90),[-94,-34,Math.max(phone?332:350,240*ar),phone?-62:-13,54],[0,13,Math.max(162,233*ar),-9,59],[5,-96,Math.max(92,69*ar),-6,19,3],[-343,-83,Math.max(225,195*ar),39,46],[-370,-59,Math.max(75,49*ar),36,17,5],[-255,7,Math.max(56,61*ar),-28,64],[-307,-122,Math.max(100,103*ar),-12,47],...[[-370.499,-116.536,147,-84.35,26,4.7],[-368.43,-140.634,113,-129.35,8,5.4],localView(45,76,37,87,6,4.5),localView(56,78,58,-77,15,4),[-399.836,-103.992,91,44.65,10,7.5],[-403.84,-129.856,132,142.65,15,6],[-369.108,-116.79,148,-53.85,89.99,2]],localView(48,77,Math.max(48,ar*35),18.48,90,2),localView(42,105,Math.max(164,ar*233),18.48,90,2),localView(27,137,Math.max(181,ar*104),-127,33,5),localView(17,145,Math.max(135,ar*67),69,23,4),localView(49,168,Math.max(116,ar*66),-67,23,5),localView(21,190,Math.max(86,ar*49),14,14,4),localView(44,117,Math.max(64,ar*45),-119,21,8),[-14,-140,Math.max(94,ar*69),-145,34,4],[-40.3,-144.6,Math.max(22,ar*17),-114,8,7.94],[-10,-136,Math.max(90,ar*77),-36.87,90,3],[6.8,-116,Math.max(61,ar*39),-18,30,6],[-9,-134,Math.max(62,ar*38),144,29,5]][i].slice();if(i===3&&phone)current=[0,11,163,-4,54,1];if(i===9&&phone)current=[-374.7,-119.1,123,-110,35,4.7];if(i===15)current[2]=Math.max(135,ar*125);
toFly();choose(i===29||i===30?'look':'free');lastPlace=i;draw(false)}
function draw(fast){

Q('section').classList.toggle('compact',mode!==28);
moving=fast;
if(pending)return;
pending=requestAnimationFrame(()=>{pending=0;
let s=gpu?Math.min(window.devicePixelRatio||1,moving?1.25:2,(moving?1500:2500)/Math.max(W,hgt)):Math.min(moving?.83:3,(moving?540:1950)/Math.max(W,hgt)),w=Math.max(1,Math.round(W*s)),h=Math.max(1,Math.round(hgt*s));
if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
if(gpu)gpu(w,h,current);else ctx.putImageData(new ImageData(render(w,h,current),w,h),0,0);labels();

Q('#ork-north').style.transform='rotate('+(-current[3]-36.87)+'deg)';
})}
function size(){
let w=cv.clientWidth,h=cv.clientHeight;if(!w||!h||(w===W&&h===hgt))return;halt();W=w;hgt=h;
if(mode>=0)preset(mode);else draw(false)}
Q('#night').onclick=()=>{
 night=!night;root.classList.toggle('night',night);
 const b=Q('#night');b.setAttribute('aria-pressed',String(night));
 b.title=night?'Vis dag':'Vis natt';draw(false)
};
const fingers=new Map();
let last=null,action='free',pivot=null,tap=null,priorTap=null;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const focal=()=>Math.max(W*.725,hgt*.78);
const eye=()=>[current[0],current[5],current[1]];
const floorColors=new Set([grass,0x92b46c,0x82a55e,0x94ae79,0xa2b885,0xa4b781,0x94ae64,0x85aa5b,asph,0xa3a49f,0xa3a5a2,0x8ead64,0xb1aea0,0x666a69,0xead9b5,0x789f58,0x327558,0x7fa65e,0x85ac64,0x367b60,0x3c8165,clay]);
const ground29=raster(1400,960,axes(0,P/2),[-210,0,-50],2,null,true);
function level29(x,z){
 const i=Math.round(700+2*(x+210)),j=Math.round(480+2*(z+50));
 if(i<0||j<0||i>=1400||j>=960)return 0;
 const h=ground29[i+1400*j];return h< -6?0:h
}
function putEye([x,y,z]){
 if(![x,y,z].every(Number.isFinite))return;
 current[0]=clamp(x,-1900,1500);current[5]=clamp(y,level29(x,z)+.35,1150);current[1]=clamp(z,-1700,1600);mode=-1
}
function ray(x,y){
const [right,down,back]=axes(current[3]*deg,current[4]*deg);
return back.map((v,i)=>-v+((x-W/2)*right[i]+(y-hgt/2)*down[i])/focal())}
function project(x,y){
const p=eye(),r=ray(x,y);
if(r[1]>=-1e-6)return null;
let t=(level29(p[0],p[2])-p[1])/r[1];
for(let i=0;i<4;i++)t=(level29(p[0]+t*r[0],p[2]+t*r[2])-p[1])/r[1];
if(t<=0||t>Math.max(70,p[1]*5))return null;
return p.map((n,i)=>n+r[i]*t)}
function center(){
let p=project(W/2,hgt/2);
if(p)return p;
let dir=ray(W/2,hgt/2);
return eye().map((n,i)=>n+dir[i]*Math.max(16,current[5]*1.6))}
function drag(x,y,u,v){
let p=project(x,y),q=project(u,v);
if(p&&q&&current[4]>10&&H(p[0]-q[0],p[2]-q[2])<Math.max(16,current[5]*.65)){
putEye(eye().map((n,i)=>n+p[i]-q[i]))
}else{let speed=Math.max(current[5]*1.6,14)/focal();step((x-u)*speed,(v-y)*speed,0)}}
function zoom(k,x=W/2,y=hgt/2){
if(!Number.isFinite(k)||k<=0)return;
if(k>1&&current[5]>=1150)return;
const p=project(x,y);
if(p&&current[4]>10){
let ratio=clamp(k,.35/Math.max(.35,current[5]-p[1]),1150/Math.max(1,current[5]));
putEye(eye().map((n,i)=>p[i]+ratio*(n-p[i])))
}else{let r=ray(x,y);putEye(eye().map((n,i)=>n-r[i]*Math.log(k)*Math.max(8,current[5])))}
}
function turn(dx,dy,around){
if(!around){
 current[3]-=dx;current[4]=clamp(current[4]-dy,-90,90);mode=-1;return}
let target=pivot||center(),d=H(...minus(eye(),target));
current[3]+=dx;current[4]=clamp(current[4]+dy,Math.asin(clamp((level29(target[0],target[2])+.35-target[1])/d,-1,1))/deg,90);
const back=axes(current[3]*deg,current[4]*deg)[2];
putEye(target.map((n,i)=>n+d*back[i]))}
function choose(id){action=id;pivot=null;Q('#free').setAttribute('aria-pressed',id==='free');}
function sample(){
let [[x,y],[a,b]=[x,y]]=[...fingers.values()];return [(x+a)/2,(y+b)/2,H(a-x,b-y),Math.atan2(b-y,a-x)]}
function point(e){let r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function begin(e){clearMoves();halt();
if(fingers.size>=2)return;
if(e.target===cv)hideInfo();
cv.focus({preventScroll:true});cv.setPointerCapture(e.pointerId);fingers.set(e.pointerId,point(e));last=sample();
tap=fingers.size===1&&e.button===0?[...last,performance.now(),e.target.closest('.pin')]:null;
pivot=center();if(!tap)priorTap=null}
cv.onpointerdown=begin;Q('#pins').onpointerdown=begin;
cv.oncontextmenu=Q('#pins').oncontextmenu=e=>e.preventDefault();
cv.onpointermove=e=>{
if(!fingers.has(e.pointerId))return;
fingers.set(e.pointerId,point(e));let a=sample(),dx=a[0]-last[0],dy=a[1]-last[1];
if(tap&&H(a[0]-tap[0],a[1]-tap[1])<4)return;
tap=null;
if(fingers.size===2){
 if(a[2]>8&&last[2]>8){
 let twist=a[3]-last[3];twist=Math.atan2(sin(twist),cos(twist))/deg;
 let lock=project(last[0],last[1]);
 zoom(last[2]/a[2],last[0],last[1]);
 current[3]-=twist;current[4]=clamp(current[4]+dy*.19,-90,90);
 let after=project(a[0],a[1]);
 if(lock&&after&&current[4]>10)putEye(eye().map((n,i)=>n+lock[i]-after[i]));
 else step(-dx*Math.max(10,current[5]-level29(current[0],current[1]))/focal(),0,0)
 }
}else if(e.buttons===4||e.shiftKey)drag(...last.slice(0,2),a[0],a[1]);
else if(e.buttons===2)turn(dx*.32,dy*.26,true);
else if(action==='look')turn(dx*.29,dy*.26,false);
else drag(last[0],last[1],a[0],a[1]);
last=a;mode=-1;draw(true)};
cv.onlostpointercapture=cv.onpointerup=cv.onpointercancel=e=>{
if(!fingers.delete(e.pointerId))return;
if(e.type==='pointerup'&&tap&&performance.now()-tap[4]<450){
 let [x,y,,,time,pin]=tap;
 if(pin&&e.button===0)selectPlace(+pin.dataset.place);
 else if(priorTap&&time-priorTap[2]<340&&H(x-priorTap[0],y-priorTap[1])<28){
 let p=project(x,y);if(p&&current[4]>10){let b=axes(current[3]*deg,current[4]*deg)[2];putEye(p.map((v,i)=>v+b[i]*Math.max(2,current[5]*.48/b[1])))}
 else zoom(.49,x,y);priorTap=null
 }else priorTap=[x,y,time]}
tap=null;pivot=center();last=fingers.size?sample():null;draw(false)};
Q('main').addEventListener('wheel',e=>{if(!e.target.closest('canvas,.pin'))return;e.preventDefault();halt();let d=e.deltaY*(e.deltaMode?16:1);zoom(Math.exp(clamp(d*.002,-.32,.32)),...point(e));draw(true);clearTimeout(detail);detail=setTimeout(()=>draw(false),150)},{passive:false});


Q('#ork-home').onclick=()=>{hideInfo();go(28)};
Q('#ork-in').onclick=()=>{zoomButton(.75)};
Q('#ork-out').onclick=()=>{zoomButton(1.33)};
Q('#ork-reset').onclick=()=>{hideInfo();go(lastPlace)};
const held=new Set();let tickId=0,prev=0;
function step(x,z,u){
let a=current[3]*deg;
putEye([current[0]+x*cos(a)+z*sin(a),current[5]+u,current[1]+x*sin(a)-z*cos(a)])
}
function toFly(){
if(current[6])return;
let [x,z,l,a,e,y=1]=current;[x,y,z]=survey29([x,y,z]);let b=axes(a*deg,e*deg)[2],r=l*Math.max(.725,.78*hgt/W);
current=[x+b[0]*r,z+b[2]*r,1,a,e,y+b[1]*r,true]
}

function run(){
if(tickId)return;
prev=performance.now();tickId=requestAnimationFrame(tick)}
let vx=0,vz=0;
function tick(t){
 tickId=0;
 let key=(a,b)=>+(held.has(a)||held.has(b)),x=key('d','arrowright')-key('a','arrowleft'),z=key('w','arrowup')-key('s','arrowdown');
 const dt=clamp((t-prev)/1000,0,.09),mix=still.matches?1:1-Math.exp(-dt*19),mag=Math.max(1,H(x,z));
 prev=t;vx+=(x/mag-vx)*mix;vz+=(z/mag-vz)*mix;
 if(!current[6]||(!(x||z)&&H(vx,vz)<.035)){vx=vz=0;draw(false);return}
 const dist=dt*(4+current[5]*.53)*(held.has('shift')?2.7:1);
 step(vx*dist,vz*dist,0);draw(true);tickId=requestAnimationFrame(tick)
}
function clearMoves(){held.clear();vx=vz=0;cancelAnimationFrame(tickId);tickId=0}

window.addEventListener('blur',()=>{clearMoves();fingers.clear();tap=priorTap=last=pivot=null;draw(false)});
cv.addEventListener('blur',clearMoves);
root.addEventListener('keydown',e=>{
let k=e.key.toLowerCase();
if(e.target!==cv||!current[6]||e.ctrlKey||e.altKey||e.metaKey||!['w','a','s','d','shift','arrowleft','arrowright','arrowup','arrowdown'].includes(k))return;
halt();if(k==='shift'){held.add(k);return}
e.preventDefault();
if(!held.has(k)){let d=Math.max(.14,current[5]*.005);step(d*(+['d','arrowright'].includes(k)-['a','arrowleft'].includes(k)),d*(+['w','arrowup'].includes(k)-['s','arrowdown'].includes(k)),0);draw(true)}
held.add(k);run()});
window.addEventListener('keyup',e=>held.delete(e.key.toLowerCase()));

let transit=0;
const still=matchMedia('(prefers-reduced-motion: reduce)');
function halt(){cancelAnimationFrame(transit);transit=0;delete cv.dataset.moving}
function easeFrom(start,duration=620){
 halt();if(still.matches)return;
 cv.dataset.moving='1';
 const target=current.slice(),t0=performance.now();
 const delta=((target[3]-start[3])%360+540)%360-180;
 function progress(t){
  const u=clamp((t-t0)/duration,0,1),s=u*u*(3-2*u);
  if(u>=1){current=target;halt();draw(false);return}
  current=start.map((n,i)=>i===6?true:n+(i===3?delta:target[i]-n)*s);
  draw(true);transit=requestAnimationFrame(progress)
 }
 progress(t0)
}
function go(i){const start=current.slice();preset(i);easeFrom(start);cv.focus({preventScroll:true})}
Q('#northBtn').onclick=()=>{
 halt();clearMoves();const start=current.slice(),anchor=center(),d=H(...minus(eye(),anchor));
 const az=-36.87,b=axes(az*deg,current[4]*deg)[2];
 current[3]=az;putEye(anchor.map((v,i)=>v+b[i]*d));
 easeFrom(start,450);draw(false);
};
function zoomButton(k){const start=current.slice();zoom(k);easeFrom(start,235);draw(false)}

Q('#free').onclick=()=>{choose('free');cv.focus({preventScroll:true})};
function syncFull(){
 const full=!!document.fullscreenElement||document.body.classList.contains('immersive');
 const b=Q('#full');b.title=full?'Avslutt fullskjerm':'Fullskjerm';
 b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',full)
}
document.addEventListener('fullscreenchange',syncFull);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.body.classList.remove('immersive');syncFull()}});
Q('#full').onclick=async()=>{
 if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{});
 else if(document.body.classList.contains('immersive'))document.body.classList.remove('immersive');
 else if(document.fullscreenEnabled&&document.documentElement.requestFullscreen){
  try{await document.documentElement.requestFullscreen()}catch{document.body.classList.add('immersive')}
 }else document.body.classList.add('immersive');
 syncFull()
};syncFull();
// Labels follow the projected building or pitch, with extra detail nearby.
const spots=[
[3,'Orkla Shipping Arena',0,0,0],[33,'Wåtland Kran Arena',-99.6,0,-3],
[31,'Orkla Mardahl Arena',-166,0,-108],[32,'Elkem Thamshavn Arena',-176,0,-6],
[34,'Bankløkka',-86,0,-118],[30,'Klubbhuset',-52.3,5,-64.18],
[26,'Flerbrukshuset',6.81,10,-115.93],[18,'Orklahallen',-320,13,-29],
[9,'Orklandbadet',-377,14,-115],[22,'Klatrehallen',-330,17,-70],
[41,'Gammelosen',-332,0,-219],[40,'BMX-bane',-238,1,24],[7,'Skatepark',-255,1,7],[39,'Tennisbane',-272,1,2],
[43,'P',60.5,4,-166.5],[44,'P',-461.6,1,-61.8]];
for(let p of spots)p.splice(2,3,...survey29(p.slice(2)));
const pitches={
3:['Hovedbanen','Naturgress','105 × 68 m','200 lux'],
33:['Slitebanen','Naturgress','102 × 65 m','Ikke oppgitt'],
31:['','Kunstgress med undervarme','100 × 64 m','200 lux'],
32:['','Kunstgress med undervarme','100 × 64 m','150 lux'],
34:['','Kunstgress','60 × 40 m','200 lux']};
const facilities={
30:'Toaletter, kiosk, møterom og kjøkken',
26:'Garderober, klubbadministrasjon, toaletter, selskapslokaler, møterom og kjøkken',
18:'3 håndballflater, basishall, toaletter, kiosk og garderober',
9:'Svømmehall og badeanlegg',22:'Innendørs klatring'};
let showNames=false,activeName='';
const measure=document.createElement("canvas").getContext("2d");
const card=Q('#info'),facts=Q('#facts');
function hideInfo(){if(activeName){activeName='';draw(false)}if(!card.hidden){card.hidden=true;labels()}}
function selectPlace(i){
 hideInfo();activeName=i===30?'Klubbhuset ved løpebanen':spots.find(t=>t[0]===i)?.[1]||'';go(i);
 if(!pitches[i]&&!facilities[i]){activeName='';return}
 Q('#placeTitle').textContent=spots.find(p=>p[0]===i)[1];facts.replaceChildren();
 const add=(el,tag,text)=>{const n=document.createElement(tag);n.textContent=text;el.append(n);return n};
 if(pitches[i]){
 const [alias,surface,size,light]=pitches[i];
 if(alias)add(facts,'small',alias);
 const list=add(facts,'dl','');
 for(const [key,val] of [['Underlag',surface],['Banestørrelse',size],['Belysning',light]]){
 add(list,'dt',key);add(list,'dd',val)}
 }else add(facts,'p',facilities[i]);
 card.hidden=false;Q('#dismiss').focus({preventScroll:true})
}
function dismiss(){hideInfo();cv.focus({preventScroll:true})}
Q('#dismiss').onclick=dismiss;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!card.hidden){e.stopImmediatePropagation();e.preventDefault();dismiss()}},true);
const nodes=spots.map(([i,name])=>{
 const b=document.createElement('button');b.className=pitches[i]?'pin pitch':'pin';b.textContent=name;b.dataset.place=i;
 if(name==='P'){b.classList.add('parking');b.setAttribute('aria-label',i===43?'Parkering ved J.O. Rømmesmos vei og Geilan':'Parkering ved Orklandbadet')}
 if(pitches[i]||facilities[i])b.setAttribute('aria-haspopup','dialog');
 b.onclick=e=>{if(!e.detail)selectPlace(i)};Q('#pins').append(b);return b});
Q('#markers').onclick=()=>{showNames=!showNames;hideInfo();labels()};
const roads=[
 ['J.O. Rømmesmos vei',jo(17,-43.4),jo(76,-45.1),3.79],
 ['Søster Signes vei',[37,-248],[57,-204],3.79],
 ['Parkveien',[-132,-226],[26,-255],3.79],
 ['Geilan',jo(85.2,-32),jo(81.76,16),3.79],['Geilan',[91.46,-88],[89.99,9],3.79],['Geilan',[88.88,43],[83.8,123],3.79],
 ['Gammelosveien',[-503,-100],[-438,-138],.15],
 ['Tverradkomsten',[-330,10.0],[-236,58.9],.12],
 ['Tverradkomsten',[-134,98.6],[-46,114.4],.12],
 ['Tverradkomsten',[-475,-32.4],[-444,-25.7],.17]
].map(([name,a,b,h])=>{const el=document.createElement('span');el.textContent=name;Q('#streets').append(el);return {name,a,b,h,el}});
function drawStreets(x,y,z,r,blocked,placed){
 for(let {name,a,b,h,el} of roads){
 el.hidden=true;
 const projectRoad=([u,v])=>{const p=minus(survey29([u,h,v]),[x,y,z]),d=-dot(p,r[2]),s=focal()/d;return [W/2+s*dot(p,r[0]),hgt/2+s*dot(p,r[1]),s,d]};
 const [u,v,s,d]=projectRoad([(a[0]+b[0])/2,(a[1]+b[1])/2]);
 if(d<4||s<2.6||y/d<.31)continue;
 const [x1,y1,,d1]=projectRoad(a),[x2,y2,,d2]=projectRoad(b);
 if(d1<1||d2<1)continue;
 let t=atan2(y2-y1,x2-x1);if(cos(t)<0)t+=P;
 const font=Math.min(16,9+s*.56),w=font*name.length*.57;
 if(v<Math.abs(sin(t))*w/2+8||v>hgt-Math.abs(sin(t))*w/2-8||H(x2-x1,y2-y1)<w*1.18||blocked(u,v+8,Math.abs(cos(t))*w/2+7,16))continue;
 if(placed.some(([a,b,c])=>Math.abs(a-u)<c+w/2&&Math.abs(b-v)<24))continue;
 el.hidden=false;el.style.cssText='left:'+u+'px;top:'+v+'px;font-size:'+font+'px;transform:translate(-50%,-50%) rotate('+t+'rad)';
 for(let j=-1;j<=1;j++)placed.push([u+j*cos(t)*w*.34,v+9+j*sin(t)*w*.34,w*.17]);
 }}

function labels(){
let [x,z,l,a,e,y]=current,r=axes(a*deg,e*deg),placed=[],small=W<760;
Q('#markers').setAttribute('aria-pressed',showNames);
Q('#pins').hidden=!showNames||y<10;
const main=Q('main').getBoundingClientRect();
const obstacles=['aside','.bar','h1','#info'].map(sel=>Q(sel).getBoundingClientRect()).filter(b=>b.width);
const blocked=(u,v,k,h=32)=>u<k+3||u>W-k-3||v<h+3||v>hgt-3||
 obstacles.some(b=>u+k+5>b.left-main.left&&u-k-5<b.right-main.left&&v+5>b.top-main.top&&v-h-5<b.bottom-main.top);
measure.font='700 '+(W<=760?11:13)+'px Arial';
if(Q('#pins').hidden){drawStreets(x,y,z,r,blocked,placed);return}
let order=[];
spots.forEach(([i,name,px,py,pz,max=1250],j)=>{
 let b=nodes[j],p=[px-x,py-y,pz-z],d=-dot(p,r[2]),scale=focal()/d;
 let u=W/2+scale*dot(p,r[0]),v=hgt/2+scale*dot(p,r[1]),k=name==="P"?14:Math.max(22,Math.ceil(measure.measureText(name).width/2)+10);
 b.classList.toggle('chosen',activeName===name||i===30&&activeName.startsWith('Klubbhuset'));b.hidden=true;b.style.setProperty("--dy","0px");b.style.setProperty("--dx","0px");
 if(d<6||d>max||u<0||u>W||v<0||v>hgt)return;
 u=Math.max(k+6,Math.min(W-k-6,u));
 b.style.setProperty('--dx',(W/2+scale*dot(p,r[0])-u)+'px');
 order.push({b,u,v,k,score:(name==="P"?-20:0)+j*.75+H(u/W-.5,v/hgt-.5)*3});
});
order.sort((a,b)=>a.score-b.score);
for(let {b,u,v,k} of order){
 const parking=b.classList.contains('parking');
 const pos=(parking?[13]:small&&b.classList.contains("pitch")?[0,-35,35,-63,63]:[0,-35,35]).find(dy=>!blocked(u,v+dy,k)&&!placed.some(([a,b,c])=>Math.abs(a-u)<k+c+4&&Math.abs(b-v-dy)<34));
 if(pos===undefined)continue;
 v+=pos;b.style.setProperty('--lead',Math.max(0,Math.abs(pos)-(pos>0?27:4))+'px');
 b.style.setProperty('--stem',pos>0?'27px':'-31px');b.style.setProperty('--dy',pos+'px');
 b.style.left=u+'px';b.style.top=v+'px';b.hidden=false;placed.push([u,v,k]);if(!parking&&pos)placed.push([u,v-pos+10,5]);
 }
drawStreets(x,y,z,r,blocked,placed);
}

new ResizeObserver(size).observe(cv);size();
})();
