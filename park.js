
(()=>{
const {cos,sin,PI:P,hypot:H,atan2}=Math,T=P*2,deg=P/180;
let seed=1309;
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function pick(a){return a[Math.floor(rnd()*a.length)]}
const snow=0xf9f8ec,rail=0x586665,steel=0xb6c1c5,asph=0x858d91,pave=0xc4c2b7,glass=0x426573,ink=0x343e48,timber=0x85543e,grass=0x9ab678,red=0xa14132,clay=0xb95849,coal=0x293743,reed=0x5f8347;
let X=0,Y=0,A=0,B=1,Z=0,group="",tri=[],names=[];
function frame(x=0,y=0,a=0,z=0){X=x;Y=y;A=sin(a);B=cos(a);Z=z}
function set(g,x,y,a,z){group=g;if(!names.includes(g))names.push(g);frame(x,y,a,z)}
function v(x,y,z){return [X+B*x-A*y,Z+z,Y+A*x+B*y]}
function face(c,...p){let a=p.map(q=>v(...q));for(let i=2;i<a.length;i++)tri.push([c,group,a[0],a[i-1],a[i]])}
function flat(c,z,...p){face(c,...p.map(q=>[q[0],q[1],z]))}
function rect(c,x,y,w,d,z){let a=w/2,b=d/2;flat(c,z,[x-a,y-b],[x-a,y+b],[x+a,y+b],[x+a,y-b])}
function box(c,x,y,w,d,z,h,roof=c){
let a=x-w/2,b=x+w/2,e=y-d/2,f=y+d/2,k=z+h;
rect(roof,x,y,w,d,k);face(c,[a,e,z],[b,e,z],[b,f,z],[a,f,z]);
face(c,[a,f,z],[b,f,z],[b,f,k],[a,f,k]);face(c,[b,e,z],[a,e,z],[a,e,k],[b,e,k]);face(c,[b,f,z],[b,e,z],[b,e,k],[b,f,k]);face(c,[a,e,z],[a,f,z],[a,f,k],[a,e,k])}
function line(c,x,y,u,v,w,z){let d=H(u-x,v-y)||1,i=(y-v)*w/2/d,j=(u-x)*w/2/d;flat(c,z,[x+i,y+j],[u+i,v+j],[u-i,v-j],[x-i,y-j])}
function wall(c,x,y,u,b,z,h){face(c,[x,y,z],[u,b,z],[u,b,z+h],[x,y,z+h])}
function path(c,p,w,z,round=true){for(let i=1;i<p.length;i++)line(c,...p[i-1],...p[i],w,z);if(round)for(let [a,b] of p.slice(1,-1))disc(c,a,b,w/2,z+.001,12)}
function arc(c,x,y,r,w,z,a=0,b=T,n=50){let p=[];for(let j=0;j<=n;j++){let t=a+(b-a)*j/n;p.push([x+r*cos(t),y+r*sin(t)])}path(c,p,w,z,false)}
function disc(c,x,y,r,z,n=16){let p=[];for(let j=0;j<n;j++)p.push([x+r*cos(-T*j/n),y+r*sin(-T*j/n)]);flat(c,z,...p)}
function pole(c,x,y,z,r,h,t=r,n=7){let p=[],q=[];for(let j=0;j<n;j++){let a=-j*T/n;p.push([x+r*cos(a),y+r*sin(a),z]);q.push([x+t*cos(a),y+t*sin(a),z+h])}
for(let j=0;j<n;j++){let i=(j+1)%n;face(c,p[j],p[i],q[i],q[j])}face(c,...q)}
function ridge(c,rc,x,y,w,d,z,h,r){
box(c,x,y,w,d,z,h);let a=x-w/2,b=x+w/2,e=y-d/2,f=y+d/2,l=z+h,k=l+r;
face(c,[a,f,l],[b,f,l],[x,f,k]);face(c,[b,e,l],[a,e,l],[x,e,k]);
for(let i of [-1,1]){let u=x+i*(w/2+.3);face(rc,[u,e-.35,l],[u,f+.35,l],[x,f+.35,k+.12],[x,e-.35,k+.12])}}
function fence(x,y,u,b,h=1,c=rail,z=.13,steps=3){
let n=Math.ceil(H(u-x,b-y)/4);for(let j=0;j<=n;j++)box(c,x+(u-x)*j/n,y+(b-y)*j/n,.099,.099,z,h+.07);
for(let j=1;j<=steps;j++)wall(c,x,y,u,b,z+j*h/steps-.065,.074)}
function tree(x,y,h=7,z=0,pine=false){
let r=h*(.235+rnd()*.11);pole(0x75543a,x,y,z,.19,h*.64,.12,5);
if(pine){for(let j=0;j<3;j++)pole(pick([0x35634d,0x416a48,0x46745a]),x,y,z+h*(.19+j*.19),r*(.82-.15*j),h*.45,.04,7);return}
let c=pick([0x648b43,0x527f45,0x4e7841,0x729948,0x88a950,0x477553]),rings=[];
for(let [s,k] of [[.33,.32],[.48,.94],[.73,1],[.93,.55],[1,.04]]){let pp=[];for(let i=0;i<7;i++){let a=-T*i/7+s*.8,b=k*r*(.8+rnd()*.37);pp.push([x+b*cos(a),y+b*sin(a),z+h*(s+rnd()*.063)])}
if(rings.length)for(let i=0;i<7;i++){let j=(i+1)%7;face(c,rings[i],rings[j],pp[j],pp[i])}rings=pp}face(c,...rings)}
function lamp(x,y,h=17,s=1){pole(steel,x,y,0,.202,h,.105);box(rail,x,y,.32,2.7,h-.2,.18);for(let i=-1;i<2;i++){box(ink,x,y+i*.85,.4,.74,h,.57);box(snow,x+s*.21,y+i*.85,.038,.67,h+.03,.49)}box(pave,x,y,.55,.55,0,.6)}
function goal(x,y,s,w=7.32,h=2.44){let u=y+s*2;for(let e of [-1,1]){box(snow,x+e*w/2,y,.14,.14,.18,h);box(steel,x+e*w/2,u,.08,.08,.18,h-.32);box(steel,x+e*w/2,y+s, .09,2,.18,.09);face(steel,[x+e*w/2,y,h+.18],[x+e*w/2,u,h-.14],[x+e*w/2,u,h-.26],[x+e*w/2,y,h+.06])}
box(snow,x,y,w+.13,.14,h+.1,.14);box(steel,x,u,w,.08,.18,.09);
for(let i=0;i<=18;i++)wall(0xc8d5c9,x-w/2+i*w/18,u,x-w/2+i*w/18+.026,u,.19,h-.33);
for(let i=1;i<=7;i++)wall(0xc8d5c9,x-w/2,u,x+w/2,u,.18+i*(h-.32)/7,.024)}
function pitch(w,d,art,mini=false){
let bw=w+ (mini?6:art?9:3),bd=d+(mini?7:art?10:4),l=d/2,b=w/2,wh=.425;
let g1=art?0x337456:0x709e4b,g2=art?0x397e5b:0x7ba953;
if(art)rect(0x677475,0,0,bw+1.45,bd+1.45,.12);
rect(art?0x296e52:0x699549,0,0,bw,bd,.16);
for(let i=0;i<14;i++)rect(i%2?g1:g2,0,(i-6.5)*d/14,w,d/14,.175);
let L=(...a)=>line(snow,...a,wh,.206);
L(-b,0,b,0);arc(snow,0,0,mini?6:9.15,wh,.206);disc(snow,0,0,.36,.21);
for(let s of [-1,1]){
L(s*b,-l,s*b,l);L(-b,s*l,b,s*l);let p=mini?10:16.5,f=mini?10.5:20.16;
for(let [i,j] of (mini?[[p,f]]:[[p,f],[5.5,9.16]])){L(-j,s*(l-i),j,s*(l-i));for(let k of [-1,1])L(k*j,s*l,k*j,s*(l-i))}
disc(snow,0,s*(l-(mini?8:11)),.3,.224);if(!mini)arc(snow,0,s*(l-11),9.15,wh,.212,-s*P/2-.925,-s*P/2+.925,24);
goal(0,s*l,s,mini?5:7.32,mini?2:2.44);
for(let k of [-1,1]){let a=atan2(-s,-k);arc(snow,k*b,s*l,1,.15,.216,a-P/4,a+P/4,7);pole(snow,k*b,s*l,.18,.039,1.5);wall(0xf5b433,k*b,s*l,k*b+.55,s*l,1.35,.33)}
if(art){let a=s*bw/2;fence(a,-bd/2,a,bd/2,1.12);fence(-bw/2,s*bd/2,bw/2,s*bd/2,1.19);
fence(-14,s*bd/2,14,s*bd/2,4.65,rail,.13,7);
if(!mini)for(let j of [-1,0,1])lamp(a+s*1.2,j*42,17,-s);
if(!mini&&s===-1)for(let r of [-1,1])dugout(s,a,r*11);
}}}

set("Landskap");
const slices=[[-483,-102,-24],[-450,-151,-11],[-393,-201,-8],[-360,-208,7],[-315,-197,31],[-267,-189,57],[-205,-170,89],[-138,-173,113],[-60,-181,126],[18,-191,139],[57,-171,79],[82,-94,-4]];
for(let i=4;i<slices.length;i++){let [x,l,r]=slices[i-1],[u,a,b]=slices[i];
flat(grass,0,[x,l],[x,r],[u,b],[u,a]);flat(0x566454,-4.6,[x,r],[x,l],[u,a],[u,b]);
for(let [j,k] of [[l,a],[r,b]]){wall(0x536058,x,j,u,k,-4.6,3.7);wall(0x778557,x,j,u,k,-.9,.9)}}
for(let [x,a,b] of [slices.at(-1)])wall(0x536058,x,a,x,b,-4.6,4.6);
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
const boundary5=[...curb5.map(r=>r[0]),[-360,-208],[-360,7],[-393,-8],[-450,-11],[-483,-24],nw(18,355),nw(7,277)];
for(let i=0;i<boundary5.length;i++){
let p=boundary5[i],q=boundary5[(i+1)%boundary5.length];

if(i!==curb5.length){wall(0x536058,...p,...q,-4.6,3.7);wall(0x778557,...p,...q,-.9,.9)}}
{
 const cross=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
 let poly=boundary5.slice();
 while(poly.length>2){
 let n=poly.length,i=poly.findIndex((b,j)=>{
 let a=poly[(j+n-1)%n],c=poly[(j+1)%n];
 if(cross(a,b,c)<=0)return false;
 if(poly.some(p=>p!==a&&p!==b&&p!==c&&cross(a,b,p)>=0&&cross(b,c,p)>=0&&cross(c,a,p)>=0))return false;
 flat(grass,0,a,b,c);flat(0x566454,-4.6,c,b,a);return true});
 if(i<0)throw Error('Ugyldig kartkant');poly.splice(i,1)
 }}
set("Gammelosveien");
for(let j=1;j<curb5.length;j++){
 let p=curb5[j-1],q=curb5[j];
 for(let i=0;i<4;i++)flat([0xc7c6bb,0x858c8e,0xc7c6bb,0xb6b2a5][i],.123,p[i],q[i],q[i+1],p[i+1]);
 if(j%2===0&&j<42){let [x,y]=p[4];pole(steel,x,y,.14,.065,.81);if(j<42)wall(steel,x,y,...curb5[j+1][4],.68,.2)}
}
path(0x858c8e,[nw(24,184),nw(28,251),nw(34,307),nw(49,365),nw(60,413)],6,.124);
path(0x858c8e,[nw(28,251),nw(45,223),nw(76,212),nw(104,195)],5.5,.124);
path(0xaaa99c,[nw(658,100),nw(685,138),nw(705,185),nw(707,224)],2.42,.14);
for(let i=0;i<12;i++)tree(...nw(124+i*21,218+i*2.62),4.2+.85*sin(i*2.1));

set("Tverradkomsten");
let road=[[-483,-35],[-442,-26],[-401,-25],[-389,-22],[-374,-16],[-332,5],[-218,65],[-181,84],[-148,95],[-120,101],[20,125]];
path(pave,road,13,.03);path(asph,road,8,.048);
for(let i=1;i<road.length;i++){let [x,y]=road[i-1],[u,b]=road[i],n=Math.floor(H(u-x,b-y)/7);for(let j=0;j<n;j++)line(snow,x+(u-x)*j/n,y+(b-y)*j/n,x+(u-x)*(j+.42)/n,y+(b-y)*(j+.42)/n,.17,.055)}
path(pave,[[19,125],[47,71],[69,1],[69,-81],[48,-137],[23,-155],[-26,-144]],6,.031);
path(pave,[[-387,-22],[-370,-50],[-355,-75]],6,.056);
path(pave,[[-267,-74],[-229,-65],[-106,-65],[-76,-73],[-58,-77]],6,.066);
path(pave,[[-219,-65],[-218,52],[-215,66]],3.5,.068);
path(pave,[[-227,-64],[-227,-145],[-236,-161]],3,.05);
path(pave,[[-227,-108],[-268,-103],[-302,-90],[-320,-82]],3,.05);
path(pave,[[-224,-150],[-115,-151],[-65,-158],[-55,-169]],2.5,.055);
path(pave,[[-135,-60],[-135,55],[-144,96]],3,.058);
path(pave,[[-48,-37],[-50,44],[-43,66],[-21,89],[7,94],[26,94],[43,84]],3,.056);
flat(0xb3b1a2,.045,[-214,51],[-139,51],[-145,91],[-180,80],[-214,62]);
flat(0xbcb9ae,.118,[-111,-84],[-63,-84],[-58,-82],[-60,-71],[-92,-68],[-110,-63]);
flat(0xbcb9ae,.129,[-62.2,-83.5],[-53,-85],[-47,-81],[-43,-74],[-47,-69.4],[-62.2,-70]);
for(let i=0;i<7;i++)line(snow,-385+i*.84,-24-i*1.53,-382+i*.84,-22.4-i*1.53,.58,.08);
for(let i=0;i<6;i++)line(snow,-267+i*1.32,33+i*.7,-270+i*1.32,39+i*.7,.58,.08);
set("Orkla Shipping Arena");
const straight=46.8,rad=40.9;
function oval(c,z,r){rect(c,0,0,r*2,straight*2,z);for(let s of [-1,1]){let a=[];for(let i=0;i<=56;i++)a.push([r*cos(i*P/56),s*(straight+r*sin(i*P/56))]);flat(c,z,...a)}}
oval(0x968d79,.063,rad+1.24);oval(clay,.082,rad);
for(let i=0;i<=6;i++){let r=rad-.28-i*1.19;for(let s of [-1,1]){line(0xf1d1b9,s*r,-straight,s*r,straight,.145,.095);arc(0xf1d1b9,0,s*straight,r,.145,.095,s*P/2-P/2,s*P/2+P/2,56)}}
for(let s of [-1,1]){let r=rad+1;wall(timber,s*r,-straight,s*r,straight,.08,1.03);wall(0xb88261,s*r,-straight,s*r,straight,1.11,.085);
for(let i=0;i<56;i++){let a=P*i/56,b=P*(i+1)/56;wall(timber,r*cos(a),s*(straight+r*sin(a)),r*cos(b),s*(straight+r*sin(b)),.08,1.03)}

for(let i of [-1,1])lamp(s*44,i*49,19,-s);
if(s===1)for(let k of [-14,14])dugout(s,43.55,k);

}
for(let i=0;i<7;i++)rect(snow,-37.1,44+i*.75,7.4,.102,.108);
flat(0xdac9a9,.103,[-26,57],[-8,57],[-14,71],[-21,66]);disc(steel,12,65,1.45,.11);
rect(0x9f4438,7,-66,25,2.15,.104);rect(0xdbc5a2,-11,-66,9,3.6,.105);
pitch(67,105,false);
set("Gressvoller");
function bank(p,q,h=3.65){for(let i=1;i<p.length;i++){face(0x80a95c,[...p[i-1],.01],[...p[i],.01],[...q[i],h],[...q[i-1],h])}}
let foot=[[-44,-78],[-32,-83],[-17,-88],[-7.2,-90],[-.67,-90],[8.67,-90],[15.2,-90],[31,-83],[43,-66],[46,-44],[46,39],[39,70]],top=[[-39,-100],[-32,-95],[-17,-100],[-7.2,-99.8],[-.67,-102.15],[8.67,-102.15],[15.2,-99.8],[40,-96],[54,-73],[57,-45],[57,41],[51,67]];
let back=[[-47,-147],[-44,-156],[-22,-162],[-8,-167],[-.67,-170],[8.67,-174],[25,-180],[48,-130],[61,-73],[64,-42],[63,42],[53,72]];
for(let i=1;i<top.length;i++){
if(i!==4&&i!==5&&i!==6)bank(foot.slice(i-1,i+1),top.slice(i-1,i+1));
if(i<7)flat(0x8fb464,3.65,top[i-1],top[i],back[i],back[i-1]);else if(i===7){flat(0x8fb464,3.65,top[6],back[6],back[7],top[7]);}
else bank(back.slice(i-1,i+1),top.slice(i-1,i+1))}
face(0x80a95c,[48,-130,3.65],[54,-73,3.65],[40,-96,3.65]);face(0x80a95c,[48,-130,3.65],[61,-73,.01],[54,-73,3.65]);face(0x80a95c,[48,-130,3.65],[50,-137,0],[61,-73,.01]);
for(let i=1;i<=7;i++){let [x,y]=back[i-1],[u,v]=back[i];face(0x8aad64,[x,y,3.65],[u,v,3.65],[u+4,v-10,.01],[x+4,y-10,.01])}
face(0x80a95c,[51,67,3.65],[53,72,.01],[39,70,.01]);
rect(0x66716b,4,-91.5,9.32,7,.135);
face(0x80a95c,[-44,-78,.01],[-39,-100,3.65],[-45,-96,.01]);
face(0x80a95c,[-45,-96,.01],[-39,-100,3.65],[-47,-147,3.65],[-54,-127,.01]);
face(0x80a95c,[-54,-127,.01],[-47,-147,3.65],[-61,-149,.01]);
face(0x8bad68,[-47,-147,3.65],[-43,-157,.01],[-61,-149,.01]);
set("Slitebanen",-96,-3);pitch(66,102,false);
set("Elkem Thamshavn Arena",-176,-6);pitch(64,100,true);
set("Orkla Mardahl Arena",-166,-108,P/2);pitch(64,100,true);
set("Bankløkka",-86,-118);pitch(40,60,true,true);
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

set("Orklahallen");set("Garderober");
set("Parkering");
flat(0x9b9f9e,.036,nw(64,245),nw(244,253),nw(271,319),[-380,-58],[-397,-29],nw(74,399),nw(51,319));
path(0x9b9f9e,[nw(69,272),nw(31,263)],5.6,.058);
function car(x,y,a){frame(x,y,a);let c=pick([0x4b5762,0xe4e1d8,0xc4c9cf,0x303e48,0x435c6a,0xa94934]);box(c,0,0,1.88,4.38,.26,.79);box(0x405764,0,.1,1.69,2.71,1.04,.51,c);box(c,0,.1,1.63,2,1.53,.083);for(let k of [-1,1]){box(snow,.64*k,2.202,.44,.056,.61,.19);for(let i of [-1,1])box(ink,.902*k,1.41*i,.17,.63,.107,.44)}}
for(let k=0;k<3;k++)for(let i=0;i<(k==2?12:17);i++){
let x=-470+11*k+i*2.95,y=-85+11.5*k+i*.69;
frame(x,y,.23);rect(snow,1.48,0,.11,5.3,.066);if(rnd()<.61)car(x,y,.23)}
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
 let a=y+d*i*.2;wall(ink,x,a,x,a+.025,.18,.91+i*.005)}
 for(let i=0;i<9;i++)wall(ink,x,y,x,y+d*6.4,.21+i*.105,.018);
 face(snow,[x,y,1.08],[x,y+d*6.4,1.235],[x,y+d*6.4,1.30],[x,y,1.145]);
 for(let [u,v,m,n] of [[x+d*18,-9,x+d*18,9],[x-18,9*d,x+18,9*d]]){
 v+=y;n+=y;fence(u,v,m,n,3.12,0x394f48,.15,9);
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

set("Trær og hekker");
for(let i=0;i<42;i++){let x=-225+i*4;let y=-156-(x+224)*.075;box(reed,x,y,4.12,1.7,.03,1.86);if(i%4===0)tree(x,y-2,6+rnd()*5)}
for(let j=0;j<27;j++)tree(14+j*1.24,111-j*1.93,8+rnd()*6,0,j%3!=0);
for(let j=0;j<15;j++)tree(61+1.3*sin(j),-82+j*7.7,5+rnd()*4);

for(let j of [0,1,2,8])tree(-224,-50+j*11,4+rnd()*2);
for(let [x,y] of [[-217,55],[-430,-36],[-459,-41],[-318,-98],[-303,-95],[-259,-85],[-246,-85],[-160,83],[-151,85],[-55,95],[-50,98],[-8,106]])tree(x,y,5+rnd()*4);
for(let i=0;i<8;i++){let x=-229-i*12,y=-71-i*1.6;pole(ink,x,y,.04,.075,5.3);box(ink,x,y,.9,.27,5.32,.13)}

const letters={A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[14,17,16,23,17,17,14],H:[17,17,17,31,17,17,17],I:[14,4,4,4,4,4,14],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],N:[17,25,25,21,19,19,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],V:[17,17,17,17,17,10,4]};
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
wall(glassTone,x-w/2,y+.081,x+w/2,y+.081,z,h);
for(let s of [-1,1])face(0x21272c,[x+s*w/2,y+.069,z-.085],[x+s*w/2,y+.199,z-.085],[x+s*w/2,y+.199,z+h+.085],[x+s*w/2,y+.069,z+h+.085]);
rect(0x182631,x,y+.125,w+.15,.23,z+h+.074);
if(div)wall(black,x-w/2,y+.092,x+w/2,y+.092,z+h*.25,.067)}
function facade(x,y,u,t,Ht,ha,hb,style=1,base=.13){
let l=nearSide(x,y,u,t),w=i=>ha+(hb-ha)*i/l;
if(Math.max(ha,hb)>base){
let n=Math.max(1,Math.round(l/1.48));
for(let i=0;i<n;i++){
let m=l*i/n,q=l*(i+1)/n,g=w(m),h=w(q);
face([0x304b59,0x384f56,0x324649,0x395361,0x374c56][(i*7+Math.round(l))%5],[m,0,base],[q,0,base],[q,0,h],[m,0,g]);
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
function emblem(x,y,z,r){
function disk(c,d,R,lo=0,hi=T){for(let j=0;j<36;j++){let a=lo+(hi-lo)*j/36,b=lo+(hi-lo)*(j+1)/36;face(c,[x,d,z],[x+R*cos(a),d,z+R*sin(a)],[x+R*cos(b),d,z+R*sin(b)])}}
disk(black,y,r*1.13);disk(snow,y+.02,r);disk(0xd44834,y+.04,r*.94);disk(0x176675,y+.05,r*.935,P+.34,T-.34);
for(let j=0;j<30;j++){let a=-.94+1.88*j/30,b=a+1.88/30;let wav=t=>z+r*(-.17+.088*sin(t*6.9));face(snow,[x+r*a,y+.065,wav(a)],[x+r*b,y+.065,wav(b)],[x+r*b,y+.065,wav(b)+r*.139],[x+r*a,y+.065,wav(a)+r*.139])}
for(let j=0;j<20;j++){let a=P*j/20,b=a+P/20;let pt=(v,t)=>[x-r*.23+r*t*cos(v),y+.074,z-r*.1+r*t*sin(v)];face(snow,pt(a,.43),pt(a,.54),pt(b,.54),pt(b,.43))}
}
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
wall([0x435e68,0x607a83,0x556a71,0x4b646e,0x6b8188][i%5],a+.045,y+.129,b-.045,y+.129,z+.06,h-.12);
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
for(let k=0;k<=Math.round(span/6.3);k++){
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
for(let [x,y] of [[59,9],[62,28],[63,53],[54,66]]){pole(graphite,x,y,.12,.07,4.2);disc(graphite,x,y,.313,4.33)}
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


set("Orklandbadet");bath();
let walk=[[52,75],[60,76],[68,73],[90,63],[111,50],[124,38],[127,31],[125,23],[121,16],[115,10],[98,7],[77,4],[54,2],[24,-3],[10,-5]];
path(0x9da19e,walk,3.28,.127);
path(0x989997,[[54,76],[60,77],[66,82],[72,93],[74,107],[75,118],[76,132],[80,149],[86,163]],5,.119);
path(0x929392,[[66,82],[76,81],[100,77],[125,65],[131,63]],4.1,.121);
for(let [x,y] of [[12,69.4],[19,84.75],[58,74],[76,86],[85,69],[106,58],[117,43],[126,19],[79,110],[5,18]]){pole(graphite,x,y,.09,.075,4.68);disc(graphite,x,y,.33,4.81);disc(steel,x,y,.28,4.79)}

// Området langs Gammelosen
set("Gammelosen");bath();
let coast=[[124,-6.8,123.5],[140.2,7.6,131.5],[156.7,50.9,138.15],[177.5,94.9,154.6],[188,128.03,178],[191,137.5,190.94]];
for(let j=1;j<coast.length;j++){
let [l,y,x]=coast[j-1],[r,t,u]=coast[j];
flat(0x416d87,.039,[l,y],[x,y],[u,t],[r,t]);
flat(0xe2d6bb,.044,[x,y],[x-6,y],[u-6,t],[u,t]);
flat(0x638fa1,.046,[x,y],[x+Math.min(2.1,Math.max(0,l-x)),y],[u+Math.min(2.1,r-u),t],[u,t])}
path(0x91999a,[[124,38],[127,52],[133,70],[145,94],[156,108],[171,118]],3.4,.15);
path(0x898f91,[[130,63],[133,70],[123,74],[115,81],[94,98],[86,110]],3.25,.163);
for(let [x,y] of [[126,45],[132,63],[139,82],[145,93]]){for(let k of [-1,1])box(graphite,x,y+k*.94,.48,.1,.096,.42);box(wood,x,y,.62,2.35,.51,.09);box(wood,x-.28,y,.095,2.35,.64,.35)}
for(let [x,y] of [[113,53],[128,64],[124,82],[116,89],[104,85],[85,84],[73,77],[89,79],[87,96],[80,107],[85,129],[100,112],[74,122],[13,60],[-5,57],[17,-8],[50,-4],[86,-1],[107,3]]){pole(0x715738,x,y,.05,.07,2.7);pole(0x61834a,x,y,1.62,.64,1.84,.98,7);pole(0x789655,x,y,3.46,.98,1.36,.22,7)}
bath();
set("Hovedinngang");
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
let route=[[76,132],[81,121],[88,111],[97,101],[106,92],[118,83],[128,76],[131,70]];
path(0x808484,route,4.15,.173);
path(0x888c8a,[[73,95],[84,97],[97,98],[106,95],[113,90],[118,83]],3.15,.17);
path(0x898e88,[[131,70],[141,83],[146,95],[156,108]],3.12,.164);
path(0x8f9491,[[116,81],[125,68],[131,63]],3.21,.165);
path(0x8e9594,[[86,163],[91,148],[106,135],[120,124],[130,110],[140,98],[141,83]],3.45,.142);
for(let [x,y] of [[86,101],[88.2,100.9],[87.3,103.15]]){disc(0x303f4c,x,y,.72,.19,20);disc(0x445966,x,y,.52,.196,20)}
for(let [x,y] of [[91,118],[98,111],[105,104],[112,96]]){for(let s of [-1,1]){pole(steel,x+s*1.17,y,.14,.076,1.49);pole(steel,x+s*1.17,y+1.12,.14,.076,1.21)}
box(rail,x,y,2.47,.091,1.54,.12);box(steel,x,y+1.12,2.47,.1,1.21,.1);rect(0x273c48,x,y+.51,1.99,.78,.84)}
for(let x of [84.85,87.1])pole(0xe27a32,x,126,.15,.074,2.14);box(rail,85.98,126,2.28,.09,2.18,.08);
disc(0x9e8d7b,125,84,8.5,.157,34);arc(snow,125,84,4.4,.105,.162,-P*.68,P*.54);
for(let x of [128,130])for(let y of [81,83])arc(snow,x,y,.84,.086,.17,0,T,18);
pole(graphite,122,88,.17,.091,3.81);box(snow,122,87.8,1.84,.088,3.06,1.12);arc(red,122,87.34,.29,.064,3.17,0,T,18);

{
const angle=-.36,H0=3.65,R=0xad4136,D=0x403631,L=0xf5f2df,J=0x292e31,B=0x235aa1,Y=0xe7bf2d,C=0xbcb9ac;
function loc(x=0,y=0,a=0,z=0){frame(cos(angle)*x-sin(angle)*y,-117+sin(angle)*x+cos(angle)*y,angle+a,H0+z)}
function pane(x,y,z,w,h,n=2,r=1,trim=J,shade=0x456371){
box(trim,x,y,w+.16,.139,z-.08,h+.16);
for(let i=0;i<n;i++)for(let j=0;j<r;j++)wall(shade,x-w/2+i*w/n+.023,y+.076,x-w/2+(i+1)*w/n-.023,y+.076,z+j*h/r+.023,h/r-.046);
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
for(let i=0;i<22;i++)for(let j=0;j<16;j++){
let c=kind===0?((i===7||i===8||j===7||j===8)?0x1b355f:(i>=6&&i<10||j>=6&&j<10)?snow:0xc53339):kind===1?B:snow;
if(kind){let a=H((i-10.5)*.96,j-7.5);if((a<4.8&&a>3.8)||a<1.6)c=kind===1?L:B}
face(c,p(i/22,j/16),p((i+1)/22,j/16),p((i+1)/22,(j+1)/16),p(i/22,(j+1)/16))}}
set("J.O. Rømmesmos vei");loc();
path(0xcccac0,[[-32.2,-40],[2,-40],[18,-41],[40,-42]],5.95,.035);
path(0x838b8e,[[-32.2,-40],[2,-40],[18,-41],[40,-42]],5.43,.056);
rect(0xa3a5a2,-2,-16.45,42,24.9,.033);rect(0xa3a5a2,11,-30,7,7,.041);
rect(0xa3a5a2,11,-34,6,10,.043);
for(let i=0;i<4;i++)rect(snow,6+i*2.54,-30,.092,5,.057);
for(let i=0;i<18;i++)box(0x4b723f,-15+i*2.2,-44.8-i*.053,2.25,1.18,.02,1.45+.123*sin(i));
for(let x of [-17,5.9,29]){pole(rail,x,-36.3,.04,.078,5.5,.052);box(ink,x,-36.67,.28,.92,5.48,.13)}
box(L,-10,-37.55,.114,.114,.03,1.03);for(let h of [.41,.95])box(L,-10,-39.23,.079,3.45,h,.078);
box(L,-10,-40.93,.09,.09,.4,.62);box(J,-10,-42.58,.14,.14,.06,.94);
for(let y of [-42.46,-40.85])box(Y,-10,y,.095,.32,.81,.17);
frame();
// Gang- og sykkelveien følger gjerdet før svingen inn mot skibrua.
{
const rows=[];
function bend(p,a,b,q,n){
 for(let i=rows.length?1:0;i<=n;i++){
 let t=i/n,u=1-t;
 rows.push(p.map((v,j)=>u*u*u*v+3*u*u*t*a[j]+3*u*t*t*b[j]+t*t*t*q[j]))}}
bend([-61,-47.6,.165],[-61,-60,.165],[-61.25,-73,.165],[-60.9,-84,.165],15);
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

set("Skibrua");loc(-28,-40,-.21);
const arch=t=>4.29-.022*t*t;
for(let i=0;i<64;i++){
let t=-6.4+i*.2,b=t+.2,h=arch(t),k=arch(b);
for(let s of [-1,1]){let x=s*1.79;
face(R,[x,t,h-.16],[x,b,k-.16],[x,b,k+.14],[x,t,h+.14]);
box(i%3?0xb64939:0x993730,x,t+.1,.118,.164,h+.1,1.16);
if(i%6===0)box(D,0,t,3.58,.125,h-.155,.22)}
face(0x795342,[-1.78,t,h],[1.78,t,h],[1.78,b,k],[-1.78,b,k]);
for(let x of [-1.82,1.82])face(0x842f27,[x,t,h+1.24],[x,b,k+1.24],[x,b,k+1.32],[x,t,h+1.32])}
for(let s of [-1,1]){
for(let i=0;i<19;i++){let x=-1.8+i*.2;box(i%2?R:0x9d3931,x,6.27*s,.193,.16,.01,3.52)}
for(let x of [-1.75,1.75]){box(R,x,3.14*s,.208,.19,.055,4.04);box(R,x,6.18*s,.2,.22,.03,3.61)}
box(0xa43a2d,1.76,4.75*s,.155,3.21,.02,3.54);
for(let i=0;i<17;i++){let t=s*(3.14+i*.187);box(R,1.855,t,.045,.037,.02,arch(t)-.13)}
box(C,0,s*3.17,3.7,.154,.015,.17)}
for(let [y,k] of [[-4.4,0],[-1.49,1],[1.49,1],[4.4,0]])flag(.97,y,arch(y),5.75,k);
set("Nedre Rømme");loc();
// De to røde fløyene rundt gårdsplassen.
house(-6,-29,23.2,7.85,3.94,2.43,0xa13a2b,0x666863,L);
house(-19.2,-15,15,6.1,3.42,1.71,0x9c362a,0x666863,L,P/2);
loc(-6,-25.005);

for(let a of [-10,11.51])box(L,a,.056,.144,.133,.12,3.77);
loc(-6,-32.992,P);
for(let a of [-8,0,8])for(let d of [-.76,.76])pane(a+d,0,1.03,.86,1.74,2,4,L);
for(let a of [-10.7,-3.9,3.9,10.7])pole(steel,a,.13,.16,.052,3.77);
loc(-19.2,-23.68);
box(0x353d3c,0,0,6.08,2.86,.03,3.07,0x515759);
box(0x38413e,2.96,-.54,.53,3.96,.05,3.1,0x555653);
loc(-15.94,-23.67,-P/2);
box(L,0,.037,1.38,.11,.08,2.44);box(0x5b6563,0,.11,1.22,.07,.08,2.34);
box(steel,-.41,.175,.19,.1,1.18,.045);
box(L,0,.14,.38,.21,2.66,.17);
loc(-16.08,-15,-P/2);
rect(0xcccac1,.36,.65,15.85,1.4,.086);
for(let a of [-1.7,3.65])for(let d of [-.76,.76])pane(a+d,0,1.02,1.04,1.46,2,3,L,0x485454);
for(let a of [-4.29,.95,6.66])box(L,a,.056,.144,.133,.12,3.28);
for(let k of [-7.48,7.48])pole(ink,k,.09,.11,.052,3.24);
loc(-6,-25.005);
rect(0xcccac1,0,.72,21.1,1.46,.086);
box(L,-7.99,.012,1.31,.12,.11,2.52);box(0x80832f,-7.99,.09,1.14,.063,.11,2.42);
box(steel,-7.57,.13,.16,.08,1.15,.057);
box(L,-7.99,.16,.46,.3,2.89,.12);
for(let a of [-5.38,-3.71])pane(a,.01,1.02,1.05,1.51,2,3,L,0x435355);
box(L,1.61,.043,3.57,.17,.09,2.97);
box(0x545e61,1.61,.146,3.26,.077,.09,2.83);
for(let i=0;i<15;i++)box(0x818886,1.61,.205,3.21,.031,.1+i*.187,.17);
box(ink,1.61,.25,.37,.07,.81,.058);

house(20,-24,23.8,8.34,6.31,2.94,0xeae7d9,0x807869,L,P/2);
for(let s of [-1,1]){
loc(20+s*4.22,-24,-s*P/2);
for(let a of [-9.8,-7.3,-3.52,-1,2.78,5.26,9.31])for(let z of [.97,3.98])pane(a,0,z,1.09,1.79,3,5,L,0x56676a);
if(s<0){pane(.88,.05,.19,1.43,2.33,2,2,L,D);box(0x666461,.88,.57,2.93,1.3,2.74,.17);box(C,.88,.66,2.7,1.33,.05,.18)}}
loc(20,-24);for(let y of [-4.1,4.16]){box(0x815345,0,y,.66,.73,8.9,1.38);box(D,0,y,.79,.87,10.24,.162)}
loc(20,-35.95,P);pane(0,.027,6.37,1.3,1.32,3,3,L);box(L,0,.12,3.1,.1,4.76,.78);sign('ORKLA FK',0,.18,4.91,.41,0x264569);
loc();for(let [x,y,h] of [[22,-37,3.38],[25,-31,3.6],[18,-37.2,2.7],[29,-15,5.2],[33,-8,6.74],[-35,-46,4.2],[-36,-33,4.7]])tree(x,y,h,.01);

set("Flerbrukshuset");house(0,0,32,11.8,4.44,2.72,0x40362e,0x444440,J);
loc();pole(steel,13.86,0,7,.31,.43,.45);pole(0x999b99,13.86,0,7.43,.45,.54,.27);
for(let s of [-1,1]){
loc(0,s*5.94,s===1?0:P);
for(let x=-15.87;x<16;x+=.155)wall(Math.round(x*10)%3?0x523f32:0x63503f,x,.025,x+.039,.025,.32,4.11);
if(s>0){
pane(-10,.04,.09,9.37,2.69,10);pane(-3.63,.04,.09,2,2.68);pane(1.55,.04,.08,5.35,2.75,4);pane(10.8,.04,1.1,8.03,1.31,9);
for(let [x,z,h,c] of [[-12.42,.06,2.75,Y],[-9.58,.06,2.75,B],[9.29,1.08,1.35,B],[13.02,1.08,1.35,Y]])box(c,x,.166,1.04,.075,z,h);
sign("ORKANGER",1.46,.18,3.61,.4,L);sign("IDRETTSFORENING",1.46,.18,3.09,.395,L);
for(let x of [-1.78,4.73]){for(let i=0;i<24;i++){let a=i*T/24,b=a+T/24;for(let [r,d,c] of [[.56,.16,L],[.47,.18,0x29416b]])face(c,[x,d,3.53],[x+r*cos(a),d,3.53+r*sin(a)],[x+r*cos(b),d,3.53+r*sin(b)])}sign("I",x,.2,3.31,.44,snow)}
}else{for(let x of [-11.4,-6.2,4.83,11])pane(x,.05,.14,3.46,2.83,3);pane(-1.32,.05,1.15,3.18,1.21,2)}}
loc();box(C,0,7.83,32.1,4.12,-.22,.282);
for(let j=-10;j<=10;j++)pole(J,j,9.78,.055,.032,1.09);
for(let z of [.21,.64,1.11])wall(J,-10,9.78,10,9.78,z,.045);
for(let x of [-12,-5,7,12]){box(timber,x,7.61,2.04,.65,.82,.086);for(let s of [-1,1]){box(timber,x,7.61+s*.65,2,.27,.47,.084);box(J,x+s*.71,7.61,.078,.9,.062,.77)}}
for(let j=0;j<5;j++)flag(-31+j*3.12,7.8,.02,8.37,[0,1,2,1,0][j]);
frame();
box(C,4,-107.15,10.03,10.14,3.23,.48);
for(let s of [-1,1]){box(C,4+s*4.77,-105.1,.47,6,.04,3.21);
let a=4+s*4.67,b=4+s*11.2;
face(C,[a,-102.15,0],[a,-102.15,3.65],[b,-102.15,3.65],[b,-102.15,0]);
face(0x85aa5b,[a,-99.78,.13],[b,-99.78,3.65],[b,-90,.01],[a,-90,.01]);
for(let i=0;i<21;i++){let z=(i+1)*.17,x=4+s*(4.96+i*.309);
box(C,x,-100.97,.313,2.35,.08,z,0xe3e1d7);pole(rail,x,-99.82,z,.027,1.1);box(steel,x,-99.82,.325,.05,z+1.06,.047)}
}
box(J,4,-106.88,9.26,.39,.04,3.24);pane(4,-106.63,.16,5.3,2.91,5,2,ink,0x475a63);
rect(0xa9a698,4,-97.8,9.38,18,.149);

loc(-16,-1);for(let j=0;j<34;j++){let x=-j*.31,z=3.85-j*.11;box(0x69635a,x,0,.322,3.1,0,z);pole(rail,x,1.51,z,.032,1.03);box(steel,x,1.51,.34,.077,z+1,.082)}
}

function dugout(s,x,y){
let col=0x3b464b;
box(0xb1b4ad,x,y,2.04,7.56,.09,.105);
box(col,x+s*.84,y,.095,7.32,.19,1.95);
for(let k of [-1,1]){
box(0x59747c,x,y+k*3.62,1.67,.08,.23,1.77);
box(col,x-s*.83,y+k*3.62,.087,.08,.21,1.76)}
for(let k=-5;k<=5;k++){box(0x45565f,x+s*.23,y+k*.62,.52,.572,.57,.115);box(0x52636b,x+s*.49,y+k*.62,.107,.57,.66,.53)}
for(let j of [-3,-1,1,3])box(col,x+s*.26,y+j,.38,.074,.185,.39);
box(0x374347,x,y,2.03,7.58,2.03,.142,0x58666d)}
set("Klubbhuset ved løpebanen",-54.4,-58.8);
{
let w=9,d=21.6,h=3.25,trim=0xede9dc;
ridge(0x914038,0x424243,0,0,w,d,.09,h,2.04);
for(let k of [-1,1]){
for(let j=0;j<23;j++)box(0x773832,k*4.51,0,.022,d,.26+j*.133,.019);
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
for(let i=0;i<n;i++)for(let j=0;j<2;j++)wall(0x455c60,x-w/2+i*w/n+.037,.15,x-w/2+(i+1)*w/n-.037,.15,z+j*h/2+.035,h*.5-.035);
box(trim,x,.142,w+.24,.27,z-.112,.079)}
function door(x){box(trim,x,.124,1.11,.15,.13,2.27);for(let i=-1;i<=1;i++)for(let j=0;j<3;j++)wall(0x425561,x+i*.214-.093,.217,x+i*.214+.093,.217,1.04+j*.33,.301);box(ink,x-.4,.235,.12,.055,1.01,.04)}
frame(-59,-58.8,P/2);casement(-7.2,1.07,4.57,1.53,3);casement(-2,1.07,4.26,1.53,3);door(2.05);door(5.03);
box(timber,-2,.32,4.81,.66,.94,.106);rect(pave,0,.69,21,1.41,.16);
frame(-54.4,-48);door(.66);for(let x of [-1.47,2.24])casement(x,1.63,.53,.68,1);casement(-3.74,1.03,.63,1.51,1);
rect(pave,1.55,1.04,4.75,2.07,.21);fence(-.85,1.84,3.87,1.84,.82,timber,.23,5);
frame(-54.4,-69.6,P);casement(1.57,.93,4.16,1.71,4);door(-1.78);
frame(-49.9,-58.8,-P/2);for(let x of [-7,0,7])casement(x,1.21,3.8,1.24,3);
frame();path(0xa3a49f,[[-61,-47.8],[-60.8,-45.7],[-59.6,-44.1],[-57.7,-43.1],[-54,-42.9],[-50.2,-43.2],[-47,-44.7],[-45.4,-47.2]],3.65,.161);path(0xa3a49f,[[-61,-78],[-57,-78],[-53,-77],[-49,-74],[-47,-70],[-46,-63],[-45,-55],[-45,-39],[-47,16],[-48,39],[-53,52]],3.76,.151);
flat(0xbcb9ae,.135,[-60,-82],[-56.6,-88.2],[-51.2,-88.55],[-48,-83.6],[-48,-77],[-60,-76]);
}
// Dommerbua langs Bankløkka, med pulttak og ekspedisjonsvindu mot banen.
set("Dommerbua",-49,-88.55,-.14);
{
 const white=0xf3ecda, siding=0xa73f33;
 rect(0x979991,0,0,5.26,7.67,.073);
 box(0x727672,0,0,3.76,6.14,.075,.19);
 box(siding,0,0,3.7,6.1,.265,2.18);
 for(let k of [-1,1]){
 face(siding,[-1.85,3.05*k,2.445],[1.85,3.05*k,2.445],[1.85,3.05*k,2.51],[-1.85,3.05*k,3.03]);
 for(let i=0;i<18;i++){
 let h=.35+i*.144;
 if(h<2.5)wall(0x83352e,1.856*k,-3.04,1.856*k,3.04,h,.012);
 wall(0x83352e,-1.85,k*3.058,Math.min(1.85,1.85-(h-2.49)*7),k*3.058,h,.012)}
 let a=k*2.08,h=2.77-a*.14;
 wall(white,a,-3.28,a,3.28,h-.09,.14);
 face(white,[-2.08,k*3.28,2.97],[2.08,k*3.28,2.39],[2.08,k*3.28,2.53],[-2.08,k*3.28,3.11])}
 wall(siding,-1.85,-3.05,-1.85,3.05,2.44,.6);
 face(0x555960,[-2.08,-3.28,3.11],[2.08,-3.28,2.53],[2.08,3.28,2.53],[-2.08,3.28,3.11]);
 box(white,-1.876,-.55,.108,3.21,1.14,1.22);
 for(let j=-1;j<=1;j++)box(0x49606b,-1.942,-.55+j*1.03,.033,.956,1.23,1.03);
 box(white,-2.01,-.55,.4,3.42,1.09,.08);
 box(white,-1.88,1.98,.1,1.07,.24,2.14);box(0x74362d,-1.95,1.98,.07,.9,.24,2.02);
 box(0x4c5d63,-2,1.98,.08,.65,1.33,.66);
}
// Østskråningen stiger fra x=46 til x=57.
set("Betongtrinn øst");
{
 const tones=[0x928e7e,0x898777,0x8b8a7b,0x9c9989,0x858578,0x999887];
 for(let j=0;j<4;j++){
 let x=46.28+j*.86;
 for(let k=0;k<44;k++){
 let y=-37.4+k*1.68+(j%2)*.36;
 let height=.48+.285*j+.014*sin(k*11+j);
 let color=tones[(k*7+j*4+Math.floor(k/4))%6];
 box(0x686858,x+.406,y,.839,1.655,height-.43,.411,color);
 box(color,x+.405,y,.867,1.658,height-.03,.03);
 if((k+j)%3===0)box(0x707055,x-.03,y+.32,.027,.71,height-.13,.069);
 if((k*3+j)%7===0)rect(0x7a7a62,x+.21,y-.38,.28,.52,height+.004)
 }
 }
}

const N=tri.length,pts=new Float32Array(N*9),colors=new Uint32Array(N),norm=new Float32Array(N*3);
const minus=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function cross(a,b){let n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],d=H(...n)||1;return n.map(v=>v/d)}
for(let i=0;i<N;i++){let [c,g,a,b,d]=tri[i];colors[i]=c;pts.set(a,i*9);pts.set(b,i*9+3);pts.set(d,i*9+6);norm.set(cross(minus(b,a),minus(d,a)),i*3)}
function axes(a,e){let c=cos(a),s=sin(a),l=cos(e),k=sin(e);return [[c,0,s],[-s*k,-l,c*k],[-s*l,k,c*l]]}
let uv=new Float32Array(pts.length);
function raster(w,h,R,C,g,ids){
let depth=new Float32Array(w*h).fill(-10000);
let [[a,b,c],[d,e,f],[i,j,k]]=R;
for(let n=0;n<pts.length;n+=3){
let x=pts[n]-C[0],y=pts[n+1]-C[1],z=pts[n+2]-C[2];
uv[n]=(a*x+c*z)*g+w/2;uv[n+1]=(d*x+e*y+f*z)*g+h/2;uv[n+2]=i*x+j*y+k*z}
for(let n=0;n<pts.length;n+=9){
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
const light=axes(-.42,.89),origin=[-201,0,-30],sw=2440,sh=2240,sg=3.8,shadow=raster(sw,sh,light,origin,sg);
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
if(!D[k]){out[q]=131+104*sky;out[q+1]=185+57*sky;out[q+2]=228+20*sky;continue}
let x=i-w/2,d=1/D[k],index=ids[k],c=colors[index],u=index*3,t=index*9,
nx=norm[u],ny=norm[u+1],nz=norm[u+2],
s=(nx*(cx-pts[t])+ny*(cy-pts[t+1])+nz*(cz-pts[t+2]))>0?1:-1,
sx=Math.round(sw/2+sg*(m[3]+d*(m[0]*x+m[1]*y+m[2]))),sy=Math.round(sh/2+sg*(n[3]+d*(n[0]*x+n[1]*y+n[2]))),sz=o[3]+d*(o[0]*x+o[1]*y+o[2])+.46,idx=sy*sw+sx,
shade=((shadow[idx]>sz)+(shadow[idx-1]>sz)+(shadow[idx+1]>sz)+(shadow[idx-sw]>sz)+(shadow[idx+sw]>sz))*.2,
brightness=.668+.05*ny*s+.46*Math.max(0,s*(nx*light[2][0]+ny*light[2][1]+nz*light[2][2]))*(1-.86*shade),mist=Math.min(.38,d*.00061);
out[q]=(c>>16)*brightness*(1-mist)+mist*213;out[q+1]=((c>>8)&255)*brightness*(1-mist)+mist*228;out[q+2]=(c&255)*(brightness+.034*shade)*(1-mist)+mist*242}}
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
let j={asset:{version:"2.0",generator:"Orkanger Idrettspark"},scene:0,scenes:[{name:"Orkanger",nodes:[]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[],buffers:[]},mats=new Map(),parts=[],offset=0;
function buf(array,lo,hi){let id=parts.length;j.bufferViews.push({buffer:0,byteOffset:offset,byteLength:array.byteLength,target:34962});j.accessors.push({bufferView:id,componentType:5126,count:array.length/3,type:"VEC3",min:lo,max:hi});parts.push(array);offset+=array.byteLength;return id}
batches().forEach((m,g)=>{
let primitives=[];
for(let [c,faces] of m){if(!mats.has(c)){mats.set(c,j.materials.length);j.materials.push({name:"M"+c.toString(16),doubleSided:true,pbrMetallicRoughness:{baseColorFactor:[...rgb(c),1],metallicFactor:0,roughnessFactor:.83}})}
let xyz=new Float32Array(faces.length*9),ns=new Float32Array(xyz.length),lo=[1e4,1e4,1e4],hi=[-1e4,-1e4,-1e4],k=0;
for(let i of faces){for(let p of [0,1,2])for(let a=0;a<3;a++){let x=pts[i*9+3*p+a]+(a===0?201:a===2?30:0);xyz[k]=x;ns[k]=norm[3*i+a];lo[a]=Math.min(lo[a],xyz[k]);hi[a]=Math.max(hi[a],xyz[k]);k++}}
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
for(let i of faces)for(let p=0;p<3;p++){let k=i*9+p*3,pt='('+[pts[k]+201,pts[k+1],pts[k+2]+30].map(a=>Math.round(a*10000)/10000).join(',')+')';if(!map.has(pt)){map.set(pt,points.length);points.push(pt)}idx.push(map.get(pt))}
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
if(!g)throw Error('WebGL2');
const program=g.createProgram();
function add(type,src){
const shader=g.createShader(type);g.shaderSource(shader,'#version 300 es\n'+src);g.compileShader(shader);
if(!g.getShaderParameter(shader,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(shader));
g.attachShader(program,shader)}
add(g.VERTEX_SHADER,`
layout(location=0) in vec3 pos;
layout(location=1) in vec3 rgb;
layout(location=2) in vec3 normal;
uniform vec3 eye,side,down,back,sun;
uniform vec4 proj;
out vec3 color,wp;
out float sunlit;
void main(){
 vec3 p=pos-eye;
 float d=-dot(back,p);
 float w=proj.z>0.5?d:1.;
 vec3 n=normal*sign(dot(normal,proj.z>0.5?-p:back));
 color=rgb*(.67+.045*n.y);
 sunlit=.67*max(0.,dot(n,sun));
 wp=pos;
 gl_Position=vec4(dot(side,p)*proj.x,-dot(down,p)*proj.y,proj.z>0.5?(1.+proj.w/1600.)*d-2.*proj.w:d/2400.,w);
}`);
add(g.FRAGMENT_SHADER,`precision highp float;
uniform highp sampler2D depths;
uniform vec3 sx,sy,sun,org;
in vec3 color,wp;
in float sunlit;
out vec4 outColor;
void main(){
 vec3 p=wp-org;
 ivec2 q=ivec2(vec2(dot(p,sx),dot(p,sy))*3.8+vec2(1220.5,1120.5));
 float t=dot(p,sun)+.43;
 float shade=0.;
 for(int i=0;i<2;i++)for(int j=0;j<2;j++)shade+=.21*step(t,texelFetch(depths,q+ivec2(i,j),0).r);
 vec3 c=color*(1.+sunlit*(1.-shade));
 c=mix(vec3(dot(c,vec3(.299,.587,.114))),c,1.12);
 outColor=vec4(mix(c,vec3(.79,.88,.97),min(.28,.00029/gl_FragCoord.w)),1.);
}`);
g.linkProgram(program);if(!g.getProgramParameter(program,g.LINK_STATUS))throw Error(g.getProgramInfoLog(program));
g.useProgram(program);
function buffer(index,data){
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,data,g.STATIC_DRAW);g.enableVertexAttribArray(index);g.vertexAttribPointer(index,3,g.FLOAT,false,0,0)}
let rgb=new Float32Array(N*9),nn=new Float32Array(N*9);
for(let i=0;i<N;i++)for(let j=0;j<9;j++){rgb[9*i+j]=((colors[i]>>(16-8*(j%3)))&255)/255;nn[9*i+j]=norm[3*i+j%3]}
buffer(0,pts);buffer(1,rgb);buffer(2,nn);
g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.R32F,sw,sh,0,g.RED,g.FLOAT,shadow);
for(let f of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,f,g.NEAREST);
const loc=k=>g.getUniformLocation(program,k),vec=(k,v)=>g.uniform3fv(loc(k),v);
vec('org',origin);vec('sx',light[0]);vec('sy',light[1]);vec('sun',light[2]);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);
return (w,h,[x,z,l,a,e,y=1.5,fly])=>{
g.viewport(0,0,w,h);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
let r=axes(a*deg,e*deg),f=fly?Math.max(.725*w,.78*h):w/l;
vec('eye',[x,y,z]);vec('side',r[0]);vec('down',r[1]);vec('back',r[2]);
g.uniform4f(loc('proj'),2*f/w,2*f/h,fly?1:0,Math.min(10,Math.max(.07,(y-22)*.12)));g.drawArrays(g.TRIANGLES,0,N*3)
}}

const root=document.getElementById("orkanger-park");
const Q=s=>root.querySelector(s),msg=Q('[role=status]');
let cv=Q('canvas'),ctx,gpu;
try{gpu=setupGPU(cv)}catch(error){console.warn(error);let next=cv.cloneNode();cv.replaceWith(next);cv=next;ctx=cv.getContext('2d')}
cv.addEventListener('webglcontextrestored',()=>{gpu=setupGPU(cv);draw(false)});
cv.addEventListener('webglcontextlost',e=>e.preventDefault());
let lastPlace=28,current=[-191,-31,640,-22,46],moving=false,pending=0,detail=0,W=1,hgt=1,mode=28;
const fit=(az,el)=>{
let r=axes(az*deg,el*deg),x0=1e4,y0=1e4,x1=-1e4,y1=-1e4;
for(let [x,p,q] of [...slices,...boundary5.map(([a,b])=>[a,b,b])])for(let z of [p,q]){let a=dot(r[0],[x,0,z]),b=dot(r[1],[x,-1,z]);x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}
let u=(x1+x0)*.5,v=(y0+y1)*.5/sin(el*deg);
return [r[0][0]*u-r[0][2]*v,r[0][2]*u+r[0][0]*v,Math.max((x1-x0)*1.075,(y1-y0)*1.09*W/hgt),az,el,1]};
function localView(x,y,w,a,e,h){return [bx+cos(ba)*x-sin(ba)*y,by+sin(ba)*x+cos(ba)*y,w,a-55.348,e,h]}
function preset(i){
clearMoves();mode=i;
if(i===28||i===29||i===30){
let vertical=W/hgt<1.1;
current=i===29?[4,-68,1,0,0,1.8,true]:i===30?[-78,-44,1,57,5,4,true]:vertical?[215,-24,1,-87,45.5,337,true]:[-101,312,1,-13,42.5,285,true];
if(i===28){
let factor=vertical?Math.max(1.08,.58*hgt/W,737/hgt):Math.max(1,W/hgt/1.75);
let b=axes(current[3]*deg,current[4]*deg)[2],r=(factor-1)*current[5]/b[1];
current[0]+=r*b[0];current[1]+=r*b[2];current[5]*=factor}
toFly();choose(i===29||i===30?'look':'free');lastPlace=i;draw(false);return}
if(i>=38||i===7){
 let [x,y,l,a]=({38:[-102,71,80,-34],39:[-272,-.4,61,-37],40:[-239,24,76,-37],7:[-255,6,67,-37]})[i];
 current=[x,y,Math.max(l,l*(i===40?1.14:i===38?1.02:.83)*W/hgt),a,64,1];toFly();choose('free');lastPlace=i;draw(false);return}
if(i>=35){
let portrait=W<hgt;
current=i===35?(portrait?[-68,-80,66,13,6]:[-60,-83,63,14,4.8]):i===36?[-4,-126,-46,6,7.5]:[34,26,34,12,5.5];
current.splice(2,0,1);current.push(true);choose('look');lastPlace=i;draw(false);return}
if(i>=31){let [x,z,a]=[[-166,-108,88],[-176,-6,9],[-96,-3,9],[-86,-118,9]][i-31];if(i===34){x=-76;z=-114;a=1}current=[x,z,Math.max(108,132*W/hgt)*(i===34?.81:1),a,59,1];toFly();choose(i===29||i===30?'look':'free');lastPlace=i;draw(false);return}
let ar=W/hgt,phone=ar<1.1;
current=[fit(phone?-61:-22,phone?49:46),fit(-36.87,90),[-94,-34,Math.max(phone?332:350,240*ar),phone?-62:-13,54],[-1,-9,Math.max(143,157*ar),-11,43],[-2,-95,Math.max(92,69*ar),-6,19,3],[-343,-83,Math.max(225,195*ar),39,46],[-370,-59,Math.max(75,49*ar),36,17,5],[-254,-17,Math.max(151,91*ar),-33,31],[-277,-126,Math.max(125,93*ar),-12,47],...[[-370.499,-116.536,147,-84.35,26,4.7],[-368.43,-140.634,113,-129.35,8,5.4],localView(45,76,37,87,6,4.5),localView(56,78,58,-77,15,4),[-399.836,-103.992,91,44.65,10,7.5],[-403.84,-129.856,132,142.65,15,6],[-369.108,-116.79,148,-53.85,89.99,2]],localView(48,77,Math.max(48,ar*35),18.48,90,2),localView(42,105,Math.max(164,ar*233),18.48,90,2),localView(27,137,Math.max(181,ar*104),-127,33,5),localView(17,145,Math.max(135,ar*67),69,23,4),localView(49,168,Math.max(116,ar*66),-67,23,5),localView(21,190,Math.max(86,ar*49),14,14,4),localView(44,117,Math.max(64,ar*45),-119,21,8),[-14,-140,Math.max(94,ar*69),-145,34,4],[-40.3,-144.6,Math.max(22,ar*17),-114,8,7.94],[-10,-136,Math.max(90,ar*77),-36.87,90,3],[0,-117,Math.max(58,ar*34),-9,13,4],[-9,-134,Math.max(62,ar*38),144,29,5]][i].slice();if(i===3&&phone)current=[12,-6,154,-4,54,1];if(i===9&&phone)current=[-374.7,-119.1,123,-110,35,4.7];if(i===15)current[2]=Math.max(135,ar*125);
toFly();choose(i===29||i===30?'look':'free');lastPlace=i;draw(false)}
function draw(fast){

Q('section').classList.toggle('compact',mode!==28);
moving=fast;
if(pending)return;
pending=requestAnimationFrame(()=>{pending=0;
let s=gpu?Math.min(window.devicePixelRatio||1,2,2500/Math.max(W,hgt)):Math.min(moving?.83:3,(moving?540:1950)/Math.max(W,hgt)),w=Math.max(1,Math.round(W*s)),h=Math.max(1,Math.round(hgt*s));
if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
if(gpu)gpu(w,h,current);else ctx.putImageData(new ImageData(render(w,h,current),w,h),0,0);labels();

Q('#ork-north').style.transform='rotate('+(-current[3]-36.87)+'deg)';
})}
function size(){
let w=cv.clientWidth,h=cv.clientHeight;if(!w||!h||(w===W&&h===hgt))return;W=w;hgt=h;
if(W&&current[6])draw(false);else preset(mode)}
const fingers=new Map();
let last=null,action='free',pivot=null,tap=null,priorTap=null;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const focal=()=>Math.max(W*.725,hgt*.78);
const eye=()=>[current[0],current[5],current[1]];
function putEye([x,y,z]){current[0]=x;current[5]=Math.max(.25,y);current[1]=z;mode=-1}
function ray(x,y){
const [right,down,back]=axes(current[3]*deg,current[4]*deg);
return back.map((v,i)=>-v+((x-W/2)*right[i]+(y-hgt/2)*down[i])/focal())}
function project(x,y){
const p=eye(),r=ray(x,y);
let t=-p[1]/r[1];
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
const p=project(x,y);
if(p&&current[4]>10){
let ratio=Math.max(.35/current[5],k);
putEye(eye().map((n,i)=>p[i]+ratio*(n-p[i])))
}else{let r=ray(x,y);putEye(eye().map((n,i)=>n-r[i]*Math.log(k)*Math.max(8,current[5])))}
}
function turn(dx,dy,around){
if(!around){
 current[3]-=dx;current[4]=clamp(current[4]-dy,-90,90);mode=-1;return}
let target=pivot||center(),d=H(...minus(eye(),target));
current[3]+=dx;current[4]=clamp(current[4]+dy,Math.asin(clamp((.26-target[1])/d,-1,1))/deg,90);
const back=axes(current[3]*deg,current[4]*deg)[2];
putEye(target.map((n,i)=>n+d*back[i]))}
function choose(id){action=id;pivot=null;for(let k of ['free','orbit','look'])Q('#'+k).setAttribute('aria-pressed',id===k);cv.focus({preventScroll:true})}
function sample(){
let [[x,y],[a,b]=[x,y]]=[...fingers.values()];return [(x+a)/2,(y+b)/2,H(a-x,b-y),Math.atan2(b-y,a-x)]}
function point(e){let r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function begin(e){
if(fingers.size>=2)return;
cv.focus({preventScroll:true});cv.setPointerCapture(e.pointerId);fingers.set(e.pointerId,point(e));last=sample();
tap=fingers.size===1?[...last,performance.now(),e.target.closest('.pin')]:null;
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
 else step(-dx*Math.max(10,current[5])/focal(),0,0)
 }
}else if(e.buttons===4||e.shiftKey)drag(...last.slice(0,2),a[0],a[1]);
else if(e.buttons===2||action==='orbit')turn(dx*.32,dy*.26,true);
else if(action==='look')turn(dx*.29,dy*.26,false);
else drag(last[0],last[1],a[0],a[1]);
last=a;mode=-1;draw(true)};
cv.onlostpointercapture=cv.onpointerup=cv.onpointercancel=e=>{
if(!fingers.delete(e.pointerId))return;
if(e.type==='pointerup'&&tap&&performance.now()-tap[4]<450){
 let [x,y,,,time,pin]=tap;
 if(pin)go(+pin.dataset.place);
 else if(priorTap&&time-priorTap[2]<340&&H(x-priorTap[0],y-priorTap[1])<28){
 let p=project(x,y);if(p&&current[4]>10){let b=axes(current[3]*deg,current[4]*deg)[2];putEye(p.map((v,i)=>v+b[i]*Math.max(2,current[5]*.48/b[1])))}
 else zoom(.49,x,y);priorTap=null
 }else priorTap=[x,y,time]}
tap=null;pivot=center();last=fingers.size?sample():null;draw(false)};
cv.addEventListener('wheel',e=>{e.preventDefault();let d=e.deltaY*(e.deltaMode?16:1);zoom(Math.exp(clamp(d*.002,-.32,.32)),...point(e));draw(true);clearTimeout(detail);detail=setTimeout(()=>draw(false),150)},{passive:false});


Q('#ork-home').onclick=()=>{preset(28);cv.focus()};
Q('#ork-in').onclick=()=>{zoom(.75);draw(false)};
Q('#ork-out').onclick=()=>{zoom(1.33);draw(false)};
Q('#ork-reset').onclick=()=>preset(lastPlace);
function save(blob,file){
let url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=file;root.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}
Q('#ork-download').onclick=async()=>{
let format=Q('#ork-format').value;
msg.textContent='';
try{
let file='Orkanger-Idrettspark.'+format;
if(format==='png'){
let c=document.createElement('canvas'),s=2600/Math.max(W,hgt),w=c.width=Math.round(W*s),h=c.height=Math.round(hgt*s),cc=c.getContext('2d');cc.putImageData(new ImageData(render(w,h,current),w,h),0,0);c.toBlob(b=>save(b,file),'image/png');return}
let b=new Blob([format==='glb'?glb():usdz()],{type:format==='glb'?'model/gltf-binary':'model/vnd.usdz+zip'}),pack={files:[new File([b],file,{type:b.type})]};
if(navigator.canShare&&navigator.maxTouchPoints>0&&navigator.canShare(pack)){
try{await navigator.share(pack);return}catch(err){if(err.name==='AbortError')return}}
save(b,file)
}catch(err){msg.textContent='Kunne ikke lagre fra visningen. Prøv å åpne modellen i nettleseren.'}};
const held=new Set();let tickId=0,prev=0;
function step(x,z,u){
let a=current[3]*deg;
current[0]+=x*cos(a)+z*sin(a);current[1]+=x*sin(a)-z*cos(a);
current[5]=Math.max(.25,current[5]+u);mode=-1
}
function toFly(){
if(current[6])return;
let [x,z,l,a,e,y=1]=current,b=axes(a*deg,e*deg)[2],r=l*Math.max(.725,.78*hgt/W);
current=[x+b[0]*r,z+b[2]*r,1,a,e,y+b[1]*r,true];mode=-1
}

function run(){
if(tickId)return;
prev=performance.now();tickId=requestAnimationFrame(tick)}
function tick(t){
tickId=0;
let key=(a,b)=>+(held.has(a)||held.has(b)),x=key('d','arrowright')-key('a','arrowleft'),z=key('w','arrowup')-key('s','arrowdown');
if(!current[6]||!(x||z)){draw(false);return}
let dist=clamp((t-prev)/1000,0,.095)*(4+current[5]*.53)*(held.has('shift')?2.7:1);prev=t;
step(x*dist,z*dist,0);draw(true);tickId=requestAnimationFrame(tick)}
function clearMoves(){held.clear();}
window.addEventListener('blur',clearMoves);
root.addEventListener('keydown',e=>{
let k=e.key.toLowerCase();
if(document.querySelector('dialog[open]')||!current[6]||e.target.tagName==='SELECT'||e.ctrlKey||e.altKey||e.metaKey||!['w','a','s','d','shift','arrowleft','arrowright','arrowup','arrowdown'].includes(k))return;
e.preventDefault();
if(!held.has(k)){let d=Math.max(.22,current[5]*.016);step(d*(+['d','arrowright'].includes(k)-['a','arrowleft'].includes(k)),d*(+['w','arrowup'].includes(k)-['s','arrowdown'].includes(k)),0);draw(true)}
held.add(k);run()});
window.addEventListener('keyup',e=>held.delete(e.key.toLowerCase()));

function go(i){preset(i);cv.focus({preventScroll:true})}
for(let [id,panel] of [['help','guide'],['export','files']]){
let modal=Q('#'+panel);
Q('#'+id).onclick=()=>{clearMoves();modal.showModal();};
modal.querySelector('.close').onclick=()=>modal.close();modal.onclick=e=>{let b=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))modal.close()}}
for(let id of ['free','orbit','look'])Q('#'+id).onclick=()=>choose(id);
Q('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.fullscreenEnabled)await document.documentElement.requestFullscreen();else document.body.classList.toggle('immersive')}catch{document.body.classList.toggle('immersive')}};
// Labels follow the projected building or pitch, with extra detail nearby.
const spots=[
[3,'Hovedbanen',0,0,0],[9,'Orklandbadet',-377,14,-115],[18,'Orklahallen',-320,13,-29],
[26,'Flerbrukshuset',0,10,-117],[31,'Orkla Mardahl',-166,0,-108],[32,'Elkem Thamshavn',-176,0,-6],
[33,'Slitebanen',-96,0,-3],[34,'Bankløkka',-86,0,-118],[23,'Nedre Rømme',10,11,-148],
[35,'Dommerbua',-49,3.11,-88.55,205],[30,'Klubbhuset',-54,5,-59,230],
[36,'Garasjene',-18,9,-137,184],[37,'Betongtribunen',48,1.5,0,345],
[24,'Skibrua',-40.3,8,-144.6,215],[7,'Skateparken',-255,1,7,370],[38,'Ballbinger',-102,1,71,610],[39,'Tennisbane',-272,1,2,440],[40,'BMX-bane',-238,1,24,455],[13,'Folkehelsesenteret',-400,17,-109,150],
[22,'Klatrehallen',-330,17,-70,140],[8,'Aktivitetsparken',-277,0,-126,330]];
let showNames=true;
const nodes=spots.map(([i,name])=>{let b=document.createElement('button');b.className='pin';b.textContent=name;b.dataset.place=i;b.onclick=e=>{if(!e.detail)go(i)};Q('#pins').append(b);return b});
Q('#markers').onclick=()=>{showNames=!showNames;labels()};
function labels(){
let [x,z,l,a,e,y]=current,r=axes(a*deg,e*deg),placed=[],small=W<760;
Q('#markers').setAttribute('aria-pressed',showNames);
Q('#pins').hidden=!showNames||y<10;
if(Q('#pins').hidden)return;
let order=[];
spots.forEach(([i,name,px,py,pz,max=1250],j)=>{
 let b=nodes[j],p=[px-x,py-y,pz-z],d=-dot(p,r[2]),scale=focal()/d;
 let u=W/2+scale*dot(p,r[0]),v=hgt/2+scale*dot(p,r[1]),k=13+name.length*(small?3.35:3.9);
 b.hidden=true;b.style.setProperty("--dy","0px");b.style.setProperty("--dx","0px");if(i===23&&u>W-k-4&&u<W){b.style.setProperty("--dx",(u-W+k+4)+"px");u=W-k-4}
 if(d<6||d>max||u<k||u>W-k||v<45||v>hgt-(small?78:74)||(mode===28&&u<(small?212:330)&&v<132)||(u>W-k-72&&v<286))return;
 
 order.push({b,u,v,k,score:(max<360?-10:0)+j*.75+H(u/W-.5,v/hgt-.5)*3});
});
order.sort((a,b)=>a.score-b.score);
for(let {b,u,v,k} of order){
 let hit=()=>placed.some(([a,b,c])=>Math.abs(a-u)<k+c+4&&Math.abs(b-v)<33);
 if(hit()&&b.dataset.place==="23"){let dy=small?36:-34;v+=dy;b.style.setProperty("--dy",dy+"px")}
 if(hit())continue;
 b.style.left=u+'px';b.style.top=v+'px';b.hidden=false;placed.push([u,v,k]);
 if(placed.length>=(small?9:12))break
}}

new ResizeObserver(size).observe(cv);size();
})();
