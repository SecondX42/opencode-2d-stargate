"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const w=require("solid-js/web"),Dt=require("@opencode/plugin/gui"),at=require("solid-js"),Lt=require("effect"),we=require("@opencode/plugin/rpc"),Ce=Dt.Plugin.define({i18n:{en:{"command.open":"Open 2D stargate","command.open.description":"Show or hide the floating 2D stargate window","panel.title":"2D stargate","toast.noSession":"Open a session to show the stargate","window.close":"Close","window.settings":"Settings","window.drag":"Drag by the grip or the top edge · double-click to reset"},ru:{"command.open":"Открыть 2D stargate","command.open.description":"Показать или скрыть плавающее окно 2D stargate","panel.title":"2D stargate","toast.noSession":"Откройте сессию, чтобы показать stargate","window.close":"Закрыть","window.settings":"Настройки","window.drag":"Тяните за ⠿ или верхнюю полосу · двойной клик — сброс"}}}),I={panel:{minHeight:250,background:["#02060d","#000409","#000206"]},film:{color:"#7fdcff",opacity:.36,spread:4.6,tear:.55,tearLife:1.2},beam:{color:"#ff6f24",coreColor:"#fff4dc",radius:.075,coreRadius:.032,length:6.5,chargeTime:1.4,descendTime:.14,pierceTime:.45,fadeTime:.35,impactKick:.09,falloff:.9,impactColor:"#ffb877",impactSize:.55,impactOpacity:.9,impactRadiusMin:.2,impactRadiusMax:8},launch:{color:"#7fdcff",coreColor:"#eafcff",radius:.06,coreRadius:.026,length:2.4,riseTime:.3,fadeTime:.12,falloff:1.2,radiusMin:.2,radiusMax:8},subagent:{scale:.45,max:4},motes:{size:.075,life:1.2,burst:56,speed:1.25,spread:.8,drag:1.8,rise:.55,wake:80},field:{wobble:.1,radius:1.9,speed:46,damping:4.5,memory:2.6},fog:{color:"#aac6da",opacity:.68,density:.46,life:4,gather:1.2,hold:.6,scale:1.1,layers:3,thickness:.34,thicken:1,relax:.5,damp:3,puffs:44},camera:{zoom:1,minZoom:.6,maxZoom:1.8,drift:.12,driftSpeed:.35}};function xe(t,e){const s=t,l=e;for(const a of Object.keys(l)){const f=l[a],v=s[a]??={};for(const h of Object.keys(f)){const k=f[h];v[h]=Array.isArray(k)?[...k]:k}}}function Ft(t){return{panel:{...t.panel,background:[...t.panel.background]},film:{...t.film},beam:{...t.beam},launch:{...t.launch},subagent:{...t.subagent},motes:{...t.motes},field:{...t.field},fog:{...t.fog},camera:{...t.camera}}}const q=(t,e,s,l)=>{const a=typeof t=="number"?t:Number(t);return Number.isFinite(a)?Math.min(s,Math.max(e,a)):l},Wt=(t,e,s,l)=>Math.round(q(t,e,s,l)),zt=(t,e)=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t.trim())?t.trim().toLowerCase():e,ke=(t,e)=>{const s=(Array.isArray(t)?t:[]).map(l=>zt(l,e[0])).slice(0,8);return s.length?s:[...e]},wt=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:{};function $e(t){const e=wt(t),s=wt(e.panel),l=wt(e.film),a=wt(e.beam),f=wt(e.launch),v=wt(e.subagent),h=wt(e.motes),k=wt(e.field),g=wt(e.fog),$=wt(e.camera),S=ke(s.background,I.panel.background);for(;S.length<3;)S.push(S[S.length-1]);const b=q($.minZoom,.2,4,I.camera.minZoom),R=Math.max(b,q($.maxZoom,.3,6,I.camera.maxZoom)),M=q($.zoom,b,R,I.camera.zoom),E=q(a.radius,.01,1,I.beam.radius),z=Math.min(E,q(a.coreRadius,.004,1,I.beam.coreRadius)),L=q(a.impactRadiusMin,0,8,I.beam.impactRadiusMin),j=Math.max(L,q(a.impactRadiusMax,0,8,I.beam.impactRadiusMax)),Q=q(f.radius,.01,1,I.launch.radius),A=Math.min(Q,q(f.coreRadius,.004,1,I.launch.coreRadius)),W=q(f.radiusMin,0,8,I.launch.radiusMin),G=Math.max(W,q(f.radiusMax,0,8,I.launch.radiusMax));return{panel:{minHeight:q(s.minHeight,200,900,I.panel.minHeight),background:S},film:{color:zt(l.color,I.film.color),opacity:q(l.opacity,0,1,I.film.opacity),spread:q(l.spread,.5,10,I.film.spread),tear:q(l.tear,.05,3,I.film.tear),tearLife:q(l.tearLife,.2,6,I.film.tearLife)},beam:{color:zt(a.color,I.beam.color),coreColor:zt(a.coreColor,I.beam.coreColor),radius:E,coreRadius:z,length:q(a.length,.5,12,I.beam.length),chargeTime:q(a.chargeTime,.1,8,I.beam.chargeTime),descendTime:q(a.descendTime,.05,5,I.beam.descendTime),pierceTime:q(a.pierceTime,.05,5,I.beam.pierceTime),fadeTime:q(a.fadeTime,.05,5,I.beam.fadeTime),impactKick:q(a.impactKick,0,.4,I.beam.impactKick),falloff:q(a.falloff,.1,6,I.beam.falloff),impactColor:zt(a.impactColor,I.beam.impactColor),impactSize:q(a.impactSize,.05,3,I.beam.impactSize),impactOpacity:q(a.impactOpacity,0,1,I.beam.impactOpacity),impactRadiusMin:L,impactRadiusMax:j},launch:{color:zt(f.color,I.launch.color),coreColor:zt(f.coreColor,I.launch.coreColor),radius:Q,coreRadius:A,length:q(f.length,.5,12,I.launch.length),riseTime:q(f.riseTime,.05,5,I.launch.riseTime),fadeTime:q(f.fadeTime,.05,5,I.launch.fadeTime),falloff:q(f.falloff,.1,6,I.launch.falloff),radiusMin:W,radiusMax:G},subagent:{scale:q(v.scale,.1,1,I.subagent.scale),max:Wt(v.max,1,12,I.subagent.max)},motes:{size:q(h.size,.005,.4,I.motes.size),life:q(h.life,.15,5,I.motes.life),burst:Wt(h.burst,0,400,I.motes.burst),speed:q(h.speed,0,8,I.motes.speed),spread:q(h.spread,0,3,I.motes.spread),drag:q(h.drag,0,12,I.motes.drag),rise:q(h.rise,-3,6,I.motes.rise),wake:q(h.wake,0,400,I.motes.wake)},field:{wobble:q(k.wobble,0,.3,I.field.wobble),radius:q(k.radius,.2,6,I.field.radius),speed:q(k.speed,1,200,I.field.speed),damping:q(k.damping,.1,30,I.field.damping),memory:q(k.memory,.1,10,I.field.memory)},fog:{color:zt(g.color,I.fog.color),opacity:q(g.opacity,0,1,I.fog.opacity),density:q(g.density,0,2,I.fog.density),life:q(g.life,.3,8,I.fog.life),gather:q(g.gather,0,2,I.fog.gather),hold:q(g.hold,0,1,I.fog.hold),scale:q(g.scale,.2,8,I.fog.scale),layers:Wt(g.layers,1,4,I.fog.layers),thickness:q(g.thickness,0,1.5,I.fog.thickness),thicken:q(g.thicken,0,3,I.fog.thicken),relax:q(g.relax,.05,3,I.fog.relax),damp:q(g.damp,.5,12,I.fog.damp),puffs:Wt(g.puffs,0,80,I.fog.puffs)},camera:{zoom:M,minZoom:b,maxZoom:R,drift:q($.drift,0,1.5,I.camera.drift),driftSpeed:q($.driftSpeed,0,4,I.camera.driftSpeed)}}}const Gt=Lt.Schema.toStandardSchemaV1,ue=we.Rpc.define({id:"2d-stargate",methods:{config:{input:Gt(Lt.Schema.Struct({})),output:Gt(Lt.Schema.String)},save:{input:Gt(Lt.Schema.Struct({config:Lt.Schema.String})),output:Gt(Lt.Schema.Boolean)}},events:{}}),he=(t,e,s)=>Math.min(s,Math.max(e,t)),Re=10,Te=.98,ae=Math.PI/4,Ut=.5,Ae=Math.sqrt(1-Ut*Ut);class ze{driftEnabled=!0;options;shake=0;insetX=0;goalInsetX=0;scale=1;goalScale=1;constructor(e){this.options=e}update(e){const s=1-Math.exp(-e*8);this.insetX+=(this.goalInsetX-this.insetX)*s,this.scale+=(this.goalScale-this.scale)*s,this.shake*=Math.exp(-e*16),this.shake<5e-4&&(this.shake=0)}kick(e){this.shake=Math.max(this.shake,e)}focus(e,s){this.goalInsetX=e,this.goalScale=he(s,.3,2)}viewport(e,s,l){const a=s/Math.max(.02,Ut),v=Math.min(e,a)*Te/Re*he(this.options.zoom,this.options.minZoom,this.options.maxZoom)*this.scale,h=this.driftEnabled?this.options.drift:0,k=Math.sin(l*this.options.driftSpeed)*h*v,g=Math.cos(l*this.options.driftSpeed*.83+.7)*h*v*.7,$=this.shake*v,S=(Math.random()-.5)*$,b=(Math.random()-.5)*$;return{width:e,height:s,cx:e/2+this.insetX+k+S,cy:s/2+g+b,unit:v,yaw:ae,cosYaw:Math.cos(ae),sinYaw:Math.sin(ae),squash:Ut,lift:Ae,time:l}}}const Ct=(t,e,s)=>t<e?e:t>s?s:t,nt=t=>Ct(t,0,1),Nt=(t,e,s)=>{const l=nt((s-t)/(e-t));return l*l*(3-2*l)},Bt=(t,e,s)=>{let l=Math.imul(t|0,374761393)+Math.imul(e|0,668265263)+Math.imul(s|0,1447);return l=Math.imul(l^l>>>13,1274126177),l^=l>>>16,(l>>>0)/4294967296},fe=t=>t*t*(3-2*t);function ve(t,e,s=0){const l=Math.floor(t),a=Math.floor(e),f=fe(t-l),v=fe(e-a),h=Bt(l,a,s),k=Bt(l+1,a,s),g=Bt(l,a+1,s),$=Bt(l+1,a+1,s),S=h+(k-h)*f,b=g+($-g)*f;return S+(b-S)*v}function Et(t,e,s=4,l=0){let a=0,f=.5,v=1,h=0;for(let k=0;k<s;k+=1)a+=f*ve(t*v,e*v,l+k*97),h+=f,v*=2.03,f*=.5;return h>0?a/h:0}function Yt(t,e,s){return{x:t.cx+(e*t.cosYaw-s*t.sinYaw)*t.unit,y:t.cy+(e*t.sinYaw+s*t.cosYaw)*t.squash*t.unit}}function Ie(t,e){return-e*t.lift*t.unit}const It=Math.PI*2,Ot={r:255,g:255,b:255},qt=t=>{const e=/^#?([0-9a-f]{6})$/i.exec(t.trim());if(!e)return Ot;const s=parseInt(e[1],16);return{r:s>>16&255,g:s>>8&255,b:s&255}},ot=(t,e)=>`rgba(${t.r},${t.g},${t.b},${nt(e)})`,_t=(t,e,s)=>({r:Math.round(t.r+(e.r-t.r)*s),g:Math.round(t.g+(e.g-t.g)*s),b:Math.round(t.b+(e.b-t.b)*s)}),oe=(t,e,s,l,a,f,v)=>{t.beginPath();for(let k=0;k<30;k+=1){const g=k/30*It,S=1+(Et(Math.cos(g)*2.3+f*4.7,Math.sin(g)*2.3+v*4.7,3,19)-.5)*.46,b=e+Math.cos(g)*l*S,R=s+Math.sin(g)*a*S;k===0?t.moveTo(b,R):t.lineTo(b,R)}t.closePath()};function Pe(t){const e=t.film,s=t.field,l=t.beam,a=Math.max(1,t.subagent.max+3),f=Array.from({length:a},()=>({x:0,z:0,amount:0,memory:0,used:0})),v=Array.from({length:a},()=>({x:0,z:0,age:0,scale:1,used:0,active:!1,open:0,heal:0,radius:0}));let h=0,k=0,g=null,$=null,S=0,b=0;const R=n=>{g||(g=document.createElement("canvas"),$=g.getContext("2d"));const i=Math.max(1,Math.round(n.width)),T=Math.max(1,Math.round(n.height));return(i!==S||T!==b)&&(g.width=i,g.height=T,S=i,b=T),$},M=(n,i,T)=>{n.save(),n.translate(i.cx,i.cy),n.scale(i.unit,i.unit*Math.max(.02,i.squash)),n.rotate(i.yaw),T(n),n.restore()},E=(n,i)=>{const T=qt(e.color),o=nt(e.opacity),r=Math.max(.05,e.spread*i.unit);n.save(),n.translate(i.cx,i.cy),n.scale(1,Math.max(.02,i.squash));const c=n.createRadialGradient(0,0,0,0,0,r);c.addColorStop(0,ot(T,.13*o)),c.addColorStop(.42,ot(T,.085*o)),c.addColorStop(.74,ot(T,.045*o)),c.addColorStop(1,ot(T,0)),n.fillStyle=c,n.fillRect(-r,-r,r*2,r*2),n.restore()},z=(n,i)=>{const T=Math.max(.05,e.spread*i.unit);n.save(),n.globalCompositeOperation="destination-in",n.translate(i.cx,i.cy),n.scale(1,Math.max(.02,i.squash));const o=n.createRadialGradient(0,0,0,0,0,T);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.55,"rgba(255,255,255,0.96)"),o.addColorStop(.86,"rgba(255,255,255,0.42)"),o.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=o,n.fillRect(-i.width*2,-i.height*2,i.width*4,i.height*4),n.restore()},L=(n,i)=>{const T=Math.max(.05,e.spread*i.unit);if(T<4)return;n.save(),n.translate(i.cx,i.cy),n.scale(1,Math.max(.02,i.squash));const o=n.createRadialGradient(0,0,0,0,0,T);o.addColorStop(0,"rgba(2, 8, 16, 0.9)"),o.addColorStop(.72,"rgba(2, 8, 16, 0.78)"),o.addColorStop(.94,"rgba(2, 8, 16, 0.42)"),o.addColorStop(1,"rgba(2, 8, 16, 0)"),n.fillStyle=o,n.beginPath(),n.arc(0,0,T,0,It),n.fill(),n.restore()},j=(n,i)=>{const T=qt(e.color),o=nt(e.opacity),r=Math.max(.05,e.spread*i.unit);if(r<4)return;const c=r*Math.max(.02,i.squash),F=Math.max(4,r*.12),x=i.cx,X=i.cy;n.save(),n.beginPath(),n.ellipse(x,X,r,c,0,0,Math.PI,!1),n.lineTo(x-r,X+F),n.ellipse(x,X+F,r,c,0,Math.PI,0,!0),n.closePath();const C=n.createLinearGradient(0,X,0,X+F+c);C.addColorStop(0,ot(T,.22*o)),C.addColorStop(.45,"rgba(2,12,22,0.86)"),C.addColorStop(1,"rgba(0,4,8,0.95)"),n.fillStyle=C,n.fill(),n.strokeStyle=ot(_t(T,Ot,.18),.24*o),n.lineWidth=Math.max(1,i.unit*.01),n.beginPath(),n.ellipse(x,X+F,r,c,0,0,Math.PI,!1),n.stroke(),n.restore()},Q=(n,i)=>{const T=qt(e.color),o=nt(e.opacity),r=Math.max(.05,e.spread*i.unit),c=Math.max(.02,i.squash);if(r<4)return;n.save(),n.globalCompositeOperation="lighter",n.save(),n.translate(i.cx,i.cy),n.scale(1,c);const F=n.createRadialGradient(0,0,r*.9,0,0,r*1.08);F.addColorStop(0,ot(T,0)),F.addColorStop(.45,ot(T,.16*o)),F.addColorStop(.72,ot(_t(T,Ot,.35),.28*o)),F.addColorStop(1,ot(T,0)),n.fillStyle=F,n.beginPath(),n.arc(0,0,r*1.08,0,It),n.fill(),n.restore(),n.strokeStyle=ot(_t(T,Ot,.3),.32*o),n.lineWidth=Math.max(1,i.unit*.015),n.beginPath(),n.ellipse(i.cx,i.cy,r*.975,r*.975*c,0,0,It),n.stroke(),n.strokeStyle=ot(T,.14*o),n.lineWidth=Math.max(1,i.unit*.006),n.beginPath(),n.ellipse(i.cx,i.cy,r*.92,r*.92*c,0,0,It),n.stroke();const x=9;n.strokeStyle=ot(_t(T,Ot,.5),.3*o),n.lineWidth=Math.max(1,i.unit*.018);for(let X=0;X<x;X+=1){const C=X/x*It-Math.PI/2,O=r*.94,K=r*1.015;n.beginPath(),n.moveTo(i.cx+Math.cos(C)*O,i.cy+Math.sin(C)*O*c),n.lineTo(i.cx+Math.cos(C)*K,i.cy+Math.sin(C)*K*c),n.stroke()}n.restore()},A=(n,i)=>{const T=nt(e.opacity),o=qt(l.impactColor),r=_t(o,Ot,.55),c=Math.max(.2,s.radius),F=i.time;for(const x of f)x.memory<=.002||M(n,i,X=>{X.globalCompositeOperation="destination-out";const C=X.createRadialGradient(x.x,x.z,0,x.x,x.z,c*.92),O=nt((.08+s.wobble*1.4)*x.memory);C.addColorStop(0,`rgba(0,0,0,${O})`),C.addColorStop(.55,`rgba(0,0,0,${O*.45})`),C.addColorStop(1,"rgba(0,0,0,0)"),X.fillStyle=C,X.fillRect(x.x-c,x.z-c,c*2,c*2)});for(const x of f){if(x.amount<=.002)continue;const X=Math.min(1.6,x.amount);M(n,i,C=>{C.globalCompositeOperation="lighter";const O=.68+.32*Math.sin(F*s.speed+x.x*1.7+x.z*2.3),K=c*(.58+.1*O),D=C.createRadialGradient(x.x,x.z,0,x.x,x.z,K);D.addColorStop(0,ot(o,.5*X*T*O)),D.addColorStop(.34,ot(o,.22*X*T*O)),D.addColorStop(1,ot(o,0)),C.fillStyle=D,C.fillRect(x.x-K,x.z-K,K*2,K*2),C.lineCap="round";for(let J=0;J<2;J+=1){const V=((F*s.speed*.018+J*.52+x.x*.11+x.z*.17)%1+1)%1,it=c*(.12+V*.88),xt=(1-V)*(1-V);C.globalAlpha=nt(xt*X*.6),C.strokeStyle=ot(r,.9),C.lineWidth=.012+.012*(1-V),C.beginPath(),C.arc(x.x,x.z,it,0,It),C.stroke()}})}for(const x of f){if(x.memory<=.002)continue;const X=nt(x.memory);M(n,i,C=>{C.globalCompositeOperation="lighter";const O=c*1.12,K=C.createRadialGradient(x.x,x.z,0,x.x,x.z,O);K.addColorStop(0,ot(o,.09*X*T)),K.addColorStop(1,ot(o,0)),C.fillStyle=K,C.fillRect(x.x-O,x.z-O,O*2,O*2),C.lineCap="round";for(let D=0;D<3;D+=1){const J=ve(x.x*3.1+D*7.3,x.z*3.1-D*5.1,41),V=F*.26*(D%2===0?1:-1)+D*1.9+J*It,it=c*(.3+D*.16);C.globalAlpha=nt(.14*X),C.strokeStyle=ot(r,1),C.lineWidth=.009+D*.004,C.beginPath(),C.arc(x.x,x.z,it,V,V+1.35+J*.7),C.stroke()}})}},W=(n,i)=>{const T=nt(e.opacity),o=_t(qt(l.impactColor),Ot,.62);for(const r of v){if(!r.active||r.radius<=.001)continue;const c=Yt(i,r.x,r.z),F=Math.max(.5,r.radius*i.unit),x=Math.max(.5,F*Math.max(.02,i.squash)),X=nt(r.open*r.heal);n.save(),n.globalCompositeOperation="destination-out",n.fillStyle="#000000",oe(n,c.x,c.y,F,x,r.x,r.z),n.fill(),n.globalCompositeOperation="lighter",oe(n,c.x,c.y,F*1.16+1,x*1.16+1,r.x,r.z),n.strokeStyle=ot(o,.16*X*T),n.lineWidth=Math.max(2,(F+x)*.16),n.stroke(),oe(n,c.x,c.y,F*1.04+.5,x*1.04+.5,r.x,r.z),n.strokeStyle=ot(o,.62*X*T),n.lineWidth=Math.max(1,(F+x)*.045),n.stroke(),n.restore()}};return{stress:(n,i,T)=>{if(n<=5e-4)return;let o=f[0],r=1/0;for(const c of f){const F=Math.hypot(c.x-i,c.z-T);F<r&&(r=F,o=c)}r>.6&&(o=f.reduce((c,F)=>F.used<c.used?F:c,f[0]),o.amount=0,o.memory=0),o.x=i,o.z=T,o.used=++h,o.amount=Math.max(o.amount,n),n>=.6&&(o.memory=1)},tear:(n,i,T=1)=>{let o,r=1/0;for(const c of v){if(!c.active)continue;const F=Math.hypot(c.x-n,c.z-i);F<r&&(r=F,o=c)}(!o||r>.6)&&(o=v.find(c=>!c.active)),o||(o=v.reduce((c,F)=>F.used<c.used?F:c,v[0])),o.x=n,o.z=i,o.age=0,o.scale=T,o.used=++k,o.active=!0,o.open=0,o.heal=1,o.radius=0},apply(){},update(n){if(!(n<=0)){for(const i of f)i.amount<=5e-4?i.amount=0:i.amount*=Math.exp(-n*s.damping),i.memory*=Math.exp(-n/Math.max(.1,s.memory)),i.memory<.002&&(i.memory=0);for(const i of v)i.active&&(i.age+=n,i.open=Math.min(1,i.age/.1),i.heal=1-Nt(.35,e.tearLife,i.age),i.radius=e.tear*i.scale*i.open*i.heal,i.age>=e.tearLife&&(i.active=!1,i.open=0,i.heal=0,i.radius=0))}},draw(n,i){if(i.width<1||i.height<1)return;const T=R(i);T&&(T.clearRect(0,0,T.canvas.width,T.canvas.height),E(T,i),z(T,i),Q(T,i),A(T,i),W(T,i),j(n,i),L(n,i),n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=1,n.drawImage(g,0,0,i.width,i.height),n.restore())},dispose(){g&&(g.width=0,g.height=0),g=null,$=null,S=0,b=0,f.length=0,v.length=0}}}const Fe=6,vt=10,ge=.12,N=128,Mt=vt/N,Xt=.5,Oe=1.6,Ht=.34,Ee=.14,De=.55,Kt=Math.PI*2,le={r:255,g:255,b:255},ne=t=>{const e=/^#?([0-9a-f]{6})$/i.exec(t.trim());if(!e)return le;const s=parseInt(e[1],16);return{r:s>>16&255,g:s>>8&255,b:s&255}},me=(t,e,s)=>({r:Math.round(t.r+(e.r-t.r)*s),g:Math.round(t.g+(e.g-t.g)*s),b:Math.round(t.b+(e.b-t.b)*s)}),_e=t=>`rgb(${t.r},${t.g},${t.b})`,Le=(t,e,s,l,a,f,v)=>{t.beginPath();for(let k=0;k<30;k+=1){const g=k/30*Kt,S=1+(Et(Math.cos(g)*2.3+f*4.7,Math.sin(g)*2.3+v*4.7,3,19)-.5)*.46,b=e+Math.cos(g)*l*S,R=s+Math.sin(g)*a*S;k===0?t.moveTo(b,R):t.lineTo(b,R)}t.closePath()},se=()=>{let t=new Float32Array(N*N);for(let a=0;a<t.length;a+=1)t[a]=Math.random()*2-1;let e=new Float32Array(N*N);for(let a=0;a<3;a+=1){for(let v=0;v<N;v+=1)for(let h=0;h<N;h+=1){let k=0,g=0;for(let $=-2;$<=2;$+=1){const S=Math.min(N-1,Math.max(0,v+$));for(let b=-2;b<=2;b+=1){const R=Math.min(N-1,Math.max(0,h+b));k+=t[S*N+R],g+=1}}e[v*N+h]=k/g}const f=t;t=e,e=f}let s=0;for(const a of t)s=Math.max(s,Math.abs(a));const l=s>0?1/s:0;for(let a=0;a<t.length;a+=1)t[a]*=l;return t};function Ye(t,e,s){const l=Array.from({length:Fe},()=>({x:0,z:0,suction:0,radius:0,strength:0,burst:0,blast:0,open:0,grip:0,heal:0,touched:!1,used:0,active:!1})),a=new Float32Array(N*N).fill(Xt),f=new Float32Array(N*N),v=new Float32Array(N*N),h=new Float32Array(N*N),k=se(),g=se(),$=se(),S=(p,u)=>{let m=l[0],d=1/0;for(const P of l){const Y=Math.hypot(P.x-p,P.z-u);Y<d&&(d=Y,m=P)}if(d<.45)return m;const _=l.find(P=>!P.active);return _||l.reduce((P,Y)=>Y.used<P.used?Y:P,l[0])},b=(p,u)=>{let m=null,d=1/0;for(const _ of l){const P=Math.hypot(_.x-p,_.z-u);P<d&&(d=P,m=_)}return d<.6?m:null},R=(p,u,m)=>{const d=Ct(u,0,N-1),_=Ct(m,0,N-1),P=Math.floor(d),Y=Math.floor(_),H=P<N-1?P+1:P,Z=Y<N-1?Y+1:Y,U=d-P,tt=_-Y,ht=p[Y*N+P],y=p[Y*N+H],et=p[Z*N+P],st=p[Z*N+H];return(ht+(y-ht)*U)*(1-tt)+(et+(st-et)*U)*tt},M=p=>(p+vt/2)/Mt-.5,E=p=>(p+vt/2)/Mt-.5,z=(p,u)=>{let m=1;for(const d of l){if(d.strength<=.001||d.radius<=.001)continue;const _=p-d.x,P=u-d.z,Y=Math.hypot(_,P),H=Math.atan2(P,_),Z=R($,M(p),E(u)),U=e.tear*d.radius*d.strength*d.open*(1+.12*Math.sin(H*5+O*.8)+.45*Z),tt=nt((Y-U*.9)/Math.max(1e-4,U*.25)),ht=tt*tt*(3-2*tt),y=nt(U/.18),et=y*y*(3-2*y);m*=1-(1-ht)*et}return m},L=(p,u)=>{const m=M(p.x+K),d=E(p.z+D),_=2.1/Mt,P=.4+Ct(t.thicken,0,3)*.6,Y=p.suction*t.gather*5*u*P,H=p.suction*t.gather*2.4*u*P,Z=Math.max(0,Math.ceil(m-_)),U=Math.min(N-1,Math.floor(m+_)),tt=Math.max(0,Math.ceil(d-_)),ht=Math.min(N-1,Math.floor(d+_));for(let y=tt;y<=ht;y+=1){const et=y-d;for(let st=Z;st<=U;st+=1){const ft=st-m,mt=Math.hypot(ft,et);if(mt>_||mt<1e-4)continue;const rt=y*N+st,yt=k[rt],pt=g[rt],Tt=mt*Mt,ee=Math.max(.16,.6*(1+.55*yt)),ct=Math.min(1,Tt/ee),At=ct*ct*(3-2*ct),gt=(1-mt/_)**2*At,$t=.65+.7*(.5+.5*yt),dt=.75+.6*(.5+.5*pt),Pt=ft/mt,St=et/mt;v[rt]+=(-St*Y*dt-Pt*H*$t)*gt,h[rt]+=(Pt*Y*dt-St*H*$t)*gt}}},j=(p,u)=>{const m=1-p.blast/Ht,d=p.burst*Math.pow(1-m,.7);if(d<=.002)return;const _=M(p.x),P=E(p.z),Y=Math.pow(Ct(p.strength,.16,1),.7),H=Math.max(.32,e.tear*.95)*Y,Z=H+Math.max(.2,e.tear*.9)*Y,U=Math.max(.2,e.tear*.7)*Y,tt=(Z+U)/Mt,ht=Z-U,y=Z+U,et=26*d*u,st=Math.min(1,u/Ht*2.4),ft=Math.max(0,Math.ceil(_-tt)),mt=Math.min(N-1,Math.floor(_+tt)),rt=Math.max(0,Math.ceil(P-tt)),yt=Math.min(N-1,Math.floor(P+tt));let pt=0;for(let ct=rt;ct<=yt;ct+=1){const At=ct-P;for(let gt=ft;gt<=mt;gt+=1){const $t=gt-_,dt=Math.hypot($t,At);if(dt>tt)continue;const Pt=(1-dt/tt)**2,St=ct*N+gt;if(dt>1e-4&&(v[St]+=$t/dt*et*Pt,h[St]+=At/dt*et*Pt),dt*Mt<=H){const de=a[St]*st;a[St]-=de,pt+=de}}}if(pt<=0)return;let Tt=0;for(let ct=rt;ct<=yt;ct+=1){const At=ct-P;for(let gt=ft;gt<=mt;gt+=1){const $t=gt-_,dt=Math.hypot($t,At)*Mt;dt<ht||dt>y||(Tt+=1-Math.abs(dt-Z)/U)}}if(Tt<=0)return;const ee=pt/Tt*2;for(let ct=rt;ct<=yt;ct+=1){const At=ct-P;for(let gt=ft;gt<=mt;gt+=1){const $t=gt-_,dt=Math.hypot($t,At)*Mt;if(dt<ht||dt>y)continue;const Pt=1-Math.abs(dt-Z)/U,St=ct*N+gt;a[St]=Math.min(Oe,a[St]+ee*Pt)}}},Q=p=>{const u=Math.min(p,.05),m=Math.exp(-u*t.damp),d=Math.exp(-u*t.relax),_=u/Mt;for(let P=0;P<N;P+=1)for(let Y=0;Y<N;Y+=1){const H=P*N+Y,Z=Y-v[H]*_,U=P-h[H]*_,tt=R(a,Z,U);f[H]=Xt+(tt-Xt)*d,v[H]*=m,h[H]*=m}a.set(f)},A=new Float32Array(N*N),W=new Float32Array(N*N);let G=Number.NaN;for(let p=0;p<N;p+=1)for(let u=0;u<N;u+=1){const m=(u+.5)*Mt-vt/2,d=(p+.5)*Mt-vt/2;W[p*N+u]=Nt(4.4,2.4,Math.hypot(m,d))}const B=()=>{const p=Ct(t.scale,.2,8);G=t.scale;for(let u=0;u<N;u+=1)for(let m=0;m<N;m+=1){const d=(m+.5)*Mt-vt/2,_=(u+.5)*Mt-vt/2,P=d*p,Y=_*p,H=Et(P*.42+4.7,Y*.42-2.3,3,5),Z=Et(P+H*1.15+7.1,Y+H*.9-3.8,4,17),U=Et(P*1.9-H*.7-5.2,Y*1.9+1.9,3,31),tt=Et(P*4.1+2.6,Y*4.1-6.4,2,43),ht=Et(P*.3-3.2,Y*.3+8.5,3,59),y=Z*.62+U*.26+tt*.12,et=Nt(.24,.7,y)*Nt(.12,.62,ht+.24);A[u*N+m]=.28+.72*et}};B();const n=document.createElement("canvas");n.width=N,n.height=N;const i=n.getContext("2d"),T=i?.createImageData(N,N)??new ImageData(N,N);let o=!0,r=null,c=null,F=0,x=0;const X=p=>{r||(r=document.createElement("canvas"),c=r.getContext("2d"));const u=Math.max(1,Math.round(p.width)),m=Math.max(1,Math.round(p.height));return(u!==F||m!==x)&&(r.width=u,r.height=m,F=u,x=m),c},C=()=>{const p=ne(t.color),u=Math.max(0,t.density)*nt(t.opacity)*De,m=T.data;for(let d=0;d<N*N;d+=1){const _=nt(u*a[d]*A[d]*W[d]),P=d*4;m[P]=p.r,m[P+1]=p.g,m[P+2]=p.b,m[P+3]=Math.round(_*255)}o=!0};let O=0,K=0,D=0,J=0;const V=[],it=()=>{const p=Ct(Math.round(t.puffs),0,80);V.length=0;for(let u=0;u<p;u+=1){const m=Math.random()*Kt,d=Math.sqrt(Math.random())*3;V.push({x:Math.cos(m)*d,z:Math.sin(m)*d,baseY:.04+Math.random()*.3,size:1.2+Math.random()*1.7,opacity:.08+Math.random()*.13,phase:Math.random()*Kt,angle:Math.random()*Kt,alpha:0})}};it();let xt=me(ne(t.color),le,.42);const lt=p=>{const u=Math.min(p,.05);for(const m of V){const d=M(m.x),_=E(m.z),P=R(a,d,_),Y=R(v,d,_),H=R(h,d,_);m.x+=(Y*.55+Math.cos(m.angle)*.05)*u,m.z+=(H*.55+Math.sin(m.angle)*.05)*u;const Z=Math.hypot(m.x,m.z);Z>3.15&&(m.x=m.x/Z*3.15,m.z=m.z/Z*3.15);const U=Ct(P/Xt,.3,2.1),tt=1-nt((Z-2.2)/.95),ht=.82+.18*Math.sin(O*.23+m.phase),y=Math.max(.2,e.spread),et=1-Nt(y*.82,y*1.02,Z);m.alpha=Ct(m.opacity*U*tt*ht*et*z(m.x,m.z),0,.7)*nt(t.opacity)}};lt(0),C();const ut=(p,u)=>{for(const m of l){if(m.strength<=.001||m.radius<=.001||m.open<=.001)continue;const d=e.tear*m.radius*m.strength*m.open;if(d<=.001)continue;const _=Yt(u,m.x,m.z),P=Math.max(.5,d*u.unit),Y=Math.max(.5,P*Math.max(.02,u.squash));p.save(),p.globalCompositeOperation="destination-out",p.fillStyle="#000000",Le(p,_.x,_.y,P,Y,m.x,m.z),p.fill(),p.restore()}},Rt=(p,u)=>{if(V.length===0)return;const m=s.tint(s.cloud,_e(xt));p.save(),p.globalCompositeOperation="source-over";for(const d of V){if(d.alpha<=.004)continue;const _=Yt(u,d.x,d.z),P=d.size*u.unit,Y=P*.58;if(P<1)continue;const H=Ie(u,d.baseY+Math.sin(O*.18+d.phase)*.07),Z=_.x-P/2,U=_.y+H-Y/2;Z>u.width||Z+P<0||U>u.height||U+Y<0||(p.globalAlpha=d.alpha,p.drawImage(m,Z,U,P,Y))}p.restore()};return{apply(){xt=me(ne(t.color),le,.42),t.scale!==G&&B(),Math.round(t.puffs)!==V.length&&(it(),lt(0)),C()},gather(p,u,m){if(m<=.001)return;const d=S(p,u);d.x=p,d.z=u,d.used=++J,d.active=!0,d.suction=Math.max(d.suction,Math.min(1,m)),d.touched=!0},strike(p,u,m){if(m<=.001)return;const d=S(p,u),_=Math.min(1,m),P=d.strength<=.001&&d.blast<=0;d.x=p,d.z=u,d.used=++J,d.active=!0,d.suction=0,d.strength=P?_:Math.max(d.strength,_),d.burst=P?_:Math.max(d.burst,_),d.blast=Ht,d.open=0,d.radius=1,d.grip=ge},hold(p,u){const m=b(p,u);!m||m.strength<=.001||(m.x=p,m.z=u,m.used=++J,m.grip=ge,m.touched=!0)},release(p,u,m=1){const d=b(p,u);if(!d)return;const _=Math.min(1,Math.max(0,m));d.grip=0,d.heal=0,d.radius=1,d.strength=Math.max(d.strength,_),d.burst=Math.max(d.burst,_),d.blast=Ht,d.used=++J,d.active=!0},update(p){O+=p,K=Math.sin(O*.53)*.11+Math.sin(O*.19+1.3)*.06,D=Math.cos(O*.47+.7)*.11+Math.cos(O*.23+2.1)*.06;for(const u of l){if(u.suction>0&&(u.touched?u.touched=!1:(u.suction*=Math.exp(-p*3.5),u.suction<.002&&(u.suction=0)),u.suction>0&&L(u,Math.min(p,1/20))),u.blast>0){const m=Math.min(p,.05);j(u,m),u.blast=Math.max(0,u.blast-m)}u.strength>0&&(u.grip=Math.max(0,u.grip-p),u.open=Math.min(1,u.open+p/Ee),u.grip>0?(u.heal=0,u.radius+=(t.hold-u.radius)*(1-Math.exp(-p*12))):(u.heal=Math.min(1,u.heal+p/t.life),u.radius=Math.pow(1-u.heal,1.25),u.heal>=1&&(u.radius=0,u.strength=0,u.active=!1)))}Q(p),C(),lt(p)},draw(p,u){if(u.width<1||u.height<1||nt(t.opacity)<=.001)return;const d=X(u);if(!d||!i)return;d.clearRect(0,0,d.canvas.width,d.canvas.height),o&&(i.putImageData(T,0,0),o=!1);const _=Ct(Math.round(t.layers),1,4);d.save(),d.globalCompositeOperation="source-over",d.translate(u.cx,u.cy),d.scale(u.unit,u.unit*Math.max(.02,u.squash)),d.rotate(u.yaw);for(let H=0;H<_;H+=1){const Z=_===1?0:H/(_-1),U=(Z-.5)*t.thickness*.9,tt=Math.sin(O*.07+H*1.7)*.04;d.globalAlpha=nt(.55-Z*.25),d.drawImage(n,-vt/2,-vt/2+U+tt,vt,vt)}d.restore(),ut(d,u);const P=Math.max(1,e.spread*u.unit);d.save(),d.globalCompositeOperation="destination-in",d.translate(u.cx,u.cy),d.scale(1,Math.max(.02,u.squash));const Y=d.createRadialGradient(0,0,0,0,0,P);Y.addColorStop(0,"rgba(255,255,255,1)"),Y.addColorStop(.88,"rgba(255,255,255,1)"),Y.addColorStop(1,"rgba(255,255,255,0)"),d.fillStyle=Y,d.fillRect(-d.canvas.width,-d.canvas.height,d.canvas.width*2,d.canvas.height*2),d.restore(),p.save(),p.globalCompositeOperation="source-over",p.globalAlpha=1,p.drawImage(r,0,0,u.width,u.height),p.restore(),Rt(p,u)},dispose(){r&&(r.width=0,r.height=0),r=null,c=null,F=0,x=0,n.width=0,n.height=0,V.length=0,l.length=0,a.fill(0),f.fill(0),v.fill(0),h.fill(0)}}}function pe(t,e,s,l){const a=Math.max(1,Math.floor(l)),f=new Float32Array(a*3),v=new Float32Array(a*3),h=new Float32Array(a),k=new Float32Array(a);for(let M=0;M<a;M+=1)h[M]=1,k[M]=1;let g=e,$=0;return{emit:(M,E,z,L,j,Q)=>{for(let A=0;A<L;A+=1){const W=$;$=($+1)%a;const G=W*3;f[G]=M+(Math.random()-.5)*s.size,f[G+1]=E+(Math.random()-.5)*s.size,f[G+2]=z+(Math.random()-.5)*s.size;const B=Math.random()*Math.PI*2,n=(.25+Math.random()*.75)*Q;v[G]=Math.cos(B)*n*j,v[G+1]=(.2+Math.random()*.8)*j,v[G+2]=Math.sin(B)*n*j,h[W]=0,k[W]=s.life*(.55+Math.random()*.9)}},apply(M){g=M},update:M=>{if(M<=0)return;const E=Math.exp(-s.drag*M);for(let z=0;z<a;z+=1){if(h[z]>=k[z])continue;const L=z*3;if(h[z]+=M,h[z]>=k[z]){h[z]=k[z];continue}v[L]*=E,v[L+1]=v[L+1]*E+s.rise*M,v[L+2]*=E,f[L]+=v[L]*M,f[L+1]+=v[L+1]*M,f[L+2]+=v[L+2]*M}},draw:(M,E)=>{const z=t.tint(t.mote,g),L=Math.max(1,s.size*E.unit*1.5),j=L/2,Q=E.lift*E.unit;let A=!1;for(let W=0;W<a;W+=1){if(h[W]>=k[W])continue;const G=W*3,B=h[W]/k[W],n=(1-B)*(1-B);if(n<=.004)continue;const i=Yt(E,f[G],f[G+2]),T=i.x,o=i.y-f[G+1]*Q;T<-j||T>E.width+j||o<-j||o>E.height+j||(A||(M.save(),M.globalCompositeOperation="lighter",A=!0),M.globalAlpha=n,M.drawImage(z,T-j,o-j,L,L))}A&&M.restore()},dispose(){f.fill(0),v.fill(0),h.fill(1),k.fill(1),$=0}}}const qe=.3;function Ne(t,e,s,l,a,f,v,h,k,g,$){let S=0,b=0,R="idle",M=0,E=0,z=0,L=0,j=0,Q=0,A=!1,W=0,G=1,B=0,n=!1,i=0,T=a.impactSize*.5,o=0,r=0;const c=(C,O,K,D)=>{W+=C*K;const J=Math.floor(W);if(!(J<=0)){W-=J;for(let V=0;V<J;V+=1){const it=.5+Math.random()*.5;e.emit(o,O+a.length*it,r,1,D,1.2)}}},F=(C,O)=>{L=C,B=O},x=()=>{R="idle",n=!1,B=0,i=0,G=1},X=()=>{R="pierce",M=0,Q=0,j=L,E=1,z=1,G=1,T=a.impactSize*2.6,i=a.impactOpacity,v?.(),h?.(1,o,r),k?.release(o,r),g?.(o,r),e.emit(o,.05,r,Math.max(8,Math.round(s.burst*f)),s.speed,s.spread)};return{apply(){},start(){S=-l.half*3.4,b=l.half*1.25,R="charge",M=0,E=0,z=0,A=!1,W=0,G=1,B=0,n=!1,i=0,T=a.impactSize*.5;const C=Math.max(.05,$?.()??a.impactRadiusMax),O=Math.min(a.impactRadiusMin,C),K=Math.max(O,Math.min(a.impactRadiusMax,C)),D=Math.random()*Math.PI*2,J=O+Math.sqrt(Math.random())*(K-O);o=Math.cos(D)*J,r=Math.sin(D)*J},pierce(){R==="idle"||R==="pierce"||R==="fade"||(R==="press"?X():A=!0)},update(C){if(R==="idle")return;if(M+=C,R==="charge"){const D=Math.min(1,M/a.chargeTime);k?.gather(o,r,Math.pow(D,.55)),D>=1&&(R="descend",M=0,n=!0,F(b,1));return}let O=0,K=1;if(R==="pierce"||R==="fade"){Q+=C;const D=Math.min(1,Q/(a.pierceTime+a.fadeTime));O=j+(S-j)*(1-Math.pow(1-D,2.2))}if(R==="descend"){const D=Math.min(1,M/a.descendTime);O=b+(.02-b)*D*D,i=0,c(C,O,s.wake*f,s.speed*.16),D>=1&&(R="press",M=0,E=1,h?.(.9,o,r),k?.strike(o,r,.9))}else if(R==="press"){O=.02,G=.9+.1*Math.sin(M*47),h?.(.9,o,r),k?.hold(o,r),E=Math.max(0,E-C*4),i=a.impactOpacity*(.65+.35*Math.sin(M*18)),T=a.impactSize*(1+.08*Math.sin(M*12)),W+=C*s.wake*.3*f;const D=Math.floor(W);if(D>0&&(W-=D,e.emit(o,.05,r,D,s.speed*.3,1)),A&&M>qe){X();return}}else if(R==="pierce"){const D=Math.min(1,M/a.pierceTime);E=Math.max(0,1-D*1.4),z=Math.max(0,z-C*6),G=1,K=1-D*.2,c(C,O,s.wake*2.2*f,s.speed*.22),T=a.impactSize*(1+2.2*z),i=Math.min(1,a.impactOpacity*(1-D)*(.45+1.2*z)),D>=1&&(R="fade",M=0)}else{const D=Math.min(1,M/a.fadeTime);if(K=.8*Math.pow(1-D,1.5),i=0,D>=1){x();return}}F(O,K),R!=="press"&&R!=="pierce"&&(i=0)},draw(C,O){if(R==="idle"||R==="charge"||!n||B<=.002)return;const K=Yt(O,o,r),D=O.lift*O.unit,J=Math.min(Math.max(a.length,l.half*3)*D,O.height*4);if(J<1)return;const V=K.y-L*D,it=V-J,xt=Math.max(1,a.radius*O.unit*4.8),lt=Math.max(1,Math.min(a.coreRadius,a.radius)*O.unit*4.8),ut=t.tint(t.fire.shell,a.color),Rt=t.tint(t.fire.core,a.coreColor),p=t.tint(t.glow,a.coreColor),u=i>.002?t.tint(t.glow,a.impactColor):null;C.save(),C.globalCompositeOperation="lighter",C.globalAlpha=.5*B*G,C.drawImage(ut,K.x-xt/2,it,xt,J),C.globalAlpha=.95*B*G,C.drawImage(Rt,K.x-lt/2,it,lt,J);const m=Math.max(1,a.radius*14*O.unit*(1+E*.5));if(C.globalAlpha=.95*B,C.drawImage(p,K.x-m/2,V-m/2,m,m),u){const d=Math.max(1,T*O.unit*2);C.globalAlpha=Math.min(1,i),C.drawImage(u,K.x-d,K.y-d,d*2,d*2)}C.restore()},dispose(){x(),A=!1,o=0,r=0}}}function We(t,e,s,l,a,f,v,h,k){let g=0,$=0,S="idle",b=0,R=0,M=0,E=g,z=0,L=!1,j=0,Q=!1;const A=(G,B)=>{E=G,z=B},W=(G,B)=>{j+=G*s.wake*.55*f;const n=Math.floor(j);if(!(n<=0)){j-=n;for(let i=0;i<n;i+=1){const T=.65+Math.random()*.35;e.emit(R,B-a.length*T,M,1,s.speed*.12,1.4)}}};return{apply(){},start(){g=-l.half*1.15,$=l.half*1.15,S="rise",b=0,j=0,Q=!1,L=!0;const G=Math.max(.05,k?.()??a.radiusMax),B=Math.min(a.radiusMin,G),n=Math.max(B,Math.min(a.radiusMax,G)),i=Math.random()*Math.PI*2,T=B+Math.sqrt(Math.random())*(n-B);R=Math.cos(i)*T,M=Math.sin(i)*T,A(g,1)},update(G){if(S==="idle")return;if(b+=G,S==="rise"){const i=Math.min(1,b/a.riseTime),T=g+($-g)*i;A(T,1),W(G,T),!Q&&T>=0&&(Q=!0,v?.(.18,R,M),h?.strike(R,M,.18)),i>=1&&(S="fade",b=0);return}const B=Math.min(1,b/a.fadeTime),n=$+B*1.6;A(n,1-B),W(G,n),B>=1&&(S="idle",L=!1,z=0)},draw(G,B){if(!L||z<=.002)return;const n=Yt(B,R,M),i=n.y-E*B.lift*B.unit,T=Math.max(1,a.length*B.lift*B.unit),o=Math.max(1,a.radius*B.unit*4.4),r=Math.max(1,Math.min(a.coreRadius,a.radius)*B.unit*4.4),c=t.tint(t.launch.shell,a.color),F=t.tint(t.launch.core,a.coreColor),x=t.tint(t.glow,a.coreColor);G.save(),G.globalCompositeOperation="lighter",G.globalAlpha=.55*z,G.drawImage(c,n.x-o/2,i,o,T),G.globalAlpha=.95*z,G.drawImage(F,n.x-r/2,i,r,T);const X=Math.max(1,a.radius*14*B.unit);G.globalAlpha=.95*z,G.drawImage(x,n.x-X/2,i-X/2,X,X),G.restore()},dispose(){S="idle",L=!1,z=0,R=0,M=0,E=g}}}const Ge=(t,e)=>({...t,radius:t.radius*e,coreRadius:t.coreRadius*e,length:t.length*e}),Be=(t,e)=>({...t,radius:t.radius*e,coreRadius:t.coreRadius*e,length:t.length*e,impactSize:t.impactSize*e});function re(t,e,s,l,a=1,f,v,h,k){const g=a===1?l.launch:Ge(l.launch,a),$=a===1?l.beam:Be(l.beam,a),S=()=>{const z=Math.max(l.field.radius,l.beam.impactSize,l.film.tear)+.1;return Math.max(.05,l.film.spread-z)},b=We(t,e.launch,l.motes,s,g,a,v,h,S),R=Ne(t,e.fire,l.motes,s,$,a,f,v,h,k,S);let M=0,E=!1;return{launch(){b.start(),M=g.riseTime,E=!1},launchOnly(){E=!1,M=0,b.start()},strikeOnly(){E=!1,M=0,R.start()},pierce(){E=!0,R.pierce()},apply(){a!==1&&(Object.assign(g,l.launch),g.radius*=a,g.coreRadius*=a,g.length*=a,Object.assign($,l.beam),$.radius*=a,$.coreRadius*=a,$.length*=a,$.impactSize*=a)},update(z){b.update(z),M>0&&(M-=z,M<=0&&(M=0,R.start(),E&&R.pierce())),R.update(z)},draw(z,L){b.draw(z,L),R.draw(z,L)},dispose(){b.dispose(),R.dispose()}}}function te(t,e,s){const l=document.createElement("canvas");l.width=t,l.height=e;const a=l.getContext("2d");return a&&s(a),l}function Zt(t){const e=t.width??64,s=t.height??256,l=t.softness??1.8,a=t.falloff??1,f=t.tail??.22,v=t.taper??0,h=t.headAt==="top";return te(e,s,k=>{const g=k.createImageData(e,s);for(let $=0;$<s;$+=1){const S=1-$/(s-1),b=h?S:1-S,R=f+(1-f)*Math.pow(b,a),M=1-v+v*Math.pow(b,1.1);for(let E=0;E<e;E+=1){const z=Math.pow(Math.max(0,1-Math.abs(E/(e-1)*2-1)/M),l),L=($*e+E)*4;g.data[L]=255,g.data[L+1]=255,g.data[L+2]=255,g.data[L+3]=Math.round(nt(z*R)*255)}}k.putImageData(g,0,0)})}function Xe(t=128){return te(t,t,e=>{const s=t/2,l=e.createRadialGradient(s,s,0,s,s,s);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.22,"rgba(214,246,255,0.8)"),l.addColorStop(.55,"rgba(140,220,255,0.22)"),l.addColorStop(1,"rgba(120,200,255,0)"),e.fillStyle=l,e.fillRect(0,0,t,t)})}function He(t=64){return te(t,t,e=>{const s=t/2,l=e.createRadialGradient(s,s,0,s,s,s);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.35,"rgba(255,255,255,0.7)"),l.addColorStop(.72,"rgba(255,255,255,0.16)"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(0,0,t,t)})}function Ze(t=256){const e=t/2;let s=5370791;const l=()=>(s=(s*1664525+1013904223)%4294967296,s/4294967296);return te(t,t,a=>{a.clearRect(0,0,t,t);for(let v=0;v<9;v+=1){const h=l()*Math.PI*2,k=l()*t*.18,g=e+Math.cos(h)*k,$=e+Math.sin(h)*k,S=t*(.18+l()*.2),b=a.createRadialGradient(g,$,0,g,$,S);b.addColorStop(0,"rgba(255,255,255,0.34)"),b.addColorStop(.55,"rgba(255,255,255,0.14)"),b.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=b,a.fillRect(0,0,t,t)}a.globalCompositeOperation="destination-in";const f=a.createRadialGradient(e,e,0,e,e,e);f.addColorStop(0,"rgba(255,255,255,1)"),f.addColorStop(.55,"rgba(255,255,255,0.9)"),f.addColorStop(.82,"rgba(255,255,255,0.35)"),f.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=f,a.fillRect(0,0,t,t),a.globalCompositeOperation="source-over"})}function je(t){const e=Xe(128),s=He(),l=Ze(),a={shell:Zt({headAt:"top",softness:1.8,falloff:t.launch.falloff,tail:.05,taper:.6}),core:Zt({headAt:"top",softness:3.2,falloff:t.launch.falloff*.6,tail:.12,taper:.75})},f={shell:Zt({headAt:"bottom",softness:1.9,falloff:t.beam.falloff,tail:.03,taper:.15}),core:Zt({headAt:"bottom",softness:3.6,falloff:t.beam.falloff*.6,tail:.04,taper:.2})},v=new WeakMap,h=new Map;let k=0;const g=(S,b)=>{let R=v.get(S);R===void 0&&(R=k,k+=1,v.set(S,R));const M=`${R}:${b}`,E=h.get(M);if(E)return E;if(h.size>64){const j=h.keys().next().value;j!==void 0&&h.delete(j)}const z=document.createElement("canvas");z.width=S.width,z.height=S.height;const L=z.getContext("2d");return L&&(L.drawImage(S,0,0),L.globalCompositeOperation="source-in",L.fillStyle=b,L.fillRect(0,0,z.width,z.height)),h.set(M,z),z},$=()=>{h.clear()};return{glow:e,mote:s,cloud:l,launch:a,fire:f,tint:g,clearTints:$,dispose(){$();for(const S of[e,s,l,a.shell,a.core,f.shell,f.core])S.width=0,S.height=0}}}const Ke=t=>Array.from({length:t},()=>({x:Math.random(),y:Math.random(),size:.4+Math.random()*1.5,brightness:.18+Math.random()*.7,phase:Math.random()*Math.PI*2}));function Ue(t,e){const s=je(t),l={half:9},a=Pe(t),f=Ye(t.fog,t.film,s),v=o=>({gather:(r,c,F)=>f.gather(r,c,F*o),strike:(r,c,F)=>f.strike(r,c,F*o),hold:(r,c)=>f.hold(r,c),release:(r,c)=>f.release(r,c,o)}),h={launch:pe(s,t.launch.color,t.motes,320),fire:pe(s,t.beam.impactColor,t.motes,640)},k=re(s,h,l,t,1,()=>e?.(t.beam.impactKick),(o,r,c)=>{r!==void 0&&c!==void 0&&a.stress(o,r,c)},v(1),(o,r)=>a.tear(o,r)),g=()=>re(s,h,l,t,1,()=>e?.(t.beam.impactKick),(o,r,c)=>{r!==void 0&&c!==void 0&&a.stress(o,r,c)},v(1),(o,r)=>a.tear(o,r)),$=16,S=new Map;let b=0;const R=()=>{if(S.size>=$){const c=S.keys().next().value;c!==void 0&&(S.get(c)?.dispose(),S.delete(c))}b+=1;const o=`test-main:${b}`,r=g();return S.set(o,r),r},M=new Map,E=t.subagent.max,z=(o=t.subagent.scale)=>re(s,h,l,t,o,()=>e?.(t.beam.impactKick*o),(r,c,F)=>{c!==void 0&&F!==void 0&&a.stress(r,c,F)},v(o),(r,c)=>a.tear(r,c,o)),L=o=>{const r=M.get(o);r&&(r.dispose(),M.delete(o))},j=o=>{const r=M.get(o);if(r)return r;if(M.size>=E){const F=M.keys().next().value;F!==void 0&&L(F)}const c=z();return M.set(o,c),c},Q=16,A=new Map,W=[];let G=0;const B=()=>{if(A.size>=Q){const c=A.keys().next().value;c!==void 0&&(A.get(c)?.dispose(),A.delete(c))}G+=1;const o=`test:${G}`,r=z();return A.set(o,r),r},n=Ke(150),i=(o,r)=>{const c=Math.max(r.width,r.height)*.75,F=o.createRadialGradient(r.cx,r.cy-r.height*.08,0,r.cx,r.cy-r.height*.08,c);F.addColorStop(0,"rgba(70, 150, 220, 0.10)"),F.addColorStop(.45,"rgba(40, 90, 150, 0.05)"),F.addColorStop(1,"rgba(0, 0, 0, 0)"),o.save(),o.globalCompositeOperation="lighter",o.fillStyle=F,o.fillRect(0,0,r.width,r.height);for(const x of n){const X=.75+.25*Math.sin(r.time*.8+x.phase),C=x.brightness*X,O=r.cx+(x.x-.5)*r.width*1.15,K=r.cy+(x.y-.5)*r.height*1.15;o.globalAlpha=C,o.fillStyle=x.brightness>.62?"#cfeeff":"#7fb8e8",o.beginPath(),o.arc(O,K,x.size,0,Math.PI*2),o.fill()}o.restore()},T=(o,r)=>{k.draw(o,r);for(const c of S.values())c.draw(o,r);for(const c of M.values())c.draw(o,r);for(const c of A.values())c.draw(o,r)};return{launch(){k.launch()},beamPierce(){k.pierce()},subagentStarted(o){j(o).launch()},subagentEnded(o){M.get(o)?.pierce()},testFromBelow(){R().launchOnly()},testFromAbove(){const o=R();o.strikeOnly(),W.push({strike:o,in:t.beam.chargeTime+t.beam.descendTime+.9})},testSubagentBelow(){B().launchOnly()},testSubagentAbove(){const o=B();o.strikeOnly(),W.push({strike:o,in:t.beam.chargeTime+t.beam.descendTime+.9})},apply(o){xe(t,o),f.apply(),h.launch.apply(t.launch.color),h.fire.apply(t.beam.impactColor),k.apply();for(const r of S.values())r.apply();for(const r of M.values())r.apply();for(const r of A.values())r.apply()},update(o,r){l.half=Math.max(6,r.height/(2*Math.max(.001,r.unit*r.lift))+1.5),k.update(o);for(let c=W.length-1;c>=0;c-=1){const F=W[c];F.in-=o,!(F.in>0)&&(F.strike.pierce(),W.splice(c,1))}for(const c of S.values())c.update(o);for(const c of M.values())c.update(o);for(const c of A.values())c.update(o);h.launch.update(o),h.fire.update(o),f.update(o),a.update(o)},draw(o,r){i(o,r),a.draw(o,r),f.draw(o,r),T(o,r),h.launch.draw(o,r),h.fire.draw(o,r)},dispose(){for(const o of S.values())o.dispose();for(const o of M.values())o.dispose();for(const o of A.values())o.dispose();S.clear(),M.clear(),A.clear(),W.length=0,k.dispose(),h.launch.dispose(),h.fire.dispose(),f.dispose(),a.dispose(),s.dispose(),n.length=0}}}function Je(t,e){const s=t.getContext("2d",{alpha:!0});if(!s)return null;const l=s;l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high";let a=Math.min(window.devicePixelRatio||1,2),f=1,v=1;const h=($,S)=>{if($<1||S<1)return;const b=Math.min(window.devicePixelRatio||1,2),R=Math.max(1,Math.round($*b)),M=Math.max(1,Math.round(S*b));if(a===b&&t.width===R&&t.height===M){f=$,v=S;return}f=$,v=S,a=b,t.width=R,t.height=M,l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high"};h(t.clientWidth||1,t.clientHeight||1);const k=new ze(e.camera),g=Ue(e,$=>k.kick($));return{controls:k,resize($,S){h($,S)},setFocus($,S){k.focus($,S)},launch(){g.launch()},beamPierce(){g.beamPierce()},subagentStarted($){g.subagentStarted($)},subagentEnded($){g.subagentEnded($)},testFromBelow(){g.testFromBelow()},testFromAbove(){g.testFromAbove()},testSubagentBelow(){g.testSubagentBelow()},testSubagentAbove(){g.testSubagentAbove()},apply($){g.apply($)},render($,S){k.update(S);const b=k.viewport(f,v,$);g.update(S,b),l.setTransform(a,0,0,a,0,0),l.clearRect(0,0,f,v),g.draw(l,b)},dispose(){g.dispose(),t.width=0,t.height=0}}}var Ve=w.template("<label class=csg-row><span class=csg-row-name></span><span class=csg-row-value></span><input class=csg-range type=range>"),Qe=w.template('<label class="csg-row csg-row--color"><span class=csg-row-name></span><input class=csg-color type=color>'),ta=w.template('<div class=csg-settings><div class=csg-settings-head><span class=csg-settings-title>Настройки</span><div class=csg-tests><button type=button class=csg-test title="Тест: луч снизу">↑</button><button type=button class=csg-test title="Тест: луч сверху">↓</button><button type=button class="csg-test csg-test--sub"title="Тест: сабагентный луч снизу · можно нажимать много раз">S↑</button><button type=button class="csg-test csg-test--sub"title="Тест: сабагентный луч сверху · можно нажимать много раз">S↓</button><button type=button title="A: периодически выпускать случайные лучи">A</button></div></div><div class=csg-tabs><button type=button>Мембр.</button><button type=button>Поле</button><button type=button>Туман</button><button type=button>Луч</button><button type=button>Искры</button><button type=button>Сцена</button></div><div class=csg-settings-body></div><div class=csg-settings-foot><span>В конфиг</span><button type=button class=csg-reset>Сброс'),ea=w.template("<div class=csg-fallback>Canvas 2D недоступен"),aa=w.template(`<div class=csg><style>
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
</style><canvas class=csg-canvas>`);const oa=t=>{const e=String(t),s=e.indexOf(".");return s<0?0:e.length-s-1};function bt(t){const e=()=>t.value.toFixed(oa(t.step));return(()=>{var s=Ve(),l=s.firstChild,a=l.nextSibling,f=a.nextSibling;return w.insert(l,()=>t.label),w.insert(a,e),f.$$input=v=>t.onChange(Number(v.currentTarget.value)),w.effect(v=>{var h=t.hint,k=t.min,g=t.max,$=t.step;return h!==v.e&&w.setAttribute(s,"title",v.e=h),k!==v.t&&w.setAttribute(f,"min",v.t=k),g!==v.a&&w.setAttribute(f,"max",v.a=g),$!==v.o&&w.setAttribute(f,"step",v.o=$),v},{e:void 0,t:void 0,a:void 0,o:void 0}),w.effect(()=>f.value=t.value),s})()}function ie(t){return(()=>{var e=Qe(),s=e.firstChild,l=s.nextSibling;return w.insert(s,()=>t.label),l.$$input=a=>t.onChange(a.currentTarget.value),w.effect(()=>l.value=t.value),e})()}function na(t){const e=Dt.usePlugin(),[s,l]=at.createSignal(!1),[a,f]=at.createSignal("film"),v=()=>t.settingsOpen?.()??!1,[h,k]=at.createSignal(Ft(I));let g,$,S=null;const[b,R]=at.createSignal(!1);let M;const E=()=>{const x=Math.random();x<.34?S?.testFromBelow():x<.68?S?.testFromAbove():x<.84?S?.testSubagentBelow():S?.testSubagentAbove()},z=()=>{M=setTimeout(()=>{M=void 0,b()&&(E(),z())},1100+Math.random()*1500)},L=()=>{M!==void 0&&(clearTimeout(M),M=void 0)},j=()=>{const x=!b();R(x),L(),x&&(E(),z())};at.onCleanup(L);const Q=.8,A=(x,X=g?.clientWidth??460)=>{const C=v();x?.setFocus(C?Math.min(112,X*.24):0,C?Q:1)};at.createEffect(()=>A(S));let W=Ft(I),G=Ft(I),B,n=!1;const i=async()=>{try{if(!await e.client.rpc(ue).save({config:JSON.stringify(Ft(W))}))throw new Error("config not written");n=!1}catch{if(n)return;n=!0;try{e.toast.show({title:"Не удалось сохранить настройки"})}catch{}}},T=()=>{B!==void 0&&clearTimeout(B),B=setTimeout(()=>{B=void 0,i()},220)},o=()=>{B!==void 0&&(clearTimeout(B),B=void 0,i())},r=()=>{k(Ft(W)),S?.apply(W),T()},c=(x,X,C)=>{const O=W[x];O[X]=C,r()},F=()=>{xe(W,G),r()};return at.onMount(()=>{if(!$||!g)return;const x=g,X=$,C=[];let O=null,K=!1,D=0,J=performance.now(),V=!0;const it=()=>{D!==0&&(cancelAnimationFrame(D),D=0)};(async()=>{let lt=I;try{lt=$e(JSON.parse(await e.client.rpc(ue).config({})))}catch{}if(K)return;W=lt,G=Ft(lt),k(Ft(lt));const ut=Je(X,lt);if(!ut){l(!0);return}O=ut,S=ut,A(ut);const Rt=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches??!1;ut.controls.driftEnabled=!Rt;const p=y=>{const et=Math.min(.05,(y-J)/1e3);J=y,O?.render(y/1e3,et),D=requestAnimationFrame(p)},u=()=>{D===0&&(J=performance.now(),D=requestAnimationFrame(p))},m=()=>{const y=x.getBoundingClientRect();O?.resize(y.width,y.height),A(O,y.width)},d=new ResizeObserver(m);d.observe(x),m(),C.push(()=>d.disconnect());const _=new IntersectionObserver(y=>{V=y.some(et=>et.isIntersecting),V&&!document.hidden?u():it()});_.observe(x),C.push(()=>_.disconnect());const P=()=>{document.hidden?it():V&&u()};document.addEventListener("visibilitychange",P),C.push(()=>document.removeEventListener("visibilitychange",P)),u();const Y=new Set;let H=t.session?.();const Z=async()=>{if(!H)return;const y=H;try{const et=await e.client.session.list({});if(H!==y)return;const st=et.data,ft=new Map(st.map(rt=>[rt.id,rt])),mt=rt=>{const yt=new Set;let pt=ft.get(rt);for(;pt?.parentID&&!yt.has(pt.parentID);){if(pt.parentID===y)return!0;yt.add(pt.parentID),pt=ft.get(pt.parentID)}return!1};for(const rt of st)mt(rt.id)&&Y.add(rt.id)}catch{}};Z();const U=new AbortController,tt=()=>U.abort();e.signal.addEventListener("abort",tt),(async()=>{for(;!U.signal.aborted;){try{for await(const y of e.client.event.subscribe({types:["session.created","session.step.started","session.step.ended","session.step.failed","session.idle"],signal:U.signal})){const et=t.session?.();if(et!==H&&(H=et,Y.clear(),Z()),y.type==="session.created"){const ft=y.data.parentID;ft&&H&&(ft===H||Y.has(ft))&&Y.add(y.data.sessionID);continue}if(!V||document.hidden||!H)continue;const st="sessionID"in y.data?y.data.sessionID:void 0;st&&(st===H?y.type==="session.step.started"?ut.launch():ut.beamPierce():Y.has(st)&&(y.type==="session.step.started"?ut.subagentStarted(st):ut.subagentEnded(st)))}}catch{if(U.signal.aborted)return}if(U.signal.aborted)return;await new Promise(y=>setTimeout(y,1e3))}})(),C.push(()=>{e.signal.removeEventListener("abort",tt),U.abort()})})(),at.onCleanup(o),at.onCleanup(()=>{K=!0,S=null,it();for(const lt of C.reverse())lt();O?.dispose()})}),(()=>{var x=aa(),X=x.firstChild,C=X.nextSibling,O=g;typeof O=="function"?w.use(O,x):g=x;var K=$;return typeof K=="function"?w.use(K,C):$=C,w.insert(x,w.createComponent(at.Show,{get when(){return v()},get children(){var D=ta(),J=D.firstChild,V=J.firstChild,it=V.nextSibling,xt=it.firstChild,lt=xt.nextSibling,ut=lt.nextSibling,Rt=ut.nextSibling,p=Rt.nextSibling,u=J.nextSibling,m=u.firstChild,d=m.nextSibling,_=d.nextSibling,P=_.nextSibling,Y=P.nextSibling,H=Y.nextSibling,Z=u.nextSibling,U=Z.nextSibling,tt=U.firstChild,ht=tt.nextSibling;return xt.$$click=()=>S?.testFromBelow(),lt.$$click=()=>S?.testFromAbove(),ut.$$click=()=>S?.testSubagentBelow(),Rt.$$click=()=>S?.testSubagentAbove(),p.$$click=j,m.$$click=()=>f("film"),d.$$click=()=>f("field"),_.$$click=()=>f("fog"),P.$$click=()=>f("beam"),Y.$$click=()=>f("motes"),H.$$click=()=>f("scene"),w.insert(Z,w.createComponent(at.Show,{get when(){return a()==="film"},get children(){return[w.createComponent(bt,{label:"Свечение",get value(){return h().film.opacity},min:0,max:1,step:.01,onChange:y=>c("film","opacity",y)}),w.createComponent(bt,{label:"Размах",get value(){return h().film.spread},min:.5,max:10,step:.1,onChange:y=>c("film","spread",y)}),w.createComponent(bt,{label:"Разрыв",get value(){return h().film.tear},min:.05,max:3,step:.01,onChange:y=>c("film","tear",y)}),w.createComponent(ie,{label:"Цвет",get value(){return h().film.color},onChange:y=>c("film","color",y)})]}}),null),w.insert(Z,w.createComponent(at.Show,{get when(){return a()==="field"},get children(){return[w.createComponent(bt,{label:"Прогиб",get value(){return h().field.wobble},min:0,max:.3,step:.005,onChange:y=>c("field","wobble",y)}),w.createComponent(bt,{label:"Радиус",get value(){return h().field.radius},min:.2,max:6,step:.05,onChange:y=>c("field","radius",y)}),w.createComponent(bt,{label:"Память",get value(){return h().field.memory},min:.1,max:10,step:.1,onChange:y=>c("field","memory",y)})]}}),null),w.insert(Z,w.createComponent(at.Show,{get when(){return a()==="fog"},get children(){return[w.createComponent(bt,{label:"Плотность",get value(){return h().fog.density},min:0,max:2,step:.01,onChange:y=>c("fog","density",y)}),w.createComponent(bt,{label:"Непрозр.",get value(){return h().fog.opacity},min:0,max:1,step:.01,onChange:y=>c("fog","opacity",y)}),w.createComponent(ie,{label:"Цвет",get value(){return h().fog.color},onChange:y=>c("fog","color",y)})]}}),null),w.insert(Z,w.createComponent(at.Show,{get when(){return a()==="beam"},get children(){return[w.createComponent(bt,{label:"Заряд",get value(){return h().beam.chargeTime},min:.1,max:8,step:.1,onChange:y=>c("beam","chargeTime",y)}),w.createComponent(bt,{label:"Толщина",get value(){return h().beam.radius},min:.01,max:1,step:.005,onChange:y=>c("beam","radius",y)}),w.createComponent(bt,{label:"Вспышка",get value(){return h().beam.impactSize},min:.05,max:3,step:.01,onChange:y=>c("beam","impactSize",y)}),w.createComponent(ie,{label:"Цвет",get value(){return h().beam.color},onChange:y=>c("beam","color",y)})]}}),null),w.insert(Z,w.createComponent(at.Show,{get when(){return a()==="motes"},get children(){return[w.createComponent(bt,{label:"Размер",get value(){return h().motes.size},min:.005,max:.4,step:.005,onChange:y=>c("motes","size",y)}),w.createComponent(bt,{label:"Жизнь",get value(){return h().motes.life},min:.15,max:5,step:.05,onChange:y=>c("motes","life",y)})]}}),null),w.insert(Z,w.createComponent(at.Show,{get when(){return a()==="scene"},get children(){return[w.createComponent(bt,{label:"Субагенты",get value(){return h().subagent.scale},min:.1,max:1,step:.01,onChange:y=>c("subagent","scale",y)}),w.createComponent(bt,{label:"Дрейф",get value(){return h().camera.drift},min:0,max:.5,step:.005,onChange:y=>c("camera","drift",y)})]}}),null),ht.$$click=F,w.effect(y=>{var et=`csg-test csg-test--auto${b()?" csg-test--on":""}`,st=b(),ft=`csg-tab${a()==="film"?" csg-tab--on":""}`,mt=`csg-tab${a()==="field"?" csg-tab--on":""}`,rt=`csg-tab${a()==="fog"?" csg-tab--on":""}`,yt=`csg-tab${a()==="beam"?" csg-tab--on":""}`,pt=`csg-tab${a()==="motes"?" csg-tab--on":""}`,Tt=`csg-tab${a()==="scene"?" csg-tab--on":""}`;return et!==y.e&&w.className(p,y.e=et),st!==y.t&&w.setAttribute(p,"aria-pressed",y.t=st),ft!==y.a&&w.className(m,y.a=ft),mt!==y.o&&w.className(d,y.o=mt),rt!==y.i&&w.className(_,y.i=rt),yt!==y.n&&w.className(P,y.n=yt),pt!==y.s&&w.className(Y,y.s=pt),Tt!==y.h&&w.className(H,y.h=Tt),y},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),D}}),null),w.insert(x,w.createComponent(at.Show,{get when(){return s()},get children(){return ea()}}),null),w.effect(D=>{var J=`${t.compact?250:h().panel.minHeight}px`,V=`linear-gradient(180deg, var(--v2-background-bg-base, ${h().panel.background[0]}) 0%, var(--v2-background-bg-layer-01, ${h().panel.background[1]}) 60%, var(--v2-background-bg-deep, ${h().panel.background[2]}) 100%)`;return J!==D.e&&w.setStyleProperty(x,"min-height",D.e=J),V!==D.t&&w.setStyleProperty(x,"background",D.t=V),D},{e:void 0,t:void 0}),x})()}w.delegateEvents(["input","click"]);var sa=w.template(`<div class=csf role=dialog style="width:460px;height:300px;max-width:calc(100vw - 16px);max-height:calc(100vh - 16px)"><style>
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

.csf-drag {
  cursor: grab;
  touch-action: none;
}

.csf-drag:active {
  cursor: grabbing;
}
</style><div class=csf-tools><button type=button class="csf-tool csf-drag">⠿</button><button type=button>⚙</button><button type=button class=csf-tool>×</button></div><div class=csf-body>`);const Jt=460,Vt=300,kt=16,Se="2d-stargate:floating-position",[ra,ia]=at.createSignal(!1),ce=ra,Qt=ia,be=(t,e,s)=>Math.min(s,Math.max(e,t)),la=()=>{try{const t=localStorage.getItem(Se);if(!t)return null;const e=JSON.parse(t);return typeof e.x!="number"||typeof e.y!="number"||!Number.isFinite(e.x)||!Number.isFinite(e.y)?null:{x:e.x,y:e.y}}catch{return null}},Me=t=>{try{localStorage.setItem(Se,JSON.stringify(t))}catch{}},ye=()=>({x:Math.max(kt,window.innerWidth-Jt-kt),y:Math.max(kt,window.innerHeight-Vt-kt)}),jt=(t,e=Jt,s=Vt)=>({x:be(t.x,kt,Math.max(kt,window.innerWidth-e-kt)),y:be(t.y,kt,Math.max(kt,window.innerHeight-s-kt))});function ca(){const t=Dt.usePlugin();let e,s=null;const[l,a]=at.createSignal(jt(la()??ye())),[f,v]=at.createSignal(!1),h=()=>t.sessions.current()?.id??"",k=()=>{a(b=>jt(b,e?.offsetWidth??Jt,e?.offsetHeight??Vt))};at.onMount(()=>{k();const b=()=>k(),R=M=>{M.key==="Escape"&&Qt(!1)};window.addEventListener("resize",b),window.addEventListener("keydown",R),at.onCleanup(()=>{window.removeEventListener("resize",b),window.removeEventListener("keydown",R),s?.()})});const g=b=>{if(b.button!==0)return;b.preventDefault(),b.stopPropagation();const R=l(),M=b.clientX-R.x,E=b.clientY-R.y,z=b.pointerId,L=W=>{W.pointerId===z&&(W.preventDefault(),a(jt({x:W.clientX-M,y:W.clientY-E},e?.offsetWidth??Jt,e?.offsetHeight??Vt)))},j=()=>{window.removeEventListener("pointermove",L,!0),window.removeEventListener("pointerup",Q,!0),window.removeEventListener("pointercancel",Q,!0),s===j&&(s=null)},Q=W=>{W.pointerId===z&&(j(),Me(l()))};s?.(),s=j,window.addEventListener("pointermove",L,!0),window.addEventListener("pointerup",Q,!0),window.addEventListener("pointercancel",Q,!0);const A=b.target;if(A instanceof Element)try{A.setPointerCapture(z)}catch{}},$=()=>{const b=jt(ye());a(b),Me(b)},S=b=>{const R=b.target;return R instanceof Element&&!!R.closest("button, input, textarea, select, a, label, .csg-settings")};return(()=>{var b=sa(),R=b.firstChild,M=R.nextSibling,E=M.firstChild,z=E.nextSibling,L=z.nextSibling,j=M.nextSibling;b.$$dblclick=A=>{S(A)||$()},b.$$pointerdown=A=>{S(A)||g(A)};var Q=e;return typeof Q=="function"?w.use(Q,b):e=b,E.$$dblclick=$,E.$$pointerdown=g,z.$$click=()=>v(!f()),z.$$pointerdown=A=>A.stopPropagation(),L.$$click=()=>Qt(!1),L.$$pointerdown=A=>A.stopPropagation(),w.insert(j,w.createComponent(na,{session:h,compact:!0,settingsOpen:f})),w.effect(A=>{var W=`${l().x}px`,G=`${l().y}px`,B=t.t("panel.title"),n=t.t("window.drag"),i=t.t("window.drag"),T=`csf-tool${f()?" csf-tool--on":""}`,o=t.t("window.settings"),r=t.t("window.settings"),c=f(),F=t.t("window.close"),x=t.t("window.close");return W!==A.e&&w.setStyleProperty(b,"left",A.e=W),G!==A.t&&w.setStyleProperty(b,"top",A.t=G),B!==A.a&&w.setAttribute(b,"aria-label",A.a=B),n!==A.o&&w.setAttribute(E,"title",A.o=n),i!==A.i&&w.setAttribute(E,"aria-label",A.i=i),T!==A.n&&w.className(z,A.n=T),o!==A.s&&w.setAttribute(z,"title",A.s=o),r!==A.h&&w.setAttribute(z,"aria-label",A.h=r),c!==A.r&&w.setAttribute(z,"aria-pressed",A.r=c),F!==A.d&&w.setAttribute(L,"title",A.d=F),x!==A.l&&w.setAttribute(L,"aria-label",A.l=x),A},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0}),b})()}function da(){return w.createComponent(at.Show,{get when(){return ce()},get children(){return w.createComponent(w.Portal,{get mount(){return document.body},get children(){return w.createComponent(ca,{})}})}})}w.delegateEvents(["pointerdown","dblclick","click"]);const ua=Dt.Plugin.define({...Ce,setup(t){const e=()=>{if(ce()){Qt(!1);return}if(!t.sessions.current()){t.toast.show({title:t.t("toast.noSession")});return}Qt(!0)};t.add(Dt.Command,()=>({id:"open",title:t.t("command.open"),description:t.t("command.open.description"),keywords:"2d stargate панель окно",group:t.t("panel.title"),section:"navigation",bind:"mod+shift+alt+d",run:e})),t.add(Dt.MenuItem,()=>({menu:"session.panel",id:"main",title:t.t("panel.title"),icon:"grid-plus",opened:ce(),run:e})),t.add(Dt.Slot,{at:"window.bottom",render:()=>w.createComponent(da,{})})}});exports.default=ua;
