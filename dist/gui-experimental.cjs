"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const l=require("solid-js/web"),Lt=require("@opencode/plugin/gui"),rt=require("solid-js"),Wt=require("effect"),Ce=require("@opencode/plugin/rpc"),ze=Lt.Plugin.define({i18n:{en:{"command.open":"Open 2D stargate","command.open.description":"Show or hide the floating 2D stargate window","panel.title":"2D stargate","toast.noSession":"Open a session to show the stargate","window.close":"Close","window.settings":"Settings","window.resize":"Resize"},ru:{"command.open":"Открыть 2D stargate","command.open.description":"Показать или скрыть плавающее окно 2D stargate","panel.title":"2D stargate","toast.noSession":"Откройте сессию, чтобы показать stargate","window.close":"Закрыть","window.settings":"Настройки","window.resize":"Изменить размер"}}}),A={panel:{minHeight:250,background:["#02060d","#000409","#000206"]},window:{minWidth:240,minHeight:160},film:{color:"#7fdcff",opacity:.36,spread:4.6,tear:.55,tearLife:1.2},beam:{color:"#ff6f24",coreColor:"#fff4dc",radius:.075,coreRadius:.032,length:6.5,chargeTime:1.4,descendTime:.14,pierceTime:.45,fadeTime:.35,impactKick:.09,falloff:.9,impactColor:"#ffb877",impactSize:.55,impactOpacity:.9,impactRadiusMin:.2,impactRadiusMax:8},launch:{color:"#7fdcff",coreColor:"#eafcff",radius:.06,coreRadius:.026,length:2.4,riseTime:.3,fadeTime:.12,falloff:1.2,radiusMin:.2,radiusMax:8},subagent:{scale:.45,max:4},motes:{size:.075,life:1.2,burst:56,speed:1.25,spread:.8,drag:1.8,rise:.55,wake:80},field:{wobble:.1,radius:1.9,speed:46,damping:4.5,memory:2.6},fog:{color:"#aac6da",opacity:.68,density:.46,life:4,gather:1.2,hold:.6,scale:1.1,layers:3,thickness:.34,thicken:1,relax:.5,damp:3,puffs:44},camera:{zoom:1,minZoom:.6,maxZoom:1.8,drift:.12,driftSpeed:.35}};function Me(t,e){const s=t,d=e;for(const n of Object.keys(d)){const u=d[n],y=s[n]??={};for(const k of Object.keys(u)){const C=u[k];y[k]=Array.isArray(C)?[...C]:C}}}function Pt(t){return{panel:{...t.panel,background:[...t.panel.background]},window:{...t.window},film:{...t.film},beam:{...t.beam},launch:{...t.launch},subagent:{...t.subagent},motes:{...t.motes},field:{...t.field},fog:{...t.fog},camera:{...t.camera}}}const q=(t,e,s,d)=>{const n=typeof t=="number"?t:Number(t);return Number.isFinite(n)?Math.min(s,Math.max(e,n)):d},Ht=(t,e,s,d)=>Math.round(q(t,e,s,d)),At=(t,e)=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t.trim())?t.trim().toLowerCase():e,Re=(t,e)=>{const s=(Array.isArray(t)?t:[]).map(d=>At(d,e[0])).slice(0,8);return s.length?s:[...e]},vt=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:{};function xe(t){const e=vt(t),s=vt(e.panel),d=vt(e.window),n=vt(e.film),u=vt(e.beam),y=vt(e.launch),k=vt(e.subagent),C=vt(e.motes),x=vt(e.field),g=vt(e.fog),$=vt(e.camera),z=Re(s.background,A.panel.background);for(;z.length<3;)z.push(z[z.length-1]);const R=q($.minZoom,.2,4,A.camera.minZoom),v=Math.max(R,q($.maxZoom,.3,6,A.camera.maxZoom)),Y=q($.zoom,R,v,A.camera.zoom),P=q(u.radius,.01,1,A.beam.radius),I=Math.min(P,q(u.coreRadius,.004,1,A.beam.coreRadius)),j=q(u.impactRadiusMin,0,8,A.beam.impactRadiusMin),W=Math.max(j,q(u.impactRadiusMax,0,8,A.beam.impactRadiusMax)),H=q(y.radius,.01,1,A.launch.radius),Z=Math.min(H,q(y.coreRadius,.004,1,A.launch.coreRadius)),_=q(y.radiusMin,0,8,A.launch.radiusMin),F=Math.max(_,q(y.radiusMax,0,8,A.launch.radiusMax));return{panel:{minHeight:q(s.minHeight,200,900,A.panel.minHeight),background:z},window:{minWidth:q(d.minWidth,160,2e3,A.window.minWidth),minHeight:q(d.minHeight,100,1400,A.window.minHeight)},film:{color:At(n.color,A.film.color),opacity:q(n.opacity,0,1,A.film.opacity),spread:q(n.spread,.5,10,A.film.spread),tear:q(n.tear,.05,3,A.film.tear),tearLife:q(n.tearLife,.2,6,A.film.tearLife)},beam:{color:At(u.color,A.beam.color),coreColor:At(u.coreColor,A.beam.coreColor),radius:P,coreRadius:I,length:q(u.length,.5,12,A.beam.length),chargeTime:q(u.chargeTime,.1,8,A.beam.chargeTime),descendTime:q(u.descendTime,.05,5,A.beam.descendTime),pierceTime:q(u.pierceTime,.05,5,A.beam.pierceTime),fadeTime:q(u.fadeTime,.05,5,A.beam.fadeTime),impactKick:q(u.impactKick,0,.4,A.beam.impactKick),falloff:q(u.falloff,.1,6,A.beam.falloff),impactColor:At(u.impactColor,A.beam.impactColor),impactSize:q(u.impactSize,.05,3,A.beam.impactSize),impactOpacity:q(u.impactOpacity,0,1,A.beam.impactOpacity),impactRadiusMin:j,impactRadiusMax:W},launch:{color:At(y.color,A.launch.color),coreColor:At(y.coreColor,A.launch.coreColor),radius:H,coreRadius:Z,length:q(y.length,.5,12,A.launch.length),riseTime:q(y.riseTime,.05,5,A.launch.riseTime),fadeTime:q(y.fadeTime,.05,5,A.launch.fadeTime),falloff:q(y.falloff,.1,6,A.launch.falloff),radiusMin:_,radiusMax:F},subagent:{scale:q(k.scale,.1,1,A.subagent.scale),max:Ht(k.max,1,12,A.subagent.max)},motes:{size:q(C.size,.005,.4,A.motes.size),life:q(C.life,.15,5,A.motes.life),burst:Ht(C.burst,0,400,A.motes.burst),speed:q(C.speed,0,8,A.motes.speed),spread:q(C.spread,0,3,A.motes.spread),drag:q(C.drag,0,12,A.motes.drag),rise:q(C.rise,-3,6,A.motes.rise),wake:q(C.wake,0,400,A.motes.wake)},field:{wobble:q(x.wobble,0,.3,A.field.wobble),radius:q(x.radius,.2,6,A.field.radius),speed:q(x.speed,1,200,A.field.speed),damping:q(x.damping,.1,30,A.field.damping),memory:q(x.memory,.1,10,A.field.memory)},fog:{color:At(g.color,A.fog.color),opacity:q(g.opacity,0,1,A.fog.opacity),density:q(g.density,0,2,A.fog.density),life:q(g.life,.3,8,A.fog.life),gather:q(g.gather,0,2,A.fog.gather),hold:q(g.hold,0,1,A.fog.hold),scale:q(g.scale,.2,8,A.fog.scale),layers:Ht(g.layers,1,4,A.fog.layers),thickness:q(g.thickness,0,1.5,A.fog.thickness),thicken:q(g.thicken,0,3,A.fog.thicken),relax:q(g.relax,.05,3,A.fog.relax),damp:q(g.damp,.5,12,A.fog.damp),puffs:Ht(g.puffs,0,80,A.fog.puffs)},camera:{zoom:Y,minZoom:R,maxZoom:v,drift:q($.drift,0,1.5,A.camera.drift),driftSpeed:q($.driftSpeed,0,4,A.camera.driftSpeed)}}}const Gt=Wt.Schema.toStandardSchemaV1,ne=Ce.Rpc.define({id:"2d-stargate",methods:{config:{input:Gt(Wt.Schema.Struct({})),output:Gt(Wt.Schema.String)},save:{input:Gt(Wt.Schema.Struct({config:Wt.Schema.String})),output:Gt(Wt.Schema.Boolean)}},events:{}}),ue=(t,e,s)=>Math.min(s,Math.max(e,t)),Te=10,Ae=.98,te=Math.PI/4,Vt=.5,$e=Math.sqrt(1-Vt*Vt);class Ie{driftEnabled=!0;options;shake=0;insetX=0;goalInsetX=0;scale=1;goalScale=1;constructor(e){this.options=e}update(e){const s=1-Math.exp(-e*8);this.insetX+=(this.goalInsetX-this.insetX)*s,this.scale+=(this.goalScale-this.scale)*s,this.shake*=Math.exp(-e*16),this.shake<5e-4&&(this.shake=0)}kick(e){this.shake=Math.max(this.shake,e)}focus(e,s){this.goalInsetX=e,this.goalScale=ue(s,.3,2)}viewport(e,s,d){const n=s/Math.max(.02,Vt),y=Math.min(e,n)*Ae/Te*ue(this.options.zoom,this.options.minZoom,this.options.maxZoom)*this.scale,k=this.driftEnabled?this.options.drift:0,C=Math.sin(d*this.options.driftSpeed)*k*y,x=Math.cos(d*this.options.driftSpeed*.83+.7)*k*y*.7,g=this.shake*y,$=(Math.random()-.5)*g,z=(Math.random()-.5)*g;return{width:e,height:s,cx:e/2+this.insetX+C+$,cy:s/2+x+z,unit:y,yaw:te,cosYaw:Math.cos(te),sinYaw:Math.sin(te),squash:Vt,lift:$e,time:d}}}const Ct=(t,e,s)=>t<e?e:t>s?s:t,it=t=>Ct(t,0,1),Bt=(t,e,s)=>{const d=it((s-t)/(e-t));return d*d*(3-2*d)},Xt=(t,e,s)=>{let d=Math.imul(t|0,374761393)+Math.imul(e|0,668265263)+Math.imul(s|0,1447);return d=Math.imul(d^d>>>13,1274126177),d^=d>>>16,(d>>>0)/4294967296},me=t=>t*t*(3-2*t);function we(t,e,s=0){const d=Math.floor(t),n=Math.floor(e),u=me(t-d),y=me(e-n),k=Xt(d,n,s),C=Xt(d+1,n,s),x=Xt(d,n+1,s),g=Xt(d+1,n+1,s),$=k+(C-k)*u,z=x+(g-x)*u;return $+(z-$)*y}function _t(t,e,s=4,d=0){let n=0,u=.5,y=1,k=0;for(let C=0;C<s;C+=1)n+=u*we(t*y,e*y,d+C*97),k+=u,y*=2.03,u*=.5;return k>0?n/k:0}function qt(t,e,s){return{x:t.cx+(e*t.cosYaw-s*t.sinYaw)*t.unit,y:t.cy+(e*t.sinYaw+s*t.cosYaw)*t.squash*t.unit}}function Oe(t,e){return-e*t.lift*t.unit}const $t=Math.PI*2,Ft={r:255,g:255,b:255},Yt=t=>{const e=/^#?([0-9a-f]{6})$/i.exec(t.trim());if(!e)return Ft;const s=parseInt(e[1],16);return{r:s>>16&255,g:s>>8&255,b:s&255}},at=(t,e)=>`rgba(${t.r},${t.g},${t.b},${it(e)})`,Dt=(t,e,s)=>({r:Math.round(t.r+(e.r-t.r)*s),g:Math.round(t.g+(e.g-t.g)*s),b:Math.round(t.b+(e.b-t.b)*s)}),ee=(t,e,s,d,n,u,y)=>{t.beginPath();for(let C=0;C<30;C+=1){const x=C/30*$t,$=1+(_t(Math.cos(x)*2.3+u*4.7,Math.sin(x)*2.3+y*4.7,3,19)-.5)*.46,z=e+Math.cos(x)*d*$,R=s+Math.sin(x)*n*$;C===0?t.moveTo(z,R):t.lineTo(z,R)}t.closePath()};function Ee(t){const e=t.film,s=t.field,d=t.beam,n=Math.max(1,t.subagent.max+3),u=Array.from({length:n},()=>({x:0,z:0,amount:0,memory:0,used:0})),y=Array.from({length:n},()=>({x:0,z:0,age:0,scale:1,used:0,active:!1,open:0,heal:0,radius:0}));let k=0,C=0,x=null,g=null,$=0,z=0;const R=a=>{x||(x=document.createElement("canvas"),g=x.getContext("2d"));const r=Math.max(1,Math.round(a.width)),f=Math.max(1,Math.round(a.height));return(r!==$||f!==z)&&(x.width=r,x.height=f,$=r,z=f),g},v=(a,r,f)=>{a.save(),a.translate(r.cx,r.cy),a.scale(r.unit,r.unit*Math.max(.02,r.squash)),a.rotate(r.yaw),f(a),a.restore()},Y=(a,r)=>{const f=Yt(e.color),b=it(e.opacity),S=Math.max(.05,e.spread*r.unit);a.save(),a.translate(r.cx,r.cy),a.scale(1,Math.max(.02,r.squash));const O=a.createRadialGradient(0,0,0,0,0,S);O.addColorStop(0,at(f,.13*b)),O.addColorStop(.42,at(f,.085*b)),O.addColorStop(.74,at(f,.045*b)),O.addColorStop(1,at(f,0)),a.fillStyle=O,a.fillRect(-S,-S,S*2,S*2),a.restore()},P=(a,r)=>{const f=Math.max(.05,e.spread*r.unit);a.save(),a.globalCompositeOperation="destination-in",a.translate(r.cx,r.cy),a.scale(1,Math.max(.02,r.squash));const b=a.createRadialGradient(0,0,0,0,0,f);b.addColorStop(0,"rgba(255,255,255,1)"),b.addColorStop(.55,"rgba(255,255,255,0.96)"),b.addColorStop(.86,"rgba(255,255,255,0.42)"),b.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=b,a.fillRect(-r.width*2,-r.height*2,r.width*4,r.height*4),a.restore()},I=(a,r)=>{const f=Math.max(.05,e.spread*r.unit);if(f<4)return;a.save(),a.translate(r.cx,r.cy),a.scale(1,Math.max(.02,r.squash));const b=a.createRadialGradient(0,0,0,0,0,f);b.addColorStop(0,"rgba(2, 8, 16, 0.9)"),b.addColorStop(.72,"rgba(2, 8, 16, 0.78)"),b.addColorStop(.94,"rgba(2, 8, 16, 0.42)"),b.addColorStop(1,"rgba(2, 8, 16, 0)"),a.fillStyle=b,a.beginPath(),a.arc(0,0,f,0,$t),a.fill(),a.restore()},j=(a,r)=>{const f=Yt(e.color),b=it(e.opacity),S=Math.max(.05,e.spread*r.unit);if(S<4)return;const O=S*Math.max(.02,r.squash),o=Math.max(4,S*.12),i=r.cx,h=r.cy;a.save(),a.beginPath(),a.ellipse(i,h,S,O,0,0,Math.PI,!1),a.lineTo(i-S,h+o),a.ellipse(i,h+o,S,O,0,Math.PI,0,!0),a.closePath();const p=a.createLinearGradient(0,h,0,h+o+O);p.addColorStop(0,at(f,.22*b)),p.addColorStop(.45,"rgba(2,12,22,0.86)"),p.addColorStop(1,"rgba(0,4,8,0.95)"),a.fillStyle=p,a.fill(),a.strokeStyle=at(Dt(f,Ft,.18),.24*b),a.lineWidth=Math.max(1,r.unit*.01),a.beginPath(),a.ellipse(i,h+o,S,O,0,0,Math.PI,!1),a.stroke(),a.restore()},W=(a,r)=>{const f=Yt(e.color),b=it(e.opacity),S=Math.max(.05,e.spread*r.unit),O=Math.max(.02,r.squash);if(S<4)return;a.save(),a.globalCompositeOperation="lighter",a.save(),a.translate(r.cx,r.cy),a.scale(1,O);const o=a.createRadialGradient(0,0,S*.9,0,0,S*1.08);o.addColorStop(0,at(f,0)),o.addColorStop(.45,at(f,.16*b)),o.addColorStop(.72,at(Dt(f,Ft,.35),.28*b)),o.addColorStop(1,at(f,0)),a.fillStyle=o,a.beginPath(),a.arc(0,0,S*1.08,0,$t),a.fill(),a.restore(),a.strokeStyle=at(Dt(f,Ft,.3),.32*b),a.lineWidth=Math.max(1,r.unit*.015),a.beginPath(),a.ellipse(r.cx,r.cy,S*.975,S*.975*O,0,0,$t),a.stroke(),a.strokeStyle=at(f,.14*b),a.lineWidth=Math.max(1,r.unit*.006),a.beginPath(),a.ellipse(r.cx,r.cy,S*.92,S*.92*O,0,0,$t),a.stroke();const i=9;a.strokeStyle=at(Dt(f,Ft,.5),.3*b),a.lineWidth=Math.max(1,r.unit*.018);for(let h=0;h<i;h+=1){const p=h/i*$t-Math.PI/2,T=S*.94,G=S*1.015;a.beginPath(),a.moveTo(r.cx+Math.cos(p)*T,r.cy+Math.sin(p)*T*O),a.lineTo(r.cx+Math.cos(p)*G,r.cy+Math.sin(p)*G*O),a.stroke()}a.restore()},H=(a,r)=>{const f=it(e.opacity),b=Yt(d.impactColor),S=Dt(b,Ft,.55),O=Math.max(.2,s.radius),o=r.time;for(const i of u)i.memory<=.002||v(a,r,h=>{h.globalCompositeOperation="destination-out";const p=h.createRadialGradient(i.x,i.z,0,i.x,i.z,O*.92),T=it((.08+s.wobble*1.4)*i.memory);p.addColorStop(0,`rgba(0,0,0,${T})`),p.addColorStop(.55,`rgba(0,0,0,${T*.45})`),p.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=p,h.fillRect(i.x-O,i.z-O,O*2,O*2)});for(const i of u){if(i.amount<=.002)continue;const h=Math.min(1.6,i.amount);v(a,r,p=>{p.globalCompositeOperation="lighter";const T=.68+.32*Math.sin(o*s.speed+i.x*1.7+i.z*2.3),G=O*(.58+.1*T),D=p.createRadialGradient(i.x,i.z,0,i.x,i.z,G);D.addColorStop(0,at(b,.5*h*f*T)),D.addColorStop(.34,at(b,.22*h*f*T)),D.addColorStop(1,at(b,0)),p.fillStyle=D,p.fillRect(i.x-G,i.z-G,G*2,G*2),p.lineCap="round";for(let X=0;X<2;X+=1){const J=((o*s.speed*.018+X*.52+i.x*.11+i.z*.17)%1+1)%1,nt=O*(.12+J*.88),gt=(1-J)*(1-J);p.globalAlpha=it(gt*h*.6),p.strokeStyle=at(S,.9),p.lineWidth=.012+.012*(1-J),p.beginPath(),p.arc(i.x,i.z,nt,0,$t),p.stroke()}})}for(const i of u){if(i.memory<=.002)continue;const h=it(i.memory);v(a,r,p=>{p.globalCompositeOperation="lighter";const T=O*1.12,G=p.createRadialGradient(i.x,i.z,0,i.x,i.z,T);G.addColorStop(0,at(b,.09*h*f)),G.addColorStop(1,at(b,0)),p.fillStyle=G,p.fillRect(i.x-T,i.z-T,T*2,T*2),p.lineCap="round";for(let D=0;D<3;D+=1){const X=we(i.x*3.1+D*7.3,i.z*3.1-D*5.1,41),J=o*.26*(D%2===0?1:-1)+D*1.9+X*$t,nt=O*(.3+D*.16);p.globalAlpha=it(.14*h),p.strokeStyle=at(S,1),p.lineWidth=.009+D*.004,p.beginPath(),p.arc(i.x,i.z,nt,J,J+1.35+X*.7),p.stroke()}})}},Z=(a,r)=>{const f=it(e.opacity),b=Dt(Yt(d.impactColor),Ft,.62);for(const S of y){if(!S.active||S.radius<=.001)continue;const O=qt(r,S.x,S.z),o=Math.max(.5,S.radius*r.unit),i=Math.max(.5,o*Math.max(.02,r.squash)),h=it(S.open*S.heal);a.save(),a.globalCompositeOperation="destination-out",a.fillStyle="#000000",ee(a,O.x,O.y,o,i,S.x,S.z),a.fill(),a.globalCompositeOperation="lighter",ee(a,O.x,O.y,o*1.16+1,i*1.16+1,S.x,S.z),a.strokeStyle=at(b,.16*h*f),a.lineWidth=Math.max(2,(o+i)*.16),a.stroke(),ee(a,O.x,O.y,o*1.04+.5,i*1.04+.5,S.x,S.z),a.strokeStyle=at(b,.62*h*f),a.lineWidth=Math.max(1,(o+i)*.045),a.stroke(),a.restore()}};return{stress:(a,r,f)=>{if(a<=5e-4)return;let b=u[0],S=1/0;for(const O of u){const o=Math.hypot(O.x-r,O.z-f);o<S&&(S=o,b=O)}S>.6&&(b=u.reduce((O,o)=>o.used<O.used?o:O,u[0]),b.amount=0,b.memory=0),b.x=r,b.z=f,b.used=++k,b.amount=Math.max(b.amount,a),a>=.6&&(b.memory=1)},tear:(a,r,f=1)=>{let b,S=1/0;for(const O of y){if(!O.active)continue;const o=Math.hypot(O.x-a,O.z-r);o<S&&(S=o,b=O)}(!b||S>.6)&&(b=y.find(O=>!O.active)),b||(b=y.reduce((O,o)=>o.used<O.used?o:O,y[0])),b.x=a,b.z=r,b.age=0,b.scale=f,b.used=++C,b.active=!0,b.open=0,b.heal=1,b.radius=0},apply(){},update(a){if(!(a<=0)){for(const r of u)r.amount<=5e-4?r.amount=0:r.amount*=Math.exp(-a*s.damping),r.memory*=Math.exp(-a/Math.max(.1,s.memory)),r.memory<.002&&(r.memory=0);for(const r of y)r.active&&(r.age+=a,r.open=Math.min(1,r.age/.1),r.heal=1-Bt(.35,e.tearLife,r.age),r.radius=e.tear*r.scale*r.open*r.heal,r.age>=e.tearLife&&(r.active=!1,r.open=0,r.heal=0,r.radius=0))}},draw(a,r){if(r.width<1||r.height<1)return;const f=R(r);f&&(f.clearRect(0,0,f.canvas.width,f.canvas.height),Y(f,r),P(f,r),W(f,r),H(f,r),Z(f,r),j(a,r),I(a,r),a.save(),a.globalCompositeOperation="lighter",a.globalAlpha=1,a.drawImage(x,0,0,r.width,r.height),a.restore())},dispose(){x&&(x.width=0,x.height=0),x=null,g=null,$=0,z=0,u.length=0,y.length=0}}}const Pe=6,St=10,fe=.12,N=128,Mt=St/N,Zt=.5,Fe=1.6,Kt=.34,_e=.14,Le=.55,Jt=Math.PI*2,se={r:255,g:255,b:255},oe=t=>{const e=/^#?([0-9a-f]{6})$/i.exec(t.trim());if(!e)return se;const s=parseInt(e[1],16);return{r:s>>16&255,g:s>>8&255,b:s&255}},pe=(t,e,s)=>({r:Math.round(t.r+(e.r-t.r)*s),g:Math.round(t.g+(e.g-t.g)*s),b:Math.round(t.b+(e.b-t.b)*s)}),De=t=>`rgb(${t.r},${t.g},${t.b})`,We=(t,e,s,d,n,u,y)=>{t.beginPath();for(let C=0;C<30;C+=1){const x=C/30*Jt,$=1+(_t(Math.cos(x)*2.3+u*4.7,Math.sin(x)*2.3+y*4.7,3,19)-.5)*.46,z=e+Math.cos(x)*d*$,R=s+Math.sin(x)*n*$;C===0?t.moveTo(z,R):t.lineTo(z,R)}t.closePath()},ae=()=>{let t=new Float32Array(N*N);for(let n=0;n<t.length;n+=1)t[n]=Math.random()*2-1;let e=new Float32Array(N*N);for(let n=0;n<3;n+=1){for(let y=0;y<N;y+=1)for(let k=0;k<N;k+=1){let C=0,x=0;for(let g=-2;g<=2;g+=1){const $=Math.min(N-1,Math.max(0,y+g));for(let z=-2;z<=2;z+=1){const R=Math.min(N-1,Math.max(0,k+z));C+=t[$*N+R],x+=1}}e[y*N+k]=C/x}const u=t;t=e,e=u}let s=0;for(const n of t)s=Math.max(s,Math.abs(n));const d=s>0?1/s:0;for(let n=0;n<t.length;n+=1)t[n]*=d;return t};function qe(t,e,s){const d=Array.from({length:Pe},()=>({x:0,z:0,suction:0,radius:0,strength:0,burst:0,blast:0,open:0,grip:0,heal:0,touched:!1,used:0,active:!1})),n=new Float32Array(N*N).fill(Zt),u=new Float32Array(N*N),y=new Float32Array(N*N),k=new Float32Array(N*N),C=ae(),x=ae(),g=ae(),$=(w,m)=>{let M=d[0],c=1/0;for(const E of d){const B=Math.hypot(E.x-w,E.z-m);B<c&&(c=B,M=E)}if(c<.45)return M;const L=d.find(E=>!E.active);return L||d.reduce((E,B)=>B.used<E.used?B:E,d[0])},z=(w,m)=>{let M=null,c=1/0;for(const L of d){const E=Math.hypot(L.x-w,L.z-m);E<c&&(c=E,M=L)}return c<.6?M:null},R=(w,m,M)=>{const c=Ct(m,0,N-1),L=Ct(M,0,N-1),E=Math.floor(c),B=Math.floor(L),K=E<N-1?E+1:E,V=B<N-1?B+1:B,U=c-E,Q=L-B,dt=w[B*N+E],et=w[B*N+K],lt=w[V*N+E],ft=w[V*N+K];return(dt+(et-dt)*U)*(1-Q)+(lt+(ft-lt)*U)*Q},v=w=>(w+St/2)/Mt-.5,Y=w=>(w+St/2)/Mt-.5,P=(w,m)=>{let M=1;for(const c of d){if(c.strength<=.001||c.radius<=.001)continue;const L=w-c.x,E=m-c.z,B=Math.hypot(L,E),K=Math.atan2(E,L),V=R(g,v(w),Y(m)),U=e.tear*c.radius*c.strength*c.open*(1+.12*Math.sin(K*5+T*.8)+.45*V),Q=it((B-U*.9)/Math.max(1e-4,U*.25)),dt=Q*Q*(3-2*Q),et=it(U/.18),lt=et*et*(3-2*et);M*=1-(1-dt)*lt}return M},I=(w,m)=>{const M=v(w.x+G),c=Y(w.z+D),L=2.1/Mt,E=.4+Ct(t.thicken,0,3)*.6,B=w.suction*t.gather*5*m*E,K=w.suction*t.gather*2.4*m*E,V=Math.max(0,Math.ceil(M-L)),U=Math.min(N-1,Math.floor(M+L)),Q=Math.max(0,Math.ceil(c-L)),dt=Math.min(N-1,Math.floor(c+L));for(let et=Q;et<=dt;et+=1){const lt=et-c;for(let ft=V;ft<=U;ft+=1){const It=ft-M,tt=Math.hypot(It,lt);if(tt>L||tt<1e-4)continue;const ot=et*N+ft,yt=C[ot],wt=x[ot],ct=tt*Mt,Ot=Math.max(.16,.6*(1+.55*yt)),st=Math.min(1,ct/Ot),ht=st*st*(3-2*st),ut=(1-tt/L)**2*ht,Rt=.65+.7*(.5+.5*yt),mt=.75+.6*(.5+.5*wt),Et=It/tt,kt=lt/tt;y[ot]+=(-kt*B*mt-Et*K*Rt)*ut,k[ot]+=(Et*B*mt-kt*K*Rt)*ut}}},j=(w,m)=>{const M=1-w.blast/Kt,c=w.burst*Math.pow(1-M,.7);if(c<=.002)return;const L=v(w.x),E=Y(w.z),B=Math.pow(Ct(w.strength,.16,1),.7),K=Math.max(.32,e.tear*.95)*B,V=K+Math.max(.2,e.tear*.9)*B,U=Math.max(.2,e.tear*.7)*B,Q=(V+U)/Mt,dt=V-U,et=V+U,lt=26*c*m,ft=Math.min(1,m/Kt*2.4),It=Math.max(0,Math.ceil(L-Q)),tt=Math.min(N-1,Math.floor(L+Q)),ot=Math.max(0,Math.ceil(E-Q)),yt=Math.min(N-1,Math.floor(E+Q));let wt=0;for(let st=ot;st<=yt;st+=1){const ht=st-E;for(let ut=It;ut<=tt;ut+=1){const Rt=ut-L,mt=Math.hypot(Rt,ht);if(mt>Q)continue;const Et=(1-mt/Q)**2,kt=st*N+ut;if(mt>1e-4&&(y[kt]+=Rt/mt*lt*Et,k[kt]+=ht/mt*lt*Et),mt*Mt<=K){const he=n[kt]*ft;n[kt]-=he,wt+=he}}}if(wt<=0)return;let ct=0;for(let st=ot;st<=yt;st+=1){const ht=st-E;for(let ut=It;ut<=tt;ut+=1){const Rt=ut-L,mt=Math.hypot(Rt,ht)*Mt;mt<dt||mt>et||(ct+=1-Math.abs(mt-V)/U)}}if(ct<=0)return;const Ot=wt/ct*2;for(let st=ot;st<=yt;st+=1){const ht=st-E;for(let ut=It;ut<=tt;ut+=1){const Rt=ut-L,mt=Math.hypot(Rt,ht)*Mt;if(mt<dt||mt>et)continue;const Et=1-Math.abs(mt-V)/U,kt=st*N+ut;n[kt]=Math.min(Fe,n[kt]+Ot*Et)}}},W=w=>{const m=Math.min(w,.05),M=Math.exp(-m*t.damp),c=Math.exp(-m*t.relax),L=m/Mt;for(let E=0;E<N;E+=1)for(let B=0;B<N;B+=1){const K=E*N+B,V=B-y[K]*L,U=E-k[K]*L,Q=R(n,V,U);u[K]=Zt+(Q-Zt)*c,y[K]*=M,k[K]*=M}n.set(u)},H=new Float32Array(N*N),Z=new Float32Array(N*N);let _=Number.NaN;for(let w=0;w<N;w+=1)for(let m=0;m<N;m+=1){const M=(m+.5)*Mt-St/2,c=(w+.5)*Mt-St/2;Z[w*N+m]=Bt(4.4,2.4,Math.hypot(M,c))}const F=()=>{const w=Ct(t.scale,.2,8);_=t.scale;for(let m=0;m<N;m+=1)for(let M=0;M<N;M+=1){const c=(M+.5)*Mt-St/2,L=(m+.5)*Mt-St/2,E=c*w,B=L*w,K=_t(E*.42+4.7,B*.42-2.3,3,5),V=_t(E+K*1.15+7.1,B+K*.9-3.8,4,17),U=_t(E*1.9-K*.7-5.2,B*1.9+1.9,3,31),Q=_t(E*4.1+2.6,B*4.1-6.4,2,43),dt=_t(E*.3-3.2,B*.3+8.5,3,59),et=V*.62+U*.26+Q*.12,lt=Bt(.24,.7,et)*Bt(.12,.62,dt+.24);H[m*N+M]=.28+.72*lt}};F();const a=document.createElement("canvas");a.width=N,a.height=N;const r=a.getContext("2d"),f=r?.createImageData(N,N)??new ImageData(N,N);let b=!0,S=null,O=null,o=0,i=0;const h=w=>{S||(S=document.createElement("canvas"),O=S.getContext("2d"));const m=Math.max(1,Math.round(w.width)),M=Math.max(1,Math.round(w.height));return(m!==o||M!==i)&&(S.width=m,S.height=M,o=m,i=M),O},p=()=>{const w=oe(t.color),m=Math.max(0,t.density)*it(t.opacity)*Le,M=f.data;for(let c=0;c<N*N;c+=1){const L=it(m*n[c]*H[c]*Z[c]),E=c*4;M[E]=w.r,M[E+1]=w.g,M[E+2]=w.b,M[E+3]=Math.round(L*255)}b=!0};let T=0,G=0,D=0,X=0;const J=[],nt=()=>{const w=Ct(Math.round(t.puffs),0,80);J.length=0;for(let m=0;m<w;m+=1){const M=Math.random()*Jt,c=Math.sqrt(Math.random())*3;J.push({x:Math.cos(M)*c,z:Math.sin(M)*c,baseY:.04+Math.random()*.3,size:1.2+Math.random()*1.7,opacity:.08+Math.random()*.13,phase:Math.random()*Jt,angle:Math.random()*Jt,alpha:0})}};nt();let gt=pe(oe(t.color),se,.42);const zt=w=>{const m=Math.min(w,.05);for(const M of J){const c=v(M.x),L=Y(M.z),E=R(n,c,L),B=R(y,c,L),K=R(k,c,L);M.x+=(B*.55+Math.cos(M.angle)*.05)*m,M.z+=(K*.55+Math.sin(M.angle)*.05)*m;const V=Math.hypot(M.x,M.z);V>3.15&&(M.x=M.x/V*3.15,M.z=M.z/V*3.15);const U=Ct(E/Zt,.3,2.1),Q=1-it((V-2.2)/.95),dt=.82+.18*Math.sin(T*.23+M.phase),et=Math.max(.2,e.spread),lt=1-Bt(et*.82,et*1.02,V);M.alpha=Ct(M.opacity*U*Q*dt*lt*P(M.x,M.z),0,.7)*it(t.opacity)}};zt(0),p();const bt=(w,m)=>{for(const M of d){if(M.strength<=.001||M.radius<=.001||M.open<=.001)continue;const c=e.tear*M.radius*M.strength*M.open;if(c<=.001)continue;const L=qt(m,M.x,M.z),E=Math.max(.5,c*m.unit),B=Math.max(.5,E*Math.max(.02,m.squash));w.save(),w.globalCompositeOperation="destination-out",w.fillStyle="#000000",We(w,L.x,L.y,E,B,M.x,M.z),w.fill(),w.restore()}},pt=(w,m)=>{if(J.length===0)return;const M=s.tint(s.cloud,De(gt));w.save(),w.globalCompositeOperation="source-over";for(const c of J){if(c.alpha<=.004)continue;const L=qt(m,c.x,c.z),E=c.size*m.unit,B=E*.58;if(E<1)continue;const K=Oe(m,c.baseY+Math.sin(T*.18+c.phase)*.07),V=L.x-E/2,U=L.y+K-B/2;V>m.width||V+E<0||U>m.height||U+B<0||(w.globalAlpha=c.alpha,w.drawImage(M,V,U,E,B))}w.restore()};return{apply(){gt=pe(oe(t.color),se,.42),t.scale!==_&&F(),Math.round(t.puffs)!==J.length&&(nt(),zt(0)),p()},gather(w,m,M){if(M<=.001)return;const c=$(w,m);c.x=w,c.z=m,c.used=++X,c.active=!0,c.suction=Math.max(c.suction,Math.min(1,M)),c.touched=!0},strike(w,m,M){if(M<=.001)return;const c=$(w,m),L=Math.min(1,M),E=c.strength<=.001&&c.blast<=0;c.x=w,c.z=m,c.used=++X,c.active=!0,c.suction=0,c.strength=E?L:Math.max(c.strength,L),c.burst=E?L:Math.max(c.burst,L),c.blast=Kt,c.open=0,c.radius=1,c.grip=fe},hold(w,m){const M=z(w,m);!M||M.strength<=.001||(M.x=w,M.z=m,M.used=++X,M.grip=fe,M.touched=!0)},release(w,m,M=1){const c=z(w,m);if(!c)return;const L=Math.min(1,Math.max(0,M));c.grip=0,c.heal=0,c.radius=1,c.strength=Math.max(c.strength,L),c.burst=Math.max(c.burst,L),c.blast=Kt,c.used=++X,c.active=!0},update(w){T+=w,G=Math.sin(T*.53)*.11+Math.sin(T*.19+1.3)*.06,D=Math.cos(T*.47+.7)*.11+Math.cos(T*.23+2.1)*.06;for(const m of d){if(m.suction>0&&(m.touched?m.touched=!1:(m.suction*=Math.exp(-w*3.5),m.suction<.002&&(m.suction=0)),m.suction>0&&I(m,Math.min(w,1/20))),m.blast>0){const M=Math.min(w,.05);j(m,M),m.blast=Math.max(0,m.blast-M)}m.strength>0&&(m.grip=Math.max(0,m.grip-w),m.open=Math.min(1,m.open+w/_e),m.grip>0?(m.heal=0,m.radius+=(t.hold-m.radius)*(1-Math.exp(-w*12))):(m.heal=Math.min(1,m.heal+w/t.life),m.radius=Math.pow(1-m.heal,1.25),m.heal>=1&&(m.radius=0,m.strength=0,m.active=!1)))}W(w),p(),zt(w)},draw(w,m){if(m.width<1||m.height<1||it(t.opacity)<=.001)return;const c=h(m);if(!c||!r)return;c.clearRect(0,0,c.canvas.width,c.canvas.height),b&&(r.putImageData(f,0,0),b=!1);const L=Ct(Math.round(t.layers),1,4);c.save(),c.globalCompositeOperation="source-over",c.translate(m.cx,m.cy),c.scale(m.unit,m.unit*Math.max(.02,m.squash)),c.rotate(m.yaw);for(let K=0;K<L;K+=1){const V=L===1?0:K/(L-1),U=(V-.5)*t.thickness*.9,Q=Math.sin(T*.07+K*1.7)*.04;c.globalAlpha=it(.55-V*.25),c.drawImage(a,-St/2,-St/2+U+Q,St,St)}c.restore(),bt(c,m);const E=Math.max(1,e.spread*m.unit);c.save(),c.globalCompositeOperation="destination-in",c.translate(m.cx,m.cy),c.scale(1,Math.max(.02,m.squash));const B=c.createRadialGradient(0,0,0,0,0,E);B.addColorStop(0,"rgba(255,255,255,1)"),B.addColorStop(.88,"rgba(255,255,255,1)"),B.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=B,c.fillRect(-c.canvas.width,-c.canvas.height,c.canvas.width*2,c.canvas.height*2),c.restore(),w.save(),w.globalCompositeOperation="source-over",w.globalAlpha=1,w.drawImage(S,0,0,m.width,m.height),w.restore(),pt(w,m)},dispose(){S&&(S.width=0,S.height=0),S=null,O=null,o=0,i=0,a.width=0,a.height=0,J.length=0,d.length=0,n.fill(0),u.fill(0),y.fill(0),k.fill(0)}}}function ge(t,e,s,d){const n=Math.max(1,Math.floor(d)),u=new Float32Array(n*3),y=new Float32Array(n*3),k=new Float32Array(n),C=new Float32Array(n);for(let v=0;v<n;v+=1)k[v]=1,C[v]=1;let x=e,g=0;return{emit:(v,Y,P,I,j,W)=>{for(let H=0;H<I;H+=1){const Z=g;g=(g+1)%n;const _=Z*3;u[_]=v+(Math.random()-.5)*s.size,u[_+1]=Y+(Math.random()-.5)*s.size,u[_+2]=P+(Math.random()-.5)*s.size;const F=Math.random()*Math.PI*2,a=(.25+Math.random()*.75)*W;y[_]=Math.cos(F)*a*j,y[_+1]=(.2+Math.random()*.8)*j,y[_+2]=Math.sin(F)*a*j,k[Z]=0,C[Z]=s.life*(.55+Math.random()*.9)}},apply(v){x=v},update:v=>{if(v<=0)return;const Y=Math.exp(-s.drag*v);for(let P=0;P<n;P+=1){if(k[P]>=C[P])continue;const I=P*3;if(k[P]+=v,k[P]>=C[P]){k[P]=C[P];continue}y[I]*=Y,y[I+1]=y[I+1]*Y+s.rise*v,y[I+2]*=Y,u[I]+=y[I]*v,u[I+1]+=y[I+1]*v,u[I+2]+=y[I+2]*v}},draw:(v,Y)=>{const P=t.tint(t.mote,x),I=Math.max(1,s.size*Y.unit*1.5),j=I/2,W=Y.lift*Y.unit;let H=!1;for(let Z=0;Z<n;Z+=1){if(k[Z]>=C[Z])continue;const _=Z*3,F=k[Z]/C[Z],a=(1-F)*(1-F);if(a<=.004)continue;const r=qt(Y,u[_],u[_+2]),f=r.x,b=r.y-u[_+1]*W;f<-j||f>Y.width+j||b<-j||b>Y.height+j||(H||(v.save(),v.globalCompositeOperation="lighter",H=!0),v.globalAlpha=a,v.drawImage(P,f-j,b-j,I,I))}H&&v.restore()},dispose(){u.fill(0),y.fill(0),k.fill(1),C.fill(1),g=0}}}const Ye=.3;function Be(t,e,s,d,n,u,y,k,C,x,g){let $=0,z=0,R="idle",v=0,Y=0,P=0,I=0,j=0,W=0,H=!1,Z=0,_=1,F=0,a=!1,r=0,f=n.impactSize*.5,b=0,S=0;const O=(p,T,G,D)=>{Z+=p*G;const X=Math.floor(Z);if(!(X<=0)){Z-=X;for(let J=0;J<X;J+=1){const nt=.5+Math.random()*.5;e.emit(b,T+n.length*nt,S,1,D,1.2)}}},o=(p,T)=>{I=p,F=T},i=()=>{R="idle",a=!1,F=0,r=0,_=1},h=()=>{R="pierce",v=0,W=0,j=I,Y=1,P=1,_=1,f=n.impactSize*2.6,r=n.impactOpacity,y?.(),k?.(1,b,S),C?.release(b,S),x?.(b,S),e.emit(b,.05,S,Math.max(8,Math.round(s.burst*u)),s.speed,s.spread)};return{apply(){},start(){$=-d.half*3.4,z=d.half*1.25,R="charge",v=0,Y=0,P=0,H=!1,Z=0,_=1,F=0,a=!1,r=0,f=n.impactSize*.5;const p=Math.max(.05,g?.()??n.impactRadiusMax),T=Math.min(n.impactRadiusMin,p),G=Math.max(T,Math.min(n.impactRadiusMax,p)),D=Math.random()*Math.PI*2,X=T+Math.sqrt(Math.random())*(G-T);b=Math.cos(D)*X,S=Math.sin(D)*X},pierce(){R==="idle"||R==="pierce"||R==="fade"||(R==="press"?h():H=!0)},update(p){if(R==="idle")return;if(v+=p,R==="charge"){const D=Math.min(1,v/n.chargeTime);C?.gather(b,S,Math.pow(D,.55)),D>=1&&(R="descend",v=0,a=!0,o(z,1));return}let T=0,G=1;if(R==="pierce"||R==="fade"){W+=p;const D=Math.min(1,W/(n.pierceTime+n.fadeTime));T=j+($-j)*(1-Math.pow(1-D,2.2))}if(R==="descend"){const D=Math.min(1,v/n.descendTime);T=z+(.02-z)*D*D,r=0,O(p,T,s.wake*u,s.speed*.16),D>=1&&(R="press",v=0,Y=1,k?.(.9,b,S),C?.strike(b,S,.9))}else if(R==="press"){T=.02,_=.9+.1*Math.sin(v*47),k?.(.9,b,S),C?.hold(b,S),Y=Math.max(0,Y-p*4),r=n.impactOpacity*(.65+.35*Math.sin(v*18)),f=n.impactSize*(1+.08*Math.sin(v*12)),Z+=p*s.wake*.3*u;const D=Math.floor(Z);if(D>0&&(Z-=D,e.emit(b,.05,S,D,s.speed*.3,1)),H&&v>Ye){h();return}}else if(R==="pierce"){const D=Math.min(1,v/n.pierceTime);Y=Math.max(0,1-D*1.4),P=Math.max(0,P-p*6),_=1,G=1-D*.2,O(p,T,s.wake*2.2*u,s.speed*.22),f=n.impactSize*(1+2.2*P),r=Math.min(1,n.impactOpacity*(1-D)*(.45+1.2*P)),D>=1&&(R="fade",v=0)}else{const D=Math.min(1,v/n.fadeTime);if(G=.8*Math.pow(1-D,1.5),r=0,D>=1){i();return}}o(T,G),R!=="press"&&R!=="pierce"&&(r=0)},draw(p,T){if(R==="idle"||R==="charge"||!a||F<=.002)return;const G=qt(T,b,S),D=T.lift*T.unit,X=Math.min(Math.max(n.length,d.half*3)*D,T.height*4);if(X<1)return;const J=G.y-I*D,nt=J-X,gt=Math.max(1,n.radius*T.unit*4.8),zt=Math.max(1,Math.min(n.coreRadius,n.radius)*T.unit*4.8),bt=t.tint(t.fire.shell,n.color),pt=t.tint(t.fire.core,n.coreColor),w=t.tint(t.glow,n.coreColor),m=r>.002?t.tint(t.glow,n.impactColor):null;p.save(),p.globalCompositeOperation="lighter",p.globalAlpha=.5*F*_,p.drawImage(bt,G.x-gt/2,nt,gt,X),p.globalAlpha=.95*F*_,p.drawImage(pt,G.x-zt/2,nt,zt,X);const M=Math.max(1,n.radius*14*T.unit*(1+Y*.5));if(p.globalAlpha=.95*F,p.drawImage(w,G.x-M/2,J-M/2,M,M),m){const c=Math.max(1,f*T.unit*2);p.globalAlpha=Math.min(1,r),p.drawImage(m,G.x-c,G.y-c,c*2,c*2)}p.restore()},dispose(){i(),H=!1,b=0,S=0}}}function Ne(t,e,s,d,n,u,y,k,C){let x=0,g=0,$="idle",z=0,R=0,v=0,Y=x,P=0,I=!1,j=0,W=!1;const H=(_,F)=>{Y=_,P=F},Z=(_,F)=>{j+=_*s.wake*.55*u;const a=Math.floor(j);if(!(a<=0)){j-=a;for(let r=0;r<a;r+=1){const f=.65+Math.random()*.35;e.emit(R,F-n.length*f,v,1,s.speed*.12,1.4)}}};return{apply(){},start(){x=-d.half*1.15,g=d.half*1.15,$="rise",z=0,j=0,W=!1,I=!0;const _=Math.max(.05,C?.()??n.radiusMax),F=Math.min(n.radiusMin,_),a=Math.max(F,Math.min(n.radiusMax,_)),r=Math.random()*Math.PI*2,f=F+Math.sqrt(Math.random())*(a-F);R=Math.cos(r)*f,v=Math.sin(r)*f,H(x,1)},update(_){if($==="idle")return;if(z+=_,$==="rise"){const r=Math.min(1,z/n.riseTime),f=x+(g-x)*r;H(f,1),Z(_,f),!W&&f>=0&&(W=!0,y?.(.18,R,v),k?.strike(R,v,.18)),r>=1&&($="fade",z=0);return}const F=Math.min(1,z/n.fadeTime),a=g+F*1.6;H(a,1-F),Z(_,a),F>=1&&($="idle",I=!1,P=0)},draw(_,F){if(!I||P<=.002)return;const a=qt(F,R,v),r=a.y-Y*F.lift*F.unit,f=Math.max(1,n.length*F.lift*F.unit),b=Math.max(1,n.radius*F.unit*4.4),S=Math.max(1,Math.min(n.coreRadius,n.radius)*F.unit*4.4),O=t.tint(t.launch.shell,n.color),o=t.tint(t.launch.core,n.coreColor),i=t.tint(t.glow,n.coreColor);_.save(),_.globalCompositeOperation="lighter",_.globalAlpha=.55*P,_.drawImage(O,a.x-b/2,r,b,f),_.globalAlpha=.95*P,_.drawImage(o,a.x-S/2,r,S,f);const h=Math.max(1,n.radius*14*F.unit);_.globalAlpha=.95*P,_.drawImage(i,a.x-h/2,r-h/2,h,h),_.restore()},dispose(){$="idle",I=!1,P=0,R=0,v=0,Y=x}}}const He=(t,e)=>({...t,radius:t.radius*e,coreRadius:t.coreRadius*e,length:t.length*e}),Ge=(t,e)=>({...t,radius:t.radius*e,coreRadius:t.coreRadius*e,length:t.length*e,impactSize:t.impactSize*e});function be(t,e,s,d,n=1,u,y,k,C){const x=n===1?d.launch:He(d.launch,n),g=n===1?d.beam:Ge(d.beam,n),$=()=>{const P=Math.max(d.field.radius,d.beam.impactSize,d.film.tear)+.1;return Math.max(.05,d.film.spread-P)},z=Ne(t,e.launch,d.motes,s,x,n,y,k,$),R=Be(t,e.fire,d.motes,s,g,n,u,y,k,C,$);let v=0,Y=!1;return{launch(){z.start(),v=x.riseTime,Y=!1},launchOnly(){Y=!1,v=0,z.start()},strikeOnly(){Y=!1,v=0,R.start()},pierce(){Y=!0,R.pierce()},apply(){n!==1&&(Object.assign(x,d.launch),x.radius*=n,x.coreRadius*=n,x.length*=n,Object.assign(g,d.beam),g.radius*=n,g.coreRadius*=n,g.length*=n,g.impactSize*=n)},update(P){z.update(P),v>0&&(v-=P,v<=0&&(v=0,R.start(),Y&&R.pierce())),R.update(P)},draw(P,I){z.draw(P,I),R.draw(P,I)},dispose(){z.dispose(),R.dispose()}}}function Qt(t,e,s){const d=document.createElement("canvas");d.width=t,d.height=e;const n=d.getContext("2d");return n&&s(n),d}function jt(t){const e=t.width??64,s=t.height??256,d=t.softness??1.8,n=t.falloff??1,u=t.tail??.22,y=t.taper??0,k=t.headAt==="top";return Qt(e,s,C=>{const x=C.createImageData(e,s);for(let g=0;g<s;g+=1){const $=1-g/(s-1),z=k?$:1-$,R=u+(1-u)*Math.pow(z,n),v=1-y+y*Math.pow(z,1.1);for(let Y=0;Y<e;Y+=1){const P=Math.pow(Math.max(0,1-Math.abs(Y/(e-1)*2-1)/v),d),I=(g*e+Y)*4;x.data[I]=255,x.data[I+1]=255,x.data[I+2]=255,x.data[I+3]=Math.round(it(P*R)*255)}}C.putImageData(x,0,0)})}function Xe(t=128){return Qt(t,t,e=>{const s=t/2,d=e.createRadialGradient(s,s,0,s,s,s);d.addColorStop(0,"rgba(255,255,255,1)"),d.addColorStop(.22,"rgba(214,246,255,0.8)"),d.addColorStop(.55,"rgba(140,220,255,0.22)"),d.addColorStop(1,"rgba(120,200,255,0)"),e.fillStyle=d,e.fillRect(0,0,t,t)})}function Ze(t=64){return Qt(t,t,e=>{const s=t/2,d=e.createRadialGradient(s,s,0,s,s,s);d.addColorStop(0,"rgba(255,255,255,1)"),d.addColorStop(.35,"rgba(255,255,255,0.7)"),d.addColorStop(.72,"rgba(255,255,255,0.16)"),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(0,0,t,t)})}function Ke(t=256){const e=t/2;let s=5370791;const d=()=>(s=(s*1664525+1013904223)%4294967296,s/4294967296);return Qt(t,t,n=>{n.clearRect(0,0,t,t);for(let y=0;y<9;y+=1){const k=d()*Math.PI*2,C=d()*t*.18,x=e+Math.cos(k)*C,g=e+Math.sin(k)*C,$=t*(.18+d()*.2),z=n.createRadialGradient(x,g,0,x,g,$);z.addColorStop(0,"rgba(255,255,255,0.34)"),z.addColorStop(.55,"rgba(255,255,255,0.14)"),z.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=z,n.fillRect(0,0,t,t)}n.globalCompositeOperation="destination-in";const u=n.createRadialGradient(e,e,0,e,e,e);u.addColorStop(0,"rgba(255,255,255,1)"),u.addColorStop(.55,"rgba(255,255,255,0.9)"),u.addColorStop(.82,"rgba(255,255,255,0.35)"),u.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=u,n.fillRect(0,0,t,t),n.globalCompositeOperation="source-over"})}function je(t){const e=Xe(128),s=Ze(),d=Ke(),n={shell:jt({headAt:"top",softness:1.8,falloff:t.launch.falloff,tail:.05,taper:.6}),core:jt({headAt:"top",softness:3.2,falloff:t.launch.falloff*.6,tail:.12,taper:.75})},u={shell:jt({headAt:"bottom",softness:1.9,falloff:t.beam.falloff,tail:.03,taper:.15}),core:jt({headAt:"bottom",softness:3.6,falloff:t.beam.falloff*.6,tail:.04,taper:.2})},y=new WeakMap,k=new Map;let C=0;const x=($,z)=>{let R=y.get($);R===void 0&&(R=C,C+=1,y.set($,R));const v=`${R}:${z}`,Y=k.get(v);if(Y)return Y;if(k.size>64){const j=k.keys().next().value;j!==void 0&&k.delete(j)}const P=document.createElement("canvas");P.width=$.width,P.height=$.height;const I=P.getContext("2d");return I&&(I.drawImage($,0,0),I.globalCompositeOperation="source-in",I.fillStyle=z,I.fillRect(0,0,P.width,P.height)),k.set(v,P),P},g=()=>{k.clear()};return{glow:e,mote:s,cloud:d,launch:n,fire:u,tint:x,clearTints:g,dispose(){g();for(const $ of[e,s,d,n.shell,n.core,u.shell,u.core])$.width=0,$.height=0}}}const Je=t=>Array.from({length:t},()=>({x:Math.random(),y:Math.random(),size:.4+Math.random()*1.5,brightness:.18+Math.random()*.7,phase:Math.random()*Math.PI*2}));function Ve(t,e){const s=je(t),d={half:9},n=Ee(t),u=qe(t.fog,t.film,s),y=o=>({gather:(i,h,p)=>u.gather(i,h,p*o),strike:(i,h,p)=>u.strike(i,h,p*o),hold:(i,h)=>u.hold(i,h),release:(i,h)=>u.release(i,h,o)}),k={launch:ge(s,t.launch.color,t.motes,320),fire:ge(s,t.beam.impactColor,t.motes,640)},C=()=>be(s,k,d,t,1,()=>e?.(t.beam.impactKick),(o,i,h)=>{i!==void 0&&h!==void 0&&n.stress(o,i,h)},y(1),(o,i)=>n.tear(o,i)),x=12,g=new Map,$=o=>{const i=g.get(o);i&&(i.dispose(),g.delete(o))},z=o=>{const i=g.get(o);if(i)return i;for(;g.size>=x;){const p=g.keys().next().value;if(p===void 0)break;$(p)}const h=C();return g.set(o,h),h},R=16,v=new Map;let Y=0;const P=()=>{if(v.size>=R){const h=v.keys().next().value;h!==void 0&&(v.get(h)?.dispose(),v.delete(h))}Y+=1;const o=`test-main:${Y}`,i=C();return v.set(o,i),i},I=new Map,j=t.subagent.max,W=(o=t.subagent.scale)=>be(s,k,d,t,o,()=>e?.(t.beam.impactKick*o),(i,h,p)=>{h!==void 0&&p!==void 0&&n.stress(i,h,p)},y(o),(i,h)=>n.tear(i,h,o)),H=o=>{const i=I.get(o);i&&(i.dispose(),I.delete(o))},Z=o=>{const i=I.get(o);if(i)return i;if(I.size>=j){const p=I.keys().next().value;p!==void 0&&H(p)}const h=W();return I.set(o,h),h},_=16,F=new Map,a=[];let r=0;const f=()=>{if(F.size>=_){const h=F.keys().next().value;h!==void 0&&(F.get(h)?.dispose(),F.delete(h))}r+=1;const o=`test:${r}`,i=W();return F.set(o,i),i},b=Je(150),S=(o,i)=>{const h=Math.max(i.width,i.height)*.75,p=o.createRadialGradient(i.cx,i.cy-i.height*.08,0,i.cx,i.cy-i.height*.08,h);p.addColorStop(0,"rgba(70, 150, 220, 0.10)"),p.addColorStop(.45,"rgba(40, 90, 150, 0.05)"),p.addColorStop(1,"rgba(0, 0, 0, 0)"),o.save(),o.globalCompositeOperation="lighter",o.fillStyle=p,o.fillRect(0,0,i.width,i.height);for(const T of b){const G=.75+.25*Math.sin(i.time*.8+T.phase),D=T.brightness*G,X=i.cx+(T.x-.5)*i.width*1.15,J=i.cy+(T.y-.5)*i.height*1.15;o.globalAlpha=D,o.fillStyle=T.brightness>.62?"#cfeeff":"#7fb8e8",o.beginPath(),o.arc(X,J,T.size,0,Math.PI*2),o.fill()}o.restore()},O=(o,i)=>{for(const h of g.values())h.draw(o,i);for(const h of v.values())h.draw(o,i);for(const h of I.values())h.draw(o,i);for(const h of F.values())h.draw(o,i)};return{sessionStarted(o){z(o).launch()},sessionEnded(o){g.get(o)?.pierce()},subagentStarted(o){Z(o).launch()},subagentEnded(o){I.get(o)?.pierce()},testFromBelow(){P().launchOnly()},testFromAbove(){const o=P();o.strikeOnly(),a.push({strike:o,in:t.beam.chargeTime+t.beam.descendTime+.9})},testSubagentBelow(){f().launchOnly()},testSubagentAbove(){const o=f();o.strikeOnly(),a.push({strike:o,in:t.beam.chargeTime+t.beam.descendTime+.9})},apply(o){Me(t,o),u.apply(),k.launch.apply(t.launch.color),k.fire.apply(t.beam.impactColor);for(const i of g.values())i.apply();for(const i of v.values())i.apply();for(const i of I.values())i.apply();for(const i of F.values())i.apply()},update(o,i){d.half=Math.max(6,i.height/(2*Math.max(.001,i.unit*i.lift))+1.5);for(const h of g.values())h.update(o);for(let h=a.length-1;h>=0;h-=1){const p=a[h];p.in-=o,!(p.in>0)&&(p.strike.pierce(),a.splice(h,1))}for(const h of v.values())h.update(o);for(const h of I.values())h.update(o);for(const h of F.values())h.update(o);k.launch.update(o),k.fire.update(o),u.update(o),n.update(o)},draw(o,i){S(o,i),n.draw(o,i),u.draw(o,i),O(o,i),k.launch.draw(o,i),k.fire.draw(o,i)},dispose(){for(const o of g.values())o.dispose();for(const o of v.values())o.dispose();for(const o of I.values())o.dispose();for(const o of F.values())o.dispose();g.clear(),v.clear(),I.clear(),F.clear(),a.length=0,k.launch.dispose(),k.fire.dispose(),u.dispose(),n.dispose(),s.dispose(),b.length=0}}}function Ue(t,e){const s=t.getContext("2d",{alpha:!0});if(!s)return null;const d=s;d.imageSmoothingEnabled=!0,d.imageSmoothingQuality="high";let n=Math.min(window.devicePixelRatio||1,2),u=1,y=1;const k=(g,$)=>{if(g<1||$<1)return;const z=Math.min(window.devicePixelRatio||1,2),R=Math.max(1,Math.round(g*z)),v=Math.max(1,Math.round($*z));if(n===z&&t.width===R&&t.height===v){u=g,y=$;return}u=g,y=$,n=z,t.width=R,t.height=v,d.imageSmoothingEnabled=!0,d.imageSmoothingQuality="high"};k(t.clientWidth||1,t.clientHeight||1);const C=new Ie(e.camera),x=Ve(e,g=>C.kick(g));return{controls:C,resize(g,$){k(g,$)},setFocus(g,$){C.focus(g,$)},sessionStarted(g){x.sessionStarted(g)},sessionEnded(g){x.sessionEnded(g)},subagentStarted(g){x.subagentStarted(g)},subagentEnded(g){x.subagentEnded(g)},testFromBelow(){x.testFromBelow()},testFromAbove(){x.testFromAbove()},testSubagentBelow(){x.testSubagentBelow()},testSubagentAbove(){x.testSubagentAbove()},apply(g){x.apply(g)},render(g,$){C.update($);const z=C.viewport(u,y,g);x.update($,z),d.setTransform(n,0,0,n,0,0),d.clearRect(0,0,u,y),x.draw(d,z)},dispose(){x.dispose(),t.width=0,t.height=0}}}var Qe=l.template("<label class=srow><span class=srow-name></span><span class=srow-value></span><input class=srow-range type=range>"),to=l.template('<label class="srow srow--color"><span class=srow-name></span><input class=scolor type=color>'),eo=l.template("<section class=csgm-sec><h3>"),oo=l.template('<div class=csgm-layer><div class=csgm-backdrop></div><div class=csgm role=dialog aria-modal=true aria-label="Настройки Stargate"><div class=csgm-head><span class=csgm-title>Настройки Stargate</span><div class="csg-tests csgm-tests"><button type=button class=csg-test title="Тест: луч снизу">↑</button><button type=button class=csg-test title="Тест: луч сверху">↓</button><button type=button class="csg-test csg-test--sub"title="Тест: сабагентный луч снизу · можно нажимать много раз">S↑</button><button type=button class="csg-test csg-test--sub"title="Тест: сабагентный луч сверху · можно нажимать много раз">S↓</button><button type=button title="Периодически выпускать случайные лучи">A</button></div><button type=button class=csgm-close title=Закрыть>×</button></div><div class=csgm-body><div class=csgm-col></div><div class=csgm-col></div></div><div class=csgm-foot><span class=csgm-note>Изменения сохраняются в 2d-stargate.config.json</span><button type=button class=csgm-btn>Сбросить</button><button type=button class="csgm-btn csgm-btn--primary">Готово'),ao=l.template("<div class=csg-fallback>Canvas 2D недоступен"),no=l.template(`<div class=csg><style>
.csg {
  position: relative;
  height: 100%;
  border: 0;
  border-radius: 0;
  overflow: hidden;
  background: var(--v2-background-bg-base, #02060d);
  user-select: none;
  -webkit-user-select: none;
}

.csg-canvas {
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
}

.csg-fallback {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 16px;
  text-align: center;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--v2-text-text-faint, #5e83ad);
}

.csg-tests {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.csg-test {
  min-width: 24px;
  height: 21px;
  display: grid;
  place-items: center;
  padding: 0 5px;
  border-radius: 6px;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.26));
  background: var(--v2-background-bg-layer-02, rgba(3, 12, 24, 0.55));
  color: var(--v2-text-text-muted, #9fc9ee);
  font: 12px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  cursor: pointer;
}

.csg-test--sub {
  font-size: 11px;
  letter-spacing: -0.02em;
  color: var(--v2-text-text-accent, #b9a6ee);
  border-color: var(--v2-border-border-strong, rgba(150, 130, 255, 0.32));
}

.csg-test--auto {
  min-width: 24px;
  font-size: 10px;
  letter-spacing: 0.02em;
}

.csg-test--on {
  border-color: var(--v2-border-border-strong, rgba(255, 176, 96, 0.62));
  background: var(--v2-background-bg-accent, #3b5cf6);
  color: var(--v2-text-text-inverse, #fafafa);
}

.csg-test--sub:hover {
  border-color: var(--v2-border-border-strong, rgba(180, 160, 255, 0.7));
  color: var(--v2-text-text-base, #efeaff);
}

.csg-test:hover {
  border-color: var(--v2-border-border-strong, rgba(150, 220, 255, 0.6));
  color: var(--v2-text-text-base, #eafaff);
}

.csg-test:active {
  transform: translateY(1px);
}

.csgm-layer {
  position: fixed;
  inset: 0;
  z-index: 55;
  display: grid;
  place-items: center;
  padding: 24px;
}

.csgm-backdrop {
  position: absolute;
  inset: 0;
  background: color-mix(in oklch, var(--v2-background-bg-base, #02060d) 18%, transparent);
}

.csgm {
  position: relative;
  display: flex;
  flex-direction: column;
  width: min(760px, calc(100vw - 48px));
  max-height: min(860px, calc(100vh - 40px));
  overflow: hidden;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.24));
  border-radius: 14px;
  background: var(--v2-background-bg-layer-01, rgba(4, 10, 18, 0.98));
  box-shadow: var(--v2-elevation-floating, 0 24px 80px rgba(0, 0, 0, 0.65));
  color: var(--v2-text-text-muted, #9fc9ee);
  font: 11px/1.35 ui-monospace, SFMono-Regular, Menlo, monospace;
}

.csgm-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.14));
}

.csgm-title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--v2-text-text-base, #eafaff);
}

.csgm-tests {
  margin-left: auto;
}

.csgm-close {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.26));
  border-radius: 7px;
  background: transparent;
  color: var(--v2-text-text-muted, #9fc9ee);
  font: 15px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  cursor: pointer;
}

.csgm-close:hover {
  border-color: var(--v2-border-border-strong, rgba(150, 220, 255, 0.6));
  color: var(--v2-text-text-base, #eafaff);
}

.csgm-body {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 30px;
  padding: 14px 16px 16px;
  overflow-y: auto;
  scrollbar-gutter: stable;
  overscroll-behavior: contain;
}

.csgm-body::-webkit-scrollbar {
  width: 10px;
}

.csgm-body::-webkit-scrollbar-track {
  background: transparent;
}

.csgm-body::-webkit-scrollbar-thumb {
  border: 3px solid transparent;
  border-radius: 999px;
  background: color-mix(in oklch, var(--v2-text-text-base, #888) 20%, transparent);
  background-clip: content-box;
}

.csgm-col {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.csgm-sec {
  break-inside: avoid;
  margin: 0 0 16px;
}

.csgm-sec h3 {
  margin: 0 0 6px;
  padding-bottom: 4px;
  border-bottom: 1px solid var(--v2-border-border-muted, rgba(120, 200, 255, 0.1));
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--v2-text-text-faint, #6f9cc4);
}

.csgm-foot {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-top: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.14));
}

.csgm-note {
  flex: 1;
  min-width: 0;
  font-size: 9px;
  color: var(--v2-text-text-faint, #46688a);
}

.csgm-btn {
  padding: 4px 10px;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.26));
  border-radius: 6px;
  background: transparent;
  color: var(--v2-text-text-muted, #9fc9ee);
  font: inherit;
  font-size: 10px;
  cursor: pointer;
}

.csgm-btn:hover {
  border-color: var(--v2-border-border-strong, rgba(150, 220, 255, 0.6));
  color: var(--v2-text-text-base, #eafaff);
}

.csgm-btn--primary {
  border-color: var(--v2-border-border-strong, rgba(150, 220, 255, 0.4));
  background: var(--v2-background-bg-layer-03, rgba(20, 40, 62, 0.75));
  color: var(--v2-text-text-base, #eafaff);
}

.srow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 1px 10px;
  padding: 3px 0;
}

.srow-name {
  min-width: 0;
  overflow: hidden;
  font-size: 10px;
  color: var(--v2-text-text-muted, #8db6da);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.srow-value {
  font-size: 10px;
  color: var(--v2-text-text-faint, #5e83ad);
  font-variant-numeric: tabular-nums;
}

.srow-range {
  grid-column: 1 / -1;
  width: 100%;
  height: 12px;
  margin: 1px 0 0;
  background: transparent;
  cursor: pointer;
  -webkit-appearance: none;
  appearance: none;
}

.srow-range::-webkit-slider-runnable-track {
  height: 3px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--v2-text-text-base, #888) 18%, transparent);
}

.srow-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 11px;
  height: 11px;
  margin-top: -4px;
  border: 0;
  border-radius: 50%;
  background: var(--v2-text-text-base, #eafaff);
  box-shadow: 0 0 0 2px color-mix(in oklch, var(--v2-background-bg-layer-01, #000) 70%, transparent);
}

.srow-range:hover::-webkit-slider-thumb {
  background: var(--v2-text-text-accent, #7fdcff);
}

.srow-range:focus-visible {
  border-radius: 999px;
  outline: 1px solid var(--v2-border-border-focus, #4d8dff);
  outline-offset: 2px;
}

.srow--color {
  grid-template-columns: minmax(0, 1fr) auto;
  padding: 4px 0;
}

.scolor {
  width: 44px;
  height: 22px;
  padding: 0;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.28));
  border-radius: 5px;
  background: transparent;
  cursor: pointer;
}

.scolor::-webkit-color-swatch-wrapper {
  padding: 2px;
}

.scolor::-webkit-color-swatch {
  border: none;
  border-radius: 3px;
}

@media (max-width: 900px) {
  .csgm-layer {
    padding: 12px;
  }

  .csgm {
    width: calc(100vw - 24px);
    max-height: calc(100vh - 24px);
  }

  .csgm-body {
    grid-template-columns: 1fr;
  }
}
</style><canvas class=csg-canvas>`);const so=t=>{const e=String(t),s=e.indexOf(".");return s<0?0:e.length-s-1};function ro(t){const e=()=>t.value().toFixed(so(t.step));return(()=>{var s=Qe(),d=s.firstChild,n=d.nextSibling,u=n.nextSibling;return l.insert(d,()=>t.label),l.insert(n,e),u.$$input=y=>t.onChange(Number(y.currentTarget.value)),l.effect(y=>{var k=t.hint,C=t.min,x=t.max,g=t.step;return k!==y.e&&l.setAttribute(s,"title",y.e=k),C!==y.t&&l.setAttribute(u,"min",y.t=C),x!==y.a&&l.setAttribute(u,"max",y.a=x),g!==y.o&&l.setAttribute(u,"step",y.o=g),y},{e:void 0,t:void 0,a:void 0,o:void 0}),l.effect(()=>u.value=t.value()),s})()}function io(t){return(()=>{var e=to(),s=e.firstChild,d=s.nextSibling;return l.insert(s,()=>t.label),d.$$input=n=>t.onChange(n.currentTarget.value),l.effect(()=>d.value=t.value()),e})()}function Tt(t){return(()=>{var e=eo(),s=e.firstChild;return l.insert(s,()=>t.title),l.insert(e,()=>t.children,null),e})()}function lo(t){const e=Lt.usePlugin(),[s,d]=rt.createSignal(!1),n=()=>t.settingsOpen?.()??!1,[u,y]=rt.createSignal(Pt(A));let k,C,x=null;const[g,$]=rt.createSignal(!1);let z;const R=()=>{const h=Math.random();h<.34?x?.testFromBelow():h<.68?x?.testFromAbove():h<.84?x?.testSubagentBelow():x?.testSubagentAbove()},v=()=>{z=setTimeout(()=>{z=void 0,g()&&(R(),v())},1100+Math.random()*1500)},Y=()=>{z!==void 0&&(clearTimeout(z),z=void 0)},P=()=>{const h=!g();$(h),Y(),h&&(R(),v())};rt.onCleanup(Y);let I=Pt(A),j=Pt(A),W,H=!1;const Z=async()=>{try{if(!await e.client.rpc(ne).save({config:JSON.stringify(Pt(I))}))throw new Error("config not written");H=!1}catch{if(H)return;H=!0;try{e.toast.show({title:"Не удалось сохранить настройки"})}catch{}}},_=()=>{W!==void 0&&clearTimeout(W),W=setTimeout(()=>{W=void 0,Z()},220)},F=()=>{W!==void 0&&(clearTimeout(W),W=void 0,Z())},a=()=>{y(Pt(I)),x?.apply(I),_()},r=(h,p,T)=>{const G=I[h];G[p]=T,a()},f=()=>{Me(I,j),a()},b=()=>t.onCloseSettings?.(),S=(h,p)=>u()[h][p],O=(h,p)=>u()[h][p],o=(h,p,T,G,D,X)=>l.createComponent(ro,{label:T,value:()=>S(h,p),min:G,max:D,step:X,onChange:J=>r(h,p,J)}),i=(h,p,T)=>l.createComponent(io,{label:T,value:()=>O(h,p),onChange:G=>r(h,p,G)});return rt.onMount(()=>{const h=p=>{p.key!=="Escape"||!n()||(p.preventDefault(),b())};window.addEventListener("keydown",h,!0),rt.onCleanup(()=>window.removeEventListener("keydown",h,!0))}),rt.onMount(()=>{if(!C||!k)return;const h=k,p=C,T=[];let G=null,D=!1,X=0,J=performance.now(),nt=!0;const gt=()=>{X!==0&&(cancelAnimationFrame(X),X=0)};(async()=>{let bt=A;try{bt=xe(JSON.parse(await e.client.rpc(ne).config({})))}catch{}if(D)return;I=bt,j=Pt(bt),y(Pt(bt));const pt=Ue(p,bt);if(!pt){d(!0);return}G=pt,x=pt;const w=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches??!1;pt.controls.driftEnabled=!w;const m=tt=>{const ot=Math.min(.05,(tt-J)/1e3);J=tt,G?.render(tt/1e3,ot),X=requestAnimationFrame(m)},M=()=>{X===0&&(J=performance.now(),X=requestAnimationFrame(m))},c=()=>{const tt=h.getBoundingClientRect();G?.resize(tt.width,tt.height)},L=new ResizeObserver(c);L.observe(h),c(),T.push(()=>L.disconnect());const E=new IntersectionObserver(tt=>{nt=tt.some(ot=>ot.isIntersecting),nt&&!document.hidden?M():gt()});E.observe(h),T.push(()=>E.disconnect());const B=()=>{document.hidden?gt():nt&&M()};document.addEventListener("visibilitychange",B),T.push(()=>document.removeEventListener("visibilitychange",B)),M();const K=new Map;(async()=>{try{const ot=(await e.client.session.list({})).data;for(const yt of ot)K.set(yt.id,yt.parentID)}catch{}})();let U=!1,Q=null;const dt=()=>{U=!0,Q?.abort()};e.signal.addEventListener("abort",dt);const et=new Map,lt=new Map,ft=(tt,ot,yt=250)=>{const wt=performance.now();return wt-(tt.get(ot)??0)<yt?!1:(tt.set(ot,wt),!0)};(async()=>{for(;!U;){const tt=new AbortController;Q=tt;let ot;const yt=()=>{ot!==void 0&&clearTimeout(ot),ot=setTimeout(()=>tt.abort(),3e4)};let wt=300;try{yt();for await(const ct of e.client.event.subscribe({signal:tt.signal})){if(yt(),ct.type==="session.created"){K.set(ct.data.sessionID,ct.data.parentID);continue}const Ot=ct.type==="session.step.started"||ct.type==="session.execution.started",st=ct.type==="session.step.ended"||ct.type==="session.step.failed"||ct.type==="session.execution.succeeded"||ct.type==="session.execution.failed"||ct.type==="session.execution.interrupted";if(!Ot&&!st||!nt||document.hidden)continue;const ht="sessionID"in ct.data?ct.data.sessionID:void 0;if(!ht)continue;K.get(ht)?Ot&&ft(et,ht,1200)?pt.subagentStarted(ht):st&&ft(lt,ht)&&pt.subagentEnded(ht):Ot&&ft(et,ht,1200)?pt.sessionStarted(ht):st&&ft(lt,ht)&&pt.sessionEnded(ht)}}catch{wt=tt.signal.aborted?300:2e3}finally{ot!==void 0&&clearTimeout(ot),Q===tt&&(Q=null)}if(U)return;await new Promise(ct=>setTimeout(ct,wt))}})(),T.push(()=>{e.signal.removeEventListener("abort",dt),dt()})})(),rt.onCleanup(F),rt.onCleanup(()=>{D=!0,x=null,gt();for(const bt of T.reverse())bt();G?.dispose()})}),(()=>{var h=no(),p=h.firstChild,T=p.nextSibling,G=k;typeof G=="function"?l.use(G,h):k=h;var D=C;return typeof D=="function"?l.use(D,T):C=T,l.insert(h,l.createComponent(rt.Show,{get when(){return n()},get children(){return l.createComponent(l.Portal,{get mount(){return document.body},get children(){var X=oo(),J=X.firstChild,nt=J.nextSibling,gt=nt.firstChild,zt=gt.firstChild,bt=zt.nextSibling,pt=bt.firstChild,w=pt.nextSibling,m=w.nextSibling,M=m.nextSibling,c=M.nextSibling,L=bt.nextSibling,E=gt.nextSibling,B=E.firstChild,K=B.nextSibling,V=E.nextSibling,U=V.firstChild,Q=U.nextSibling,dt=Q.nextSibling;return J.$$click=b,pt.$$click=()=>x?.testFromBelow(),w.$$click=()=>x?.testFromAbove(),m.$$click=()=>x?.testSubagentBelow(),M.$$click=()=>x?.testSubagentAbove(),c.$$click=P,L.$$click=b,l.insert(B,l.createComponent(Tt,{title:"Мембрана",get children(){return[l.memo(()=>o("film","opacity","Свечение",0,1,.01)),l.memo(()=>o("film","spread","Размах",.5,10,.1)),l.memo(()=>o("film","tear","Разрыв",.05,3,.01)),l.memo(()=>o("film","tearLife","Заживление, с",.2,6,.1)),l.memo(()=>i("film","color","Цвет"))]}}),null),l.insert(B,l.createComponent(Tt,{title:"Поле",get children(){return[l.memo(()=>o("field","wobble","Прогиб",0,.3,.005)),l.memo(()=>o("field","radius","Радиус",.2,6,.05)),l.memo(()=>o("field","speed","Скорость",1,200,1)),l.memo(()=>o("field","damping","Затухание",.1,30,.1)),l.memo(()=>o("field","memory","Память",.1,10,.1))]}}),null),l.insert(B,l.createComponent(Tt,{title:"Туман",get children(){return[l.memo(()=>o("fog","density","Плотность",0,2,.01)),l.memo(()=>o("fog","opacity","Непрозрачность",0,1,.01)),l.memo(()=>o("fog","life","Жизнь, с",.3,8,.1)),l.memo(()=>o("fog","gather","Притяжение",0,2,.05)),l.memo(()=>o("fog","hold","Удержание",0,1,.01)),l.memo(()=>o("fog","scale","Масштаб",.2,8,.05)),l.memo(()=>o("fog","layers","Слои",1,4,1)),l.memo(()=>o("fog","thickness","Толщина",0,1.5,.01)),l.memo(()=>o("fog","thicken","Сгущение",0,3,.05)),l.memo(()=>o("fog","relax","Релаксация",.05,3,.05)),l.memo(()=>o("fog","damp","Затухание",.5,12,.1)),l.memo(()=>o("fog","puffs","Клубы",0,80,1)),l.memo(()=>i("fog","color","Цвет"))]}}),null),l.insert(B,l.createComponent(Tt,{title:"Искры",get children(){return[l.memo(()=>o("motes","size","Размер",.005,.4,.005)),l.memo(()=>o("motes","life","Жизнь, с",.15,5,.05)),l.memo(()=>o("motes","burst","Количество",0,400,1)),l.memo(()=>o("motes","speed","Скорость",0,8,.05)),l.memo(()=>o("motes","spread","Разброс",0,3,.05)),l.memo(()=>o("motes","drag","Торможение",0,12,.1)),l.memo(()=>o("motes","rise","Подъём",-3,6,.05)),l.memo(()=>o("motes","wake","След",0,400,1))]}}),null),l.insert(B,l.createComponent(Tt,{title:"Камера",get children(){return[l.memo(()=>o("camera","zoom","Зум",.2,4,.01)),l.memo(()=>o("camera","minZoom","Мин. зум",.2,4,.01)),l.memo(()=>o("camera","maxZoom","Макс. зум",.3,6,.01)),l.memo(()=>o("camera","drift","Дрейф",0,1.5,.01)),l.memo(()=>o("camera","driftSpeed","Скорость дрейфа",0,4,.01))]}}),null),l.insert(K,l.createComponent(Tt,{title:"Луч",get children(){return[l.memo(()=>i("beam","color","Цвет")),l.memo(()=>i("beam","coreColor","Ядро")),l.memo(()=>o("beam","radius","Толщина",.01,1,.005)),l.memo(()=>o("beam","coreRadius","Ядро, толщина",.004,1,.002)),l.memo(()=>o("beam","length","Длина",.5,12,.1)),l.memo(()=>o("beam","chargeTime","Заряд, с",.1,8,.1)),l.memo(()=>o("beam","descendTime","Спуск, с",.05,5,.05)),l.memo(()=>o("beam","pierceTime","Пробитие, с",.05,5,.05)),l.memo(()=>o("beam","fadeTime","Затухание, с",.05,5,.05)),l.memo(()=>o("beam","impactKick","Толчок",0,.4,.005)),l.memo(()=>o("beam","falloff","Фокус свечения",.1,6,.05)),l.memo(()=>i("beam","impactColor","Цвет вспышки")),l.memo(()=>o("beam","impactSize","Размер вспышки",.05,3,.01)),l.memo(()=>o("beam","impactOpacity","Яркость вспышки",0,1,.01)),l.memo(()=>o("beam","impactRadiusMin","Радиус мин.",0,8,.05)),l.memo(()=>o("beam","impactRadiusMax","Радиус макс.",0,8,.05))]}}),null),l.insert(K,l.createComponent(Tt,{title:"Запуск",get children(){return[l.memo(()=>i("launch","color","Цвет")),l.memo(()=>i("launch","coreColor","Ядро")),l.memo(()=>o("launch","radius","Толщина",.01,1,.005)),l.memo(()=>o("launch","coreRadius","Ядро, толщина",.004,1,.002)),l.memo(()=>o("launch","length","Длина",.5,12,.1)),l.memo(()=>o("launch","riseTime","Подъём, с",.05,5,.05)),l.memo(()=>o("launch","fadeTime","Затухание, с",.05,5,.05)),l.memo(()=>o("launch","falloff","Фокус свечения",.1,6,.05)),l.memo(()=>o("launch","radiusMin","Радиус мин.",0,8,.05)),l.memo(()=>o("launch","radiusMax","Радиус макс.",0,8,.05))]}}),null),l.insert(K,l.createComponent(Tt,{title:"Суб-агенты",get children(){return[l.memo(()=>o("subagent","scale","Масштаб",.1,1,.01)),l.memo(()=>o("subagent","max","Максимум",1,12,1))]}}),null),l.insert(K,l.createComponent(Tt,{title:"Окно",get children(){return o("window","minHeight","Мин. высота",100,1400,1)}}),null),Q.$$click=f,dt.$$click=b,l.effect(et=>{var lt=`csg-test csg-test--auto${g()?" csg-test--on":""}`,ft=g();return lt!==et.e&&l.className(c,et.e=lt),ft!==et.t&&l.setAttribute(c,"aria-pressed",et.t=ft),et},{e:void 0,t:void 0}),X}})}}),null),l.insert(h,l.createComponent(rt.Show,{get when(){return s()},get children(){return ao()}}),null),l.effect(X=>{var J=`${t.compact?0:u().panel.minHeight}px`,nt=`linear-gradient(180deg, var(--v2-background-bg-base, ${u().panel.background[0]}) 0%, var(--v2-background-bg-layer-01, ${u().panel.background[1]}) 60%, var(--v2-background-bg-deep, ${u().panel.background[2]}) 100%)`;return J!==X.e&&l.setStyleProperty(h,"min-height",X.e=J),nt!==X.t&&l.setStyleProperty(h,"background",X.t=nt),X},{e:void 0,t:void 0}),h})()}l.delegateEvents(["input","click"]);var co=l.template(`<div class=csf role=dialog style="max-width:calc(100vw - 16px);max-height:calc(100vh - 16px)"><style>
.csf {
  position: fixed;
  /*
   * OpenCode Desktop layers: titlebar drag 40, dialogs/popovers 50, menus 60,
   * context menus 100, tooltips 1000. Stay above the app content and the
   * titlebar but below every overlay, so context menus and dialogs are never
   * covered by the stargate window.
   */
  z-index: 49;
  overflow: hidden;
  border: 0;
  border-radius: 14px;
  background: var(--v2-background-bg-base, #02060d);
  box-shadow: var(--v2-elevation-floating, 0 18px 48px rgba(0, 0, 0, 0.62));
  color: var(--v2-text-text-base, #9fc9ee);
  font: 11px/1.3 ui-monospace, SFMono-Regular, Menlo, monospace;
  pointer-events: auto;
}

.csf,
.csf * {
  box-sizing: border-box;
  /* Over the app's titlebar the OS drag region would otherwise swallow clicks. */
  -webkit-app-region: no-drag;
}

.csf-body {
  position: absolute;
  inset: 0;
}

.csf-tools {
  position: absolute;
  top: 7px;
  left: 7px;
  z-index: 4;
  display: flex;
  gap: 4px;
  opacity: 0.32;
  transition: opacity 0.14s ease;
}

.csf:hover .csf-tools,
.csf:focus-within .csf-tools {
  opacity: 1;
}

.csf-tool {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: var(--v2-background-bg-layer-02, rgba(3, 12, 24, 0.62));
  color: var(--v2-text-text-muted, #9fc9ee);
  box-shadow: var(--v2-elevation-raised, 0 1px 2px rgba(0, 0, 0, 0.3));
  font: 14px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  cursor: pointer;
}

.csf-tool:hover {
  background: var(--v2-background-bg-layer-03, rgba(20, 40, 62, 0.8));
  color: var(--v2-text-text-base, #eafaff);
}

.csf-tool--on {
  background: var(--v2-background-bg-accent, #3b5cf6);
  color: var(--v2-text-text-inverse, #fafafa);
}

.csf-resize {
  position: absolute;
  right: 2px;
  bottom: 2px;
  z-index: 5;
  width: 20px;
  height: 20px;
  cursor: nwse-resize;
  opacity: 0.35;
  transition: opacity 0.14s ease;
  touch-action: none;
}

.csf:hover .csf-resize,
.csf:focus-within .csf-resize {
  opacity: 0.9;
}

.csf-resize::after {
  content: "";
  position: absolute;
  right: 4px;
  bottom: 4px;
  width: 10px;
  height: 10px;
  border-right: 2px solid var(--v2-text-text-faint, #5e83ad);
  border-bottom: 2px solid var(--v2-text-text-faint, #5e83ad);
  border-radius: 0 0 2px 0;
}
</style><div class=csf-tools><button type=button>⚙</button></div><div class=csf-resize role=separator></div><div class=csf-body>`);const ce=460,de=300,xt=16,ho="2d-stargate:floating-position",ve="2d-stargate:floating-size",Se="2d-stargate:open",re='[data-go-limits="sidebar"]',ke=12,uo=()=>{try{const t=localStorage.getItem(Se);return t===null?!0:t==="1"}catch{return!0}},[mo,fo]=rt.createSignal(uo()),ie=mo,ye=t=>{fo(t);try{localStorage.setItem(Se,t?"1":"0")}catch{}},po=()=>{const t=document.querySelector(re);if(!t)return null;const e=t.getBoundingClientRect();return e.width<80||e.height<=0?null:{left:Math.round(e.left),top:Math.round(e.bottom+ke),width:Math.round(e.width)}},Ut=(t,e,s)=>Math.min(s,Math.max(e,t)),go=()=>{try{const t=localStorage.getItem(ho);if(!t)return null;const e=JSON.parse(t);return typeof e.x!="number"||typeof e.y!="number"||!Number.isFinite(e.x)||!Number.isFinite(e.y)?null:{x:e.x,y:e.y}}catch{return null}},Nt=(t,e)=>{const s=Math.max(100,window.innerWidth-xt*2),d=Math.max(100,window.innerHeight-xt*2),n=Math.min(e.w,s),u=Math.min(e.h,d);return{w:Ut(Math.round(t.w),n,s),h:Ut(Math.round(t.h),u,d)}},le={w:160,h:100},bo=()=>{try{const t=localStorage.getItem(ve);if(!t)return null;const e=JSON.parse(t);return typeof e.w!="number"||typeof e.h!="number"||!Number.isFinite(e.w)||!Number.isFinite(e.h)?null:Nt({w:e.w,h:e.h},le)}catch{return null}},yo=t=>{try{localStorage.setItem(ve,JSON.stringify(t))}catch{}},Mo=(t=ce,e=de)=>({x:Math.max(xt,window.innerWidth-t-xt),y:Math.max(xt,window.innerHeight-e-xt)}),xo=(t,e=ce,s=de)=>({x:Ut(t.x,xt,Math.max(xt,window.innerWidth-e-xt)),y:Ut(t.y,xt,Math.max(xt,window.innerHeight-s-xt))});function wo(){const t=Lt.usePlugin();let e,s=null;const[d,n]=rt.createSignal({...le}),[u,y]=rt.createSignal(bo()??Nt({w:ce,h:de},le)),[k]=rt.createSignal(xo(go()??Mo(u().w,u().h),u().w,u().h)),[C,x]=rt.createSignal(!1),[g,$]=rt.createSignal(null);let z=null;const R=()=>$(po());rt.createEffect(()=>{const W=g(),H=W?document.querySelector(re):null;z&&z!==H&&(z.style.marginBottom="",z=null),!(!H||!W)&&(H.style.marginBottom=`${u().h+ke+8}px`,z=H)});const v=()=>t.sessions.current()?.id??"";let Y="";const P=W=>{const H=`${W.w}x${W.h}`;H!==Y&&(Y=H,yo(W))},I=()=>{P(u())};rt.onMount(()=>{(async()=>{try{const b=xe(JSON.parse(await t.client.rpc(ne).config({}))),S={w:b.window.minWidth,h:b.window.minHeight};n(S);const O=Nt(u(),S);y(O),P(O)}catch{n({w:A.window.minWidth,h:A.window.minHeight})}})();const W=()=>{const b=Nt(u(),d());y(b)};W();let H,Z=null;const _=new ResizeObserver(()=>R()),F=()=>{const b=document.querySelector(re);b!==Z&&(_.disconnect(),Z=b,b&&_.observe(b))},a=()=>{H===void 0&&(H=setTimeout(()=>{H=void 0,F(),R()},60))},r=new MutationObserver(a);r.observe(document.body,{childList:!0,subtree:!0}),F(),R();const f=()=>{document.visibilityState==="hidden"&&I()};window.addEventListener("resize",W),window.addEventListener("resize",a),window.addEventListener("pagehide",I),document.addEventListener("visibilitychange",f),rt.onCleanup(()=>{window.removeEventListener("resize",W),window.removeEventListener("resize",a),window.removeEventListener("pagehide",I),document.removeEventListener("visibilitychange",f),H!==void 0&&clearTimeout(H),r.disconnect(),_.disconnect(),z&&(z.style.marginBottom="",z=null),s?.()})});const j=W=>{if(W.button!==0)return;W.preventDefault(),W.stopPropagation();const H={x:W.clientX,y:W.clientY,w:g()?.width??u().w,h:u().h},Z=W.pointerId,_=f=>{if(f.pointerId!==Z)return;f.preventDefault();const b=Nt({w:g()?.width??H.w+f.clientX-H.x,h:H.h+f.clientY-H.y},d());y(b),P(b)},F=()=>{window.removeEventListener("pointermove",_,!0),window.removeEventListener("pointerup",a,!0),window.removeEventListener("pointercancel",a,!0),s===F&&(s=null)},a=f=>{f.pointerId===Z&&(F(),P(u()))};s?.(),s=F,window.addEventListener("pointermove",_,!0),window.addEventListener("pointerup",a,!0),window.addEventListener("pointercancel",a,!0);const r=W.target;if(r instanceof Element)try{r.setPointerCapture(Z)}catch{}};return(()=>{var W=co(),H=W.firstChild,Z=H.nextSibling,_=Z.firstChild,F=Z.nextSibling,a=F.nextSibling,r=e;return typeof r=="function"?l.use(r,W):e=W,_.$$click=()=>x(!C()),_.$$pointerdown=f=>f.stopPropagation(),F.$$pointerdown=j,l.insert(a,l.createComponent(lo,{session:v,compact:!0,settingsOpen:C,onCloseSettings:()=>x(!1)})),l.effect(f=>{var b=`${g()?.left??k().x}px`,S=`${g()?.top??k().y}px`,O=`${g()?.width??u().w}px`,o=`${u().h}px`,i=t.t("panel.title"),h=`csf-tool${C()?" csf-tool--on":""}`,p=t.t("window.settings"),T=t.t("window.settings"),G=C(),D=t.t("window.resize"),X=t.t("window.resize");return b!==f.e&&l.setStyleProperty(W,"left",f.e=b),S!==f.t&&l.setStyleProperty(W,"top",f.t=S),O!==f.a&&l.setStyleProperty(W,"width",f.a=O),o!==f.o&&l.setStyleProperty(W,"height",f.o=o),i!==f.i&&l.setAttribute(W,"aria-label",f.i=i),h!==f.n&&l.className(_,f.n=h),p!==f.s&&l.setAttribute(_,"title",f.s=p),T!==f.h&&l.setAttribute(_,"aria-label",f.h=T),G!==f.r&&l.setAttribute(_,"aria-pressed",f.r=G),D!==f.d&&l.setAttribute(F,"aria-label",f.d=D),X!==f.l&&l.setAttribute(F,"title",f.l=X),f},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0}),W})()}function vo(){return l.createComponent(rt.Show,{get when(){return ie()},get children(){return l.createComponent(l.Portal,{get mount(){return document.body},get children(){return l.createComponent(wo,{})}})}})}l.delegateEvents(["pointerdown","click"]);const So=Lt.Plugin.define({...ze,setup(t){const e=()=>{if(ie()){ye(!1);return}if(!t.sessions.current()){t.toast.show({title:t.t("toast.noSession")});return}ye(!0)};t.add(Lt.Command,()=>({id:"open",title:t.t("command.open"),description:t.t("command.open.description"),keywords:"2d stargate панель окно",group:t.t("panel.title"),section:"navigation",bind:"mod+shift+alt+d",run:e})),t.add(Lt.MenuItem,()=>({menu:"session.panel",id:"main",title:t.t("panel.title"),icon:"grid-plus",opened:ie(),run:e})),t.add(Lt.Slot,{at:"window.bottom",render:()=>l.createComponent(vo,{})})}});exports.default=So;
