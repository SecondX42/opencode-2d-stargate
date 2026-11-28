"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const C=require("solid-js/web"),_t=require("@opencode/plugin/gui"),at=require("solid-js"),Lt=require("effect"),Ce=require("@opencode/plugin/rpc"),ke=_t.Plugin.define({i18n:{en:{"command.open":"Open 2D stargate","command.open.description":"Show or hide the floating 2D stargate window","panel.title":"2D stargate","toast.noSession":"Open a session to show the stargate","window.close":"Close","window.settings":"Settings"},ru:{"command.open":"Открыть 2D stargate","command.open.description":"Показать или скрыть плавающее окно 2D stargate","panel.title":"2D stargate","toast.noSession":"Откройте сессию, чтобы показать stargate","window.close":"Закрыть","window.settings":"Настройки"}}}),A={panel:{minHeight:250,background:["#02060d","#000409","#000206"]},film:{color:"#7fdcff",opacity:.36,spread:4.6,tear:.55,tearLife:1.2},beam:{color:"#ff6f24",coreColor:"#fff4dc",radius:.075,coreRadius:.032,length:6.5,chargeTime:1.4,descendTime:.14,pierceTime:.45,fadeTime:.35,impactKick:.09,falloff:.9,impactColor:"#ffb877",impactSize:.55,impactOpacity:.9,impactRadiusMin:.2,impactRadiusMax:8},launch:{color:"#7fdcff",coreColor:"#eafcff",radius:.06,coreRadius:.026,length:2.4,riseTime:.3,fadeTime:.12,falloff:1.2,radiusMin:.2,radiusMax:8},subagent:{scale:.45,max:4},motes:{size:.075,life:1.2,burst:56,speed:1.25,spread:.8,drag:1.8,rise:.55,wake:80},field:{wobble:.1,radius:1.9,speed:46,damping:4.5,memory:2.6},fog:{color:"#aac6da",opacity:.68,density:.46,life:4,gather:1.2,hold:.6,scale:1.1,layers:3,thickness:.34,thicken:1,relax:.5,damp:3,puffs:44},camera:{zoom:1,minZoom:.6,maxZoom:1.8,drift:.12,driftSpeed:.35}};function xe(t,e){const s=t,l=e;for(const a of Object.keys(l)){const f=l[a],x=s[a]??={};for(const h of Object.keys(f)){const k=f[h];x[h]=Array.isArray(k)?[...k]:k}}}function Ot(t){return{panel:{...t.panel,background:[...t.panel.background]},film:{...t.film},beam:{...t.beam},launch:{...t.launch},subagent:{...t.subagent},motes:{...t.motes},field:{...t.field},fog:{...t.fog},camera:{...t.camera}}}const q=(t,e,s,l)=>{const a=typeof t=="number"?t:Number(t);return Number.isFinite(a)?Math.min(s,Math.max(e,a)):l},Wt=(t,e,s,l)=>Math.round(q(t,e,s,l)),It=(t,e)=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t.trim())?t.trim().toLowerCase():e,$e=(t,e)=>{const s=(Array.isArray(t)?t:[]).map(l=>It(l,e[0])).slice(0,8);return s.length?s:[...e]},wt=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:{};function Re(t){const e=wt(t),s=wt(e.panel),l=wt(e.film),a=wt(e.beam),f=wt(e.launch),x=wt(e.subagent),h=wt(e.motes),k=wt(e.field),g=wt(e.fog),$=wt(e.camera),v=$e(s.background,A.panel.background);for(;v.length<3;)v.push(v[v.length-1]);const b=q($.minZoom,.2,4,A.camera.minZoom),R=Math.max(b,q($.maxZoom,.3,6,A.camera.maxZoom)),M=q($.zoom,b,R,A.camera.zoom),O=q(a.radius,.01,1,A.beam.radius),I=Math.min(O,q(a.coreRadius,.004,1,A.beam.coreRadius)),D=q(a.impactRadiusMin,0,8,A.beam.impactRadiusMin),j=Math.max(D,q(a.impactRadiusMax,0,8,A.beam.impactRadiusMax)),L=q(f.radius,.01,1,A.launch.radius),H=Math.min(L,q(f.coreRadius,.004,1,A.launch.coreRadius)),W=q(f.radiusMin,0,8,A.launch.radiusMin),G=Math.max(W,q(f.radiusMax,0,8,A.launch.radiusMax));return{panel:{minHeight:q(s.minHeight,200,900,A.panel.minHeight),background:v},film:{color:It(l.color,A.film.color),opacity:q(l.opacity,0,1,A.film.opacity),spread:q(l.spread,.5,10,A.film.spread),tear:q(l.tear,.05,3,A.film.tear),tearLife:q(l.tearLife,.2,6,A.film.tearLife)},beam:{color:It(a.color,A.beam.color),coreColor:It(a.coreColor,A.beam.coreColor),radius:O,coreRadius:I,length:q(a.length,.5,12,A.beam.length),chargeTime:q(a.chargeTime,.1,8,A.beam.chargeTime),descendTime:q(a.descendTime,.05,5,A.beam.descendTime),pierceTime:q(a.pierceTime,.05,5,A.beam.pierceTime),fadeTime:q(a.fadeTime,.05,5,A.beam.fadeTime),impactKick:q(a.impactKick,0,.4,A.beam.impactKick),falloff:q(a.falloff,.1,6,A.beam.falloff),impactColor:It(a.impactColor,A.beam.impactColor),impactSize:q(a.impactSize,.05,3,A.beam.impactSize),impactOpacity:q(a.impactOpacity,0,1,A.beam.impactOpacity),impactRadiusMin:D,impactRadiusMax:j},launch:{color:It(f.color,A.launch.color),coreColor:It(f.coreColor,A.launch.coreColor),radius:L,coreRadius:H,length:q(f.length,.5,12,A.launch.length),riseTime:q(f.riseTime,.05,5,A.launch.riseTime),fadeTime:q(f.fadeTime,.05,5,A.launch.fadeTime),falloff:q(f.falloff,.1,6,A.launch.falloff),radiusMin:W,radiusMax:G},subagent:{scale:q(x.scale,.1,1,A.subagent.scale),max:Wt(x.max,1,12,A.subagent.max)},motes:{size:q(h.size,.005,.4,A.motes.size),life:q(h.life,.15,5,A.motes.life),burst:Wt(h.burst,0,400,A.motes.burst),speed:q(h.speed,0,8,A.motes.speed),spread:q(h.spread,0,3,A.motes.spread),drag:q(h.drag,0,12,A.motes.drag),rise:q(h.rise,-3,6,A.motes.rise),wake:q(h.wake,0,400,A.motes.wake)},field:{wobble:q(k.wobble,0,.3,A.field.wobble),radius:q(k.radius,.2,6,A.field.radius),speed:q(k.speed,1,200,A.field.speed),damping:q(k.damping,.1,30,A.field.damping),memory:q(k.memory,.1,10,A.field.memory)},fog:{color:It(g.color,A.fog.color),opacity:q(g.opacity,0,1,A.fog.opacity),density:q(g.density,0,2,A.fog.density),life:q(g.life,.3,8,A.fog.life),gather:q(g.gather,0,2,A.fog.gather),hold:q(g.hold,0,1,A.fog.hold),scale:q(g.scale,.2,8,A.fog.scale),layers:Wt(g.layers,1,4,A.fog.layers),thickness:q(g.thickness,0,1.5,A.fog.thickness),thicken:q(g.thicken,0,3,A.fog.thicken),relax:q(g.relax,.05,3,A.fog.relax),damp:q(g.damp,.5,12,A.fog.damp),puffs:Wt(g.puffs,0,80,A.fog.puffs)},camera:{zoom:M,minZoom:b,maxZoom:R,drift:q($.drift,0,1.5,A.camera.drift),driftSpeed:q($.driftSpeed,0,4,A.camera.driftSpeed)}}}const Gt=Lt.Schema.toStandardSchemaV1,ue=Ce.Rpc.define({id:"2d-stargate",methods:{config:{input:Gt(Lt.Schema.Struct({})),output:Gt(Lt.Schema.String)},save:{input:Gt(Lt.Schema.Struct({config:Lt.Schema.String})),output:Gt(Lt.Schema.Boolean)}},events:{}}),he=(t,e,s)=>Math.min(s,Math.max(e,t)),Te=10,Ae=.98,ae=Math.PI/4,Ut=.5,Ie=Math.sqrt(1-Ut*Ut);class ze{driftEnabled=!0;options;shake=0;insetX=0;goalInsetX=0;scale=1;goalScale=1;constructor(e){this.options=e}update(e){const s=1-Math.exp(-e*8);this.insetX+=(this.goalInsetX-this.insetX)*s,this.scale+=(this.goalScale-this.scale)*s,this.shake*=Math.exp(-e*16),this.shake<5e-4&&(this.shake=0)}kick(e){this.shake=Math.max(this.shake,e)}focus(e,s){this.goalInsetX=e,this.goalScale=he(s,.3,2)}viewport(e,s,l){const a=s/Math.max(.02,Ut),x=Math.min(e,a)*Ae/Te*he(this.options.zoom,this.options.minZoom,this.options.maxZoom)*this.scale,h=this.driftEnabled?this.options.drift:0,k=Math.sin(l*this.options.driftSpeed)*h*x,g=Math.cos(l*this.options.driftSpeed*.83+.7)*h*x*.7,$=this.shake*x,v=(Math.random()-.5)*$,b=(Math.random()-.5)*$;return{width:e,height:s,cx:e/2+this.insetX+k+v,cy:s/2+g+b,unit:x,yaw:ae,cosYaw:Math.cos(ae),sinYaw:Math.sin(ae),squash:Ut,lift:Ie,time:l}}}const Ct=(t,e,s)=>t<e?e:t>s?s:t,nt=t=>Ct(t,0,1),Nt=(t,e,s)=>{const l=nt((s-t)/(e-t));return l*l*(3-2*l)},Bt=(t,e,s)=>{let l=Math.imul(t|0,374761393)+Math.imul(e|0,668265263)+Math.imul(s|0,1447);return l=Math.imul(l^l>>>13,1274126177),l^=l>>>16,(l>>>0)/4294967296},fe=t=>t*t*(3-2*t);function ve(t,e,s=0){const l=Math.floor(t),a=Math.floor(e),f=fe(t-l),x=fe(e-a),h=Bt(l,a,s),k=Bt(l+1,a,s),g=Bt(l,a+1,s),$=Bt(l+1,a+1,s),v=h+(k-h)*f,b=g+($-g)*f;return v+(b-v)*x}function Et(t,e,s=4,l=0){let a=0,f=.5,x=1,h=0;for(let k=0;k<s;k+=1)a+=f*ve(t*x,e*x,l+k*97),h+=f,x*=2.03,f*=.5;return h>0?a/h:0}function Yt(t,e,s){return{x:t.cx+(e*t.cosYaw-s*t.sinYaw)*t.unit,y:t.cy+(e*t.sinYaw+s*t.cosYaw)*t.squash*t.unit}}function Pe(t,e){return-e*t.lift*t.unit}const zt=Math.PI*2,Ft={r:255,g:255,b:255},qt=t=>{const e=/^#?([0-9a-f]{6})$/i.exec(t.trim());if(!e)return Ft;const s=parseInt(e[1],16);return{r:s>>16&255,g:s>>8&255,b:s&255}},ot=(t,e)=>`rgba(${t.r},${t.g},${t.b},${nt(e)})`,Dt=(t,e,s)=>({r:Math.round(t.r+(e.r-t.r)*s),g:Math.round(t.g+(e.g-t.g)*s),b:Math.round(t.b+(e.b-t.b)*s)}),oe=(t,e,s,l,a,f,x)=>{t.beginPath();for(let k=0;k<30;k+=1){const g=k/30*zt,v=1+(Et(Math.cos(g)*2.3+f*4.7,Math.sin(g)*2.3+x*4.7,3,19)-.5)*.46,b=e+Math.cos(g)*l*v,R=s+Math.sin(g)*a*v;k===0?t.moveTo(b,R):t.lineTo(b,R)}t.closePath()};function Oe(t){const e=t.film,s=t.field,l=t.beam,a=Math.max(1,t.subagent.max+3),f=Array.from({length:a},()=>({x:0,z:0,amount:0,memory:0,used:0})),x=Array.from({length:a},()=>({x:0,z:0,age:0,scale:1,used:0,active:!1,open:0,heal:0,radius:0}));let h=0,k=0,g=null,$=null,v=0,b=0;const R=n=>{g||(g=document.createElement("canvas"),$=g.getContext("2d"));const i=Math.max(1,Math.round(n.width)),T=Math.max(1,Math.round(n.height));return(i!==v||T!==b)&&(g.width=i,g.height=T,v=i,b=T),$},M=(n,i,T)=>{n.save(),n.translate(i.cx,i.cy),n.scale(i.unit,i.unit*Math.max(.02,i.squash)),n.rotate(i.yaw),T(n),n.restore()},O=(n,i)=>{const T=qt(e.color),o=nt(e.opacity),r=Math.max(.05,e.spread*i.unit);n.save(),n.translate(i.cx,i.cy),n.scale(1,Math.max(.02,i.squash));const d=n.createRadialGradient(0,0,0,0,0,r);d.addColorStop(0,ot(T,.13*o)),d.addColorStop(.42,ot(T,.085*o)),d.addColorStop(.74,ot(T,.045*o)),d.addColorStop(1,ot(T,0)),n.fillStyle=d,n.fillRect(-r,-r,r*2,r*2),n.restore()},I=(n,i)=>{const T=Math.max(.05,e.spread*i.unit);n.save(),n.globalCompositeOperation="destination-in",n.translate(i.cx,i.cy),n.scale(1,Math.max(.02,i.squash));const o=n.createRadialGradient(0,0,0,0,0,T);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.55,"rgba(255,255,255,0.96)"),o.addColorStop(.86,"rgba(255,255,255,0.42)"),o.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=o,n.fillRect(-i.width*2,-i.height*2,i.width*4,i.height*4),n.restore()},D=(n,i)=>{const T=Math.max(.05,e.spread*i.unit);if(T<4)return;n.save(),n.translate(i.cx,i.cy),n.scale(1,Math.max(.02,i.squash));const o=n.createRadialGradient(0,0,0,0,0,T);o.addColorStop(0,"rgba(2, 8, 16, 0.9)"),o.addColorStop(.72,"rgba(2, 8, 16, 0.78)"),o.addColorStop(.94,"rgba(2, 8, 16, 0.42)"),o.addColorStop(1,"rgba(2, 8, 16, 0)"),n.fillStyle=o,n.beginPath(),n.arc(0,0,T,0,zt),n.fill(),n.restore()},j=(n,i)=>{const T=qt(e.color),o=nt(e.opacity),r=Math.max(.05,e.spread*i.unit);if(r<4)return;const d=r*Math.max(.02,i.squash),P=Math.max(4,r*.12),S=i.cx,X=i.cy;n.save(),n.beginPath(),n.ellipse(S,X,r,d,0,0,Math.PI,!1),n.lineTo(S-r,X+P),n.ellipse(S,X+P,r,d,0,Math.PI,0,!0),n.closePath();const w=n.createLinearGradient(0,X,0,X+P+d);w.addColorStop(0,ot(T,.22*o)),w.addColorStop(.45,"rgba(2,12,22,0.86)"),w.addColorStop(1,"rgba(0,4,8,0.95)"),n.fillStyle=w,n.fill(),n.strokeStyle=ot(Dt(T,Ft,.18),.24*o),n.lineWidth=Math.max(1,i.unit*.01),n.beginPath(),n.ellipse(S,X+P,r,d,0,0,Math.PI,!1),n.stroke(),n.restore()},L=(n,i)=>{const T=qt(e.color),o=nt(e.opacity),r=Math.max(.05,e.spread*i.unit),d=Math.max(.02,i.squash);if(r<4)return;n.save(),n.globalCompositeOperation="lighter",n.save(),n.translate(i.cx,i.cy),n.scale(1,d);const P=n.createRadialGradient(0,0,r*.9,0,0,r*1.08);P.addColorStop(0,ot(T,0)),P.addColorStop(.45,ot(T,.16*o)),P.addColorStop(.72,ot(Dt(T,Ft,.35),.28*o)),P.addColorStop(1,ot(T,0)),n.fillStyle=P,n.beginPath(),n.arc(0,0,r*1.08,0,zt),n.fill(),n.restore(),n.strokeStyle=ot(Dt(T,Ft,.3),.32*o),n.lineWidth=Math.max(1,i.unit*.015),n.beginPath(),n.ellipse(i.cx,i.cy,r*.975,r*.975*d,0,0,zt),n.stroke(),n.strokeStyle=ot(T,.14*o),n.lineWidth=Math.max(1,i.unit*.006),n.beginPath(),n.ellipse(i.cx,i.cy,r*.92,r*.92*d,0,0,zt),n.stroke();const S=9;n.strokeStyle=ot(Dt(T,Ft,.5),.3*o),n.lineWidth=Math.max(1,i.unit*.018);for(let X=0;X<S;X+=1){const w=X/S*zt-Math.PI/2,F=r*.94,U=r*1.015;n.beginPath(),n.moveTo(i.cx+Math.cos(w)*F,i.cy+Math.sin(w)*F*d),n.lineTo(i.cx+Math.cos(w)*U,i.cy+Math.sin(w)*U*d),n.stroke()}n.restore()},H=(n,i)=>{const T=nt(e.opacity),o=qt(l.impactColor),r=Dt(o,Ft,.55),d=Math.max(.2,s.radius),P=i.time;for(const S of f)S.memory<=.002||M(n,i,X=>{X.globalCompositeOperation="destination-out";const w=X.createRadialGradient(S.x,S.z,0,S.x,S.z,d*.92),F=nt((.08+s.wobble*1.4)*S.memory);w.addColorStop(0,`rgba(0,0,0,${F})`),w.addColorStop(.55,`rgba(0,0,0,${F*.45})`),w.addColorStop(1,"rgba(0,0,0,0)"),X.fillStyle=w,X.fillRect(S.x-d,S.z-d,d*2,d*2)});for(const S of f){if(S.amount<=.002)continue;const X=Math.min(1.6,S.amount);M(n,i,w=>{w.globalCompositeOperation="lighter";const F=.68+.32*Math.sin(P*s.speed+S.x*1.7+S.z*2.3),U=d*(.58+.1*F),E=w.createRadialGradient(S.x,S.z,0,S.x,S.z,U);E.addColorStop(0,ot(o,.5*X*T*F)),E.addColorStop(.34,ot(o,.22*X*T*F)),E.addColorStop(1,ot(o,0)),w.fillStyle=E,w.fillRect(S.x-U,S.z-U,U*2,U*2),w.lineCap="round";for(let V=0;V<2;V+=1){const Q=((P*s.speed*.018+V*.52+S.x*.11+S.z*.17)%1+1)%1,it=d*(.12+Q*.88),xt=(1-Q)*(1-Q);w.globalAlpha=nt(xt*X*.6),w.strokeStyle=ot(r,.9),w.lineWidth=.012+.012*(1-Q),w.beginPath(),w.arc(S.x,S.z,it,0,zt),w.stroke()}})}for(const S of f){if(S.memory<=.002)continue;const X=nt(S.memory);M(n,i,w=>{w.globalCompositeOperation="lighter";const F=d*1.12,U=w.createRadialGradient(S.x,S.z,0,S.x,S.z,F);U.addColorStop(0,ot(o,.09*X*T)),U.addColorStop(1,ot(o,0)),w.fillStyle=U,w.fillRect(S.x-F,S.z-F,F*2,F*2),w.lineCap="round";for(let E=0;E<3;E+=1){const V=ve(S.x*3.1+E*7.3,S.z*3.1-E*5.1,41),Q=P*.26*(E%2===0?1:-1)+E*1.9+V*zt,it=d*(.3+E*.16);w.globalAlpha=nt(.14*X),w.strokeStyle=ot(r,1),w.lineWidth=.009+E*.004,w.beginPath(),w.arc(S.x,S.z,it,Q,Q+1.35+V*.7),w.stroke()}})}},W=(n,i)=>{const T=nt(e.opacity),o=Dt(qt(l.impactColor),Ft,.62);for(const r of x){if(!r.active||r.radius<=.001)continue;const d=Yt(i,r.x,r.z),P=Math.max(.5,r.radius*i.unit),S=Math.max(.5,P*Math.max(.02,i.squash)),X=nt(r.open*r.heal);n.save(),n.globalCompositeOperation="destination-out",n.fillStyle="#000000",oe(n,d.x,d.y,P,S,r.x,r.z),n.fill(),n.globalCompositeOperation="lighter",oe(n,d.x,d.y,P*1.16+1,S*1.16+1,r.x,r.z),n.strokeStyle=ot(o,.16*X*T),n.lineWidth=Math.max(2,(P+S)*.16),n.stroke(),oe(n,d.x,d.y,P*1.04+.5,S*1.04+.5,r.x,r.z),n.strokeStyle=ot(o,.62*X*T),n.lineWidth=Math.max(1,(P+S)*.045),n.stroke(),n.restore()}};return{stress:(n,i,T)=>{if(n<=5e-4)return;let o=f[0],r=1/0;for(const d of f){const P=Math.hypot(d.x-i,d.z-T);P<r&&(r=P,o=d)}r>.6&&(o=f.reduce((d,P)=>P.used<d.used?P:d,f[0]),o.amount=0,o.memory=0),o.x=i,o.z=T,o.used=++h,o.amount=Math.max(o.amount,n),n>=.6&&(o.memory=1)},tear:(n,i,T=1)=>{let o,r=1/0;for(const d of x){if(!d.active)continue;const P=Math.hypot(d.x-n,d.z-i);P<r&&(r=P,o=d)}(!o||r>.6)&&(o=x.find(d=>!d.active)),o||(o=x.reduce((d,P)=>P.used<d.used?P:d,x[0])),o.x=n,o.z=i,o.age=0,o.scale=T,o.used=++k,o.active=!0,o.open=0,o.heal=1,o.radius=0},apply(){},update(n){if(!(n<=0)){for(const i of f)i.amount<=5e-4?i.amount=0:i.amount*=Math.exp(-n*s.damping),i.memory*=Math.exp(-n/Math.max(.1,s.memory)),i.memory<.002&&(i.memory=0);for(const i of x)i.active&&(i.age+=n,i.open=Math.min(1,i.age/.1),i.heal=1-Nt(.35,e.tearLife,i.age),i.radius=e.tear*i.scale*i.open*i.heal,i.age>=e.tearLife&&(i.active=!1,i.open=0,i.heal=0,i.radius=0))}},draw(n,i){if(i.width<1||i.height<1)return;const T=R(i);T&&(T.clearRect(0,0,T.canvas.width,T.canvas.height),O(T,i),I(T,i),L(T,i),H(T,i),W(T,i),j(n,i),D(n,i),n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=1,n.drawImage(g,0,0,i.width,i.height),n.restore())},dispose(){g&&(g.width=0,g.height=0),g=null,$=null,v=0,b=0,f.length=0,x.length=0}}}const Fe=6,vt=10,me=.12,N=128,Mt=vt/N,Xt=.5,Ee=1.6,Ht=.34,_e=.14,De=.55,jt=Math.PI*2,le={r:255,g:255,b:255},ne=t=>{const e=/^#?([0-9a-f]{6})$/i.exec(t.trim());if(!e)return le;const s=parseInt(e[1],16);return{r:s>>16&255,g:s>>8&255,b:s&255}},ge=(t,e,s)=>({r:Math.round(t.r+(e.r-t.r)*s),g:Math.round(t.g+(e.g-t.g)*s),b:Math.round(t.b+(e.b-t.b)*s)}),Le=t=>`rgb(${t.r},${t.g},${t.b})`,Ye=(t,e,s,l,a,f,x)=>{t.beginPath();for(let k=0;k<30;k+=1){const g=k/30*jt,v=1+(Et(Math.cos(g)*2.3+f*4.7,Math.sin(g)*2.3+x*4.7,3,19)-.5)*.46,b=e+Math.cos(g)*l*v,R=s+Math.sin(g)*a*v;k===0?t.moveTo(b,R):t.lineTo(b,R)}t.closePath()},se=()=>{let t=new Float32Array(N*N);for(let a=0;a<t.length;a+=1)t[a]=Math.random()*2-1;let e=new Float32Array(N*N);for(let a=0;a<3;a+=1){for(let x=0;x<N;x+=1)for(let h=0;h<N;h+=1){let k=0,g=0;for(let $=-2;$<=2;$+=1){const v=Math.min(N-1,Math.max(0,x+$));for(let b=-2;b<=2;b+=1){const R=Math.min(N-1,Math.max(0,h+b));k+=t[v*N+R],g+=1}}e[x*N+h]=k/g}const f=t;t=e,e=f}let s=0;for(const a of t)s=Math.max(s,Math.abs(a));const l=s>0?1/s:0;for(let a=0;a<t.length;a+=1)t[a]*=l;return t};function qe(t,e,s){const l=Array.from({length:Fe},()=>({x:0,z:0,suction:0,radius:0,strength:0,burst:0,blast:0,open:0,grip:0,heal:0,touched:!1,used:0,active:!1})),a=new Float32Array(N*N).fill(Xt),f=new Float32Array(N*N),x=new Float32Array(N*N),h=new Float32Array(N*N),k=se(),g=se(),$=se(),v=(p,u)=>{let m=l[0],c=1/0;for(const z of l){const Y=Math.hypot(z.x-p,z.z-u);Y<c&&(c=Y,m=z)}if(c<.45)return m;const _=l.find(z=>!z.active);return _||l.reduce((z,Y)=>Y.used<z.used?Y:z,l[0])},b=(p,u)=>{let m=null,c=1/0;for(const _ of l){const z=Math.hypot(_.x-p,_.z-u);z<c&&(c=z,m=_)}return c<.6?m:null},R=(p,u,m)=>{const c=Ct(u,0,N-1),_=Ct(m,0,N-1),z=Math.floor(c),Y=Math.floor(_),Z=z<N-1?z+1:z,K=Y<N-1?Y+1:Y,J=c-z,tt=_-Y,ht=p[Y*N+z],y=p[Y*N+Z],et=p[K*N+z],st=p[K*N+Z];return(ht+(y-ht)*J)*(1-tt)+(et+(st-et)*J)*tt},M=p=>(p+vt/2)/Mt-.5,O=p=>(p+vt/2)/Mt-.5,I=(p,u)=>{let m=1;for(const c of l){if(c.strength<=.001||c.radius<=.001)continue;const _=p-c.x,z=u-c.z,Y=Math.hypot(_,z),Z=Math.atan2(z,_),K=R($,M(p),O(u)),J=e.tear*c.radius*c.strength*c.open*(1+.12*Math.sin(Z*5+F*.8)+.45*K),tt=nt((Y-J*.9)/Math.max(1e-4,J*.25)),ht=tt*tt*(3-2*tt),y=nt(J/.18),et=y*y*(3-2*y);m*=1-(1-ht)*et}return m},D=(p,u)=>{const m=M(p.x+U),c=O(p.z+E),_=2.1/Mt,z=.4+Ct(t.thicken,0,3)*.6,Y=p.suction*t.gather*5*u*z,Z=p.suction*t.gather*2.4*u*z,K=Math.max(0,Math.ceil(m-_)),J=Math.min(N-1,Math.floor(m+_)),tt=Math.max(0,Math.ceil(c-_)),ht=Math.min(N-1,Math.floor(c+_));for(let y=tt;y<=ht;y+=1){const et=y-c;for(let st=K;st<=J;st+=1){const ft=st-m,gt=Math.hypot(ft,et);if(gt>_||gt<1e-4)continue;const rt=y*N+st,yt=k[rt],pt=g[rt],Tt=gt*Mt,ee=Math.max(.16,.6*(1+.55*yt)),ct=Math.min(1,Tt/ee),At=ct*ct*(3-2*ct),mt=(1-gt/_)**2*At,$t=.65+.7*(.5+.5*yt),dt=.75+.6*(.5+.5*pt),Pt=ft/gt,St=et/gt;x[rt]+=(-St*Y*dt-Pt*Z*$t)*mt,h[rt]+=(Pt*Y*dt-St*Z*$t)*mt}}},j=(p,u)=>{const m=1-p.blast/Ht,c=p.burst*Math.pow(1-m,.7);if(c<=.002)return;const _=M(p.x),z=O(p.z),Y=Math.pow(Ct(p.strength,.16,1),.7),Z=Math.max(.32,e.tear*.95)*Y,K=Z+Math.max(.2,e.tear*.9)*Y,J=Math.max(.2,e.tear*.7)*Y,tt=(K+J)/Mt,ht=K-J,y=K+J,et=26*c*u,st=Math.min(1,u/Ht*2.4),ft=Math.max(0,Math.ceil(_-tt)),gt=Math.min(N-1,Math.floor(_+tt)),rt=Math.max(0,Math.ceil(z-tt)),yt=Math.min(N-1,Math.floor(z+tt));let pt=0;for(let ct=rt;ct<=yt;ct+=1){const At=ct-z;for(let mt=ft;mt<=gt;mt+=1){const $t=mt-_,dt=Math.hypot($t,At);if(dt>tt)continue;const Pt=(1-dt/tt)**2,St=ct*N+mt;if(dt>1e-4&&(x[St]+=$t/dt*et*Pt,h[St]+=At/dt*et*Pt),dt*Mt<=Z){const de=a[St]*st;a[St]-=de,pt+=de}}}if(pt<=0)return;let Tt=0;for(let ct=rt;ct<=yt;ct+=1){const At=ct-z;for(let mt=ft;mt<=gt;mt+=1){const $t=mt-_,dt=Math.hypot($t,At)*Mt;dt<ht||dt>y||(Tt+=1-Math.abs(dt-K)/J)}}if(Tt<=0)return;const ee=pt/Tt*2;for(let ct=rt;ct<=yt;ct+=1){const At=ct-z;for(let mt=ft;mt<=gt;mt+=1){const $t=mt-_,dt=Math.hypot($t,At)*Mt;if(dt<ht||dt>y)continue;const Pt=1-Math.abs(dt-K)/J,St=ct*N+mt;a[St]=Math.min(Ee,a[St]+ee*Pt)}}},L=p=>{const u=Math.min(p,.05),m=Math.exp(-u*t.damp),c=Math.exp(-u*t.relax),_=u/Mt;for(let z=0;z<N;z+=1)for(let Y=0;Y<N;Y+=1){const Z=z*N+Y,K=Y-x[Z]*_,J=z-h[Z]*_,tt=R(a,K,J);f[Z]=Xt+(tt-Xt)*c,x[Z]*=m,h[Z]*=m}a.set(f)},H=new Float32Array(N*N),W=new Float32Array(N*N);let G=Number.NaN;for(let p=0;p<N;p+=1)for(let u=0;u<N;u+=1){const m=(u+.5)*Mt-vt/2,c=(p+.5)*Mt-vt/2;W[p*N+u]=Nt(4.4,2.4,Math.hypot(m,c))}const B=()=>{const p=Ct(t.scale,.2,8);G=t.scale;for(let u=0;u<N;u+=1)for(let m=0;m<N;m+=1){const c=(m+.5)*Mt-vt/2,_=(u+.5)*Mt-vt/2,z=c*p,Y=_*p,Z=Et(z*.42+4.7,Y*.42-2.3,3,5),K=Et(z+Z*1.15+7.1,Y+Z*.9-3.8,4,17),J=Et(z*1.9-Z*.7-5.2,Y*1.9+1.9,3,31),tt=Et(z*4.1+2.6,Y*4.1-6.4,2,43),ht=Et(z*.3-3.2,Y*.3+8.5,3,59),y=K*.62+J*.26+tt*.12,et=Nt(.24,.7,y)*Nt(.12,.62,ht+.24);H[u*N+m]=.28+.72*et}};B();const n=document.createElement("canvas");n.width=N,n.height=N;const i=n.getContext("2d"),T=i?.createImageData(N,N)??new ImageData(N,N);let o=!0,r=null,d=null,P=0,S=0;const X=p=>{r||(r=document.createElement("canvas"),d=r.getContext("2d"));const u=Math.max(1,Math.round(p.width)),m=Math.max(1,Math.round(p.height));return(u!==P||m!==S)&&(r.width=u,r.height=m,P=u,S=m),d},w=()=>{const p=ne(t.color),u=Math.max(0,t.density)*nt(t.opacity)*De,m=T.data;for(let c=0;c<N*N;c+=1){const _=nt(u*a[c]*H[c]*W[c]),z=c*4;m[z]=p.r,m[z+1]=p.g,m[z+2]=p.b,m[z+3]=Math.round(_*255)}o=!0};let F=0,U=0,E=0,V=0;const Q=[],it=()=>{const p=Ct(Math.round(t.puffs),0,80);Q.length=0;for(let u=0;u<p;u+=1){const m=Math.random()*jt,c=Math.sqrt(Math.random())*3;Q.push({x:Math.cos(m)*c,z:Math.sin(m)*c,baseY:.04+Math.random()*.3,size:1.2+Math.random()*1.7,opacity:.08+Math.random()*.13,phase:Math.random()*jt,angle:Math.random()*jt,alpha:0})}};it();let xt=ge(ne(t.color),le,.42);const lt=p=>{const u=Math.min(p,.05);for(const m of Q){const c=M(m.x),_=O(m.z),z=R(a,c,_),Y=R(x,c,_),Z=R(h,c,_);m.x+=(Y*.55+Math.cos(m.angle)*.05)*u,m.z+=(Z*.55+Math.sin(m.angle)*.05)*u;const K=Math.hypot(m.x,m.z);K>3.15&&(m.x=m.x/K*3.15,m.z=m.z/K*3.15);const J=Ct(z/Xt,.3,2.1),tt=1-nt((K-2.2)/.95),ht=.82+.18*Math.sin(F*.23+m.phase),y=Math.max(.2,e.spread),et=1-Nt(y*.82,y*1.02,K);m.alpha=Ct(m.opacity*J*tt*ht*et*I(m.x,m.z),0,.7)*nt(t.opacity)}};lt(0),w();const ut=(p,u)=>{for(const m of l){if(m.strength<=.001||m.radius<=.001||m.open<=.001)continue;const c=e.tear*m.radius*m.strength*m.open;if(c<=.001)continue;const _=Yt(u,m.x,m.z),z=Math.max(.5,c*u.unit),Y=Math.max(.5,z*Math.max(.02,u.squash));p.save(),p.globalCompositeOperation="destination-out",p.fillStyle="#000000",Ye(p,_.x,_.y,z,Y,m.x,m.z),p.fill(),p.restore()}},Rt=(p,u)=>{if(Q.length===0)return;const m=s.tint(s.cloud,Le(xt));p.save(),p.globalCompositeOperation="source-over";for(const c of Q){if(c.alpha<=.004)continue;const _=Yt(u,c.x,c.z),z=c.size*u.unit,Y=z*.58;if(z<1)continue;const Z=Pe(u,c.baseY+Math.sin(F*.18+c.phase)*.07),K=_.x-z/2,J=_.y+Z-Y/2;K>u.width||K+z<0||J>u.height||J+Y<0||(p.globalAlpha=c.alpha,p.drawImage(m,K,J,z,Y))}p.restore()};return{apply(){xt=ge(ne(t.color),le,.42),t.scale!==G&&B(),Math.round(t.puffs)!==Q.length&&(it(),lt(0)),w()},gather(p,u,m){if(m<=.001)return;const c=v(p,u);c.x=p,c.z=u,c.used=++V,c.active=!0,c.suction=Math.max(c.suction,Math.min(1,m)),c.touched=!0},strike(p,u,m){if(m<=.001)return;const c=v(p,u),_=Math.min(1,m),z=c.strength<=.001&&c.blast<=0;c.x=p,c.z=u,c.used=++V,c.active=!0,c.suction=0,c.strength=z?_:Math.max(c.strength,_),c.burst=z?_:Math.max(c.burst,_),c.blast=Ht,c.open=0,c.radius=1,c.grip=me},hold(p,u){const m=b(p,u);!m||m.strength<=.001||(m.x=p,m.z=u,m.used=++V,m.grip=me,m.touched=!0)},release(p,u,m=1){const c=b(p,u);if(!c)return;const _=Math.min(1,Math.max(0,m));c.grip=0,c.heal=0,c.radius=1,c.strength=Math.max(c.strength,_),c.burst=Math.max(c.burst,_),c.blast=Ht,c.used=++V,c.active=!0},update(p){F+=p,U=Math.sin(F*.53)*.11+Math.sin(F*.19+1.3)*.06,E=Math.cos(F*.47+.7)*.11+Math.cos(F*.23+2.1)*.06;for(const u of l){if(u.suction>0&&(u.touched?u.touched=!1:(u.suction*=Math.exp(-p*3.5),u.suction<.002&&(u.suction=0)),u.suction>0&&D(u,Math.min(p,1/20))),u.blast>0){const m=Math.min(p,.05);j(u,m),u.blast=Math.max(0,u.blast-m)}u.strength>0&&(u.grip=Math.max(0,u.grip-p),u.open=Math.min(1,u.open+p/_e),u.grip>0?(u.heal=0,u.radius+=(t.hold-u.radius)*(1-Math.exp(-p*12))):(u.heal=Math.min(1,u.heal+p/t.life),u.radius=Math.pow(1-u.heal,1.25),u.heal>=1&&(u.radius=0,u.strength=0,u.active=!1)))}L(p),w(),lt(p)},draw(p,u){if(u.width<1||u.height<1||nt(t.opacity)<=.001)return;const c=X(u);if(!c||!i)return;c.clearRect(0,0,c.canvas.width,c.canvas.height),o&&(i.putImageData(T,0,0),o=!1);const _=Ct(Math.round(t.layers),1,4);c.save(),c.globalCompositeOperation="source-over",c.translate(u.cx,u.cy),c.scale(u.unit,u.unit*Math.max(.02,u.squash)),c.rotate(u.yaw);for(let Z=0;Z<_;Z+=1){const K=_===1?0:Z/(_-1),J=(K-.5)*t.thickness*.9,tt=Math.sin(F*.07+Z*1.7)*.04;c.globalAlpha=nt(.55-K*.25),c.drawImage(n,-vt/2,-vt/2+J+tt,vt,vt)}c.restore(),ut(c,u);const z=Math.max(1,e.spread*u.unit);c.save(),c.globalCompositeOperation="destination-in",c.translate(u.cx,u.cy),c.scale(1,Math.max(.02,u.squash));const Y=c.createRadialGradient(0,0,0,0,0,z);Y.addColorStop(0,"rgba(255,255,255,1)"),Y.addColorStop(.88,"rgba(255,255,255,1)"),Y.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=Y,c.fillRect(-c.canvas.width,-c.canvas.height,c.canvas.width*2,c.canvas.height*2),c.restore(),p.save(),p.globalCompositeOperation="source-over",p.globalAlpha=1,p.drawImage(r,0,0,u.width,u.height),p.restore(),Rt(p,u)},dispose(){r&&(r.width=0,r.height=0),r=null,d=null,P=0,S=0,n.width=0,n.height=0,Q.length=0,l.length=0,a.fill(0),f.fill(0),x.fill(0),h.fill(0)}}}function pe(t,e,s,l){const a=Math.max(1,Math.floor(l)),f=new Float32Array(a*3),x=new Float32Array(a*3),h=new Float32Array(a),k=new Float32Array(a);for(let M=0;M<a;M+=1)h[M]=1,k[M]=1;let g=e,$=0;return{emit:(M,O,I,D,j,L)=>{for(let H=0;H<D;H+=1){const W=$;$=($+1)%a;const G=W*3;f[G]=M+(Math.random()-.5)*s.size,f[G+1]=O+(Math.random()-.5)*s.size,f[G+2]=I+(Math.random()-.5)*s.size;const B=Math.random()*Math.PI*2,n=(.25+Math.random()*.75)*L;x[G]=Math.cos(B)*n*j,x[G+1]=(.2+Math.random()*.8)*j,x[G+2]=Math.sin(B)*n*j,h[W]=0,k[W]=s.life*(.55+Math.random()*.9)}},apply(M){g=M},update:M=>{if(M<=0)return;const O=Math.exp(-s.drag*M);for(let I=0;I<a;I+=1){if(h[I]>=k[I])continue;const D=I*3;if(h[I]+=M,h[I]>=k[I]){h[I]=k[I];continue}x[D]*=O,x[D+1]=x[D+1]*O+s.rise*M,x[D+2]*=O,f[D]+=x[D]*M,f[D+1]+=x[D+1]*M,f[D+2]+=x[D+2]*M}},draw:(M,O)=>{const I=t.tint(t.mote,g),D=Math.max(1,s.size*O.unit*1.5),j=D/2,L=O.lift*O.unit;let H=!1;for(let W=0;W<a;W+=1){if(h[W]>=k[W])continue;const G=W*3,B=h[W]/k[W],n=(1-B)*(1-B);if(n<=.004)continue;const i=Yt(O,f[G],f[G+2]),T=i.x,o=i.y-f[G+1]*L;T<-j||T>O.width+j||o<-j||o>O.height+j||(H||(M.save(),M.globalCompositeOperation="lighter",H=!0),M.globalAlpha=n,M.drawImage(I,T-j,o-j,D,D))}H&&M.restore()},dispose(){f.fill(0),x.fill(0),h.fill(1),k.fill(1),$=0}}}const Ne=.3;function We(t,e,s,l,a,f,x,h,k,g,$){let v=0,b=0,R="idle",M=0,O=0,I=0,D=0,j=0,L=0,H=!1,W=0,G=1,B=0,n=!1,i=0,T=a.impactSize*.5,o=0,r=0;const d=(w,F,U,E)=>{W+=w*U;const V=Math.floor(W);if(!(V<=0)){W-=V;for(let Q=0;Q<V;Q+=1){const it=.5+Math.random()*.5;e.emit(o,F+a.length*it,r,1,E,1.2)}}},P=(w,F)=>{D=w,B=F},S=()=>{R="idle",n=!1,B=0,i=0,G=1},X=()=>{R="pierce",M=0,L=0,j=D,O=1,I=1,G=1,T=a.impactSize*2.6,i=a.impactOpacity,x?.(),h?.(1,o,r),k?.release(o,r),g?.(o,r),e.emit(o,.05,r,Math.max(8,Math.round(s.burst*f)),s.speed,s.spread)};return{apply(){},start(){v=-l.half*3.4,b=l.half*1.25,R="charge",M=0,O=0,I=0,H=!1,W=0,G=1,B=0,n=!1,i=0,T=a.impactSize*.5;const w=Math.max(.05,$?.()??a.impactRadiusMax),F=Math.min(a.impactRadiusMin,w),U=Math.max(F,Math.min(a.impactRadiusMax,w)),E=Math.random()*Math.PI*2,V=F+Math.sqrt(Math.random())*(U-F);o=Math.cos(E)*V,r=Math.sin(E)*V},pierce(){R==="idle"||R==="pierce"||R==="fade"||(R==="press"?X():H=!0)},update(w){if(R==="idle")return;if(M+=w,R==="charge"){const E=Math.min(1,M/a.chargeTime);k?.gather(o,r,Math.pow(E,.55)),E>=1&&(R="descend",M=0,n=!0,P(b,1));return}let F=0,U=1;if(R==="pierce"||R==="fade"){L+=w;const E=Math.min(1,L/(a.pierceTime+a.fadeTime));F=j+(v-j)*(1-Math.pow(1-E,2.2))}if(R==="descend"){const E=Math.min(1,M/a.descendTime);F=b+(.02-b)*E*E,i=0,d(w,F,s.wake*f,s.speed*.16),E>=1&&(R="press",M=0,O=1,h?.(.9,o,r),k?.strike(o,r,.9))}else if(R==="press"){F=.02,G=.9+.1*Math.sin(M*47),h?.(.9,o,r),k?.hold(o,r),O=Math.max(0,O-w*4),i=a.impactOpacity*(.65+.35*Math.sin(M*18)),T=a.impactSize*(1+.08*Math.sin(M*12)),W+=w*s.wake*.3*f;const E=Math.floor(W);if(E>0&&(W-=E,e.emit(o,.05,r,E,s.speed*.3,1)),H&&M>Ne){X();return}}else if(R==="pierce"){const E=Math.min(1,M/a.pierceTime);O=Math.max(0,1-E*1.4),I=Math.max(0,I-w*6),G=1,U=1-E*.2,d(w,F,s.wake*2.2*f,s.speed*.22),T=a.impactSize*(1+2.2*I),i=Math.min(1,a.impactOpacity*(1-E)*(.45+1.2*I)),E>=1&&(R="fade",M=0)}else{const E=Math.min(1,M/a.fadeTime);if(U=.8*Math.pow(1-E,1.5),i=0,E>=1){S();return}}P(F,U),R!=="press"&&R!=="pierce"&&(i=0)},draw(w,F){if(R==="idle"||R==="charge"||!n||B<=.002)return;const U=Yt(F,o,r),E=F.lift*F.unit,V=Math.min(Math.max(a.length,l.half*3)*E,F.height*4);if(V<1)return;const Q=U.y-D*E,it=Q-V,xt=Math.max(1,a.radius*F.unit*4.8),lt=Math.max(1,Math.min(a.coreRadius,a.radius)*F.unit*4.8),ut=t.tint(t.fire.shell,a.color),Rt=t.tint(t.fire.core,a.coreColor),p=t.tint(t.glow,a.coreColor),u=i>.002?t.tint(t.glow,a.impactColor):null;w.save(),w.globalCompositeOperation="lighter",w.globalAlpha=.5*B*G,w.drawImage(ut,U.x-xt/2,it,xt,V),w.globalAlpha=.95*B*G,w.drawImage(Rt,U.x-lt/2,it,lt,V);const m=Math.max(1,a.radius*14*F.unit*(1+O*.5));if(w.globalAlpha=.95*B,w.drawImage(p,U.x-m/2,Q-m/2,m,m),u){const c=Math.max(1,T*F.unit*2);w.globalAlpha=Math.min(1,i),w.drawImage(u,U.x-c,U.y-c,c*2,c*2)}w.restore()},dispose(){S(),H=!1,o=0,r=0}}}function Ge(t,e,s,l,a,f,x,h,k){let g=0,$=0,v="idle",b=0,R=0,M=0,O=g,I=0,D=!1,j=0,L=!1;const H=(G,B)=>{O=G,I=B},W=(G,B)=>{j+=G*s.wake*.55*f;const n=Math.floor(j);if(!(n<=0)){j-=n;for(let i=0;i<n;i+=1){const T=.65+Math.random()*.35;e.emit(R,B-a.length*T,M,1,s.speed*.12,1.4)}}};return{apply(){},start(){g=-l.half*1.15,$=l.half*1.15,v="rise",b=0,j=0,L=!1,D=!0;const G=Math.max(.05,k?.()??a.radiusMax),B=Math.min(a.radiusMin,G),n=Math.max(B,Math.min(a.radiusMax,G)),i=Math.random()*Math.PI*2,T=B+Math.sqrt(Math.random())*(n-B);R=Math.cos(i)*T,M=Math.sin(i)*T,H(g,1)},update(G){if(v==="idle")return;if(b+=G,v==="rise"){const i=Math.min(1,b/a.riseTime),T=g+($-g)*i;H(T,1),W(G,T),!L&&T>=0&&(L=!0,x?.(.18,R,M),h?.strike(R,M,.18)),i>=1&&(v="fade",b=0);return}const B=Math.min(1,b/a.fadeTime),n=$+B*1.6;H(n,1-B),W(G,n),B>=1&&(v="idle",D=!1,I=0)},draw(G,B){if(!D||I<=.002)return;const n=Yt(B,R,M),i=n.y-O*B.lift*B.unit,T=Math.max(1,a.length*B.lift*B.unit),o=Math.max(1,a.radius*B.unit*4.4),r=Math.max(1,Math.min(a.coreRadius,a.radius)*B.unit*4.4),d=t.tint(t.launch.shell,a.color),P=t.tint(t.launch.core,a.coreColor),S=t.tint(t.glow,a.coreColor);G.save(),G.globalCompositeOperation="lighter",G.globalAlpha=.55*I,G.drawImage(d,n.x-o/2,i,o,T),G.globalAlpha=.95*I,G.drawImage(P,n.x-r/2,i,r,T);const X=Math.max(1,a.radius*14*B.unit);G.globalAlpha=.95*I,G.drawImage(S,n.x-X/2,i-X/2,X,X),G.restore()},dispose(){v="idle",D=!1,I=0,R=0,M=0,O=g}}}const Be=(t,e)=>({...t,radius:t.radius*e,coreRadius:t.coreRadius*e,length:t.length*e}),Xe=(t,e)=>({...t,radius:t.radius*e,coreRadius:t.coreRadius*e,length:t.length*e,impactSize:t.impactSize*e});function re(t,e,s,l,a=1,f,x,h,k){const g=a===1?l.launch:Be(l.launch,a),$=a===1?l.beam:Xe(l.beam,a),v=()=>{const I=Math.max(l.field.radius,l.beam.impactSize,l.film.tear)+.1;return Math.max(.05,l.film.spread-I)},b=Ge(t,e.launch,l.motes,s,g,a,x,h,v),R=We(t,e.fire,l.motes,s,$,a,f,x,h,k,v);let M=0,O=!1;return{launch(){b.start(),M=g.riseTime,O=!1},launchOnly(){O=!1,M=0,b.start()},strikeOnly(){O=!1,M=0,R.start()},pierce(){O=!0,R.pierce()},apply(){a!==1&&(Object.assign(g,l.launch),g.radius*=a,g.coreRadius*=a,g.length*=a,Object.assign($,l.beam),$.radius*=a,$.coreRadius*=a,$.length*=a,$.impactSize*=a)},update(I){b.update(I),M>0&&(M-=I,M<=0&&(M=0,R.start(),O&&R.pierce())),R.update(I)},draw(I,D){b.draw(I,D),R.draw(I,D)},dispose(){b.dispose(),R.dispose()}}}function te(t,e,s){const l=document.createElement("canvas");l.width=t,l.height=e;const a=l.getContext("2d");return a&&s(a),l}function Zt(t){const e=t.width??64,s=t.height??256,l=t.softness??1.8,a=t.falloff??1,f=t.tail??.22,x=t.taper??0,h=t.headAt==="top";return te(e,s,k=>{const g=k.createImageData(e,s);for(let $=0;$<s;$+=1){const v=1-$/(s-1),b=h?v:1-v,R=f+(1-f)*Math.pow(b,a),M=1-x+x*Math.pow(b,1.1);for(let O=0;O<e;O+=1){const I=Math.pow(Math.max(0,1-Math.abs(O/(e-1)*2-1)/M),l),D=($*e+O)*4;g.data[D]=255,g.data[D+1]=255,g.data[D+2]=255,g.data[D+3]=Math.round(nt(I*R)*255)}}k.putImageData(g,0,0)})}function He(t=128){return te(t,t,e=>{const s=t/2,l=e.createRadialGradient(s,s,0,s,s,s);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.22,"rgba(214,246,255,0.8)"),l.addColorStop(.55,"rgba(140,220,255,0.22)"),l.addColorStop(1,"rgba(120,200,255,0)"),e.fillStyle=l,e.fillRect(0,0,t,t)})}function Ze(t=64){return te(t,t,e=>{const s=t/2,l=e.createRadialGradient(s,s,0,s,s,s);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.35,"rgba(255,255,255,0.7)"),l.addColorStop(.72,"rgba(255,255,255,0.16)"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(0,0,t,t)})}function Ke(t=256){const e=t/2;let s=5370791;const l=()=>(s=(s*1664525+1013904223)%4294967296,s/4294967296);return te(t,t,a=>{a.clearRect(0,0,t,t);for(let x=0;x<9;x+=1){const h=l()*Math.PI*2,k=l()*t*.18,g=e+Math.cos(h)*k,$=e+Math.sin(h)*k,v=t*(.18+l()*.2),b=a.createRadialGradient(g,$,0,g,$,v);b.addColorStop(0,"rgba(255,255,255,0.34)"),b.addColorStop(.55,"rgba(255,255,255,0.14)"),b.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=b,a.fillRect(0,0,t,t)}a.globalCompositeOperation="destination-in";const f=a.createRadialGradient(e,e,0,e,e,e);f.addColorStop(0,"rgba(255,255,255,1)"),f.addColorStop(.55,"rgba(255,255,255,0.9)"),f.addColorStop(.82,"rgba(255,255,255,0.35)"),f.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=f,a.fillRect(0,0,t,t),a.globalCompositeOperation="source-over"})}function je(t){const e=He(128),s=Ze(),l=Ke(),a={shell:Zt({headAt:"top",softness:1.8,falloff:t.launch.falloff,tail:.05,taper:.6}),core:Zt({headAt:"top",softness:3.2,falloff:t.launch.falloff*.6,tail:.12,taper:.75})},f={shell:Zt({headAt:"bottom",softness:1.9,falloff:t.beam.falloff,tail:.03,taper:.15}),core:Zt({headAt:"bottom",softness:3.6,falloff:t.beam.falloff*.6,tail:.04,taper:.2})},x=new WeakMap,h=new Map;let k=0;const g=(v,b)=>{let R=x.get(v);R===void 0&&(R=k,k+=1,x.set(v,R));const M=`${R}:${b}`,O=h.get(M);if(O)return O;if(h.size>64){const j=h.keys().next().value;j!==void 0&&h.delete(j)}const I=document.createElement("canvas");I.width=v.width,I.height=v.height;const D=I.getContext("2d");return D&&(D.drawImage(v,0,0),D.globalCompositeOperation="source-in",D.fillStyle=b,D.fillRect(0,0,I.width,I.height)),h.set(M,I),I},$=()=>{h.clear()};return{glow:e,mote:s,cloud:l,launch:a,fire:f,tint:g,clearTints:$,dispose(){$();for(const v of[e,s,l,a.shell,a.core,f.shell,f.core])v.width=0,v.height=0}}}const Ue=t=>Array.from({length:t},()=>({x:Math.random(),y:Math.random(),size:.4+Math.random()*1.5,brightness:.18+Math.random()*.7,phase:Math.random()*Math.PI*2}));function Je(t,e){const s=je(t),l={half:9},a=Oe(t),f=qe(t.fog,t.film,s),x=o=>({gather:(r,d,P)=>f.gather(r,d,P*o),strike:(r,d,P)=>f.strike(r,d,P*o),hold:(r,d)=>f.hold(r,d),release:(r,d)=>f.release(r,d,o)}),h={launch:pe(s,t.launch.color,t.motes,320),fire:pe(s,t.beam.impactColor,t.motes,640)},k=re(s,h,l,t,1,()=>e?.(t.beam.impactKick),(o,r,d)=>{r!==void 0&&d!==void 0&&a.stress(o,r,d)},x(1),(o,r)=>a.tear(o,r)),g=()=>re(s,h,l,t,1,()=>e?.(t.beam.impactKick),(o,r,d)=>{r!==void 0&&d!==void 0&&a.stress(o,r,d)},x(1),(o,r)=>a.tear(o,r)),$=16,v=new Map;let b=0;const R=()=>{if(v.size>=$){const d=v.keys().next().value;d!==void 0&&(v.get(d)?.dispose(),v.delete(d))}b+=1;const o=`test-main:${b}`,r=g();return v.set(o,r),r},M=new Map,O=t.subagent.max,I=(o=t.subagent.scale)=>re(s,h,l,t,o,()=>e?.(t.beam.impactKick*o),(r,d,P)=>{d!==void 0&&P!==void 0&&a.stress(r,d,P)},x(o),(r,d)=>a.tear(r,d,o)),D=o=>{const r=M.get(o);r&&(r.dispose(),M.delete(o))},j=o=>{const r=M.get(o);if(r)return r;if(M.size>=O){const P=M.keys().next().value;P!==void 0&&D(P)}const d=I();return M.set(o,d),d},L=16,H=new Map,W=[];let G=0;const B=()=>{if(H.size>=L){const d=H.keys().next().value;d!==void 0&&(H.get(d)?.dispose(),H.delete(d))}G+=1;const o=`test:${G}`,r=I();return H.set(o,r),r},n=Ue(150),i=(o,r)=>{const d=Math.max(r.width,r.height)*.75,P=o.createRadialGradient(r.cx,r.cy-r.height*.08,0,r.cx,r.cy-r.height*.08,d);P.addColorStop(0,"rgba(70, 150, 220, 0.10)"),P.addColorStop(.45,"rgba(40, 90, 150, 0.05)"),P.addColorStop(1,"rgba(0, 0, 0, 0)"),o.save(),o.globalCompositeOperation="lighter",o.fillStyle=P,o.fillRect(0,0,r.width,r.height);for(const S of n){const X=.75+.25*Math.sin(r.time*.8+S.phase),w=S.brightness*X,F=r.cx+(S.x-.5)*r.width*1.15,U=r.cy+(S.y-.5)*r.height*1.15;o.globalAlpha=w,o.fillStyle=S.brightness>.62?"#cfeeff":"#7fb8e8",o.beginPath(),o.arc(F,U,S.size,0,Math.PI*2),o.fill()}o.restore()},T=(o,r)=>{k.draw(o,r);for(const d of v.values())d.draw(o,r);for(const d of M.values())d.draw(o,r);for(const d of H.values())d.draw(o,r)};return{launch(){k.launch()},beamPierce(){k.pierce()},subagentStarted(o){j(o).launch()},subagentEnded(o){M.get(o)?.pierce()},testFromBelow(){R().launchOnly()},testFromAbove(){const o=R();o.strikeOnly(),W.push({strike:o,in:t.beam.chargeTime+t.beam.descendTime+.9})},testSubagentBelow(){B().launchOnly()},testSubagentAbove(){const o=B();o.strikeOnly(),W.push({strike:o,in:t.beam.chargeTime+t.beam.descendTime+.9})},apply(o){xe(t,o),f.apply(),h.launch.apply(t.launch.color),h.fire.apply(t.beam.impactColor),k.apply();for(const r of v.values())r.apply();for(const r of M.values())r.apply();for(const r of H.values())r.apply()},update(o,r){l.half=Math.max(6,r.height/(2*Math.max(.001,r.unit*r.lift))+1.5),k.update(o);for(let d=W.length-1;d>=0;d-=1){const P=W[d];P.in-=o,!(P.in>0)&&(P.strike.pierce(),W.splice(d,1))}for(const d of v.values())d.update(o);for(const d of M.values())d.update(o);for(const d of H.values())d.update(o);h.launch.update(o),h.fire.update(o),f.update(o),a.update(o)},draw(o,r){i(o,r),a.draw(o,r),f.draw(o,r),T(o,r),h.launch.draw(o,r),h.fire.draw(o,r)},dispose(){for(const o of v.values())o.dispose();for(const o of M.values())o.dispose();for(const o of H.values())o.dispose();v.clear(),M.clear(),H.clear(),W.length=0,k.dispose(),h.launch.dispose(),h.fire.dispose(),f.dispose(),a.dispose(),s.dispose(),n.length=0}}}function Ve(t,e){const s=t.getContext("2d",{alpha:!0});if(!s)return null;const l=s;l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high";let a=Math.min(window.devicePixelRatio||1,2),f=1,x=1;const h=($,v)=>{if($<1||v<1)return;const b=Math.min(window.devicePixelRatio||1,2),R=Math.max(1,Math.round($*b)),M=Math.max(1,Math.round(v*b));if(a===b&&t.width===R&&t.height===M){f=$,x=v;return}f=$,x=v,a=b,t.width=R,t.height=M,l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high"};h(t.clientWidth||1,t.clientHeight||1);const k=new ze(e.camera),g=Je(e,$=>k.kick($));return{controls:k,resize($,v){h($,v)},setFocus($,v){k.focus($,v)},launch(){g.launch()},beamPierce(){g.beamPierce()},subagentStarted($){g.subagentStarted($)},subagentEnded($){g.subagentEnded($)},testFromBelow(){g.testFromBelow()},testFromAbove(){g.testFromAbove()},testSubagentBelow(){g.testSubagentBelow()},testSubagentAbove(){g.testSubagentAbove()},apply($){g.apply($)},render($,v){k.update(v);const b=k.viewport(f,x,$);g.update(v,b),l.setTransform(a,0,0,a,0,0),l.clearRect(0,0,f,x),g.draw(l,b)},dispose(){g.dispose(),t.width=0,t.height=0}}}var Qe=C.template("<label class=csg-row><span class=csg-row-name></span><span class=csg-row-value></span><input class=csg-range type=range>"),ta=C.template('<label class="csg-row csg-row--color"><span class=csg-row-name></span><input class=csg-color type=color>'),ea=C.template('<div class=csg-settings><div class=csg-settings-head><span class=csg-settings-title>Настройки</span><div class=csg-tests><button type=button class=csg-test title="Тест: луч снизу">↑</button><button type=button class=csg-test title="Тест: луч сверху">↓</button><button type=button class="csg-test csg-test--sub"title="Тест: сабагентный луч снизу · можно нажимать много раз">S↑</button><button type=button class="csg-test csg-test--sub"title="Тест: сабагентный луч сверху · можно нажимать много раз">S↓</button><button type=button title="A: периодически выпускать случайные лучи">A</button></div></div><div class=csg-tabs><button type=button>Мембр.</button><button type=button>Поле</button><button type=button>Туман</button><button type=button>Луч</button><button type=button>Искры</button><button type=button>Сцена</button></div><div class=csg-settings-body></div><div class=csg-settings-foot><span>В конфиг</span><button type=button class=csg-reset>Сброс'),aa=C.template("<div class=csg-fallback>Canvas 2D недоступен"),oa=C.template(`<div class=csg><style>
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
  width: 236px;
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
</style><canvas class=csg-canvas>`);const na=t=>{const e=String(t),s=e.indexOf(".");return s<0?0:e.length-s-1};function bt(t){const e=()=>t.value.toFixed(na(t.step));return(()=>{var s=Qe(),l=s.firstChild,a=l.nextSibling,f=a.nextSibling;return C.insert(l,()=>t.label),C.insert(a,e),f.$$input=x=>t.onChange(Number(x.currentTarget.value)),C.effect(x=>{var h=t.hint,k=t.min,g=t.max,$=t.step;return h!==x.e&&C.setAttribute(s,"title",x.e=h),k!==x.t&&C.setAttribute(f,"min",x.t=k),g!==x.a&&C.setAttribute(f,"max",x.a=g),$!==x.o&&C.setAttribute(f,"step",x.o=$),x},{e:void 0,t:void 0,a:void 0,o:void 0}),C.effect(()=>f.value=t.value),s})()}function ie(t){return(()=>{var e=ta(),s=e.firstChild,l=s.nextSibling;return C.insert(s,()=>t.label),l.$$input=a=>t.onChange(a.currentTarget.value),C.effect(()=>l.value=t.value),e})()}function sa(t){const e=_t.usePlugin(),[s,l]=at.createSignal(!1),[a,f]=at.createSignal("film"),x=()=>t.settingsOpen?.()??!1,[h,k]=at.createSignal(Ot(A));let g,$,v=null;const[b,R]=at.createSignal(!1);let M;const O=()=>{const S=Math.random();S<.34?v?.testFromBelow():S<.68?v?.testFromAbove():S<.84?v?.testSubagentBelow():v?.testSubagentAbove()},I=()=>{M=setTimeout(()=>{M=void 0,b()&&(O(),I())},1100+Math.random()*1500)},D=()=>{M!==void 0&&(clearTimeout(M),M=void 0)},j=()=>{const S=!b();R(S),D(),S&&(O(),I())};at.onCleanup(D);const L=.8,H=(S,X=g?.clientWidth??460)=>{const w=x();S?.setFocus(w?Math.min(112,X*.24):0,w?L:1)};at.createEffect(()=>H(v));let W=Ot(A),G=Ot(A),B,n=!1;const i=async()=>{try{if(!await e.client.rpc(ue).save({config:JSON.stringify(Ot(W))}))throw new Error("config not written");n=!1}catch{if(n)return;n=!0;try{e.toast.show({title:"Не удалось сохранить настройки"})}catch{}}},T=()=>{B!==void 0&&clearTimeout(B),B=setTimeout(()=>{B=void 0,i()},220)},o=()=>{B!==void 0&&(clearTimeout(B),B=void 0,i())},r=()=>{k(Ot(W)),v?.apply(W),T()},d=(S,X,w)=>{const F=W[S];F[X]=w,r()},P=()=>{xe(W,G),r()};return at.onMount(()=>{if(!$||!g)return;const S=g,X=$,w=[];let F=null,U=!1,E=0,V=performance.now(),Q=!0;const it=()=>{E!==0&&(cancelAnimationFrame(E),E=0)};(async()=>{let lt=A;try{lt=Re(JSON.parse(await e.client.rpc(ue).config({})))}catch{}if(U)return;W=lt,G=Ot(lt),k(Ot(lt));const ut=Ve(X,lt);if(!ut){l(!0);return}F=ut,v=ut,H(ut);const Rt=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches??!1;ut.controls.driftEnabled=!Rt;const p=y=>{const et=Math.min(.05,(y-V)/1e3);V=y,F?.render(y/1e3,et),E=requestAnimationFrame(p)},u=()=>{E===0&&(V=performance.now(),E=requestAnimationFrame(p))},m=()=>{const y=S.getBoundingClientRect();F?.resize(y.width,y.height),H(F,y.width)},c=new ResizeObserver(m);c.observe(S),m(),w.push(()=>c.disconnect());const _=new IntersectionObserver(y=>{Q=y.some(et=>et.isIntersecting),Q&&!document.hidden?u():it()});_.observe(S),w.push(()=>_.disconnect());const z=()=>{document.hidden?it():Q&&u()};document.addEventListener("visibilitychange",z),w.push(()=>document.removeEventListener("visibilitychange",z)),u();const Y=new Set;let Z=t.session?.();const K=async()=>{if(!Z)return;const y=Z;try{const et=await e.client.session.list({});if(Z!==y)return;const st=et.data,ft=new Map(st.map(rt=>[rt.id,rt])),gt=rt=>{const yt=new Set;let pt=ft.get(rt);for(;pt?.parentID&&!yt.has(pt.parentID);){if(pt.parentID===y)return!0;yt.add(pt.parentID),pt=ft.get(pt.parentID)}return!1};for(const rt of st)gt(rt.id)&&Y.add(rt.id)}catch{}};K();const J=new AbortController,tt=()=>J.abort();e.signal.addEventListener("abort",tt),(async()=>{for(;!J.signal.aborted;){try{for await(const y of e.client.event.subscribe({types:["session.created","session.step.started","session.step.ended","session.step.failed","session.idle"],signal:J.signal})){const et=t.session?.();if(et!==Z&&(Z=et,Y.clear(),K()),y.type==="session.created"){const ft=y.data.parentID;ft&&Z&&(ft===Z||Y.has(ft))&&Y.add(y.data.sessionID);continue}if(!Q||document.hidden||!Z)continue;const st="sessionID"in y.data?y.data.sessionID:void 0;st&&(st===Z?y.type==="session.step.started"?ut.launch():ut.beamPierce():Y.has(st)&&(y.type==="session.step.started"?ut.subagentStarted(st):ut.subagentEnded(st)))}}catch{if(J.signal.aborted)return}if(J.signal.aborted)return;await new Promise(y=>setTimeout(y,1e3))}})(),w.push(()=>{e.signal.removeEventListener("abort",tt),J.abort()})})(),at.onCleanup(o),at.onCleanup(()=>{U=!0,v=null,it();for(const lt of w.reverse())lt();F?.dispose()})}),(()=>{var S=oa(),X=S.firstChild,w=X.nextSibling,F=g;typeof F=="function"?C.use(F,S):g=S;var U=$;return typeof U=="function"?C.use(U,w):$=w,C.insert(S,C.createComponent(at.Show,{get when(){return x()},get children(){var E=ea(),V=E.firstChild,Q=V.firstChild,it=Q.nextSibling,xt=it.firstChild,lt=xt.nextSibling,ut=lt.nextSibling,Rt=ut.nextSibling,p=Rt.nextSibling,u=V.nextSibling,m=u.firstChild,c=m.nextSibling,_=c.nextSibling,z=_.nextSibling,Y=z.nextSibling,Z=Y.nextSibling,K=u.nextSibling,J=K.nextSibling,tt=J.firstChild,ht=tt.nextSibling;return xt.$$click=()=>v?.testFromBelow(),lt.$$click=()=>v?.testFromAbove(),ut.$$click=()=>v?.testSubagentBelow(),Rt.$$click=()=>v?.testSubagentAbove(),p.$$click=j,m.$$click=()=>f("film"),c.$$click=()=>f("field"),_.$$click=()=>f("fog"),z.$$click=()=>f("beam"),Y.$$click=()=>f("motes"),Z.$$click=()=>f("scene"),C.insert(K,C.createComponent(at.Show,{get when(){return a()==="film"},get children(){return[C.createComponent(bt,{label:"Свечение",get value(){return h().film.opacity},min:0,max:1,step:.01,onChange:y=>d("film","opacity",y)}),C.createComponent(bt,{label:"Размах",get value(){return h().film.spread},min:.5,max:10,step:.1,onChange:y=>d("film","spread",y)}),C.createComponent(bt,{label:"Разрыв",get value(){return h().film.tear},min:.05,max:3,step:.01,onChange:y=>d("film","tear",y)}),C.createComponent(ie,{label:"Цвет",get value(){return h().film.color},onChange:y=>d("film","color",y)})]}}),null),C.insert(K,C.createComponent(at.Show,{get when(){return a()==="field"},get children(){return[C.createComponent(bt,{label:"Прогиб",get value(){return h().field.wobble},min:0,max:.3,step:.005,onChange:y=>d("field","wobble",y)}),C.createComponent(bt,{label:"Радиус",get value(){return h().field.radius},min:.2,max:6,step:.05,onChange:y=>d("field","radius",y)}),C.createComponent(bt,{label:"Память",get value(){return h().field.memory},min:.1,max:10,step:.1,onChange:y=>d("field","memory",y)})]}}),null),C.insert(K,C.createComponent(at.Show,{get when(){return a()==="fog"},get children(){return[C.createComponent(bt,{label:"Плотность",get value(){return h().fog.density},min:0,max:2,step:.01,onChange:y=>d("fog","density",y)}),C.createComponent(bt,{label:"Непрозр.",get value(){return h().fog.opacity},min:0,max:1,step:.01,onChange:y=>d("fog","opacity",y)}),C.createComponent(ie,{label:"Цвет",get value(){return h().fog.color},onChange:y=>d("fog","color",y)})]}}),null),C.insert(K,C.createComponent(at.Show,{get when(){return a()==="beam"},get children(){return[C.createComponent(bt,{label:"Заряд",get value(){return h().beam.chargeTime},min:.1,max:8,step:.1,onChange:y=>d("beam","chargeTime",y)}),C.createComponent(bt,{label:"Толщина",get value(){return h().beam.radius},min:.01,max:1,step:.005,onChange:y=>d("beam","radius",y)}),C.createComponent(bt,{label:"Вспышка",get value(){return h().beam.impactSize},min:.05,max:3,step:.01,onChange:y=>d("beam","impactSize",y)}),C.createComponent(ie,{label:"Цвет",get value(){return h().beam.color},onChange:y=>d("beam","color",y)})]}}),null),C.insert(K,C.createComponent(at.Show,{get when(){return a()==="motes"},get children(){return[C.createComponent(bt,{label:"Размер",get value(){return h().motes.size},min:.005,max:.4,step:.005,onChange:y=>d("motes","size",y)}),C.createComponent(bt,{label:"Жизнь",get value(){return h().motes.life},min:.15,max:5,step:.05,onChange:y=>d("motes","life",y)})]}}),null),C.insert(K,C.createComponent(at.Show,{get when(){return a()==="scene"},get children(){return[C.createComponent(bt,{label:"Субагенты",get value(){return h().subagent.scale},min:.1,max:1,step:.01,onChange:y=>d("subagent","scale",y)}),C.createComponent(bt,{label:"Дрейф",get value(){return h().camera.drift},min:0,max:.5,step:.005,onChange:y=>d("camera","drift",y)})]}}),null),ht.$$click=P,C.effect(y=>{var et=`csg-test csg-test--auto${b()?" csg-test--on":""}`,st=b(),ft=`csg-tab${a()==="film"?" csg-tab--on":""}`,gt=`csg-tab${a()==="field"?" csg-tab--on":""}`,rt=`csg-tab${a()==="fog"?" csg-tab--on":""}`,yt=`csg-tab${a()==="beam"?" csg-tab--on":""}`,pt=`csg-tab${a()==="motes"?" csg-tab--on":""}`,Tt=`csg-tab${a()==="scene"?" csg-tab--on":""}`;return et!==y.e&&C.className(p,y.e=et),st!==y.t&&C.setAttribute(p,"aria-pressed",y.t=st),ft!==y.a&&C.className(m,y.a=ft),gt!==y.o&&C.className(c,y.o=gt),rt!==y.i&&C.className(_,y.i=rt),yt!==y.n&&C.className(z,y.n=yt),pt!==y.s&&C.className(Y,y.s=pt),Tt!==y.h&&C.className(Z,y.h=Tt),y},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),E}}),null),C.insert(S,C.createComponent(at.Show,{get when(){return s()},get children(){return aa()}}),null),C.effect(E=>{var V=`${t.compact?250:h().panel.minHeight}px`,Q=`linear-gradient(180deg, var(--v2-background-bg-base, ${h().panel.background[0]}) 0%, var(--v2-background-bg-layer-01, ${h().panel.background[1]}) 60%, var(--v2-background-bg-deep, ${h().panel.background[2]}) 100%)`;return V!==E.e&&C.setStyleProperty(S,"min-height",E.e=V),Q!==E.t&&C.setStyleProperty(S,"background",E.t=Q),E},{e:void 0,t:void 0}),S})()}C.delegateEvents(["input","click"]);var ra=C.template(`<div class=csf role=dialog style="width:460px;height:300px;max-width:calc(100vw - 16px);max-height:calc(100vh - 16px)"><style>
.csf {
  position: fixed;
  z-index: 2147482000;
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

</style><div class=csf-tools><button type=button>⚙</button><button type=button class=csf-tool>×</button></div><div class=csf-body>`);const Jt=460,Vt=300,kt=16,Se="2d-stargate:floating-position",we="2d-stargate:open",ia=()=>{try{const t=localStorage.getItem(we);return t===null?!0:t==="1"}catch{return!0}},[la,ca]=at.createSignal(ia()),ce=la,Qt=t=>{ca(t);try{localStorage.setItem(we,t?"1":"0")}catch{}},be=(t,e,s)=>Math.min(s,Math.max(e,t)),da=()=>{try{const t=localStorage.getItem(Se);if(!t)return null;const e=JSON.parse(t);return typeof e.x!="number"||typeof e.y!="number"||!Number.isFinite(e.x)||!Number.isFinite(e.y)?null:{x:e.x,y:e.y}}catch{return null}},Me=t=>{try{localStorage.setItem(Se,JSON.stringify(t))}catch{}},ye=()=>({x:Math.max(kt,window.innerWidth-Jt-kt),y:Math.max(kt,window.innerHeight-Vt-kt)}),Kt=(t,e=Jt,s=Vt)=>({x:be(t.x,kt,Math.max(kt,window.innerWidth-e-kt)),y:be(t.y,kt,Math.max(kt,window.innerHeight-s-kt))});function ua(){const t=_t.usePlugin();let e,s=null;const[l,a]=at.createSignal(Kt(da()??ye())),[f,x]=at.createSignal(!1),h=()=>t.sessions.current()?.id??"",k=()=>{a(b=>Kt(b,e?.offsetWidth??Jt,e?.offsetHeight??Vt))};at.onMount(()=>{k();const b=()=>k(),R=M=>{M.key==="Escape"&&Qt(!1)};window.addEventListener("resize",b),window.addEventListener("keydown",R),at.onCleanup(()=>{window.removeEventListener("resize",b),window.removeEventListener("keydown",R),s?.()})});const g=b=>{if(b.button!==0)return;b.preventDefault(),b.stopPropagation();const R=l(),M=b.clientX-R.x,O=b.clientY-R.y,I=b.pointerId,D=W=>{W.pointerId===I&&(W.preventDefault(),a(Kt({x:W.clientX-M,y:W.clientY-O},e?.offsetWidth??Jt,e?.offsetHeight??Vt)))},j=()=>{window.removeEventListener("pointermove",D,!0),window.removeEventListener("pointerup",L,!0),window.removeEventListener("pointercancel",L,!0),s===j&&(s=null)},L=W=>{W.pointerId===I&&(j(),Me(l()))};s?.(),s=j,window.addEventListener("pointermove",D,!0),window.addEventListener("pointerup",L,!0),window.addEventListener("pointercancel",L,!0);const H=b.target;if(H instanceof Element)try{H.setPointerCapture(I)}catch{}},$=()=>{const b=Kt(ye());a(b),Me(b)},v=b=>{const R=b.target;return R instanceof Element&&!!R.closest("button, input, textarea, select, a, label, .csg-settings")};return(()=>{var b=ra(),R=b.firstChild,M=R.nextSibling,O=M.firstChild,I=O.nextSibling,D=M.nextSibling;b.$$dblclick=L=>{v(L)||$()},b.$$pointerdown=L=>{v(L)||g(L)};var j=e;return typeof j=="function"?C.use(j,b):e=b,O.$$click=()=>x(!f()),O.$$pointerdown=L=>L.stopPropagation(),I.$$click=()=>Qt(!1),I.$$pointerdown=L=>L.stopPropagation(),C.insert(D,C.createComponent(sa,{session:h,compact:!0,settingsOpen:f})),C.effect(L=>{var H=`${l().x}px`,W=`${l().y}px`,G=t.t("panel.title"),B=`csf-tool${f()?" csf-tool--on":""}`,n=t.t("window.settings"),i=t.t("window.settings"),T=f(),o=t.t("window.close"),r=t.t("window.close");return H!==L.e&&C.setStyleProperty(b,"left",L.e=H),W!==L.t&&C.setStyleProperty(b,"top",L.t=W),G!==L.a&&C.setAttribute(b,"aria-label",L.a=G),B!==L.o&&C.className(O,L.o=B),n!==L.i&&C.setAttribute(O,"title",L.i=n),i!==L.n&&C.setAttribute(O,"aria-label",L.n=i),T!==L.s&&C.setAttribute(O,"aria-pressed",L.s=T),o!==L.h&&C.setAttribute(I,"title",L.h=o),r!==L.r&&C.setAttribute(I,"aria-label",L.r=r),L},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0}),b})()}function ha(){return C.createComponent(at.Show,{get when(){return ce()},get children(){return C.createComponent(C.Portal,{get mount(){return document.body},get children(){return C.createComponent(ua,{})}})}})}C.delegateEvents(["pointerdown","dblclick","click"]);const fa=_t.Plugin.define({...ke,setup(t){const e=()=>{if(ce()){Qt(!1);return}if(!t.sessions.current()){t.toast.show({title:t.t("toast.noSession")});return}Qt(!0)};t.add(_t.Command,()=>({id:"open",title:t.t("command.open"),description:t.t("command.open.description"),keywords:"2d stargate панель окно",group:t.t("panel.title"),section:"navigation",bind:"mod+shift+alt+d",run:e})),t.add(_t.MenuItem,()=>({menu:"session.panel",id:"main",title:t.t("panel.title"),icon:"grid-plus",opened:ce(),run:e})),t.add(_t.Slot,{at:"window.bottom",render:()=>C.createComponent(ha,{})})}});exports.default=fa;
