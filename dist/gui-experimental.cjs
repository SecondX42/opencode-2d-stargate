"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const z=require("solid-js/web"),Dt=require("@opencode/plugin/gui"),at=require("solid-js"),Wt=require("effect"),$e=require("@opencode/plugin/rpc"),Re=Dt.Plugin.define({i18n:{en:{"command.open":"Open 2D stargate","command.open.description":"Show or hide the floating 2D stargate window","panel.title":"2D stargate","toast.noSession":"Open a session to show the stargate","window.close":"Close","window.settings":"Settings","window.resize":"Resize"},ru:{"command.open":"Открыть 2D stargate","command.open.description":"Показать или скрыть плавающее окно 2D stargate","panel.title":"2D stargate","toast.noSession":"Откройте сессию, чтобы показать stargate","window.close":"Закрыть","window.settings":"Настройки","window.resize":"Изменить размер"}}}),T={panel:{minHeight:250,background:["#02060d","#000409","#000206"]},window:{minWidth:240,minHeight:160},film:{color:"#7fdcff",opacity:.36,spread:4.6,tear:.55,tearLife:1.2},beam:{color:"#ff6f24",coreColor:"#fff4dc",radius:.075,coreRadius:.032,length:6.5,chargeTime:1.4,descendTime:.14,pierceTime:.45,fadeTime:.35,impactKick:.09,falloff:.9,impactColor:"#ffb877",impactSize:.55,impactOpacity:.9,impactRadiusMin:.2,impactRadiusMax:8},launch:{color:"#7fdcff",coreColor:"#eafcff",radius:.06,coreRadius:.026,length:2.4,riseTime:.3,fadeTime:.12,falloff:1.2,radiusMin:.2,radiusMax:8},subagent:{scale:.45,max:4},motes:{size:.075,life:1.2,burst:56,speed:1.25,spread:.8,drag:1.8,rise:.55,wake:80},field:{wobble:.1,radius:1.9,speed:46,damping:4.5,memory:2.6},fog:{color:"#aac6da",opacity:.68,density:.46,life:4,gather:1.2,hold:.6,scale:1.1,layers:3,thickness:.34,thicken:1,relax:.5,damp:3,puffs:44},camera:{zoom:1,minZoom:.6,maxZoom:1.8,drift:.12,driftSpeed:.35}};function we(t,e){const r=t,l=e;for(const o of Object.keys(l)){const f=l[o],u=r[o]??={};for(const m of Object.keys(f)){const C=f[m];u[m]=Array.isArray(C)?[...C]:C}}}function Ot(t){return{panel:{...t.panel,background:[...t.panel.background]},window:{...t.window},film:{...t.film},beam:{...t.beam},launch:{...t.launch},subagent:{...t.subagent},motes:{...t.motes},field:{...t.field},fog:{...t.fog},camera:{...t.camera}}}const N=(t,e,r,l)=>{const o=typeof t=="number"?t:Number(t);return Number.isFinite(o)?Math.min(r,Math.max(e,o)):l},Gt=(t,e,r,l)=>Math.round(N(t,e,r,l)),At=(t,e)=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t.trim())?t.trim().toLowerCase():e,Te=(t,e)=>{const r=(Array.isArray(t)?t:[]).map(l=>At(l,e[0])).slice(0,8);return r.length?r:[...e]},vt=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:{};function ve(t){const e=vt(t),r=vt(e.panel),l=vt(e.window),o=vt(e.film),f=vt(e.beam),u=vt(e.launch),m=vt(e.subagent),C=vt(e.motes),b=vt(e.field),x=vt(e.fog),v=vt(e.camera),A=Te(r.background,T.panel.background);for(;A.length<3;)A.push(A[A.length-1]);const R=N(v.minZoom,.2,4,T.camera.minZoom),w=Math.max(R,N(v.maxZoom,.3,6,T.camera.maxZoom)),G=N(v.zoom,R,w,T.camera.zoom),E=N(f.radius,.01,1,T.beam.radius),$=Math.min(E,N(f.coreRadius,.004,1,T.beam.coreRadius)),X=N(f.impactRadiusMin,0,8,T.beam.impactRadiusMin),J=Math.max(X,N(f.impactRadiusMax,0,8,T.beam.impactRadiusMax)),Y=N(u.radius,.01,1,T.launch.radius),L=Math.min(Y,N(u.coreRadius,.004,1,T.launch.coreRadius)),O=N(u.radiusMin,0,8,T.launch.radiusMin),W=Math.max(O,N(u.radiusMax,0,8,T.launch.radiusMax));return{panel:{minHeight:N(r.minHeight,200,900,T.panel.minHeight),background:A},window:{minWidth:N(l.minWidth,160,2e3,T.window.minWidth),minHeight:N(l.minHeight,100,1400,T.window.minHeight)},film:{color:At(o.color,T.film.color),opacity:N(o.opacity,0,1,T.film.opacity),spread:N(o.spread,.5,10,T.film.spread),tear:N(o.tear,.05,3,T.film.tear),tearLife:N(o.tearLife,.2,6,T.film.tearLife)},beam:{color:At(f.color,T.beam.color),coreColor:At(f.coreColor,T.beam.coreColor),radius:E,coreRadius:$,length:N(f.length,.5,12,T.beam.length),chargeTime:N(f.chargeTime,.1,8,T.beam.chargeTime),descendTime:N(f.descendTime,.05,5,T.beam.descendTime),pierceTime:N(f.pierceTime,.05,5,T.beam.pierceTime),fadeTime:N(f.fadeTime,.05,5,T.beam.fadeTime),impactKick:N(f.impactKick,0,.4,T.beam.impactKick),falloff:N(f.falloff,.1,6,T.beam.falloff),impactColor:At(f.impactColor,T.beam.impactColor),impactSize:N(f.impactSize,.05,3,T.beam.impactSize),impactOpacity:N(f.impactOpacity,0,1,T.beam.impactOpacity),impactRadiusMin:X,impactRadiusMax:J},launch:{color:At(u.color,T.launch.color),coreColor:At(u.coreColor,T.launch.coreColor),radius:Y,coreRadius:L,length:N(u.length,.5,12,T.launch.length),riseTime:N(u.riseTime,.05,5,T.launch.riseTime),fadeTime:N(u.fadeTime,.05,5,T.launch.fadeTime),falloff:N(u.falloff,.1,6,T.launch.falloff),radiusMin:O,radiusMax:W},subagent:{scale:N(m.scale,.1,1,T.subagent.scale),max:Gt(m.max,1,12,T.subagent.max)},motes:{size:N(C.size,.005,.4,T.motes.size),life:N(C.life,.15,5,T.motes.life),burst:Gt(C.burst,0,400,T.motes.burst),speed:N(C.speed,0,8,T.motes.speed),spread:N(C.spread,0,3,T.motes.spread),drag:N(C.drag,0,12,T.motes.drag),rise:N(C.rise,-3,6,T.motes.rise),wake:N(C.wake,0,400,T.motes.wake)},field:{wobble:N(b.wobble,0,.3,T.field.wobble),radius:N(b.radius,.2,6,T.field.radius),speed:N(b.speed,1,200,T.field.speed),damping:N(b.damping,.1,30,T.field.damping),memory:N(b.memory,.1,10,T.field.memory)},fog:{color:At(x.color,T.fog.color),opacity:N(x.opacity,0,1,T.fog.opacity),density:N(x.density,0,2,T.fog.density),life:N(x.life,.3,8,T.fog.life),gather:N(x.gather,0,2,T.fog.gather),hold:N(x.hold,0,1,T.fog.hold),scale:N(x.scale,.2,8,T.fog.scale),layers:Gt(x.layers,1,4,T.fog.layers),thickness:N(x.thickness,0,1.5,T.fog.thickness),thicken:N(x.thicken,0,3,T.fog.thicken),relax:N(x.relax,.05,3,T.fog.relax),damp:N(x.damp,.5,12,T.fog.damp),puffs:Gt(x.puffs,0,80,T.fog.puffs)},camera:{zoom:G,minZoom:R,maxZoom:w,drift:N(v.drift,0,1.5,T.camera.drift),driftSpeed:N(v.driftSpeed,0,4,T.camera.driftSpeed)}}}const Xt=Wt.Schema.toStandardSchemaV1,he=$e.Rpc.define({id:"2d-stargate",methods:{config:{input:Xt(Wt.Schema.Struct({})),output:Xt(Wt.Schema.String)},save:{input:Xt(Wt.Schema.Struct({config:Wt.Schema.String})),output:Xt(Wt.Schema.Boolean)}},events:{}}),pe=(t,e,r)=>Math.min(r,Math.max(e,t)),Ae=10,Ie=.98,ne=Math.PI/4,Ut=.5,Pe=Math.sqrt(1-Ut*Ut);class Oe{driftEnabled=!0;options;shake=0;insetX=0;goalInsetX=0;scale=1;goalScale=1;constructor(e){this.options=e}update(e){const r=1-Math.exp(-e*8);this.insetX+=(this.goalInsetX-this.insetX)*r,this.scale+=(this.goalScale-this.scale)*r,this.shake*=Math.exp(-e*16),this.shake<5e-4&&(this.shake=0)}kick(e){this.shake=Math.max(this.shake,e)}focus(e,r){this.goalInsetX=e,this.goalScale=pe(r,.3,2)}viewport(e,r,l){const o=r/Math.max(.02,Ut),u=Math.min(e,o)*Ie/Ae*pe(this.options.zoom,this.options.minZoom,this.options.maxZoom)*this.scale,m=this.driftEnabled?this.options.drift:0,C=Math.sin(l*this.options.driftSpeed)*m*u,b=Math.cos(l*this.options.driftSpeed*.83+.7)*m*u*.7,x=this.shake*u,v=(Math.random()-.5)*x,A=(Math.random()-.5)*x;return{width:e,height:r,cx:e/2+this.insetX+C+v,cy:r/2+b+A,unit:u,yaw:ne,cosYaw:Math.cos(ne),sinYaw:Math.sin(ne),squash:Ut,lift:Pe,time:l}}}const kt=(t,e,r)=>t<e?e:t>r?r:t,nt=t=>kt(t,0,1),qt=(t,e,r)=>{const l=nt((r-t)/(e-t));return l*l*(3-2*l)},Bt=(t,e,r)=>{let l=Math.imul(t|0,374761393)+Math.imul(e|0,668265263)+Math.imul(r|0,1447);return l=Math.imul(l^l>>>13,1274126177),l^=l>>>16,(l>>>0)/4294967296},ge=t=>t*t*(3-2*t);function Se(t,e,r=0){const l=Math.floor(t),o=Math.floor(e),f=ge(t-l),u=ge(e-o),m=Bt(l,o,r),C=Bt(l+1,o,r),b=Bt(l,o+1,r),x=Bt(l+1,o+1,r),v=m+(C-m)*f,A=b+(x-b)*f;return v+(A-v)*u}function Et(t,e,r=4,l=0){let o=0,f=.5,u=1,m=0;for(let C=0;C<r;C+=1)o+=f*Se(t*u,e*u,l+C*97),m+=f,u*=2.03,f*=.5;return m>0?o/m:0}function Nt(t,e,r){return{x:t.cx+(e*t.cosYaw-r*t.sinYaw)*t.unit,y:t.cy+(e*t.sinYaw+r*t.cosYaw)*t.squash*t.unit}}function Fe(t,e){return-e*t.lift*t.unit}const It=Math.PI*2,Ft={r:255,g:255,b:255},Yt=t=>{const e=/^#?([0-9a-f]{6})$/i.exec(t.trim());if(!e)return Ft;const r=parseInt(e[1],16);return{r:r>>16&255,g:r>>8&255,b:r&255}},ot=(t,e)=>`rgba(${t.r},${t.g},${t.b},${nt(e)})`,_t=(t,e,r)=>({r:Math.round(t.r+(e.r-t.r)*r),g:Math.round(t.g+(e.g-t.g)*r),b:Math.round(t.b+(e.b-t.b)*r)}),se=(t,e,r,l,o,f,u)=>{t.beginPath();for(let C=0;C<30;C+=1){const b=C/30*It,v=1+(Et(Math.cos(b)*2.3+f*4.7,Math.sin(b)*2.3+u*4.7,3,19)-.5)*.46,A=e+Math.cos(b)*l*v,R=r+Math.sin(b)*o*v;C===0?t.moveTo(A,R):t.lineTo(A,R)}t.closePath()};function Ee(t){const e=t.film,r=t.field,l=t.beam,o=Math.max(1,t.subagent.max+3),f=Array.from({length:o},()=>({x:0,z:0,amount:0,memory:0,used:0})),u=Array.from({length:o},()=>({x:0,z:0,age:0,scale:1,used:0,active:!1,open:0,heal:0,radius:0}));let m=0,C=0,b=null,x=null,v=0,A=0;const R=n=>{b||(b=document.createElement("canvas"),x=b.getContext("2d"));const a=Math.max(1,Math.round(n.width)),S=Math.max(1,Math.round(n.height));return(a!==v||S!==A)&&(b.width=a,b.height=S,v=a,A=S),x},w=(n,a,S)=>{n.save(),n.translate(a.cx,a.cy),n.scale(a.unit,a.unit*Math.max(.02,a.squash)),n.rotate(a.yaw),S(n),n.restore()},G=(n,a)=>{const S=Yt(e.color),s=nt(e.opacity),i=Math.max(.05,e.spread*a.unit);n.save(),n.translate(a.cx,a.cy),n.scale(1,Math.max(.02,a.squash));const c=n.createRadialGradient(0,0,0,0,0,i);c.addColorStop(0,ot(S,.13*s)),c.addColorStop(.42,ot(S,.085*s)),c.addColorStop(.74,ot(S,.045*s)),c.addColorStop(1,ot(S,0)),n.fillStyle=c,n.fillRect(-i,-i,i*2,i*2),n.restore()},E=(n,a)=>{const S=Math.max(.05,e.spread*a.unit);n.save(),n.globalCompositeOperation="destination-in",n.translate(a.cx,a.cy),n.scale(1,Math.max(.02,a.squash));const s=n.createRadialGradient(0,0,0,0,0,S);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.55,"rgba(255,255,255,0.96)"),s.addColorStop(.86,"rgba(255,255,255,0.42)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(-a.width*2,-a.height*2,a.width*4,a.height*4),n.restore()},$=(n,a)=>{const S=Math.max(.05,e.spread*a.unit);if(S<4)return;n.save(),n.translate(a.cx,a.cy),n.scale(1,Math.max(.02,a.squash));const s=n.createRadialGradient(0,0,0,0,0,S);s.addColorStop(0,"rgba(2, 8, 16, 0.9)"),s.addColorStop(.72,"rgba(2, 8, 16, 0.78)"),s.addColorStop(.94,"rgba(2, 8, 16, 0.42)"),s.addColorStop(1,"rgba(2, 8, 16, 0)"),n.fillStyle=s,n.beginPath(),n.arc(0,0,S,0,It),n.fill(),n.restore()},X=(n,a)=>{const S=Yt(e.color),s=nt(e.opacity),i=Math.max(.05,e.spread*a.unit);if(i<4)return;const c=i*Math.max(.02,a.squash),P=Math.max(4,i*.12),M=a.cx,B=a.cy;n.save(),n.beginPath(),n.ellipse(M,B,i,c,0,0,Math.PI,!1),n.lineTo(M-i,B+P),n.ellipse(M,B+P,i,c,0,Math.PI,0,!0),n.closePath();const k=n.createLinearGradient(0,B,0,B+P+c);k.addColorStop(0,ot(S,.22*s)),k.addColorStop(.45,"rgba(2,12,22,0.86)"),k.addColorStop(1,"rgba(0,4,8,0.95)"),n.fillStyle=k,n.fill(),n.strokeStyle=ot(_t(S,Ft,.18),.24*s),n.lineWidth=Math.max(1,a.unit*.01),n.beginPath(),n.ellipse(M,B+P,i,c,0,0,Math.PI,!1),n.stroke(),n.restore()},J=(n,a)=>{const S=Yt(e.color),s=nt(e.opacity),i=Math.max(.05,e.spread*a.unit),c=Math.max(.02,a.squash);if(i<4)return;n.save(),n.globalCompositeOperation="lighter",n.save(),n.translate(a.cx,a.cy),n.scale(1,c);const P=n.createRadialGradient(0,0,i*.9,0,0,i*1.08);P.addColorStop(0,ot(S,0)),P.addColorStop(.45,ot(S,.16*s)),P.addColorStop(.72,ot(_t(S,Ft,.35),.28*s)),P.addColorStop(1,ot(S,0)),n.fillStyle=P,n.beginPath(),n.arc(0,0,i*1.08,0,It),n.fill(),n.restore(),n.strokeStyle=ot(_t(S,Ft,.3),.32*s),n.lineWidth=Math.max(1,a.unit*.015),n.beginPath(),n.ellipse(a.cx,a.cy,i*.975,i*.975*c,0,0,It),n.stroke(),n.strokeStyle=ot(S,.14*s),n.lineWidth=Math.max(1,a.unit*.006),n.beginPath(),n.ellipse(a.cx,a.cy,i*.92,i*.92*c,0,0,It),n.stroke();const M=9;n.strokeStyle=ot(_t(S,Ft,.5),.3*s),n.lineWidth=Math.max(1,a.unit*.018);for(let B=0;B<M;B+=1){const k=B/M*It-Math.PI/2,F=i*.94,K=i*1.015;n.beginPath(),n.moveTo(a.cx+Math.cos(k)*F,a.cy+Math.sin(k)*F*c),n.lineTo(a.cx+Math.cos(k)*K,a.cy+Math.sin(k)*K*c),n.stroke()}n.restore()},Y=(n,a)=>{const S=nt(e.opacity),s=Yt(l.impactColor),i=_t(s,Ft,.55),c=Math.max(.2,r.radius),P=a.time;for(const M of f)M.memory<=.002||w(n,a,B=>{B.globalCompositeOperation="destination-out";const k=B.createRadialGradient(M.x,M.z,0,M.x,M.z,c*.92),F=nt((.08+r.wobble*1.4)*M.memory);k.addColorStop(0,`rgba(0,0,0,${F})`),k.addColorStop(.55,`rgba(0,0,0,${F*.45})`),k.addColorStop(1,"rgba(0,0,0,0)"),B.fillStyle=k,B.fillRect(M.x-c,M.z-c,c*2,c*2)});for(const M of f){if(M.amount<=.002)continue;const B=Math.min(1.6,M.amount);w(n,a,k=>{k.globalCompositeOperation="lighter";const F=.68+.32*Math.sin(P*r.speed+M.x*1.7+M.z*2.3),K=c*(.58+.1*F),D=k.createRadialGradient(M.x,M.z,0,M.x,M.z,K);D.addColorStop(0,ot(s,.5*B*S*F)),D.addColorStop(.34,ot(s,.22*B*S*F)),D.addColorStop(1,ot(s,0)),k.fillStyle=D,k.fillRect(M.x-K,M.z-K,K*2,K*2),k.lineCap="round";for(let U=0;U<2;U+=1){const Q=((P*r.speed*.018+U*.52+M.x*.11+M.z*.17)%1+1)%1,it=c*(.12+Q*.88),wt=(1-Q)*(1-Q);k.globalAlpha=nt(wt*B*.6),k.strokeStyle=ot(i,.9),k.lineWidth=.012+.012*(1-Q),k.beginPath(),k.arc(M.x,M.z,it,0,It),k.stroke()}})}for(const M of f){if(M.memory<=.002)continue;const B=nt(M.memory);w(n,a,k=>{k.globalCompositeOperation="lighter";const F=c*1.12,K=k.createRadialGradient(M.x,M.z,0,M.x,M.z,F);K.addColorStop(0,ot(s,.09*B*S)),K.addColorStop(1,ot(s,0)),k.fillStyle=K,k.fillRect(M.x-F,M.z-F,F*2,F*2),k.lineCap="round";for(let D=0;D<3;D+=1){const U=Se(M.x*3.1+D*7.3,M.z*3.1-D*5.1,41),Q=P*.26*(D%2===0?1:-1)+D*1.9+U*It,it=c*(.3+D*.16);k.globalAlpha=nt(.14*B),k.strokeStyle=ot(i,1),k.lineWidth=.009+D*.004,k.beginPath(),k.arc(M.x,M.z,it,Q,Q+1.35+U*.7),k.stroke()}})}},L=(n,a)=>{const S=nt(e.opacity),s=_t(Yt(l.impactColor),Ft,.62);for(const i of u){if(!i.active||i.radius<=.001)continue;const c=Nt(a,i.x,i.z),P=Math.max(.5,i.radius*a.unit),M=Math.max(.5,P*Math.max(.02,a.squash)),B=nt(i.open*i.heal);n.save(),n.globalCompositeOperation="destination-out",n.fillStyle="#000000",se(n,c.x,c.y,P,M,i.x,i.z),n.fill(),n.globalCompositeOperation="lighter",se(n,c.x,c.y,P*1.16+1,M*1.16+1,i.x,i.z),n.strokeStyle=ot(s,.16*B*S),n.lineWidth=Math.max(2,(P+M)*.16),n.stroke(),se(n,c.x,c.y,P*1.04+.5,M*1.04+.5,i.x,i.z),n.strokeStyle=ot(s,.62*B*S),n.lineWidth=Math.max(1,(P+M)*.045),n.stroke(),n.restore()}};return{stress:(n,a,S)=>{if(n<=5e-4)return;let s=f[0],i=1/0;for(const c of f){const P=Math.hypot(c.x-a,c.z-S);P<i&&(i=P,s=c)}i>.6&&(s=f.reduce((c,P)=>P.used<c.used?P:c,f[0]),s.amount=0,s.memory=0),s.x=a,s.z=S,s.used=++m,s.amount=Math.max(s.amount,n),n>=.6&&(s.memory=1)},tear:(n,a,S=1)=>{let s,i=1/0;for(const c of u){if(!c.active)continue;const P=Math.hypot(c.x-n,c.z-a);P<i&&(i=P,s=c)}(!s||i>.6)&&(s=u.find(c=>!c.active)),s||(s=u.reduce((c,P)=>P.used<c.used?P:c,u[0])),s.x=n,s.z=a,s.age=0,s.scale=S,s.used=++C,s.active=!0,s.open=0,s.heal=1,s.radius=0},apply(){},update(n){if(!(n<=0)){for(const a of f)a.amount<=5e-4?a.amount=0:a.amount*=Math.exp(-n*r.damping),a.memory*=Math.exp(-n/Math.max(.1,r.memory)),a.memory<.002&&(a.memory=0);for(const a of u)a.active&&(a.age+=n,a.open=Math.min(1,a.age/.1),a.heal=1-qt(.35,e.tearLife,a.age),a.radius=e.tear*a.scale*a.open*a.heal,a.age>=e.tearLife&&(a.active=!1,a.open=0,a.heal=0,a.radius=0))}},draw(n,a){if(a.width<1||a.height<1)return;const S=R(a);S&&(S.clearRect(0,0,S.canvas.width,S.canvas.height),G(S,a),E(S,a),J(S,a),Y(S,a),L(S,a),X(n,a),$(n,a),n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=1,n.drawImage(b,0,0,a.width,a.height),n.restore())},dispose(){b&&(b.width=0,b.height=0),b=null,x=null,v=0,A=0,f.length=0,u.length=0}}}const De=6,St=10,be=.12,H=128,yt=St/H,Zt=.5,_e=1.6,Kt=.34,Le=.14,We=.55,Jt=Math.PI*2,ue={r:255,g:255,b:255},re=t=>{const e=/^#?([0-9a-f]{6})$/i.exec(t.trim());if(!e)return ue;const r=parseInt(e[1],16);return{r:r>>16&255,g:r>>8&255,b:r&255}},ye=(t,e,r)=>({r:Math.round(t.r+(e.r-t.r)*r),g:Math.round(t.g+(e.g-t.g)*r),b:Math.round(t.b+(e.b-t.b)*r)}),Ne=t=>`rgb(${t.r},${t.g},${t.b})`,Ye=(t,e,r,l,o,f,u)=>{t.beginPath();for(let C=0;C<30;C+=1){const b=C/30*Jt,v=1+(Et(Math.cos(b)*2.3+f*4.7,Math.sin(b)*2.3+u*4.7,3,19)-.5)*.46,A=e+Math.cos(b)*l*v,R=r+Math.sin(b)*o*v;C===0?t.moveTo(A,R):t.lineTo(A,R)}t.closePath()},ie=()=>{let t=new Float32Array(H*H);for(let o=0;o<t.length;o+=1)t[o]=Math.random()*2-1;let e=new Float32Array(H*H);for(let o=0;o<3;o+=1){for(let u=0;u<H;u+=1)for(let m=0;m<H;m+=1){let C=0,b=0;for(let x=-2;x<=2;x+=1){const v=Math.min(H-1,Math.max(0,u+x));for(let A=-2;A<=2;A+=1){const R=Math.min(H-1,Math.max(0,m+A));C+=t[v*H+R],b+=1}}e[u*H+m]=C/b}const f=t;t=e,e=f}let r=0;for(const o of t)r=Math.max(r,Math.abs(o));const l=r>0?1/r:0;for(let o=0;o<t.length;o+=1)t[o]*=l;return t};function qe(t,e,r){const l=Array.from({length:De},()=>({x:0,z:0,suction:0,radius:0,strength:0,burst:0,blast:0,open:0,grip:0,heal:0,touched:!1,used:0,active:!1})),o=new Float32Array(H*H).fill(Zt),f=new Float32Array(H*H),u=new Float32Array(H*H),m=new Float32Array(H*H),C=ie(),b=ie(),x=ie(),v=(g,h)=>{let p=l[0],d=1/0;for(const I of l){const q=Math.hypot(I.x-g,I.z-h);q<d&&(d=q,p=I)}if(d<.45)return p;const _=l.find(I=>!I.active);return _||l.reduce((I,q)=>q.used<I.used?q:I,l[0])},A=(g,h)=>{let p=null,d=1/0;for(const _ of l){const I=Math.hypot(_.x-g,_.z-h);I<d&&(d=I,p=_)}return d<.6?p:null},R=(g,h,p)=>{const d=kt(h,0,H-1),_=kt(p,0,H-1),I=Math.floor(d),q=Math.floor(_),Z=I<H-1?I+1:I,j=q<H-1?q+1:q,V=d-I,tt=_-q,ut=g[q*H+I],y=g[q*H+Z],et=g[j*H+I],st=g[j*H+Z];return(ut+(y-ut)*V)*(1-tt)+(et+(st-et)*V)*tt},w=g=>(g+St/2)/yt-.5,G=g=>(g+St/2)/yt-.5,E=(g,h)=>{let p=1;for(const d of l){if(d.strength<=.001||d.radius<=.001)continue;const _=g-d.x,I=h-d.z,q=Math.hypot(_,I),Z=Math.atan2(I,_),j=R(x,w(g),G(h)),V=e.tear*d.radius*d.strength*d.open*(1+.12*Math.sin(Z*5+F*.8)+.45*j),tt=nt((q-V*.9)/Math.max(1e-4,V*.25)),ut=tt*tt*(3-2*tt),y=nt(V/.18),et=y*y*(3-2*y);p*=1-(1-ut)*et}return p},$=(g,h)=>{const p=w(g.x+K),d=G(g.z+D),_=2.1/yt,I=.4+kt(t.thicken,0,3)*.6,q=g.suction*t.gather*5*h*I,Z=g.suction*t.gather*2.4*h*I,j=Math.max(0,Math.ceil(p-_)),V=Math.min(H-1,Math.floor(p+_)),tt=Math.max(0,Math.ceil(d-_)),ut=Math.min(H-1,Math.floor(d+_));for(let y=tt;y<=ut;y+=1){const et=y-d;for(let st=j;st<=V;st+=1){const ft=st-p,pt=Math.hypot(ft,et);if(pt>_||pt<1e-4)continue;const rt=y*H+st,Mt=C[rt],gt=b[rt],Rt=pt*yt,oe=Math.max(.16,.6*(1+.55*Mt)),ct=Math.min(1,Rt/oe),Tt=ct*ct*(3-2*ct),mt=(1-pt/_)**2*Tt,zt=.65+.7*(.5+.5*Mt),dt=.75+.6*(.5+.5*gt),Pt=ft/pt,Ct=et/pt;u[rt]+=(-Ct*q*dt-Pt*Z*zt)*mt,m[rt]+=(Pt*q*dt-Ct*Z*zt)*mt}}},X=(g,h)=>{const p=1-g.blast/Kt,d=g.burst*Math.pow(1-p,.7);if(d<=.002)return;const _=w(g.x),I=G(g.z),q=Math.pow(kt(g.strength,.16,1),.7),Z=Math.max(.32,e.tear*.95)*q,j=Z+Math.max(.2,e.tear*.9)*q,V=Math.max(.2,e.tear*.7)*q,tt=(j+V)/yt,ut=j-V,y=j+V,et=26*d*h,st=Math.min(1,h/Kt*2.4),ft=Math.max(0,Math.ceil(_-tt)),pt=Math.min(H-1,Math.floor(_+tt)),rt=Math.max(0,Math.ceil(I-tt)),Mt=Math.min(H-1,Math.floor(I+tt));let gt=0;for(let ct=rt;ct<=Mt;ct+=1){const Tt=ct-I;for(let mt=ft;mt<=pt;mt+=1){const zt=mt-_,dt=Math.hypot(zt,Tt);if(dt>tt)continue;const Pt=(1-dt/tt)**2,Ct=ct*H+mt;if(dt>1e-4&&(u[Ct]+=zt/dt*et*Pt,m[Ct]+=Tt/dt*et*Pt),dt*yt<=Z){const me=o[Ct]*st;o[Ct]-=me,gt+=me}}}if(gt<=0)return;let Rt=0;for(let ct=rt;ct<=Mt;ct+=1){const Tt=ct-I;for(let mt=ft;mt<=pt;mt+=1){const zt=mt-_,dt=Math.hypot(zt,Tt)*yt;dt<ut||dt>y||(Rt+=1-Math.abs(dt-j)/V)}}if(Rt<=0)return;const oe=gt/Rt*2;for(let ct=rt;ct<=Mt;ct+=1){const Tt=ct-I;for(let mt=ft;mt<=pt;mt+=1){const zt=mt-_,dt=Math.hypot(zt,Tt)*yt;if(dt<ut||dt>y)continue;const Pt=1-Math.abs(dt-j)/V,Ct=ct*H+mt;o[Ct]=Math.min(_e,o[Ct]+oe*Pt)}}},J=g=>{const h=Math.min(g,.05),p=Math.exp(-h*t.damp),d=Math.exp(-h*t.relax),_=h/yt;for(let I=0;I<H;I+=1)for(let q=0;q<H;q+=1){const Z=I*H+q,j=q-u[Z]*_,V=I-m[Z]*_,tt=R(o,j,V);f[Z]=Zt+(tt-Zt)*d,u[Z]*=p,m[Z]*=p}o.set(f)},Y=new Float32Array(H*H),L=new Float32Array(H*H);let O=Number.NaN;for(let g=0;g<H;g+=1)for(let h=0;h<H;h+=1){const p=(h+.5)*yt-St/2,d=(g+.5)*yt-St/2;L[g*H+h]=qt(4.4,2.4,Math.hypot(p,d))}const W=()=>{const g=kt(t.scale,.2,8);O=t.scale;for(let h=0;h<H;h+=1)for(let p=0;p<H;p+=1){const d=(p+.5)*yt-St/2,_=(h+.5)*yt-St/2,I=d*g,q=_*g,Z=Et(I*.42+4.7,q*.42-2.3,3,5),j=Et(I+Z*1.15+7.1,q+Z*.9-3.8,4,17),V=Et(I*1.9-Z*.7-5.2,q*1.9+1.9,3,31),tt=Et(I*4.1+2.6,q*4.1-6.4,2,43),ut=Et(I*.3-3.2,q*.3+8.5,3,59),y=j*.62+V*.26+tt*.12,et=qt(.24,.7,y)*qt(.12,.62,ut+.24);Y[h*H+p]=.28+.72*et}};W();const n=document.createElement("canvas");n.width=H,n.height=H;const a=n.getContext("2d"),S=a?.createImageData(H,H)??new ImageData(H,H);let s=!0,i=null,c=null,P=0,M=0;const B=g=>{i||(i=document.createElement("canvas"),c=i.getContext("2d"));const h=Math.max(1,Math.round(g.width)),p=Math.max(1,Math.round(g.height));return(h!==P||p!==M)&&(i.width=h,i.height=p,P=h,M=p),c},k=()=>{const g=re(t.color),h=Math.max(0,t.density)*nt(t.opacity)*We,p=S.data;for(let d=0;d<H*H;d+=1){const _=nt(h*o[d]*Y[d]*L[d]),I=d*4;p[I]=g.r,p[I+1]=g.g,p[I+2]=g.b,p[I+3]=Math.round(_*255)}s=!0};let F=0,K=0,D=0,U=0;const Q=[],it=()=>{const g=kt(Math.round(t.puffs),0,80);Q.length=0;for(let h=0;h<g;h+=1){const p=Math.random()*Jt,d=Math.sqrt(Math.random())*3;Q.push({x:Math.cos(p)*d,z:Math.sin(p)*d,baseY:.04+Math.random()*.3,size:1.2+Math.random()*1.7,opacity:.08+Math.random()*.13,phase:Math.random()*Jt,angle:Math.random()*Jt,alpha:0})}};it();let wt=ye(re(t.color),ue,.42);const lt=g=>{const h=Math.min(g,.05);for(const p of Q){const d=w(p.x),_=G(p.z),I=R(o,d,_),q=R(u,d,_),Z=R(m,d,_);p.x+=(q*.55+Math.cos(p.angle)*.05)*h,p.z+=(Z*.55+Math.sin(p.angle)*.05)*h;const j=Math.hypot(p.x,p.z);j>3.15&&(p.x=p.x/j*3.15,p.z=p.z/j*3.15);const V=kt(I/Zt,.3,2.1),tt=1-nt((j-2.2)/.95),ut=.82+.18*Math.sin(F*.23+p.phase),y=Math.max(.2,e.spread),et=1-qt(y*.82,y*1.02,j);p.alpha=kt(p.opacity*V*tt*ut*et*E(p.x,p.z),0,.7)*nt(t.opacity)}};lt(0),k();const ht=(g,h)=>{for(const p of l){if(p.strength<=.001||p.radius<=.001||p.open<=.001)continue;const d=e.tear*p.radius*p.strength*p.open;if(d<=.001)continue;const _=Nt(h,p.x,p.z),I=Math.max(.5,d*h.unit),q=Math.max(.5,I*Math.max(.02,h.squash));g.save(),g.globalCompositeOperation="destination-out",g.fillStyle="#000000",Ye(g,_.x,_.y,I,q,p.x,p.z),g.fill(),g.restore()}},$t=(g,h)=>{if(Q.length===0)return;const p=r.tint(r.cloud,Ne(wt));g.save(),g.globalCompositeOperation="source-over";for(const d of Q){if(d.alpha<=.004)continue;const _=Nt(h,d.x,d.z),I=d.size*h.unit,q=I*.58;if(I<1)continue;const Z=Fe(h,d.baseY+Math.sin(F*.18+d.phase)*.07),j=_.x-I/2,V=_.y+Z-q/2;j>h.width||j+I<0||V>h.height||V+q<0||(g.globalAlpha=d.alpha,g.drawImage(p,j,V,I,q))}g.restore()};return{apply(){wt=ye(re(t.color),ue,.42),t.scale!==O&&W(),Math.round(t.puffs)!==Q.length&&(it(),lt(0)),k()},gather(g,h,p){if(p<=.001)return;const d=v(g,h);d.x=g,d.z=h,d.used=++U,d.active=!0,d.suction=Math.max(d.suction,Math.min(1,p)),d.touched=!0},strike(g,h,p){if(p<=.001)return;const d=v(g,h),_=Math.min(1,p),I=d.strength<=.001&&d.blast<=0;d.x=g,d.z=h,d.used=++U,d.active=!0,d.suction=0,d.strength=I?_:Math.max(d.strength,_),d.burst=I?_:Math.max(d.burst,_),d.blast=Kt,d.open=0,d.radius=1,d.grip=be},hold(g,h){const p=A(g,h);!p||p.strength<=.001||(p.x=g,p.z=h,p.used=++U,p.grip=be,p.touched=!0)},release(g,h,p=1){const d=A(g,h);if(!d)return;const _=Math.min(1,Math.max(0,p));d.grip=0,d.heal=0,d.radius=1,d.strength=Math.max(d.strength,_),d.burst=Math.max(d.burst,_),d.blast=Kt,d.used=++U,d.active=!0},update(g){F+=g,K=Math.sin(F*.53)*.11+Math.sin(F*.19+1.3)*.06,D=Math.cos(F*.47+.7)*.11+Math.cos(F*.23+2.1)*.06;for(const h of l){if(h.suction>0&&(h.touched?h.touched=!1:(h.suction*=Math.exp(-g*3.5),h.suction<.002&&(h.suction=0)),h.suction>0&&$(h,Math.min(g,1/20))),h.blast>0){const p=Math.min(g,.05);X(h,p),h.blast=Math.max(0,h.blast-p)}h.strength>0&&(h.grip=Math.max(0,h.grip-g),h.open=Math.min(1,h.open+g/Le),h.grip>0?(h.heal=0,h.radius+=(t.hold-h.radius)*(1-Math.exp(-g*12))):(h.heal=Math.min(1,h.heal+g/t.life),h.radius=Math.pow(1-h.heal,1.25),h.heal>=1&&(h.radius=0,h.strength=0,h.active=!1)))}J(g),k(),lt(g)},draw(g,h){if(h.width<1||h.height<1||nt(t.opacity)<=.001)return;const d=B(h);if(!d||!a)return;d.clearRect(0,0,d.canvas.width,d.canvas.height),s&&(a.putImageData(S,0,0),s=!1);const _=kt(Math.round(t.layers),1,4);d.save(),d.globalCompositeOperation="source-over",d.translate(h.cx,h.cy),d.scale(h.unit,h.unit*Math.max(.02,h.squash)),d.rotate(h.yaw);for(let Z=0;Z<_;Z+=1){const j=_===1?0:Z/(_-1),V=(j-.5)*t.thickness*.9,tt=Math.sin(F*.07+Z*1.7)*.04;d.globalAlpha=nt(.55-j*.25),d.drawImage(n,-St/2,-St/2+V+tt,St,St)}d.restore(),ht(d,h);const I=Math.max(1,e.spread*h.unit);d.save(),d.globalCompositeOperation="destination-in",d.translate(h.cx,h.cy),d.scale(1,Math.max(.02,h.squash));const q=d.createRadialGradient(0,0,0,0,0,I);q.addColorStop(0,"rgba(255,255,255,1)"),q.addColorStop(.88,"rgba(255,255,255,1)"),q.addColorStop(1,"rgba(255,255,255,0)"),d.fillStyle=q,d.fillRect(-d.canvas.width,-d.canvas.height,d.canvas.width*2,d.canvas.height*2),d.restore(),g.save(),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.drawImage(i,0,0,h.width,h.height),g.restore(),$t(g,h)},dispose(){i&&(i.width=0,i.height=0),i=null,c=null,P=0,M=0,n.width=0,n.height=0,Q.length=0,l.length=0,o.fill(0),f.fill(0),u.fill(0),m.fill(0)}}}function Me(t,e,r,l){const o=Math.max(1,Math.floor(l)),f=new Float32Array(o*3),u=new Float32Array(o*3),m=new Float32Array(o),C=new Float32Array(o);for(let w=0;w<o;w+=1)m[w]=1,C[w]=1;let b=e,x=0;return{emit:(w,G,E,$,X,J)=>{for(let Y=0;Y<$;Y+=1){const L=x;x=(x+1)%o;const O=L*3;f[O]=w+(Math.random()-.5)*r.size,f[O+1]=G+(Math.random()-.5)*r.size,f[O+2]=E+(Math.random()-.5)*r.size;const W=Math.random()*Math.PI*2,n=(.25+Math.random()*.75)*J;u[O]=Math.cos(W)*n*X,u[O+1]=(.2+Math.random()*.8)*X,u[O+2]=Math.sin(W)*n*X,m[L]=0,C[L]=r.life*(.55+Math.random()*.9)}},apply(w){b=w},update:w=>{if(w<=0)return;const G=Math.exp(-r.drag*w);for(let E=0;E<o;E+=1){if(m[E]>=C[E])continue;const $=E*3;if(m[E]+=w,m[E]>=C[E]){m[E]=C[E];continue}u[$]*=G,u[$+1]=u[$+1]*G+r.rise*w,u[$+2]*=G,f[$]+=u[$]*w,f[$+1]+=u[$+1]*w,f[$+2]+=u[$+2]*w}},draw:(w,G)=>{const E=t.tint(t.mote,b),$=Math.max(1,r.size*G.unit*1.5),X=$/2,J=G.lift*G.unit;let Y=!1;for(let L=0;L<o;L+=1){if(m[L]>=C[L])continue;const O=L*3,W=m[L]/C[L],n=(1-W)*(1-W);if(n<=.004)continue;const a=Nt(G,f[O],f[O+2]),S=a.x,s=a.y-f[O+1]*J;S<-X||S>G.width+X||s<-X||s>G.height+X||(Y||(w.save(),w.globalCompositeOperation="lighter",Y=!0),w.globalAlpha=n,w.drawImage(E,S-X,s-X,$,$))}Y&&w.restore()},dispose(){f.fill(0),u.fill(0),m.fill(1),C.fill(1),x=0}}}const He=.3;function Ge(t,e,r,l,o,f,u,m,C,b,x){let v=0,A=0,R="idle",w=0,G=0,E=0,$=0,X=0,J=0,Y=!1,L=0,O=1,W=0,n=!1,a=0,S=o.impactSize*.5,s=0,i=0;const c=(k,F,K,D)=>{L+=k*K;const U=Math.floor(L);if(!(U<=0)){L-=U;for(let Q=0;Q<U;Q+=1){const it=.5+Math.random()*.5;e.emit(s,F+o.length*it,i,1,D,1.2)}}},P=(k,F)=>{$=k,W=F},M=()=>{R="idle",n=!1,W=0,a=0,O=1},B=()=>{R="pierce",w=0,J=0,X=$,G=1,E=1,O=1,S=o.impactSize*2.6,a=o.impactOpacity,u?.(),m?.(1,s,i),C?.release(s,i),b?.(s,i),e.emit(s,.05,i,Math.max(8,Math.round(r.burst*f)),r.speed,r.spread)};return{apply(){},start(){v=-l.half*3.4,A=l.half*1.25,R="charge",w=0,G=0,E=0,Y=!1,L=0,O=1,W=0,n=!1,a=0,S=o.impactSize*.5;const k=Math.max(.05,x?.()??o.impactRadiusMax),F=Math.min(o.impactRadiusMin,k),K=Math.max(F,Math.min(o.impactRadiusMax,k)),D=Math.random()*Math.PI*2,U=F+Math.sqrt(Math.random())*(K-F);s=Math.cos(D)*U,i=Math.sin(D)*U},pierce(){R==="idle"||R==="pierce"||R==="fade"||(R==="press"?B():Y=!0)},update(k){if(R==="idle")return;if(w+=k,R==="charge"){const D=Math.min(1,w/o.chargeTime);C?.gather(s,i,Math.pow(D,.55)),D>=1&&(R="descend",w=0,n=!0,P(A,1));return}let F=0,K=1;if(R==="pierce"||R==="fade"){J+=k;const D=Math.min(1,J/(o.pierceTime+o.fadeTime));F=X+(v-X)*(1-Math.pow(1-D,2.2))}if(R==="descend"){const D=Math.min(1,w/o.descendTime);F=A+(.02-A)*D*D,a=0,c(k,F,r.wake*f,r.speed*.16),D>=1&&(R="press",w=0,G=1,m?.(.9,s,i),C?.strike(s,i,.9))}else if(R==="press"){F=.02,O=.9+.1*Math.sin(w*47),m?.(.9,s,i),C?.hold(s,i),G=Math.max(0,G-k*4),a=o.impactOpacity*(.65+.35*Math.sin(w*18)),S=o.impactSize*(1+.08*Math.sin(w*12)),L+=k*r.wake*.3*f;const D=Math.floor(L);if(D>0&&(L-=D,e.emit(s,.05,i,D,r.speed*.3,1)),Y&&w>He){B();return}}else if(R==="pierce"){const D=Math.min(1,w/o.pierceTime);G=Math.max(0,1-D*1.4),E=Math.max(0,E-k*6),O=1,K=1-D*.2,c(k,F,r.wake*2.2*f,r.speed*.22),S=o.impactSize*(1+2.2*E),a=Math.min(1,o.impactOpacity*(1-D)*(.45+1.2*E)),D>=1&&(R="fade",w=0)}else{const D=Math.min(1,w/o.fadeTime);if(K=.8*Math.pow(1-D,1.5),a=0,D>=1){M();return}}P(F,K),R!=="press"&&R!=="pierce"&&(a=0)},draw(k,F){if(R==="idle"||R==="charge"||!n||W<=.002)return;const K=Nt(F,s,i),D=F.lift*F.unit,U=Math.min(Math.max(o.length,l.half*3)*D,F.height*4);if(U<1)return;const Q=K.y-$*D,it=Q-U,wt=Math.max(1,o.radius*F.unit*4.8),lt=Math.max(1,Math.min(o.coreRadius,o.radius)*F.unit*4.8),ht=t.tint(t.fire.shell,o.color),$t=t.tint(t.fire.core,o.coreColor),g=t.tint(t.glow,o.coreColor),h=a>.002?t.tint(t.glow,o.impactColor):null;k.save(),k.globalCompositeOperation="lighter",k.globalAlpha=.5*W*O,k.drawImage(ht,K.x-wt/2,it,wt,U),k.globalAlpha=.95*W*O,k.drawImage($t,K.x-lt/2,it,lt,U);const p=Math.max(1,o.radius*14*F.unit*(1+G*.5));if(k.globalAlpha=.95*W,k.drawImage(g,K.x-p/2,Q-p/2,p,p),h){const d=Math.max(1,S*F.unit*2);k.globalAlpha=Math.min(1,a),k.drawImage(h,K.x-d,K.y-d,d*2,d*2)}k.restore()},dispose(){M(),Y=!1,s=0,i=0}}}function Xe(t,e,r,l,o,f,u,m,C){let b=0,x=0,v="idle",A=0,R=0,w=0,G=b,E=0,$=!1,X=0,J=!1;const Y=(O,W)=>{G=O,E=W},L=(O,W)=>{X+=O*r.wake*.55*f;const n=Math.floor(X);if(!(n<=0)){X-=n;for(let a=0;a<n;a+=1){const S=.65+Math.random()*.35;e.emit(R,W-o.length*S,w,1,r.speed*.12,1.4)}}};return{apply(){},start(){b=-l.half*1.15,x=l.half*1.15,v="rise",A=0,X=0,J=!1,$=!0;const O=Math.max(.05,C?.()??o.radiusMax),W=Math.min(o.radiusMin,O),n=Math.max(W,Math.min(o.radiusMax,O)),a=Math.random()*Math.PI*2,S=W+Math.sqrt(Math.random())*(n-W);R=Math.cos(a)*S,w=Math.sin(a)*S,Y(b,1)},update(O){if(v==="idle")return;if(A+=O,v==="rise"){const a=Math.min(1,A/o.riseTime),S=b+(x-b)*a;Y(S,1),L(O,S),!J&&S>=0&&(J=!0,u?.(.18,R,w),m?.strike(R,w,.18)),a>=1&&(v="fade",A=0);return}const W=Math.min(1,A/o.fadeTime),n=x+W*1.6;Y(n,1-W),L(O,n),W>=1&&(v="idle",$=!1,E=0)},draw(O,W){if(!$||E<=.002)return;const n=Nt(W,R,w),a=n.y-G*W.lift*W.unit,S=Math.max(1,o.length*W.lift*W.unit),s=Math.max(1,o.radius*W.unit*4.4),i=Math.max(1,Math.min(o.coreRadius,o.radius)*W.unit*4.4),c=t.tint(t.launch.shell,o.color),P=t.tint(t.launch.core,o.coreColor),M=t.tint(t.glow,o.coreColor);O.save(),O.globalCompositeOperation="lighter",O.globalAlpha=.55*E,O.drawImage(c,n.x-s/2,a,s,S),O.globalAlpha=.95*E,O.drawImage(P,n.x-i/2,a,i,S);const B=Math.max(1,o.radius*14*W.unit);O.globalAlpha=.95*E,O.drawImage(M,n.x-B/2,a-B/2,B,B),O.restore()},dispose(){v="idle",$=!1,E=0,R=0,w=0,G=b}}}const Be=(t,e)=>({...t,radius:t.radius*e,coreRadius:t.coreRadius*e,length:t.length*e}),Ze=(t,e)=>({...t,radius:t.radius*e,coreRadius:t.coreRadius*e,length:t.length*e,impactSize:t.impactSize*e});function le(t,e,r,l,o=1,f,u,m,C){const b=o===1?l.launch:Be(l.launch,o),x=o===1?l.beam:Ze(l.beam,o),v=()=>{const E=Math.max(l.field.radius,l.beam.impactSize,l.film.tear)+.1;return Math.max(.05,l.film.spread-E)},A=Xe(t,e.launch,l.motes,r,b,o,u,m,v),R=Ge(t,e.fire,l.motes,r,x,o,f,u,m,C,v);let w=0,G=!1;return{launch(){A.start(),w=b.riseTime,G=!1},launchOnly(){G=!1,w=0,A.start()},strikeOnly(){G=!1,w=0,R.start()},pierce(){G=!0,R.pierce()},apply(){o!==1&&(Object.assign(b,l.launch),b.radius*=o,b.coreRadius*=o,b.length*=o,Object.assign(x,l.beam),x.radius*=o,x.coreRadius*=o,x.length*=o,x.impactSize*=o)},update(E){A.update(E),w>0&&(w-=E,w<=0&&(w=0,R.start(),G&&R.pierce())),R.update(E)},draw(E,$){A.draw(E,$),R.draw(E,$)},dispose(){A.dispose(),R.dispose()}}}function te(t,e,r){const l=document.createElement("canvas");l.width=t,l.height=e;const o=l.getContext("2d");return o&&r(o),l}function jt(t){const e=t.width??64,r=t.height??256,l=t.softness??1.8,o=t.falloff??1,f=t.tail??.22,u=t.taper??0,m=t.headAt==="top";return te(e,r,C=>{const b=C.createImageData(e,r);for(let x=0;x<r;x+=1){const v=1-x/(r-1),A=m?v:1-v,R=f+(1-f)*Math.pow(A,o),w=1-u+u*Math.pow(A,1.1);for(let G=0;G<e;G+=1){const E=Math.pow(Math.max(0,1-Math.abs(G/(e-1)*2-1)/w),l),$=(x*e+G)*4;b.data[$]=255,b.data[$+1]=255,b.data[$+2]=255,b.data[$+3]=Math.round(nt(E*R)*255)}}C.putImageData(b,0,0)})}function Ke(t=128){return te(t,t,e=>{const r=t/2,l=e.createRadialGradient(r,r,0,r,r,r);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.22,"rgba(214,246,255,0.8)"),l.addColorStop(.55,"rgba(140,220,255,0.22)"),l.addColorStop(1,"rgba(120,200,255,0)"),e.fillStyle=l,e.fillRect(0,0,t,t)})}function je(t=64){return te(t,t,e=>{const r=t/2,l=e.createRadialGradient(r,r,0,r,r,r);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.35,"rgba(255,255,255,0.7)"),l.addColorStop(.72,"rgba(255,255,255,0.16)"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(0,0,t,t)})}function Je(t=256){const e=t/2;let r=5370791;const l=()=>(r=(r*1664525+1013904223)%4294967296,r/4294967296);return te(t,t,o=>{o.clearRect(0,0,t,t);for(let u=0;u<9;u+=1){const m=l()*Math.PI*2,C=l()*t*.18,b=e+Math.cos(m)*C,x=e+Math.sin(m)*C,v=t*(.18+l()*.2),A=o.createRadialGradient(b,x,0,b,x,v);A.addColorStop(0,"rgba(255,255,255,0.34)"),A.addColorStop(.55,"rgba(255,255,255,0.14)"),A.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=A,o.fillRect(0,0,t,t)}o.globalCompositeOperation="destination-in";const f=o.createRadialGradient(e,e,0,e,e,e);f.addColorStop(0,"rgba(255,255,255,1)"),f.addColorStop(.55,"rgba(255,255,255,0.9)"),f.addColorStop(.82,"rgba(255,255,255,0.35)"),f.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=f,o.fillRect(0,0,t,t),o.globalCompositeOperation="source-over"})}function Ue(t){const e=Ke(128),r=je(),l=Je(),o={shell:jt({headAt:"top",softness:1.8,falloff:t.launch.falloff,tail:.05,taper:.6}),core:jt({headAt:"top",softness:3.2,falloff:t.launch.falloff*.6,tail:.12,taper:.75})},f={shell:jt({headAt:"bottom",softness:1.9,falloff:t.beam.falloff,tail:.03,taper:.15}),core:jt({headAt:"bottom",softness:3.6,falloff:t.beam.falloff*.6,tail:.04,taper:.2})},u=new WeakMap,m=new Map;let C=0;const b=(v,A)=>{let R=u.get(v);R===void 0&&(R=C,C+=1,u.set(v,R));const w=`${R}:${A}`,G=m.get(w);if(G)return G;if(m.size>64){const X=m.keys().next().value;X!==void 0&&m.delete(X)}const E=document.createElement("canvas");E.width=v.width,E.height=v.height;const $=E.getContext("2d");return $&&($.drawImage(v,0,0),$.globalCompositeOperation="source-in",$.fillStyle=A,$.fillRect(0,0,E.width,E.height)),m.set(w,E),E},x=()=>{m.clear()};return{glow:e,mote:r,cloud:l,launch:o,fire:f,tint:b,clearTints:x,dispose(){x();for(const v of[e,r,l,o.shell,o.core,f.shell,f.core])v.width=0,v.height=0}}}const Ve=t=>Array.from({length:t},()=>({x:Math.random(),y:Math.random(),size:.4+Math.random()*1.5,brightness:.18+Math.random()*.7,phase:Math.random()*Math.PI*2}));function Qe(t,e){const r=Ue(t),l={half:9},o=Ee(t),f=qe(t.fog,t.film,r),u=s=>({gather:(i,c,P)=>f.gather(i,c,P*s),strike:(i,c,P)=>f.strike(i,c,P*s),hold:(i,c)=>f.hold(i,c),release:(i,c)=>f.release(i,c,s)}),m={launch:Me(r,t.launch.color,t.motes,320),fire:Me(r,t.beam.impactColor,t.motes,640)},C=le(r,m,l,t,1,()=>e?.(t.beam.impactKick),(s,i,c)=>{i!==void 0&&c!==void 0&&o.stress(s,i,c)},u(1),(s,i)=>o.tear(s,i)),b=()=>le(r,m,l,t,1,()=>e?.(t.beam.impactKick),(s,i,c)=>{i!==void 0&&c!==void 0&&o.stress(s,i,c)},u(1),(s,i)=>o.tear(s,i)),x=16,v=new Map;let A=0;const R=()=>{if(v.size>=x){const c=v.keys().next().value;c!==void 0&&(v.get(c)?.dispose(),v.delete(c))}A+=1;const s=`test-main:${A}`,i=b();return v.set(s,i),i},w=new Map,G=t.subagent.max,E=(s=t.subagent.scale)=>le(r,m,l,t,s,()=>e?.(t.beam.impactKick*s),(i,c,P)=>{c!==void 0&&P!==void 0&&o.stress(i,c,P)},u(s),(i,c)=>o.tear(i,c,s)),$=s=>{const i=w.get(s);i&&(i.dispose(),w.delete(s))},X=s=>{const i=w.get(s);if(i)return i;if(w.size>=G){const P=w.keys().next().value;P!==void 0&&$(P)}const c=E();return w.set(s,c),c},J=16,Y=new Map,L=[];let O=0;const W=()=>{if(Y.size>=J){const c=Y.keys().next().value;c!==void 0&&(Y.get(c)?.dispose(),Y.delete(c))}O+=1;const s=`test:${O}`,i=E();return Y.set(s,i),i},n=Ve(150),a=(s,i)=>{const c=Math.max(i.width,i.height)*.75,P=s.createRadialGradient(i.cx,i.cy-i.height*.08,0,i.cx,i.cy-i.height*.08,c);P.addColorStop(0,"rgba(70, 150, 220, 0.10)"),P.addColorStop(.45,"rgba(40, 90, 150, 0.05)"),P.addColorStop(1,"rgba(0, 0, 0, 0)"),s.save(),s.globalCompositeOperation="lighter",s.fillStyle=P,s.fillRect(0,0,i.width,i.height);for(const M of n){const B=.75+.25*Math.sin(i.time*.8+M.phase),k=M.brightness*B,F=i.cx+(M.x-.5)*i.width*1.15,K=i.cy+(M.y-.5)*i.height*1.15;s.globalAlpha=k,s.fillStyle=M.brightness>.62?"#cfeeff":"#7fb8e8",s.beginPath(),s.arc(F,K,M.size,0,Math.PI*2),s.fill()}s.restore()},S=(s,i)=>{C.draw(s,i);for(const c of v.values())c.draw(s,i);for(const c of w.values())c.draw(s,i);for(const c of Y.values())c.draw(s,i)};return{launch(){C.launch()},beamPierce(){C.pierce()},subagentStarted(s){X(s).launch()},subagentEnded(s){w.get(s)?.pierce()},testFromBelow(){R().launchOnly()},testFromAbove(){const s=R();s.strikeOnly(),L.push({strike:s,in:t.beam.chargeTime+t.beam.descendTime+.9})},testSubagentBelow(){W().launchOnly()},testSubagentAbove(){const s=W();s.strikeOnly(),L.push({strike:s,in:t.beam.chargeTime+t.beam.descendTime+.9})},apply(s){we(t,s),f.apply(),m.launch.apply(t.launch.color),m.fire.apply(t.beam.impactColor),C.apply();for(const i of v.values())i.apply();for(const i of w.values())i.apply();for(const i of Y.values())i.apply()},update(s,i){l.half=Math.max(6,i.height/(2*Math.max(.001,i.unit*i.lift))+1.5),C.update(s);for(let c=L.length-1;c>=0;c-=1){const P=L[c];P.in-=s,!(P.in>0)&&(P.strike.pierce(),L.splice(c,1))}for(const c of v.values())c.update(s);for(const c of w.values())c.update(s);for(const c of Y.values())c.update(s);m.launch.update(s),m.fire.update(s),f.update(s),o.update(s)},draw(s,i){a(s,i),o.draw(s,i),f.draw(s,i),S(s,i),m.launch.draw(s,i),m.fire.draw(s,i)},dispose(){for(const s of v.values())s.dispose();for(const s of w.values())s.dispose();for(const s of Y.values())s.dispose();v.clear(),w.clear(),Y.clear(),L.length=0,C.dispose(),m.launch.dispose(),m.fire.dispose(),f.dispose(),o.dispose(),r.dispose(),n.length=0}}}function ta(t,e){const r=t.getContext("2d",{alpha:!0});if(!r)return null;const l=r;l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high";let o=Math.min(window.devicePixelRatio||1,2),f=1,u=1;const m=(x,v)=>{if(x<1||v<1)return;const A=Math.min(window.devicePixelRatio||1,2),R=Math.max(1,Math.round(x*A)),w=Math.max(1,Math.round(v*A));if(o===A&&t.width===R&&t.height===w){f=x,u=v;return}f=x,u=v,o=A,t.width=R,t.height=w,l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high"};m(t.clientWidth||1,t.clientHeight||1);const C=new Oe(e.camera),b=Qe(e,x=>C.kick(x));return{controls:C,resize(x,v){m(x,v)},setFocus(x,v){C.focus(x,v)},launch(){b.launch()},beamPierce(){b.beamPierce()},subagentStarted(x){b.subagentStarted(x)},subagentEnded(x){b.subagentEnded(x)},testFromBelow(){b.testFromBelow()},testFromAbove(){b.testFromAbove()},testSubagentBelow(){b.testSubagentBelow()},testSubagentAbove(){b.testSubagentAbove()},apply(x){b.apply(x)},render(x,v){C.update(v);const A=C.viewport(f,u,x);b.update(v,A),l.setTransform(o,0,0,o,0,0),l.clearRect(0,0,f,u),b.draw(l,A)},dispose(){b.dispose(),t.width=0,t.height=0}}}var ea=z.template("<label class=csg-row><span class=csg-row-name></span><span class=csg-row-value></span><input class=csg-range type=range>"),aa=z.template('<label class="csg-row csg-row--color"><span class=csg-row-name></span><input class=csg-color type=color>'),oa=z.template('<div class=csg-settings><div class=csg-settings-head><span class=csg-settings-title>Настройки</span><div class=csg-tests><button type=button class=csg-test title="Тест: луч снизу">↑</button><button type=button class=csg-test title="Тест: луч сверху">↓</button><button type=button class="csg-test csg-test--sub"title="Тест: сабагентный луч снизу · можно нажимать много раз">S↑</button><button type=button class="csg-test csg-test--sub"title="Тест: сабагентный луч сверху · можно нажимать много раз">S↓</button><button type=button title="A: периодически выпускать случайные лучи">A</button></div></div><div class=csg-tabs><button type=button>Мембр.</button><button type=button>Поле</button><button type=button>Туман</button><button type=button>Луч</button><button type=button>Искры</button><button type=button>Сцена</button></div><div class=csg-settings-body></div><div class=csg-settings-foot><span>В конфиг</span><button type=button class=csg-reset>Сброс'),na=z.template("<div class=csg-fallback>Canvas 2D недоступен"),sa=z.template(`<div class=csg><style>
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

.csg-settings {
  position: absolute;
  top: 39px;
  left: 8px;
  right: auto;
  z-index: 2;
  width: min(236px, calc(100% - 16px));
  max-height: calc(100% - 47px);
  display: flex;
  flex-direction: column;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.22));
  border-radius: 10px;
  background: var(--v2-background-bg-layer-01, rgba(2, 9, 18, 0.9));
  backdrop-filter: blur(9px);
  box-shadow: var(--v2-elevation-floating, 0 14px 34px rgba(0, 0, 0, 0.5));
  color: var(--v2-text-text-muted, #9fc9ee);
  font: 10px/1.25 ui-monospace, SFMono-Regular, Menlo, monospace;
  cursor: default;
}

.csg-settings-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 7px;
  border-bottom: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.12));
}

.csg-settings-title {
  font-size: 9px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--v2-text-text-faint, #6f9cc4);
}

.csg-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
  padding: 5px 7px 0;
}

.csg-tab {
  padding: 2px 4px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: transparent;
  color: var(--v2-text-text-faint, #5e83ad);
  font: inherit;
  font-size: 9px;
  cursor: pointer;
}

.csg-tab:hover {
  color: var(--v2-text-text-base, #eafaff);
  border-color: var(--v2-border-border-base, rgba(120, 200, 255, 0.24));
}

.csg-tab--on {
  color: var(--v2-text-text-base, #eafaff);
  border-color: var(--v2-border-border-strong, rgba(150, 220, 255, 0.4));
  background: var(--v2-background-bg-layer-03, rgba(20, 40, 62, 0.75));
}

.csg-settings-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px 7px 7px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.csg-row {
  display: grid;
  grid-template-columns: 62px minmax(0, 1fr) 27px;
  align-items: center;
  gap: 0 5px;
  min-height: 17px;
}

.csg-row-name {
  overflow: hidden;
  color: var(--v2-text-text-muted, #8db6da);
  font-size: 9px;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.csg-row-value {
  color: var(--v2-text-text-faint, #5e83ad);
  font-size: 9px;
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.csg-range {
  grid-column: 2;
  width: 100%;
  height: 12px;
  margin: 0;
  accent-color: var(--v2-background-bg-accent, #58b8ff);
  cursor: pointer;
}

.csg-row--color {
  grid-template-columns: 1fr auto;
  min-height: 19px;
}

.csg-row--color .csg-row-name {
  font-size: 9px;
}

.csg-color {
  width: 34px;
  height: 16px;
  padding: 0;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.28));
  border-radius: 4px;
  background: transparent;
  cursor: pointer;
}

.csg-color::-webkit-color-swatch-wrapper {
  padding: 2px;
}

.csg-color::-webkit-color-swatch {
  border: none;
  border-radius: 3px;
}

.csg-settings-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 4px 7px;
  border-top: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.12));
  color: var(--v2-text-text-faint, #46688a);
  font-size: 8px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.csg-reset {
  padding: 2px 6px;
  border-radius: 5px;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.26));
  background: transparent;
  color: var(--v2-text-text-muted, #9fc9ee);
  font: inherit;
  font-size: 8px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}

.csg-reset:hover {
  border-color: var(--v2-border-border-strong, rgba(150, 220, 255, 0.6));
  color: var(--v2-text-text-base, #eafaff);
}
</style><canvas class=csg-canvas>`);const ra=t=>{const e=String(t),r=e.indexOf(".");return r<0?0:e.length-r-1};function bt(t){const e=()=>t.value.toFixed(ra(t.step));return(()=>{var r=ea(),l=r.firstChild,o=l.nextSibling,f=o.nextSibling;return z.insert(l,()=>t.label),z.insert(o,e),f.$$input=u=>t.onChange(Number(u.currentTarget.value)),z.effect(u=>{var m=t.hint,C=t.min,b=t.max,x=t.step;return m!==u.e&&z.setAttribute(r,"title",u.e=m),C!==u.t&&z.setAttribute(f,"min",u.t=C),b!==u.a&&z.setAttribute(f,"max",u.a=b),x!==u.o&&z.setAttribute(f,"step",u.o=x),u},{e:void 0,t:void 0,a:void 0,o:void 0}),z.effect(()=>f.value=t.value),r})()}function ce(t){return(()=>{var e=aa(),r=e.firstChild,l=r.nextSibling;return z.insert(r,()=>t.label),l.$$input=o=>t.onChange(o.currentTarget.value),z.effect(()=>l.value=t.value),e})()}function ia(t){const e=Dt.usePlugin(),[r,l]=at.createSignal(!1),[o,f]=at.createSignal("film"),u=()=>t.settingsOpen?.()??!1,[m,C]=at.createSignal(Ot(T));let b,x,v=null;const[A,R]=at.createSignal(!1);let w;const G=()=>{const M=Math.random();M<.34?v?.testFromBelow():M<.68?v?.testFromAbove():M<.84?v?.testSubagentBelow():v?.testSubagentAbove()},E=()=>{w=setTimeout(()=>{w=void 0,A()&&(G(),E())},1100+Math.random()*1500)},$=()=>{w!==void 0&&(clearTimeout(w),w=void 0)},X=()=>{const M=!A();R(M),$(),M&&(G(),E())};at.onCleanup($);const J=.8,Y=(M,B=b?.clientWidth??460)=>{const k=u();M?.setFocus(k?Math.min(112,B*.24):0,k?J:1)};at.createEffect(()=>Y(v));let L=Ot(T),O=Ot(T),W,n=!1;const a=async()=>{try{if(!await e.client.rpc(he).save({config:JSON.stringify(Ot(L))}))throw new Error("config not written");n=!1}catch{if(n)return;n=!0;try{e.toast.show({title:"Не удалось сохранить настройки"})}catch{}}},S=()=>{W!==void 0&&clearTimeout(W),W=setTimeout(()=>{W=void 0,a()},220)},s=()=>{W!==void 0&&(clearTimeout(W),W=void 0,a())},i=()=>{C(Ot(L)),v?.apply(L),S()},c=(M,B,k)=>{const F=L[M];F[B]=k,i()},P=()=>{we(L,O),i()};return at.onMount(()=>{if(!x||!b)return;const M=b,B=x,k=[];let F=null,K=!1,D=0,U=performance.now(),Q=!0;const it=()=>{D!==0&&(cancelAnimationFrame(D),D=0)};(async()=>{let lt=T;try{lt=ve(JSON.parse(await e.client.rpc(he).config({})))}catch{}if(K)return;L=lt,O=Ot(lt),C(Ot(lt));const ht=ta(B,lt);if(!ht){l(!0);return}F=ht,v=ht,Y(ht);const $t=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches??!1;ht.controls.driftEnabled=!$t;const g=y=>{const et=Math.min(.05,(y-U)/1e3);U=y,F?.render(y/1e3,et),D=requestAnimationFrame(g)},h=()=>{D===0&&(U=performance.now(),D=requestAnimationFrame(g))},p=()=>{const y=M.getBoundingClientRect();F?.resize(y.width,y.height),Y(F,y.width)},d=new ResizeObserver(p);d.observe(M),p(),k.push(()=>d.disconnect());const _=new IntersectionObserver(y=>{Q=y.some(et=>et.isIntersecting),Q&&!document.hidden?h():it()});_.observe(M),k.push(()=>_.disconnect());const I=()=>{document.hidden?it():Q&&h()};document.addEventListener("visibilitychange",I),k.push(()=>document.removeEventListener("visibilitychange",I)),h();const q=new Set;let Z=t.session?.();const j=async()=>{if(!Z)return;const y=Z;try{const et=await e.client.session.list({});if(Z!==y)return;const st=et.data,ft=new Map(st.map(rt=>[rt.id,rt])),pt=rt=>{const Mt=new Set;let gt=ft.get(rt);for(;gt?.parentID&&!Mt.has(gt.parentID);){if(gt.parentID===y)return!0;Mt.add(gt.parentID),gt=ft.get(gt.parentID)}return!1};for(const rt of st)pt(rt.id)&&q.add(rt.id)}catch{}};j();const V=new AbortController,tt=()=>V.abort();e.signal.addEventListener("abort",tt),(async()=>{for(;!V.signal.aborted;){try{for await(const y of e.client.event.subscribe({types:["session.created","session.step.started","session.step.ended","session.step.failed","session.idle"],signal:V.signal})){const et=t.session?.();if(et!==Z&&(Z=et,q.clear(),j()),y.type==="session.created"){const ft=y.data.parentID;ft&&Z&&(ft===Z||q.has(ft))&&q.add(y.data.sessionID);continue}if(!Q||document.hidden||!Z)continue;const st="sessionID"in y.data?y.data.sessionID:void 0;st&&(st===Z?y.type==="session.step.started"?ht.launch():ht.beamPierce():q.has(st)&&(y.type==="session.step.started"?ht.subagentStarted(st):ht.subagentEnded(st)))}}catch{if(V.signal.aborted)return}if(V.signal.aborted)return;await new Promise(y=>setTimeout(y,1e3))}})(),k.push(()=>{e.signal.removeEventListener("abort",tt),V.abort()})})(),at.onCleanup(s),at.onCleanup(()=>{K=!0,v=null,it();for(const lt of k.reverse())lt();F?.dispose()})}),(()=>{var M=sa(),B=M.firstChild,k=B.nextSibling,F=b;typeof F=="function"?z.use(F,M):b=M;var K=x;return typeof K=="function"?z.use(K,k):x=k,z.insert(M,z.createComponent(at.Show,{get when(){return u()},get children(){var D=oa(),U=D.firstChild,Q=U.firstChild,it=Q.nextSibling,wt=it.firstChild,lt=wt.nextSibling,ht=lt.nextSibling,$t=ht.nextSibling,g=$t.nextSibling,h=U.nextSibling,p=h.firstChild,d=p.nextSibling,_=d.nextSibling,I=_.nextSibling,q=I.nextSibling,Z=q.nextSibling,j=h.nextSibling,V=j.nextSibling,tt=V.firstChild,ut=tt.nextSibling;return wt.$$click=()=>v?.testFromBelow(),lt.$$click=()=>v?.testFromAbove(),ht.$$click=()=>v?.testSubagentBelow(),$t.$$click=()=>v?.testSubagentAbove(),g.$$click=X,p.$$click=()=>f("film"),d.$$click=()=>f("field"),_.$$click=()=>f("fog"),I.$$click=()=>f("beam"),q.$$click=()=>f("motes"),Z.$$click=()=>f("scene"),z.insert(j,z.createComponent(at.Show,{get when(){return o()==="film"},get children(){return[z.createComponent(bt,{label:"Свечение",get value(){return m().film.opacity},min:0,max:1,step:.01,onChange:y=>c("film","opacity",y)}),z.createComponent(bt,{label:"Размах",get value(){return m().film.spread},min:.5,max:10,step:.1,onChange:y=>c("film","spread",y)}),z.createComponent(bt,{label:"Разрыв",get value(){return m().film.tear},min:.05,max:3,step:.01,onChange:y=>c("film","tear",y)}),z.createComponent(ce,{label:"Цвет",get value(){return m().film.color},onChange:y=>c("film","color",y)})]}}),null),z.insert(j,z.createComponent(at.Show,{get when(){return o()==="field"},get children(){return[z.createComponent(bt,{label:"Прогиб",get value(){return m().field.wobble},min:0,max:.3,step:.005,onChange:y=>c("field","wobble",y)}),z.createComponent(bt,{label:"Радиус",get value(){return m().field.radius},min:.2,max:6,step:.05,onChange:y=>c("field","radius",y)}),z.createComponent(bt,{label:"Память",get value(){return m().field.memory},min:.1,max:10,step:.1,onChange:y=>c("field","memory",y)})]}}),null),z.insert(j,z.createComponent(at.Show,{get when(){return o()==="fog"},get children(){return[z.createComponent(bt,{label:"Плотность",get value(){return m().fog.density},min:0,max:2,step:.01,onChange:y=>c("fog","density",y)}),z.createComponent(bt,{label:"Непрозр.",get value(){return m().fog.opacity},min:0,max:1,step:.01,onChange:y=>c("fog","opacity",y)}),z.createComponent(ce,{label:"Цвет",get value(){return m().fog.color},onChange:y=>c("fog","color",y)})]}}),null),z.insert(j,z.createComponent(at.Show,{get when(){return o()==="beam"},get children(){return[z.createComponent(bt,{label:"Заряд",get value(){return m().beam.chargeTime},min:.1,max:8,step:.1,onChange:y=>c("beam","chargeTime",y)}),z.createComponent(bt,{label:"Толщина",get value(){return m().beam.radius},min:.01,max:1,step:.005,onChange:y=>c("beam","radius",y)}),z.createComponent(bt,{label:"Вспышка",get value(){return m().beam.impactSize},min:.05,max:3,step:.01,onChange:y=>c("beam","impactSize",y)}),z.createComponent(ce,{label:"Цвет",get value(){return m().beam.color},onChange:y=>c("beam","color",y)})]}}),null),z.insert(j,z.createComponent(at.Show,{get when(){return o()==="motes"},get children(){return[z.createComponent(bt,{label:"Размер",get value(){return m().motes.size},min:.005,max:.4,step:.005,onChange:y=>c("motes","size",y)}),z.createComponent(bt,{label:"Жизнь",get value(){return m().motes.life},min:.15,max:5,step:.05,onChange:y=>c("motes","life",y)})]}}),null),z.insert(j,z.createComponent(at.Show,{get when(){return o()==="scene"},get children(){return[z.createComponent(bt,{label:"Субагенты",get value(){return m().subagent.scale},min:.1,max:1,step:.01,onChange:y=>c("subagent","scale",y)}),z.createComponent(bt,{label:"Дрейф",get value(){return m().camera.drift},min:0,max:.5,step:.005,onChange:y=>c("camera","drift",y)})]}}),null),ut.$$click=P,z.effect(y=>{var et=`csg-test csg-test--auto${A()?" csg-test--on":""}`,st=A(),ft=`csg-tab${o()==="film"?" csg-tab--on":""}`,pt=`csg-tab${o()==="field"?" csg-tab--on":""}`,rt=`csg-tab${o()==="fog"?" csg-tab--on":""}`,Mt=`csg-tab${o()==="beam"?" csg-tab--on":""}`,gt=`csg-tab${o()==="motes"?" csg-tab--on":""}`,Rt=`csg-tab${o()==="scene"?" csg-tab--on":""}`;return et!==y.e&&z.className(g,y.e=et),st!==y.t&&z.setAttribute(g,"aria-pressed",y.t=st),ft!==y.a&&z.className(p,y.a=ft),pt!==y.o&&z.className(d,y.o=pt),rt!==y.i&&z.className(_,y.i=rt),Mt!==y.n&&z.className(I,y.n=Mt),gt!==y.s&&z.className(q,y.s=gt),Rt!==y.h&&z.className(Z,y.h=Rt),y},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),D}}),null),z.insert(M,z.createComponent(at.Show,{get when(){return r()},get children(){return na()}}),null),z.effect(D=>{var U=`${t.compact?0:m().panel.minHeight}px`,Q=`linear-gradient(180deg, var(--v2-background-bg-base, ${m().panel.background[0]}) 0%, var(--v2-background-bg-layer-01, ${m().panel.background[1]}) 60%, var(--v2-background-bg-deep, ${m().panel.background[2]}) 100%)`;return U!==D.e&&z.setStyleProperty(M,"min-height",D.e=U),Q!==D.t&&z.setStyleProperty(M,"background",D.t=Q),D},{e:void 0,t:void 0}),M})()}z.delegateEvents(["input","click"]);var la=z.template(`<div class=csf role=dialog style="max-width:calc(100vw - 16px);max-height:calc(100vh - 16px)"><style>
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
  cursor: grab;
}

.csf:active {
  cursor: grabbing;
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
</style><div class=csf-tools><button type=button>⚙</button><button type=button class=csf-tool>×</button></div><div class=csf-resize role=separator></div><div class=csf-body>`);const ee=460,ae=300,xt=16,Ce="2d-stargate:floating-position",ke="2d-stargate:floating-size",ze="2d-stargate:open",ca=()=>{try{const t=localStorage.getItem(ze);return t===null?!0:t==="1"}catch{return!0}},[da,ha]=at.createSignal(ca()),fe=da,Vt=t=>{ha(t);try{localStorage.setItem(ze,t?"1":"0")}catch{}},Qt=(t,e,r)=>Math.min(r,Math.max(e,t)),ua=()=>{try{const t=localStorage.getItem(Ce);if(!t)return null;const e=JSON.parse(t);return typeof e.x!="number"||typeof e.y!="number"||!Number.isFinite(e.x)||!Number.isFinite(e.y)?null:{x:e.x,y:e.y}}catch{return null}},de=t=>{try{localStorage.setItem(Ce,JSON.stringify(t))}catch{}},Ht=(t,e)=>{const r=Math.max(100,window.innerWidth-xt*2),l=Math.max(100,window.innerHeight-xt*2),o=Math.min(e.w,r),f=Math.min(e.h,l);return{w:Qt(Math.round(t.w),o,r),h:Qt(Math.round(t.h),f,l)}},fa=t=>{const e=()=>Ht({w:ee,h:ae},t);try{const r=localStorage.getItem(ke);if(!r)return e();const l=JSON.parse(r);return typeof l.w!="number"||typeof l.h!="number"||!Number.isFinite(l.w)||!Number.isFinite(l.h)?e():Ht({w:l.w,h:l.h},t)}catch{return e()}},ma=t=>{try{localStorage.setItem(ke,JSON.stringify(t))}catch{}},xe=(t=ee,e=ae)=>({x:Math.max(xt,window.innerWidth-t-xt),y:Math.max(xt,window.innerHeight-e-xt)}),Lt=(t,e=ee,r=ae)=>({x:Qt(t.x,xt,Math.max(xt,window.innerWidth-e-xt)),y:Qt(t.y,xt,Math.max(xt,window.innerHeight-r-xt))});function pa(){const t=Dt.usePlugin();let e,r=null,l=null;const[o,f]=at.createSignal({w:T.window.minWidth,h:T.window.minHeight}),[u,m]=at.createSignal(fa(o())),[C,b]=at.createSignal(Lt(ua()??xe(u().w,u().h),u().w,u().h)),[x,v]=at.createSignal(!1),A=()=>t.sessions.current()?.id??"";at.onMount(()=>{(async()=>{try{const J=ve(JSON.parse(await t.client.rpc(he).config({}))),Y={w:J.window.minWidth,h:J.window.minHeight};f(Y);const L=Ht(u(),Y);m(L),b(O=>Lt(O,L.w,L.h))}catch{}})();const $=()=>{const J=Ht(u(),o());m(J),b(Y=>Lt(Y,J.w,J.h))};$();const X=J=>{J.key==="Escape"&&Vt(!1)};window.addEventListener("resize",$),window.addEventListener("keydown",X),at.onCleanup(()=>{window.removeEventListener("resize",$),window.removeEventListener("keydown",X),r?.(),l?.()})});const R=$=>{if($.button!==0)return;$.preventDefault(),$.stopPropagation();const X=C(),J=$.clientX-X.x,Y=$.clientY-X.y,L=$.pointerId,O=S=>{S.pointerId===L&&(S.preventDefault(),b(Lt({x:S.clientX-J,y:S.clientY-Y},e?.offsetWidth??ee,e?.offsetHeight??ae)))},W=()=>{window.removeEventListener("pointermove",O,!0),window.removeEventListener("pointerup",n,!0),window.removeEventListener("pointercancel",n,!0),r===W&&(r=null)},n=S=>{S.pointerId===L&&(W(),de(C()))};r?.(),r=W,window.addEventListener("pointermove",O,!0),window.addEventListener("pointerup",n,!0),window.addEventListener("pointercancel",n,!0);const a=$.target;if(a instanceof Element)try{a.setPointerCapture(L)}catch{}},w=$=>{if($.button!==0)return;$.preventDefault(),$.stopPropagation();const X={x:$.clientX,y:$.clientY,w:u().w,h:u().h},J=$.pointerId,Y=n=>{if(n.pointerId!==J)return;n.preventDefault();const a=Ht({w:X.w+n.clientX-X.x,h:X.h+n.clientY-X.y},o());m(a),b(S=>Lt(S,a.w,a.h))},L=()=>{window.removeEventListener("pointermove",Y,!0),window.removeEventListener("pointerup",O,!0),window.removeEventListener("pointercancel",O,!0),l===L&&(l=null)},O=n=>{n.pointerId===J&&(L(),ma(u()),de(C()))};l?.(),l=L,window.addEventListener("pointermove",Y,!0),window.addEventListener("pointerup",O,!0),window.addEventListener("pointercancel",O,!0);const W=$.target;if(W instanceof Element)try{W.setPointerCapture(J)}catch{}},G=()=>{const $=Lt(xe(u().w,u().h),u().w,u().h);b($),de($)},E=$=>{const X=$.target;return X instanceof Element&&!!X.closest("button, input, textarea, select, a, label, .csg-settings, .csf-resize")};return(()=>{var $=la(),X=$.firstChild,J=X.nextSibling,Y=J.firstChild,L=Y.nextSibling,O=J.nextSibling,W=O.nextSibling;$.$$dblclick=a=>{E(a)||G()},$.$$pointerdown=a=>{E(a)||R(a)};var n=e;return typeof n=="function"?z.use(n,$):e=$,Y.$$click=()=>v(!x()),Y.$$pointerdown=a=>a.stopPropagation(),L.$$click=()=>Vt(!1),L.$$pointerdown=a=>a.stopPropagation(),O.$$pointerdown=w,z.insert(W,z.createComponent(ia,{session:A,compact:!0,settingsOpen:x})),z.effect(a=>{var S=`${C().x}px`,s=`${C().y}px`,i=`${u().w}px`,c=`${u().h}px`,P=t.t("panel.title"),M=`csf-tool${x()?" csf-tool--on":""}`,B=t.t("window.settings"),k=t.t("window.settings"),F=x(),K=t.t("window.close"),D=t.t("window.close"),U=t.t("window.resize"),Q=t.t("window.resize");return S!==a.e&&z.setStyleProperty($,"left",a.e=S),s!==a.t&&z.setStyleProperty($,"top",a.t=s),i!==a.a&&z.setStyleProperty($,"width",a.a=i),c!==a.o&&z.setStyleProperty($,"height",a.o=c),P!==a.i&&z.setAttribute($,"aria-label",a.i=P),M!==a.n&&z.className(Y,a.n=M),B!==a.s&&z.setAttribute(Y,"title",a.s=B),k!==a.h&&z.setAttribute(Y,"aria-label",a.h=k),F!==a.r&&z.setAttribute(Y,"aria-pressed",a.r=F),K!==a.d&&z.setAttribute(L,"title",a.d=K),D!==a.l&&z.setAttribute(L,"aria-label",a.l=D),U!==a.u&&z.setAttribute(O,"aria-label",a.u=U),Q!==a.c&&z.setAttribute(O,"title",a.c=Q),a},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0}),$})()}function ga(){return z.createComponent(at.Show,{get when(){return fe()},get children(){return z.createComponent(z.Portal,{get mount(){return document.body},get children(){return z.createComponent(pa,{})}})}})}z.delegateEvents(["pointerdown","dblclick","click"]);const ba=Dt.Plugin.define({...Re,setup(t){const e=()=>{if(fe()){Vt(!1);return}if(!t.sessions.current()){t.toast.show({title:t.t("toast.noSession")});return}Vt(!0)};t.add(Dt.Command,()=>({id:"open",title:t.t("command.open"),description:t.t("command.open.description"),keywords:"2d stargate панель окно",group:t.t("panel.title"),section:"navigation",bind:"mod+shift+alt+d",run:e})),t.add(Dt.MenuItem,()=>({menu:"session.panel",id:"main",title:t.t("panel.title"),icon:"grid-plus",opened:fe(),run:e})),t.add(Dt.Slot,{at:"window.bottom",render:()=>z.createComponent(ga,{})})}});exports.default=ba;
