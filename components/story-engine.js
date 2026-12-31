// The home page particle story, ported from the approved mock-up (prototypes/a2-deep-water.html).
// One shape per chapter; returns a function that stops the animation and removes what it added.
export function startStory(c, sections, rail, colors, counts) {
const COL = colors;
var NOTE=["","A shape comes into focus out of murky water.","The answer is tied to a line in the source. No line, no answer.","A request is planned, sent to a tool, then answered.","A lens sweeps the text and picks out the author.","Every answer is weighed against the rules."];
var hover=-1;
sections.forEach(function (el) {
  el.querySelectorAll("article").forEach(function (x, j) {
    x.onpointerenter = x.onfocus = function () { hover = j };
    x.onpointerleave = x.onblur = function () { hover = -1 };
  });
});
var still=matchMedia("(prefers-reduced-motion: reduce)").matches;
var N=innerWidth<820?3200:6000,TAU=Math.PI*2;
function R(i,k){var x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)} // stable random
function ball(i,cx,cy,cz,r){var a=R(i,1)*TAU,b=Math.acos(2*R(i,2)-1),d=r*Math.cbrt(R(i,3));return [cx+d*Math.sin(b)*Math.cos(a),cy+d*Math.cos(b),cz+d*Math.sin(b)*Math.sin(a)]}
function mix(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
function seg(a,b,f,i){var p=mix(a,b,f);p[0]+=(R(i,11)-.5)*5;p[1]+=(R(i,12)-.5)*5;return p}
function lit(p,v,col,size){p[3]=v;if(col)p[4]=col;if(size)p[5]=size;return p}
var STEP=[[-190,60,0],[-65,-55,0],[65,55,0],[190,-55,0]];
function lens(t){return [Math.sin(t*.55)*95,Math.sin(t*.9)*60]}
function tilt_(t){return Math.sin(t*.6)*.09}
// Each shape: (particle, time) -> [x, y, z, brightness, colour?, size?]
var SHAPES=[
 function(i,t){var g=i%5,a=g/5*TAU,p=ball(i,Math.cos(a)*170,(g%2?60:-60),Math.sin(a)*170,i%9?58:16);p[3]=i%9?.6:1;p[4]=ACC[g+1];return p},
 // See: a fish coming out of murk
 function(i,t){var k=i%20,a=R(i,4)*TAU,p;
   if(k<9)p=[Math.cos(a)*130-20,Math.sin(a)*72*(1-.25*Math.max(0,-Math.cos(a))),(R(i,5)-.5)*24];          // outline
   else if(k<14){var f=R(i,5),e=i%3;p=e===0?seg([105,0,0],[190,-70,0],f,i):e===1?seg([105,0,0],[190,70,0],f,i):seg([190,-70,0],[190,70,0],f,i)} // tail
   else if(k<16)p=ball(i,-100,-18,8,11);                                                              // eye
   else {var r=Math.sqrt(R(i,6));p=[Math.cos(a)*122*r-20,Math.sin(a)*64*r,(R(i,7)-.5)*40]}           // body
   var c=still?1:Math.min(1,Math.max(0,(t-entered-.5)/1.8)),m=(1-c)*170;
   p=[p[0]+(R(i,8)-.5)*m,p[1]+(R(i,9)-.5)*m+Math.sin(t*1.5+p[0]*.02)*4,p[2]+(R(i,10)-.5)*m];
   return lit(p,(k<16?.9:.3)*(.45+.55*c),k>=14&&k<16?"#ffffff":null)},
 // Know: an open book, with one line tied to the answer
 function(i,t){var k=i%20,u,p;
   if(k<17){var side=i%2?1:-1,line=Math.floor(R(i,4)*8);u=R(i,5);
     if(k<5){var e=i%4,f=R(i,6);u=e<2?f:e-2;line=e===0?-.7:e===1?7.7:-.7+f*8.4}                        // page edges
     p=[side*(8+u*150),30+line*15-Math.sin(u*Math.PI)*24,(1-u)*30];
     var on=side===1&&Math.round(line)===2&&k>=5;return lit(p,on?1:.45,on?"#ffffff":null,on?1.6:1)}
   if(k<18){var f2=R(i,6);p=seg([83,38,15],[0,-105,0],f2,i);return lit(p,Math.abs(f2-(t*.5)%1)<.12?1:.3,"#ffffff")}
   return lit(ball(i,0,-112,0,22),1,null,1.3)},
 // Act: request -> plan -> tool (a turning gear) -> reply
 function(i,t){var k=i%10;
   if(k<4){var n=i%4;if(n===2){var a=R(i,4)*TAU,r=(Math.floor((a/TAU)*16)%2?46:36)*(k===3?.45:1),g=a+t*.7;return lit([STEP[2][0]+Math.cos(g)*r,STEP[2][1]+Math.sin(g)*r,(R(i,5)-.5)*14],.9)}
     var q=ball(i,STEP[n][0],STEP[n][1],STEP[n][2],28);return lit(q,.7)}
   var f=(k<6?(R(i,4)*.05+t*.28)%1:R(i,4))*3,s=Math.min(2,Math.floor(f));return lit(seg(STEP[s],STEP[s+1],f-s,i),k<6?1:.25,k<6?"#ffffff":null)},
 // Check: a magnifying glass over lines of code
 function(i,t){var L=lens(t),k=i%10;
   if(k<6){var row=i%11,x=-180+R(i,4)*(230+R(row,9)*130),y=(row-5)*30,d=Math.hypot(x-L[0],y-L[1]),bug=(i%23===0);
     return lit([x,y,0],d<62?1:(bug?.3:.28),bug&&d<62?"#ff4d4d":null,bug&&d<62?2.4:1)}
   if(k<9){var a=R(i,5)*TAU;return lit([L[0]+Math.cos(a)*66,L[1]+Math.sin(a)*66,18],1,"#ffffff",1.1)}
   var f=R(i,6);return lit(seg([L[0]+47,L[1]+47,18],[L[0]+115,L[1]+115,18],f,i),1,"#ffffff",1.4)},
 // Answer to rules: a pair of scales
 function(i,t){var k=i%20,z=tilt_(t),ends=[[-140*Math.cos(z),-90-140*Math.sin(z),0],[140*Math.cos(z),-90+140*Math.sin(z),0]],f=R(i,4),side=i%2,E=ends[side];
   if(k<3)return lit(seg([0,-105,0],[0,130,0],f,i),.8);
   if(k<4)return lit(seg([-70,132,0],[70,132,0],f,i),.8);
   if(k<8)return lit(seg(ends[0],ends[1],f,i),1,null,1.2);
   if(k<12)return lit(seg(E,[E[0]+(i%4<2?-55:55),E[1]+110,0],f,i),.5);
   if(k<18){var a=f*TAU,fill=k>=15,r=fill?Math.sqrt(R(i,5))*55:58;return lit([E[0]+Math.cos(a)*r,E[1]+112+(fill?Math.abs(Math.sin(a))*r*.35:Math.abs(Math.sin(a))*20),Math.sin(a)*r*.3],fill?.6:.95)}
   return lit(ball(i,0,-108,0,13),1,"#ffffff")}];
// Labels pinned to points in each shape: [text, (time) -> [x, y, z]]
function at(x,y){return function(){return [x,y,0]}}
var TAGS=[[],
 [["murky input, restored",at(0,118)]],
 [["answer",at(0,-148)],["evidence",at(178,62)]],
 [["request",at(-190,105)],["plan",at(-65,-102)],["use a tool",at(65,122)],["reply",at(190,-102)]],
 [["author found",function(t){var L=lens(t);return [L[0],L[1]-90,18]}]],
 [["the answer",function(t){var z=tilt_(t);return [-140,70-140*Math.sin(z),0]}],["the rules",function(t){var z=tilt_(t);return [140,70+140*Math.sin(z),0]}]]];
var tags=[0,1,2,3].map(function(){var d=document.createElement("div");d.className="tag";d.setAttribute("aria-hidden","true");document.body.appendChild(d);return d});
var cap=document.createElement("p");cap.className="cap";document.body.appendChild(cap);
var ACC=["#f2f3f4",COL.see,COL.know,COL.act,COL.check,COL.rules];
var ctx=c.getContext("2d"),raf=0,W,H,cur=[],scene=0,entered=0,mouse=[-999,-999],yaw=0;
const onMove=function(e){mouse=[e.clientX,e.clientY]};
function size(){var d=Math.min(devicePixelRatio,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;ctx.setTransform(d,0,0,d,0,0)}
size();addEventListener("resize",size);
addEventListener("pointermove",onMove);
for(var i=0;i<N;i++)cur.push(ball(i,0,0,0,400).concat(0));
function pick(){var best=0;var at_=0;sections.forEach(function(x,j){if(x.getBoundingClientRect().top<H*.55){best=+x.dataset.s;at_=j}});
  if(best!==scene){scene=best;hover=-1;entered=performance.now()*.001}
  rail.forEach(function(a,j){j===scene-1?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")});
  c.style.opacity=W<=820&&sections[at_].getBoundingClientRect().top<-90?.22:1;
  if(still){cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)}}
addEventListener("scroll",pick,{passive:true});
function draw(ms){
  var t=still?2:ms*.001,wide=W>820,base=scene===0?[null]:Array(counts[scene-1]).fill(1);
  yaw+=((mouse[0]<0?0:(mouse[0]/W-.5)*.7)-yaw)*.05;
  var a=scene?Math.sin(t*.25)*(still?0:.22)+yaw*.5:(still?.5:Math.sin(t*.12)*.5+.35)+yaw,co=Math.cos(a),si=Math.sin(a),tilt=scene?.08:.32,ct=Math.cos(tilt),st=Math.sin(tilt);
  var k=wide?Math.min(1.35,W/1150):W/520,ox=W*(wide?.73:.5),oy=H*(wide?.48:.25);
  ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation="lighter";
  for(var i=0;i<N;i++){
    var to=SHAPES[scene](i,t),p=cur[i],e=still?1:.045+R(i,9)*.05;
    for(var j=0;j<3;j++)p[j]+=(to[j]-p[j])*e;p[3]+=(to[3]-p[3])*.12;
    var x=p[0]*co-p[2]*si,z=p[0]*si+p[2]*co,y=p[1]*ct-z*st;z=p[1]*st+z*ct;
    var f=650/(650+z),sx=ox+x*k*f,sy=oy+y*k*f,dx=sx-mouse[0],dy=sy-mouse[1],d=Math.hypot(dx,dy);
    if(!still&&d<80&&d>0){sx+=dx/d*(80-d)*.45;sy+=dy/d*(80-d)*.45}
    var lit=hover>=0&&base[0]&&i%base.length===hover,dim=hover>=0&&!lit;
    if(i%(scene?5:3)>(scene?1:0))continue;
    ctx.globalAlpha=Math.max(0,Math.min(1,p[3]*f*(dim?.25:lit?1.7:1)));
    ctx.fillStyle=lit?"#fff":to[4]||ACC[scene];
    var r=(lit?2.4:1.6)*f*(to[5]||1)*Math.min(1,k);ctx.fillRect(sx-r,sy-r,r*2,r*2)}
  ctx.globalAlpha=1;ctx.globalCompositeOperation="source-over";
  tags.forEach(function(d,n){var g=TAGS[scene][n],top=scene?sections[scene].getBoundingClientRect().top:0;
    if(!g||Math.abs(top)>H*.35){d.hidden=true;return}
    var p=g[1](t),x=p[0]*co-p[2]*si,z=p[0]*si+p[2]*co,y=p[1]*ct-z*st,f=650/(650+p[1]*st+z*ct);d.hidden=false;d.textContent=g[0];
    d.style.left=Math.max(52,Math.min(W-52,ox+x*k*f))+"px";d.style.top=Math.max(62,oy+y*k*f)+"px"});
  cap.textContent=NOTE[scene];cap.style.left=ox+"px";cap.style.top=Math.min(H-110,oy+200*k)+"px";
  cap.hidden=!scene||Math.abs(sections[scene].getBoundingClientRect().top)>H*.35;
  if(!still)raf=requestAnimationFrame(draw)}
pick();raf=requestAnimationFrame(draw);
return function () {
  cancelAnimationFrame(raf);
  removeEventListener("resize", size); removeEventListener("pointermove", onMove); removeEventListener("scroll", pick);
  tags.forEach(function (d) { d.remove() }); cap.remove();
};
}
