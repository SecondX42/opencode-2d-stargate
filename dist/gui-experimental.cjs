"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const k=require("solid-js/web"),Dt=require("@opencode/plugin/gui"),at=require("solid-js"),Yt=require("effect"),Re=require("@opencode/plugin/rpc"),Te=Dt.Plugin.define({i18n:{en:{"command.open":"Open 2D stargate","command.open.description":"Show or hide the floating 2D stargate window","panel.title":"2D stargate","toast.noSession":"Open a session to show the stargate","window.close":"Close","window.settings":"Settings","window.resize":"Resize"},ru:{"command.open":"Открыть 2D stargate","command.open.description":"Показать или скрыть плавающее окно 2D stargate","panel.title":"2D stargate","toast.noSession":"Откройте сессию, чтобы показать stargate","window.close":"Закрыть","window.settings":"Настройки","window.resize":"Изменить размер"}}}),P={panel:{minHeight:250,background:["#02060d","#000409","#000206"]},film:{color:"#7fdcff",opacity:.36,spread:4.6,tear:.55,tearLife:1.2},beam:{color:"#ff6f24",coreColor:"#fff4dc",radius:.075,coreRadius:.032,length:6.5,chargeTime:1.4,descendTime:.14,pierceTime:.45,fadeTime:.35,impactKick:.09,falloff:.9,impactColor:"#ffb877",impactSize:.55,impactOpacity:.9,impactRadiusMin:.2,impactRadiusMax:8},launch:{color:"#7fdcff",coreColor:"#eafcff",radius:.06,coreRadius:.026,length:2.4,riseTime:.3,fadeTime:.12,falloff:1.2,radiusMin:.2,radiusMax:8},subagent:{scale:.45,max:4},motes:{size:.075,life:1.2,burst:56,speed:1.25,spread:.8,drag:1.8,rise:.55,wake:80},field:{wobble:.1,radius:1.9,speed:46,damping:4.5,memory:2.6},fog:{color:"#aac6da",opacity:.68,density:.46,life:4,gather:1.2,hold:.6,scale:1.1,layers:3,thickness:.34,thicken:1,relax:.5,damp:3,puffs:44},camera:{zoom:1,minZoom:.6,maxZoom:1.8,drift:.12,driftSpeed:.35}};function Se(t,e){const s=t,l=e;for(const a of Object.keys(l)){const f=l[a],b=s[a]??={};for(const h of Object.keys(f)){const z=f[h];b[h]=Array.isArray(z)?[...z]:z}}}function Ot(t){return{panel:{...t.panel,background:[...t.panel.background]},film:{...t.film},beam:{...t.beam},launch:{...t.launch},subagent:{...t.subagent},motes:{...t.motes},field:{...t.field},fog:{...t.fog},camera:{...t.camera}}}const q=(t,e,s,l)=>{const a=typeof t=="number"?t:Number(t);return Number.isFinite(a)?Math.min(s,Math.max(e,a)):l},Xt=(t,e,s,l)=>Math.round(q(t,e,s,l)),It=(t,e)=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t.trim())?t.trim().toLowerCase():e,Ie=(t,e)=>{const s=(Array.isArray(t)?t:[]).map(l=>It(l,e[0])).slice(0,8);return s.length?s:[...e]},Ct=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:{};function Ae(t){const e=Ct(t),s=Ct(e.panel),l=Ct(e.film),a=Ct(e.beam),f=Ct(e.launch),b=Ct(e.subagent),h=Ct(e.motes),z=Ct(e.field),m=Ct(e.fog),$=Ct(e.camera),w=Ie(s.background,P.panel.background);for(;w.length<3;)w.push(w[w.length-1]);const A=q($.minZoom,.2,4,P.camera.minZoom),I=Math.max(A,q($.maxZoom,.3,6,P.camera.maxZoom)),x=q($.zoom,A,I,P.camera.zoom),S=q(a.radius,.01,1,P.beam.radius),T=Math.min(S,q(a.coreRadius,.004,1,P.beam.coreRadius)),E=q(a.impactRadiusMin,0,8,P.beam.impactRadiusMin),B=Math.max(E,q(a.impactRadiusMax,0,8,P.beam.impactRadiusMax)),J=q(f.radius,.01,1,P.launch.radius),H=Math.min(J,q(f.coreRadius,.004,1,P.launch.coreRadius)),G=q(f.radiusMin,0,8,P.launch.radiusMin),D=Math.max(G,q(f.radiusMax,0,8,P.launch.radiusMax));return{panel:{minHeight:q(s.minHeight,200,900,P.panel.minHeight),background:w},film:{color:It(l.color,P.film.color),opacity:q(l.opacity,0,1,P.film.opacity),spread:q(l.spread,.5,10,P.film.spread),tear:q(l.tear,.05,3,P.film.tear),tearLife:q(l.tearLife,.2,6,P.film.tearLife)},beam:{color:It(a.color,P.beam.color),coreColor:It(a.coreColor,P.beam.coreColor),radius:S,coreRadius:T,length:q(a.length,.5,12,P.beam.length),chargeTime:q(a.chargeTime,.1,8,P.beam.chargeTime),descendTime:q(a.descendTime,.05,5,P.beam.descendTime),pierceTime:q(a.pierceTime,.05,5,P.beam.pierceTime),fadeTime:q(a.fadeTime,.05,5,P.beam.fadeTime),impactKick:q(a.impactKick,0,.4,P.beam.impactKick),falloff:q(a.falloff,.1,6,P.beam.falloff),impactColor:It(a.impactColor,P.beam.impactColor),impactSize:q(a.impactSize,.05,3,P.beam.impactSize),impactOpacity:q(a.impactOpacity,0,1,P.beam.impactOpacity),impactRadiusMin:E,impactRadiusMax:B},launch:{color:It(f.color,P.launch.color),coreColor:It(f.coreColor,P.launch.coreColor),radius:J,coreRadius:H,length:q(f.length,.5,12,P.launch.length),riseTime:q(f.riseTime,.05,5,P.launch.riseTime),fadeTime:q(f.fadeTime,.05,5,P.launch.fadeTime),falloff:q(f.falloff,.1,6,P.launch.falloff),radiusMin:G,radiusMax:D},subagent:{scale:q(b.scale,.1,1,P.subagent.scale),max:Xt(b.max,1,12,P.subagent.max)},motes:{size:q(h.size,.005,.4,P.motes.size),life:q(h.life,.15,5,P.motes.life),burst:Xt(h.burst,0,400,P.motes.burst),speed:q(h.speed,0,8,P.motes.speed),spread:q(h.spread,0,3,P.motes.spread),drag:q(h.drag,0,12,P.motes.drag),rise:q(h.rise,-3,6,P.motes.rise),wake:q(h.wake,0,400,P.motes.wake)},field:{wobble:q(z.wobble,0,.3,P.field.wobble),radius:q(z.radius,.2,6,P.field.radius),speed:q(z.speed,1,200,P.field.speed),damping:q(z.damping,.1,30,P.field.damping),memory:q(z.memory,.1,10,P.field.memory)},fog:{color:It(m.color,P.fog.color),opacity:q(m.opacity,0,1,P.fog.opacity),density:q(m.density,0,2,P.fog.density),life:q(m.life,.3,8,P.fog.life),gather:q(m.gather,0,2,P.fog.gather),hold:q(m.hold,0,1,P.fog.hold),scale:q(m.scale,.2,8,P.fog.scale),layers:Xt(m.layers,1,4,P.fog.layers),thickness:q(m.thickness,0,1.5,P.fog.thickness),thicken:q(m.thicken,0,3,P.fog.thicken),relax:q(m.relax,.05,3,P.fog.relax),damp:q(m.damp,.5,12,P.fog.damp),puffs:Xt(m.puffs,0,80,P.fog.puffs)},camera:{zoom:x,minZoom:A,maxZoom:I,drift:q($.drift,0,1.5,P.camera.drift),driftSpeed:q($.driftSpeed,0,4,P.camera.driftSpeed)}}}const Bt=Yt.Schema.toStandardSchemaV1,pe=Re.Rpc.define({id:"2d-stargate",methods:{config:{input:Bt(Yt.Schema.Struct({})),output:Bt(Yt.Schema.String)},save:{input:Bt(Yt.Schema.Struct({config:Yt.Schema.String})),output:Bt(Yt.Schema.Boolean)}},events:{}}),me=(t,e,s)=>Math.min(s,Math.max(e,t)),Pe=10,Oe=.98,oe=Math.PI/4,Vt=.5,Fe=Math.sqrt(1-Vt*Vt);class Ee{driftEnabled=!0;options;shake=0;insetX=0;goalInsetX=0;scale=1;goalScale=1;constructor(e){this.options=e}update(e){const s=1-Math.exp(-e*8);this.insetX+=(this.goalInsetX-this.insetX)*s,this.scale+=(this.goalScale-this.scale)*s,this.shake*=Math.exp(-e*16),this.shake<5e-4&&(this.shake=0)}kick(e){this.shake=Math.max(this.shake,e)}focus(e,s){this.goalInsetX=e,this.goalScale=me(s,.3,2)}viewport(e,s,l){const a=s/Math.max(.02,Vt),b=Math.min(e,a)*Oe/Pe*me(this.options.zoom,this.options.minZoom,this.options.maxZoom)*this.scale,h=this.driftEnabled?this.options.drift:0,z=Math.sin(l*this.options.driftSpeed)*h*b,m=Math.cos(l*this.options.driftSpeed*.83+.7)*h*b*.7,$=this.shake*b,w=(Math.random()-.5)*$,A=(Math.random()-.5)*$;return{width:e,height:s,cx:e/2+this.insetX+z+w,cy:s/2+m+A,unit:b,yaw:oe,cosYaw:Math.cos(oe),sinYaw:Math.sin(oe),squash:Vt,lift:Fe,time:l}}}const kt=(t,e,s)=>t<e?e:t>s?s:t,nt=t=>kt(t,0,1),Ht=(t,e,s)=>{const l=nt((s-t)/(e-t));return l*l*(3-2*l)},Zt=(t,e,s)=>{let l=Math.imul(t|0,374761393)+Math.imul(e|0,668265263)+Math.imul(s|0,1447);return l=Math.imul(l^l>>>13,1274126177),l^=l>>>16,(l>>>0)/4294967296},ge=t=>t*t*(3-2*t);function Ce(t,e,s=0){const l=Math.floor(t),a=Math.floor(e),f=ge(t-l),b=ge(e-a),h=Zt(l,a,s),z=Zt(l+1,a,s),m=Zt(l,a+1,s),$=Zt(l+1,a+1,s),w=h+(z-h)*f,A=m+($-m)*f;return w+(A-w)*b}function Et(t,e,s=4,l=0){let a=0,f=.5,b=1,h=0;for(let z=0;z<s;z+=1)a+=f*Ce(t*b,e*b,l+z*97),h+=f,b*=2.03,f*=.5;return h>0?a/h:0}function qt(t,e,s){return{x:t.cx+(e*t.cosYaw-s*t.sinYaw)*t.unit,y:t.cy+(e*t.sinYaw+s*t.cosYaw)*t.squash*t.unit}}function De(t,e){return-e*t.lift*t.unit}const At=Math.PI*2,Ft={r:255,g:255,b:255},Wt=t=>{const e=/^#?([0-9a-f]{6})$/i.exec(t.trim());if(!e)return Ft;const s=parseInt(e[1],16);return{r:s>>16&255,g:s>>8&255,b:s&255}},ot=(t,e)=>`rgba(${t.r},${t.g},${t.b},${nt(e)})`,Nt=(t,e,s)=>({r:Math.round(t.r+(e.r-t.r)*s),g:Math.round(t.g+(e.g-t.g)*s),b:Math.round(t.b+(e.b-t.b)*s)}),ne=(t,e,s,l,a,f,b)=>{t.beginPath();for(let z=0;z<30;z+=1){const m=z/30*At,w=1+(Et(Math.cos(m)*2.3+f*4.7,Math.sin(m)*2.3+b*4.7,3,19)-.5)*.46,A=e+Math.cos(m)*l*w,I=s+Math.sin(m)*a*w;z===0?t.moveTo(A,I):t.lineTo(A,I)}t.closePath()};function _e(t){const e=t.film,s=t.field,l=t.beam,a=Math.max(1,t.subagent.max+3),f=Array.from({length:a},()=>({x:0,z:0,amount:0,memory:0,used:0})),b=Array.from({length:a},()=>({x:0,z:0,age:0,scale:1,used:0,active:!1,open:0,heal:0,radius:0}));let h=0,z=0,m=null,$=null,w=0,A=0;const I=o=>{m||(m=document.createElement("canvas"),$=m.getContext("2d"));const i=Math.max(1,Math.round(o.width)),R=Math.max(1,Math.round(o.height));return(i!==w||R!==A)&&(m.width=i,m.height=R,w=i,A=R),$},x=(o,i,R)=>{o.save(),o.translate(i.cx,i.cy),o.scale(i.unit,i.unit*Math.max(.02,i.squash)),o.rotate(i.yaw),R(o),o.restore()},S=(o,i)=>{const R=Wt(e.color),n=nt(e.opacity),r=Math.max(.05,e.spread*i.unit);o.save(),o.translate(i.cx,i.cy),o.scale(1,Math.max(.02,i.squash));const c=o.createRadialGradient(0,0,0,0,0,r);c.addColorStop(0,ot(R,.13*n)),c.addColorStop(.42,ot(R,.085*n)),c.addColorStop(.74,ot(R,.045*n)),c.addColorStop(1,ot(R,0)),o.fillStyle=c,o.fillRect(-r,-r,r*2,r*2),o.restore()},T=(o,i)=>{const R=Math.max(.05,e.spread*i.unit);o.save(),o.globalCompositeOperation="destination-in",o.translate(i.cx,i.cy),o.scale(1,Math.max(.02,i.squash));const n=o.createRadialGradient(0,0,0,0,0,R);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.55,"rgba(255,255,255,0.96)"),n.addColorStop(.86,"rgba(255,255,255,0.42)"),n.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=n,o.fillRect(-i.width*2,-i.height*2,i.width*4,i.height*4),o.restore()},E=(o,i)=>{const R=Math.max(.05,e.spread*i.unit);if(R<4)return;o.save(),o.translate(i.cx,i.cy),o.scale(1,Math.max(.02,i.squash));const n=o.createRadialGradient(0,0,0,0,0,R);n.addColorStop(0,"rgba(2, 8, 16, 0.9)"),n.addColorStop(.72,"rgba(2, 8, 16, 0.78)"),n.addColorStop(.94,"rgba(2, 8, 16, 0.42)"),n.addColorStop(1,"rgba(2, 8, 16, 0)"),o.fillStyle=n,o.beginPath(),o.arc(0,0,R,0,At),o.fill(),o.restore()},B=(o,i)=>{const R=Wt(e.color),n=nt(e.opacity),r=Math.max(.05,e.spread*i.unit);if(r<4)return;const c=r*Math.max(.02,i.squash),F=Math.max(4,r*.12),M=i.cx,X=i.cy;o.save(),o.beginPath(),o.ellipse(M,X,r,c,0,0,Math.PI,!1),o.lineTo(M-r,X+F),o.ellipse(M,X+F,r,c,0,Math.PI,0,!0),o.closePath();const C=o.createLinearGradient(0,X,0,X+F+c);C.addColorStop(0,ot(R,.22*n)),C.addColorStop(.45,"rgba(2,12,22,0.86)"),C.addColorStop(1,"rgba(0,4,8,0.95)"),o.fillStyle=C,o.fill(),o.strokeStyle=ot(Nt(R,Ft,.18),.24*n),o.lineWidth=Math.max(1,i.unit*.01),o.beginPath(),o.ellipse(M,X+F,r,c,0,0,Math.PI,!1),o.stroke(),o.restore()},J=(o,i)=>{const R=Wt(e.color),n=nt(e.opacity),r=Math.max(.05,e.spread*i.unit),c=Math.max(.02,i.squash);if(r<4)return;o.save(),o.globalCompositeOperation="lighter",o.save(),o.translate(i.cx,i.cy),o.scale(1,c);const F=o.createRadialGradient(0,0,r*.9,0,0,r*1.08);F.addColorStop(0,ot(R,0)),F.addColorStop(.45,ot(R,.16*n)),F.addColorStop(.72,ot(Nt(R,Ft,.35),.28*n)),F.addColorStop(1,ot(R,0)),o.fillStyle=F,o.beginPath(),o.arc(0,0,r*1.08,0,At),o.fill(),o.restore(),o.strokeStyle=ot(Nt(R,Ft,.3),.32*n),o.lineWidth=Math.max(1,i.unit*.015),o.beginPath(),o.ellipse(i.cx,i.cy,r*.975,r*.975*c,0,0,At),o.stroke(),o.strokeStyle=ot(R,.14*n),o.lineWidth=Math.max(1,i.unit*.006),o.beginPath(),o.ellipse(i.cx,i.cy,r*.92,r*.92*c,0,0,At),o.stroke();const M=9;o.strokeStyle=ot(Nt(R,Ft,.5),.3*n),o.lineWidth=Math.max(1,i.unit*.018);for(let X=0;X<M;X+=1){const C=X/M*At-Math.PI/2,_=r*.94,K=r*1.015;o.beginPath(),o.moveTo(i.cx+Math.cos(C)*_,i.cy+Math.sin(C)*_*c),o.lineTo(i.cx+Math.cos(C)*K,i.cy+Math.sin(C)*K*c),o.stroke()}o.restore()},H=(o,i)=>{const R=nt(e.opacity),n=Wt(l.impactColor),r=Nt(n,Ft,.55),c=Math.max(.2,s.radius),F=i.time;for(const M of f)M.memory<=.002||x(o,i,X=>{X.globalCompositeOperation="destination-out";const C=X.createRadialGradient(M.x,M.z,0,M.x,M.z,c*.92),_=nt((.08+s.wobble*1.4)*M.memory);C.addColorStop(0,`rgba(0,0,0,${_})`),C.addColorStop(.55,`rgba(0,0,0,${_*.45})`),C.addColorStop(1,"rgba(0,0,0,0)"),X.fillStyle=C,X.fillRect(M.x-c,M.z-c,c*2,c*2)});for(const M of f){if(M.amount<=.002)continue;const X=Math.min(1.6,M.amount);x(o,i,C=>{C.globalCompositeOperation="lighter";const _=.68+.32*Math.sin(F*s.speed+M.x*1.7+M.z*2.3),K=c*(.58+.1*_),L=C.createRadialGradient(M.x,M.z,0,M.x,M.z,K);L.addColorStop(0,ot(n,.5*X*R*_)),L.addColorStop(.34,ot(n,.22*X*R*_)),L.addColorStop(1,ot(n,0)),C.fillStyle=L,C.fillRect(M.x-K,M.z-K,K*2,K*2),C.lineCap="round";for(let V=0;V<2;V+=1){const Q=((F*s.speed*.018+V*.52+M.x*.11+M.z*.17)%1+1)%1,it=c*(.12+Q*.88),vt=(1-Q)*(1-Q);C.globalAlpha=nt(vt*X*.6),C.strokeStyle=ot(r,.9),C.lineWidth=.012+.012*(1-Q),C.beginPath(),C.arc(M.x,M.z,it,0,At),C.stroke()}})}for(const M of f){if(M.memory<=.002)continue;const X=nt(M.memory);x(o,i,C=>{C.globalCompositeOperation="lighter";const _=c*1.12,K=C.createRadialGradient(M.x,M.z,0,M.x,M.z,_);K.addColorStop(0,ot(n,.09*X*R)),K.addColorStop(1,ot(n,0)),C.fillStyle=K,C.fillRect(M.x-_,M.z-_,_*2,_*2),C.lineCap="round";for(let L=0;L<3;L+=1){const V=Ce(M.x*3.1+L*7.3,M.z*3.1-L*5.1,41),Q=F*.26*(L%2===0?1:-1)+L*1.9+V*At,it=c*(.3+L*.16);C.globalAlpha=nt(.14*X),C.strokeStyle=ot(r,1),C.lineWidth=.009+L*.004,C.beginPath(),C.arc(M.x,M.z,it,Q,Q+1.35+V*.7),C.stroke()}})}},G=(o,i)=>{const R=nt(e.opacity),n=Nt(Wt(l.impactColor),Ft,.62);for(const r of b){if(!r.active||r.radius<=.001)continue;const c=qt(i,r.x,r.z),F=Math.max(.5,r.radius*i.unit),M=Math.max(.5,F*Math.max(.02,i.squash)),X=nt(r.open*r.heal);o.save(),o.globalCompositeOperation="destination-out",o.fillStyle="#000000",ne(o,c.x,c.y,F,M,r.x,r.z),o.fill(),o.globalCompositeOperation="lighter",ne(o,c.x,c.y,F*1.16+1,M*1.16+1,r.x,r.z),o.strokeStyle=ot(n,.16*X*R),o.lineWidth=Math.max(2,(F+M)*.16),o.stroke(),ne(o,c.x,c.y,F*1.04+.5,M*1.04+.5,r.x,r.z),o.strokeStyle=ot(n,.62*X*R),o.lineWidth=Math.max(1,(F+M)*.045),o.stroke(),o.restore()}};return{stress:(o,i,R)=>{if(o<=5e-4)return;let n=f[0],r=1/0;for(const c of f){const F=Math.hypot(c.x-i,c.z-R);F<r&&(r=F,n=c)}r>.6&&(n=f.reduce((c,F)=>F.used<c.used?F:c,f[0]),n.amount=0,n.memory=0),n.x=i,n.z=R,n.used=++h,n.amount=Math.max(n.amount,o),o>=.6&&(n.memory=1)},tear:(o,i,R=1)=>{let n,r=1/0;for(const c of b){if(!c.active)continue;const F=Math.hypot(c.x-o,c.z-i);F<r&&(r=F,n=c)}(!n||r>.6)&&(n=b.find(c=>!c.active)),n||(n=b.reduce((c,F)=>F.used<c.used?F:c,b[0])),n.x=o,n.z=i,n.age=0,n.scale=R,n.used=++z,n.active=!0,n.open=0,n.heal=1,n.radius=0},apply(){},update(o){if(!(o<=0)){for(const i of f)i.amount<=5e-4?i.amount=0:i.amount*=Math.exp(-o*s.damping),i.memory*=Math.exp(-o/Math.max(.1,s.memory)),i.memory<.002&&(i.memory=0);for(const i of b)i.active&&(i.age+=o,i.open=Math.min(1,i.age/.1),i.heal=1-Ht(.35,e.tearLife,i.age),i.radius=e.tear*i.scale*i.open*i.heal,i.age>=e.tearLife&&(i.active=!1,i.open=0,i.heal=0,i.radius=0))}},draw(o,i){if(i.width<1||i.height<1)return;const R=I(i);R&&(R.clearRect(0,0,R.canvas.width,R.canvas.height),S(R,i),T(R,i),J(R,i),H(R,i),G(R,i),B(o,i),E(o,i),o.save(),o.globalCompositeOperation="lighter",o.globalAlpha=1,o.drawImage(m,0,0,i.width,i.height),o.restore())},dispose(){m&&(m.width=0,m.height=0),m=null,$=null,w=0,A=0,f.length=0,b.length=0}}}const Le=6,wt=10,be=.12,W=128,yt=wt/W,Kt=.5,Ne=1.6,jt=.34,Ye=.14,qe=.55,Ut=Math.PI*2,de={r:255,g:255,b:255},se=t=>{const e=/^#?([0-9a-f]{6})$/i.exec(t.trim());if(!e)return de;const s=parseInt(e[1],16);return{r:s>>16&255,g:s>>8&255,b:s&255}},ye=(t,e,s)=>({r:Math.round(t.r+(e.r-t.r)*s),g:Math.round(t.g+(e.g-t.g)*s),b:Math.round(t.b+(e.b-t.b)*s)}),We=t=>`rgb(${t.r},${t.g},${t.b})`,Ge=(t,e,s,l,a,f,b)=>{t.beginPath();for(let z=0;z<30;z+=1){const m=z/30*Ut,w=1+(Et(Math.cos(m)*2.3+f*4.7,Math.sin(m)*2.3+b*4.7,3,19)-.5)*.46,A=e+Math.cos(m)*l*w,I=s+Math.sin(m)*a*w;z===0?t.moveTo(A,I):t.lineTo(A,I)}t.closePath()},re=()=>{let t=new Float32Array(W*W);for(let a=0;a<t.length;a+=1)t[a]=Math.random()*2-1;let e=new Float32Array(W*W);for(let a=0;a<3;a+=1){for(let b=0;b<W;b+=1)for(let h=0;h<W;h+=1){let z=0,m=0;for(let $=-2;$<=2;$+=1){const w=Math.min(W-1,Math.max(0,b+$));for(let A=-2;A<=2;A+=1){const I=Math.min(W-1,Math.max(0,h+A));z+=t[w*W+I],m+=1}}e[b*W+h]=z/m}const f=t;t=e,e=f}let s=0;for(const a of t)s=Math.max(s,Math.abs(a));const l=s>0?1/s:0;for(let a=0;a<t.length;a+=1)t[a]*=l;return t};function He(t,e,s){const l=Array.from({length:Le},()=>({x:0,z:0,suction:0,radius:0,strength:0,burst:0,blast:0,open:0,grip:0,heal:0,touched:!1,used:0,active:!1})),a=new Float32Array(W*W).fill(Kt),f=new Float32Array(W*W),b=new Float32Array(W*W),h=new Float32Array(W*W),z=re(),m=re(),$=re(),w=(g,u)=>{let p=l[0],d=1/0;for(const O of l){const Y=Math.hypot(O.x-g,O.z-u);Y<d&&(d=Y,p=O)}if(d<.45)return p;const N=l.find(O=>!O.active);return N||l.reduce((O,Y)=>Y.used<O.used?Y:O,l[0])},A=(g,u)=>{let p=null,d=1/0;for(const N of l){const O=Math.hypot(N.x-g,N.z-u);O<d&&(d=O,p=N)}return d<.6?p:null},I=(g,u,p)=>{const d=kt(u,0,W-1),N=kt(p,0,W-1),O=Math.floor(d),Y=Math.floor(N),Z=O<W-1?O+1:O,j=Y<W-1?Y+1:Y,U=d-O,tt=N-Y,ht=g[Y*W+O],y=g[Y*W+Z],et=g[j*W+O],st=g[j*W+Z];return(ht+(y-ht)*U)*(1-tt)+(et+(st-et)*U)*tt},x=g=>(g+wt/2)/yt-.5,S=g=>(g+wt/2)/yt-.5,T=(g,u)=>{let p=1;for(const d of l){if(d.strength<=.001||d.radius<=.001)continue;const N=g-d.x,O=u-d.z,Y=Math.hypot(N,O),Z=Math.atan2(O,N),j=I($,x(g),S(u)),U=e.tear*d.radius*d.strength*d.open*(1+.12*Math.sin(Z*5+_*.8)+.45*j),tt=nt((Y-U*.9)/Math.max(1e-4,U*.25)),ht=tt*tt*(3-2*tt),y=nt(U/.18),et=y*y*(3-2*y);p*=1-(1-ht)*et}return p},E=(g,u)=>{const p=x(g.x+K),d=S(g.z+L),N=2.1/yt,O=.4+kt(t.thicken,0,3)*.6,Y=g.suction*t.gather*5*u*O,Z=g.suction*t.gather*2.4*u*O,j=Math.max(0,Math.ceil(p-N)),U=Math.min(W-1,Math.floor(p+N)),tt=Math.max(0,Math.ceil(d-N)),ht=Math.min(W-1,Math.floor(d+N));for(let y=tt;y<=ht;y+=1){const et=y-d;for(let st=j;st<=U;st+=1){const ft=st-p,mt=Math.hypot(ft,et);if(mt>N||mt<1e-4)continue;const rt=y*W+st,Mt=z[rt],gt=m[rt],Rt=mt*yt,ae=Math.max(.16,.6*(1+.55*Mt)),ct=Math.min(1,Rt/ae),Tt=ct*ct*(3-2*ct),pt=(1-mt/N)**2*Tt,zt=.65+.7*(.5+.5*Mt),dt=.75+.6*(.5+.5*gt),Pt=ft/mt,St=et/mt;b[rt]+=(-St*Y*dt-Pt*Z*zt)*pt,h[rt]+=(Pt*Y*dt-St*Z*zt)*pt}}},B=(g,u)=>{const p=1-g.blast/jt,d=g.burst*Math.pow(1-p,.7);if(d<=.002)return;const N=x(g.x),O=S(g.z),Y=Math.pow(kt(g.strength,.16,1),.7),Z=Math.max(.32,e.tear*.95)*Y,j=Z+Math.max(.2,e.tear*.9)*Y,U=Math.max(.2,e.tear*.7)*Y,tt=(j+U)/yt,ht=j-U,y=j+U,et=26*d*u,st=Math.min(1,u/jt*2.4),ft=Math.max(0,Math.ceil(N-tt)),mt=Math.min(W-1,Math.floor(N+tt)),rt=Math.max(0,Math.ceil(O-tt)),Mt=Math.min(W-1,Math.floor(O+tt));let gt=0;for(let ct=rt;ct<=Mt;ct+=1){const Tt=ct-O;for(let pt=ft;pt<=mt;pt+=1){const zt=pt-N,dt=Math.hypot(zt,Tt);if(dt>tt)continue;const Pt=(1-dt/tt)**2,St=ct*W+pt;if(dt>1e-4&&(b[St]+=zt/dt*et*Pt,h[St]+=Tt/dt*et*Pt),dt*yt<=Z){const fe=a[St]*st;a[St]-=fe,gt+=fe}}}if(gt<=0)return;let Rt=0;for(let ct=rt;ct<=Mt;ct+=1){const Tt=ct-O;for(let pt=ft;pt<=mt;pt+=1){const zt=pt-N,dt=Math.hypot(zt,Tt)*yt;dt<ht||dt>y||(Rt+=1-Math.abs(dt-j)/U)}}if(Rt<=0)return;const ae=gt/Rt*2;for(let ct=rt;ct<=Mt;ct+=1){const Tt=ct-O;for(let pt=ft;pt<=mt;pt+=1){const zt=pt-N,dt=Math.hypot(zt,Tt)*yt;if(dt<ht||dt>y)continue;const Pt=1-Math.abs(dt-j)/U,St=ct*W+pt;a[St]=Math.min(Ne,a[St]+ae*Pt)}}},J=g=>{const u=Math.min(g,.05),p=Math.exp(-u*t.damp),d=Math.exp(-u*t.relax),N=u/yt;for(let O=0;O<W;O+=1)for(let Y=0;Y<W;Y+=1){const Z=O*W+Y,j=Y-b[Z]*N,U=O-h[Z]*N,tt=I(a,j,U);f[Z]=Kt+(tt-Kt)*d,b[Z]*=p,h[Z]*=p}a.set(f)},H=new Float32Array(W*W),G=new Float32Array(W*W);let D=Number.NaN;for(let g=0;g<W;g+=1)for(let u=0;u<W;u+=1){const p=(u+.5)*yt-wt/2,d=(g+.5)*yt-wt/2;G[g*W+u]=Ht(4.4,2.4,Math.hypot(p,d))}const v=()=>{const g=kt(t.scale,.2,8);D=t.scale;for(let u=0;u<W;u+=1)for(let p=0;p<W;p+=1){const d=(p+.5)*yt-wt/2,N=(u+.5)*yt-wt/2,O=d*g,Y=N*g,Z=Et(O*.42+4.7,Y*.42-2.3,3,5),j=Et(O+Z*1.15+7.1,Y+Z*.9-3.8,4,17),U=Et(O*1.9-Z*.7-5.2,Y*1.9+1.9,3,31),tt=Et(O*4.1+2.6,Y*4.1-6.4,2,43),ht=Et(O*.3-3.2,Y*.3+8.5,3,59),y=j*.62+U*.26+tt*.12,et=Ht(.24,.7,y)*Ht(.12,.62,ht+.24);H[u*W+p]=.28+.72*et}};v();const o=document.createElement("canvas");o.width=W,o.height=W;const i=o.getContext("2d"),R=i?.createImageData(W,W)??new ImageData(W,W);let n=!0,r=null,c=null,F=0,M=0;const X=g=>{r||(r=document.createElement("canvas"),c=r.getContext("2d"));const u=Math.max(1,Math.round(g.width)),p=Math.max(1,Math.round(g.height));return(u!==F||p!==M)&&(r.width=u,r.height=p,F=u,M=p),c},C=()=>{const g=se(t.color),u=Math.max(0,t.density)*nt(t.opacity)*qe,p=R.data;for(let d=0;d<W*W;d+=1){const N=nt(u*a[d]*H[d]*G[d]),O=d*4;p[O]=g.r,p[O+1]=g.g,p[O+2]=g.b,p[O+3]=Math.round(N*255)}n=!0};let _=0,K=0,L=0,V=0;const Q=[],it=()=>{const g=kt(Math.round(t.puffs),0,80);Q.length=0;for(let u=0;u<g;u+=1){const p=Math.random()*Ut,d=Math.sqrt(Math.random())*3;Q.push({x:Math.cos(p)*d,z:Math.sin(p)*d,baseY:.04+Math.random()*.3,size:1.2+Math.random()*1.7,opacity:.08+Math.random()*.13,phase:Math.random()*Ut,angle:Math.random()*Ut,alpha:0})}};it();let vt=ye(se(t.color),de,.42);const lt=g=>{const u=Math.min(g,.05);for(const p of Q){const d=x(p.x),N=S(p.z),O=I(a,d,N),Y=I(b,d,N),Z=I(h,d,N);p.x+=(Y*.55+Math.cos(p.angle)*.05)*u,p.z+=(Z*.55+Math.sin(p.angle)*.05)*u;const j=Math.hypot(p.x,p.z);j>3.15&&(p.x=p.x/j*3.15,p.z=p.z/j*3.15);const U=kt(O/Kt,.3,2.1),tt=1-nt((j-2.2)/.95),ht=.82+.18*Math.sin(_*.23+p.phase),y=Math.max(.2,e.spread),et=1-Ht(y*.82,y*1.02,j);p.alpha=kt(p.opacity*U*tt*ht*et*T(p.x,p.z),0,.7)*nt(t.opacity)}};lt(0),C();const ut=(g,u)=>{for(const p of l){if(p.strength<=.001||p.radius<=.001||p.open<=.001)continue;const d=e.tear*p.radius*p.strength*p.open;if(d<=.001)continue;const N=qt(u,p.x,p.z),O=Math.max(.5,d*u.unit),Y=Math.max(.5,O*Math.max(.02,u.squash));g.save(),g.globalCompositeOperation="destination-out",g.fillStyle="#000000",Ge(g,N.x,N.y,O,Y,p.x,p.z),g.fill(),g.restore()}},$t=(g,u)=>{if(Q.length===0)return;const p=s.tint(s.cloud,We(vt));g.save(),g.globalCompositeOperation="source-over";for(const d of Q){if(d.alpha<=.004)continue;const N=qt(u,d.x,d.z),O=d.size*u.unit,Y=O*.58;if(O<1)continue;const Z=De(u,d.baseY+Math.sin(_*.18+d.phase)*.07),j=N.x-O/2,U=N.y+Z-Y/2;j>u.width||j+O<0||U>u.height||U+Y<0||(g.globalAlpha=d.alpha,g.drawImage(p,j,U,O,Y))}g.restore()};return{apply(){vt=ye(se(t.color),de,.42),t.scale!==D&&v(),Math.round(t.puffs)!==Q.length&&(it(),lt(0)),C()},gather(g,u,p){if(p<=.001)return;const d=w(g,u);d.x=g,d.z=u,d.used=++V,d.active=!0,d.suction=Math.max(d.suction,Math.min(1,p)),d.touched=!0},strike(g,u,p){if(p<=.001)return;const d=w(g,u),N=Math.min(1,p),O=d.strength<=.001&&d.blast<=0;d.x=g,d.z=u,d.used=++V,d.active=!0,d.suction=0,d.strength=O?N:Math.max(d.strength,N),d.burst=O?N:Math.max(d.burst,N),d.blast=jt,d.open=0,d.radius=1,d.grip=be},hold(g,u){const p=A(g,u);!p||p.strength<=.001||(p.x=g,p.z=u,p.used=++V,p.grip=be,p.touched=!0)},release(g,u,p=1){const d=A(g,u);if(!d)return;const N=Math.min(1,Math.max(0,p));d.grip=0,d.heal=0,d.radius=1,d.strength=Math.max(d.strength,N),d.burst=Math.max(d.burst,N),d.blast=jt,d.used=++V,d.active=!0},update(g){_+=g,K=Math.sin(_*.53)*.11+Math.sin(_*.19+1.3)*.06,L=Math.cos(_*.47+.7)*.11+Math.cos(_*.23+2.1)*.06;for(const u of l){if(u.suction>0&&(u.touched?u.touched=!1:(u.suction*=Math.exp(-g*3.5),u.suction<.002&&(u.suction=0)),u.suction>0&&E(u,Math.min(g,1/20))),u.blast>0){const p=Math.min(g,.05);B(u,p),u.blast=Math.max(0,u.blast-p)}u.strength>0&&(u.grip=Math.max(0,u.grip-g),u.open=Math.min(1,u.open+g/Ye),u.grip>0?(u.heal=0,u.radius+=(t.hold-u.radius)*(1-Math.exp(-g*12))):(u.heal=Math.min(1,u.heal+g/t.life),u.radius=Math.pow(1-u.heal,1.25),u.heal>=1&&(u.radius=0,u.strength=0,u.active=!1)))}J(g),C(),lt(g)},draw(g,u){if(u.width<1||u.height<1||nt(t.opacity)<=.001)return;const d=X(u);if(!d||!i)return;d.clearRect(0,0,d.canvas.width,d.canvas.height),n&&(i.putImageData(R,0,0),n=!1);const N=kt(Math.round(t.layers),1,4);d.save(),d.globalCompositeOperation="source-over",d.translate(u.cx,u.cy),d.scale(u.unit,u.unit*Math.max(.02,u.squash)),d.rotate(u.yaw);for(let Z=0;Z<N;Z+=1){const j=N===1?0:Z/(N-1),U=(j-.5)*t.thickness*.9,tt=Math.sin(_*.07+Z*1.7)*.04;d.globalAlpha=nt(.55-j*.25),d.drawImage(o,-wt/2,-wt/2+U+tt,wt,wt)}d.restore(),ut(d,u);const O=Math.max(1,e.spread*u.unit);d.save(),d.globalCompositeOperation="destination-in",d.translate(u.cx,u.cy),d.scale(1,Math.max(.02,u.squash));const Y=d.createRadialGradient(0,0,0,0,0,O);Y.addColorStop(0,"rgba(255,255,255,1)"),Y.addColorStop(.88,"rgba(255,255,255,1)"),Y.addColorStop(1,"rgba(255,255,255,0)"),d.fillStyle=Y,d.fillRect(-d.canvas.width,-d.canvas.height,d.canvas.width*2,d.canvas.height*2),d.restore(),g.save(),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.drawImage(r,0,0,u.width,u.height),g.restore(),$t(g,u)},dispose(){r&&(r.width=0,r.height=0),r=null,c=null,F=0,M=0,o.width=0,o.height=0,Q.length=0,l.length=0,a.fill(0),f.fill(0),b.fill(0),h.fill(0)}}}function Me(t,e,s,l){const a=Math.max(1,Math.floor(l)),f=new Float32Array(a*3),b=new Float32Array(a*3),h=new Float32Array(a),z=new Float32Array(a);for(let x=0;x<a;x+=1)h[x]=1,z[x]=1;let m=e,$=0;return{emit:(x,S,T,E,B,J)=>{for(let H=0;H<E;H+=1){const G=$;$=($+1)%a;const D=G*3;f[D]=x+(Math.random()-.5)*s.size,f[D+1]=S+(Math.random()-.5)*s.size,f[D+2]=T+(Math.random()-.5)*s.size;const v=Math.random()*Math.PI*2,o=(.25+Math.random()*.75)*J;b[D]=Math.cos(v)*o*B,b[D+1]=(.2+Math.random()*.8)*B,b[D+2]=Math.sin(v)*o*B,h[G]=0,z[G]=s.life*(.55+Math.random()*.9)}},apply(x){m=x},update:x=>{if(x<=0)return;const S=Math.exp(-s.drag*x);for(let T=0;T<a;T+=1){if(h[T]>=z[T])continue;const E=T*3;if(h[T]+=x,h[T]>=z[T]){h[T]=z[T];continue}b[E]*=S,b[E+1]=b[E+1]*S+s.rise*x,b[E+2]*=S,f[E]+=b[E]*x,f[E+1]+=b[E+1]*x,f[E+2]+=b[E+2]*x}},draw:(x,S)=>{const T=t.tint(t.mote,m),E=Math.max(1,s.size*S.unit*1.5),B=E/2,J=S.lift*S.unit;let H=!1;for(let G=0;G<a;G+=1){if(h[G]>=z[G])continue;const D=G*3,v=h[G]/z[G],o=(1-v)*(1-v);if(o<=.004)continue;const i=qt(S,f[D],f[D+2]),R=i.x,n=i.y-f[D+1]*J;R<-B||R>S.width+B||n<-B||n>S.height+B||(H||(x.save(),x.globalCompositeOperation="lighter",H=!0),x.globalAlpha=o,x.drawImage(T,R-B,n-B,E,E))}H&&x.restore()},dispose(){f.fill(0),b.fill(0),h.fill(1),z.fill(1),$=0}}}const Xe=.3;function Be(t,e,s,l,a,f,b,h,z,m,$){let w=0,A=0,I="idle",x=0,S=0,T=0,E=0,B=0,J=0,H=!1,G=0,D=1,v=0,o=!1,i=0,R=a.impactSize*.5,n=0,r=0;const c=(C,_,K,L)=>{G+=C*K;const V=Math.floor(G);if(!(V<=0)){G-=V;for(let Q=0;Q<V;Q+=1){const it=.5+Math.random()*.5;e.emit(n,_+a.length*it,r,1,L,1.2)}}},F=(C,_)=>{E=C,v=_},M=()=>{I="idle",o=!1,v=0,i=0,D=1},X=()=>{I="pierce",x=0,J=0,B=E,S=1,T=1,D=1,R=a.impactSize*2.6,i=a.impactOpacity,b?.(),h?.(1,n,r),z?.release(n,r),m?.(n,r),e.emit(n,.05,r,Math.max(8,Math.round(s.burst*f)),s.speed,s.spread)};return{apply(){},start(){w=-l.half*3.4,A=l.half*1.25,I="charge",x=0,S=0,T=0,H=!1,G=0,D=1,v=0,o=!1,i=0,R=a.impactSize*.5;const C=Math.max(.05,$?.()??a.impactRadiusMax),_=Math.min(a.impactRadiusMin,C),K=Math.max(_,Math.min(a.impactRadiusMax,C)),L=Math.random()*Math.PI*2,V=_+Math.sqrt(Math.random())*(K-_);n=Math.cos(L)*V,r=Math.sin(L)*V},pierce(){I==="idle"||I==="pierce"||I==="fade"||(I==="press"?X():H=!0)},update(C){if(I==="idle")return;if(x+=C,I==="charge"){const L=Math.min(1,x/a.chargeTime);z?.gather(n,r,Math.pow(L,.55)),L>=1&&(I="descend",x=0,o=!0,F(A,1));return}let _=0,K=1;if(I==="pierce"||I==="fade"){J+=C;const L=Math.min(1,J/(a.pierceTime+a.fadeTime));_=B+(w-B)*(1-Math.pow(1-L,2.2))}if(I==="descend"){const L=Math.min(1,x/a.descendTime);_=A+(.02-A)*L*L,i=0,c(C,_,s.wake*f,s.speed*.16),L>=1&&(I="press",x=0,S=1,h?.(.9,n,r),z?.strike(n,r,.9))}else if(I==="press"){_=.02,D=.9+.1*Math.sin(x*47),h?.(.9,n,r),z?.hold(n,r),S=Math.max(0,S-C*4),i=a.impactOpacity*(.65+.35*Math.sin(x*18)),R=a.impactSize*(1+.08*Math.sin(x*12)),G+=C*s.wake*.3*f;const L=Math.floor(G);if(L>0&&(G-=L,e.emit(n,.05,r,L,s.speed*.3,1)),H&&x>Xe){X();return}}else if(I==="pierce"){const L=Math.min(1,x/a.pierceTime);S=Math.max(0,1-L*1.4),T=Math.max(0,T-C*6),D=1,K=1-L*.2,c(C,_,s.wake*2.2*f,s.speed*.22),R=a.impactSize*(1+2.2*T),i=Math.min(1,a.impactOpacity*(1-L)*(.45+1.2*T)),L>=1&&(I="fade",x=0)}else{const L=Math.min(1,x/a.fadeTime);if(K=.8*Math.pow(1-L,1.5),i=0,L>=1){M();return}}F(_,K),I!=="press"&&I!=="pierce"&&(i=0)},draw(C,_){if(I==="idle"||I==="charge"||!o||v<=.002)return;const K=qt(_,n,r),L=_.lift*_.unit,V=Math.min(Math.max(a.length,l.half*3)*L,_.height*4);if(V<1)return;const Q=K.y-E*L,it=Q-V,vt=Math.max(1,a.radius*_.unit*4.8),lt=Math.max(1,Math.min(a.coreRadius,a.radius)*_.unit*4.8),ut=t.tint(t.fire.shell,a.color),$t=t.tint(t.fire.core,a.coreColor),g=t.tint(t.glow,a.coreColor),u=i>.002?t.tint(t.glow,a.impactColor):null;C.save(),C.globalCompositeOperation="lighter",C.globalAlpha=.5*v*D,C.drawImage(ut,K.x-vt/2,it,vt,V),C.globalAlpha=.95*v*D,C.drawImage($t,K.x-lt/2,it,lt,V);const p=Math.max(1,a.radius*14*_.unit*(1+S*.5));if(C.globalAlpha=.95*v,C.drawImage(g,K.x-p/2,Q-p/2,p,p),u){const d=Math.max(1,R*_.unit*2);C.globalAlpha=Math.min(1,i),C.drawImage(u,K.x-d,K.y-d,d*2,d*2)}C.restore()},dispose(){M(),H=!1,n=0,r=0}}}function Ze(t,e,s,l,a,f,b,h,z){let m=0,$=0,w="idle",A=0,I=0,x=0,S=m,T=0,E=!1,B=0,J=!1;const H=(D,v)=>{S=D,T=v},G=(D,v)=>{B+=D*s.wake*.55*f;const o=Math.floor(B);if(!(o<=0)){B-=o;for(let i=0;i<o;i+=1){const R=.65+Math.random()*.35;e.emit(I,v-a.length*R,x,1,s.speed*.12,1.4)}}};return{apply(){},start(){m=-l.half*1.15,$=l.half*1.15,w="rise",A=0,B=0,J=!1,E=!0;const D=Math.max(.05,z?.()??a.radiusMax),v=Math.min(a.radiusMin,D),o=Math.max(v,Math.min(a.radiusMax,D)),i=Math.random()*Math.PI*2,R=v+Math.sqrt(Math.random())*(o-v);I=Math.cos(i)*R,x=Math.sin(i)*R,H(m,1)},update(D){if(w==="idle")return;if(A+=D,w==="rise"){const i=Math.min(1,A/a.riseTime),R=m+($-m)*i;H(R,1),G(D,R),!J&&R>=0&&(J=!0,b?.(.18,I,x),h?.strike(I,x,.18)),i>=1&&(w="fade",A=0);return}const v=Math.min(1,A/a.fadeTime),o=$+v*1.6;H(o,1-v),G(D,o),v>=1&&(w="idle",E=!1,T=0)},draw(D,v){if(!E||T<=.002)return;const o=qt(v,I,x),i=o.y-S*v.lift*v.unit,R=Math.max(1,a.length*v.lift*v.unit),n=Math.max(1,a.radius*v.unit*4.4),r=Math.max(1,Math.min(a.coreRadius,a.radius)*v.unit*4.4),c=t.tint(t.launch.shell,a.color),F=t.tint(t.launch.core,a.coreColor),M=t.tint(t.glow,a.coreColor);D.save(),D.globalCompositeOperation="lighter",D.globalAlpha=.55*T,D.drawImage(c,o.x-n/2,i,n,R),D.globalAlpha=.95*T,D.drawImage(F,o.x-r/2,i,r,R);const X=Math.max(1,a.radius*14*v.unit);D.globalAlpha=.95*T,D.drawImage(M,o.x-X/2,i-X/2,X,X),D.restore()},dispose(){w="idle",E=!1,T=0,I=0,x=0,S=m}}}const Ke=(t,e)=>({...t,radius:t.radius*e,coreRadius:t.coreRadius*e,length:t.length*e}),je=(t,e)=>({...t,radius:t.radius*e,coreRadius:t.coreRadius*e,length:t.length*e,impactSize:t.impactSize*e});function ie(t,e,s,l,a=1,f,b,h,z){const m=a===1?l.launch:Ke(l.launch,a),$=a===1?l.beam:je(l.beam,a),w=()=>{const T=Math.max(l.field.radius,l.beam.impactSize,l.film.tear)+.1;return Math.max(.05,l.film.spread-T)},A=Ze(t,e.launch,l.motes,s,m,a,b,h,w),I=Be(t,e.fire,l.motes,s,$,a,f,b,h,z,w);let x=0,S=!1;return{launch(){A.start(),x=m.riseTime,S=!1},launchOnly(){S=!1,x=0,A.start()},strikeOnly(){S=!1,x=0,I.start()},pierce(){S=!0,I.pierce()},apply(){a!==1&&(Object.assign(m,l.launch),m.radius*=a,m.coreRadius*=a,m.length*=a,Object.assign($,l.beam),$.radius*=a,$.coreRadius*=a,$.length*=a,$.impactSize*=a)},update(T){A.update(T),x>0&&(x-=T,x<=0&&(x=0,I.start(),S&&I.pierce())),I.update(T)},draw(T,E){A.draw(T,E),I.draw(T,E)},dispose(){A.dispose(),I.dispose()}}}function ee(t,e,s){const l=document.createElement("canvas");l.width=t,l.height=e;const a=l.getContext("2d");return a&&s(a),l}function Jt(t){const e=t.width??64,s=t.height??256,l=t.softness??1.8,a=t.falloff??1,f=t.tail??.22,b=t.taper??0,h=t.headAt==="top";return ee(e,s,z=>{const m=z.createImageData(e,s);for(let $=0;$<s;$+=1){const w=1-$/(s-1),A=h?w:1-w,I=f+(1-f)*Math.pow(A,a),x=1-b+b*Math.pow(A,1.1);for(let S=0;S<e;S+=1){const T=Math.pow(Math.max(0,1-Math.abs(S/(e-1)*2-1)/x),l),E=($*e+S)*4;m.data[E]=255,m.data[E+1]=255,m.data[E+2]=255,m.data[E+3]=Math.round(nt(T*I)*255)}}z.putImageData(m,0,0)})}function Je(t=128){return ee(t,t,e=>{const s=t/2,l=e.createRadialGradient(s,s,0,s,s,s);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.22,"rgba(214,246,255,0.8)"),l.addColorStop(.55,"rgba(140,220,255,0.22)"),l.addColorStop(1,"rgba(120,200,255,0)"),e.fillStyle=l,e.fillRect(0,0,t,t)})}function Ue(t=64){return ee(t,t,e=>{const s=t/2,l=e.createRadialGradient(s,s,0,s,s,s);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.35,"rgba(255,255,255,0.7)"),l.addColorStop(.72,"rgba(255,255,255,0.16)"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(0,0,t,t)})}function Ve(t=256){const e=t/2;let s=5370791;const l=()=>(s=(s*1664525+1013904223)%4294967296,s/4294967296);return ee(t,t,a=>{a.clearRect(0,0,t,t);for(let b=0;b<9;b+=1){const h=l()*Math.PI*2,z=l()*t*.18,m=e+Math.cos(h)*z,$=e+Math.sin(h)*z,w=t*(.18+l()*.2),A=a.createRadialGradient(m,$,0,m,$,w);A.addColorStop(0,"rgba(255,255,255,0.34)"),A.addColorStop(.55,"rgba(255,255,255,0.14)"),A.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=A,a.fillRect(0,0,t,t)}a.globalCompositeOperation="destination-in";const f=a.createRadialGradient(e,e,0,e,e,e);f.addColorStop(0,"rgba(255,255,255,1)"),f.addColorStop(.55,"rgba(255,255,255,0.9)"),f.addColorStop(.82,"rgba(255,255,255,0.35)"),f.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=f,a.fillRect(0,0,t,t),a.globalCompositeOperation="source-over"})}function Qe(t){const e=Je(128),s=Ue(),l=Ve(),a={shell:Jt({headAt:"top",softness:1.8,falloff:t.launch.falloff,tail:.05,taper:.6}),core:Jt({headAt:"top",softness:3.2,falloff:t.launch.falloff*.6,tail:.12,taper:.75})},f={shell:Jt({headAt:"bottom",softness:1.9,falloff:t.beam.falloff,tail:.03,taper:.15}),core:Jt({headAt:"bottom",softness:3.6,falloff:t.beam.falloff*.6,tail:.04,taper:.2})},b=new WeakMap,h=new Map;let z=0;const m=(w,A)=>{let I=b.get(w);I===void 0&&(I=z,z+=1,b.set(w,I));const x=`${I}:${A}`,S=h.get(x);if(S)return S;if(h.size>64){const B=h.keys().next().value;B!==void 0&&h.delete(B)}const T=document.createElement("canvas");T.width=w.width,T.height=w.height;const E=T.getContext("2d");return E&&(E.drawImage(w,0,0),E.globalCompositeOperation="source-in",E.fillStyle=A,E.fillRect(0,0,T.width,T.height)),h.set(x,T),T},$=()=>{h.clear()};return{glow:e,mote:s,cloud:l,launch:a,fire:f,tint:m,clearTints:$,dispose(){$();for(const w of[e,s,l,a.shell,a.core,f.shell,f.core])w.width=0,w.height=0}}}const ta=t=>Array.from({length:t},()=>({x:Math.random(),y:Math.random(),size:.4+Math.random()*1.5,brightness:.18+Math.random()*.7,phase:Math.random()*Math.PI*2}));function ea(t,e){const s=Qe(t),l={half:9},a=_e(t),f=He(t.fog,t.film,s),b=n=>({gather:(r,c,F)=>f.gather(r,c,F*n),strike:(r,c,F)=>f.strike(r,c,F*n),hold:(r,c)=>f.hold(r,c),release:(r,c)=>f.release(r,c,n)}),h={launch:Me(s,t.launch.color,t.motes,320),fire:Me(s,t.beam.impactColor,t.motes,640)},z=ie(s,h,l,t,1,()=>e?.(t.beam.impactKick),(n,r,c)=>{r!==void 0&&c!==void 0&&a.stress(n,r,c)},b(1),(n,r)=>a.tear(n,r)),m=()=>ie(s,h,l,t,1,()=>e?.(t.beam.impactKick),(n,r,c)=>{r!==void 0&&c!==void 0&&a.stress(n,r,c)},b(1),(n,r)=>a.tear(n,r)),$=16,w=new Map;let A=0;const I=()=>{if(w.size>=$){const c=w.keys().next().value;c!==void 0&&(w.get(c)?.dispose(),w.delete(c))}A+=1;const n=`test-main:${A}`,r=m();return w.set(n,r),r},x=new Map,S=t.subagent.max,T=(n=t.subagent.scale)=>ie(s,h,l,t,n,()=>e?.(t.beam.impactKick*n),(r,c,F)=>{c!==void 0&&F!==void 0&&a.stress(r,c,F)},b(n),(r,c)=>a.tear(r,c,n)),E=n=>{const r=x.get(n);r&&(r.dispose(),x.delete(n))},B=n=>{const r=x.get(n);if(r)return r;if(x.size>=S){const F=x.keys().next().value;F!==void 0&&E(F)}const c=T();return x.set(n,c),c},J=16,H=new Map,G=[];let D=0;const v=()=>{if(H.size>=J){const c=H.keys().next().value;c!==void 0&&(H.get(c)?.dispose(),H.delete(c))}D+=1;const n=`test:${D}`,r=T();return H.set(n,r),r},o=ta(150),i=(n,r)=>{const c=Math.max(r.width,r.height)*.75,F=n.createRadialGradient(r.cx,r.cy-r.height*.08,0,r.cx,r.cy-r.height*.08,c);F.addColorStop(0,"rgba(70, 150, 220, 0.10)"),F.addColorStop(.45,"rgba(40, 90, 150, 0.05)"),F.addColorStop(1,"rgba(0, 0, 0, 0)"),n.save(),n.globalCompositeOperation="lighter",n.fillStyle=F,n.fillRect(0,0,r.width,r.height);for(const M of o){const X=.75+.25*Math.sin(r.time*.8+M.phase),C=M.brightness*X,_=r.cx+(M.x-.5)*r.width*1.15,K=r.cy+(M.y-.5)*r.height*1.15;n.globalAlpha=C,n.fillStyle=M.brightness>.62?"#cfeeff":"#7fb8e8",n.beginPath(),n.arc(_,K,M.size,0,Math.PI*2),n.fill()}n.restore()},R=(n,r)=>{z.draw(n,r);for(const c of w.values())c.draw(n,r);for(const c of x.values())c.draw(n,r);for(const c of H.values())c.draw(n,r)};return{launch(){z.launch()},beamPierce(){z.pierce()},subagentStarted(n){B(n).launch()},subagentEnded(n){x.get(n)?.pierce()},testFromBelow(){I().launchOnly()},testFromAbove(){const n=I();n.strikeOnly(),G.push({strike:n,in:t.beam.chargeTime+t.beam.descendTime+.9})},testSubagentBelow(){v().launchOnly()},testSubagentAbove(){const n=v();n.strikeOnly(),G.push({strike:n,in:t.beam.chargeTime+t.beam.descendTime+.9})},apply(n){Se(t,n),f.apply(),h.launch.apply(t.launch.color),h.fire.apply(t.beam.impactColor),z.apply();for(const r of w.values())r.apply();for(const r of x.values())r.apply();for(const r of H.values())r.apply()},update(n,r){l.half=Math.max(6,r.height/(2*Math.max(.001,r.unit*r.lift))+1.5),z.update(n);for(let c=G.length-1;c>=0;c-=1){const F=G[c];F.in-=n,!(F.in>0)&&(F.strike.pierce(),G.splice(c,1))}for(const c of w.values())c.update(n);for(const c of x.values())c.update(n);for(const c of H.values())c.update(n);h.launch.update(n),h.fire.update(n),f.update(n),a.update(n)},draw(n,r){i(n,r),a.draw(n,r),f.draw(n,r),R(n,r),h.launch.draw(n,r),h.fire.draw(n,r)},dispose(){for(const n of w.values())n.dispose();for(const n of x.values())n.dispose();for(const n of H.values())n.dispose();w.clear(),x.clear(),H.clear(),G.length=0,z.dispose(),h.launch.dispose(),h.fire.dispose(),f.dispose(),a.dispose(),s.dispose(),o.length=0}}}function aa(t,e){const s=t.getContext("2d",{alpha:!0});if(!s)return null;const l=s;l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high";let a=Math.min(window.devicePixelRatio||1,2),f=1,b=1;const h=($,w)=>{if($<1||w<1)return;const A=Math.min(window.devicePixelRatio||1,2),I=Math.max(1,Math.round($*A)),x=Math.max(1,Math.round(w*A));if(a===A&&t.width===I&&t.height===x){f=$,b=w;return}f=$,b=w,a=A,t.width=I,t.height=x,l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high"};h(t.clientWidth||1,t.clientHeight||1);const z=new Ee(e.camera),m=ea(e,$=>z.kick($));return{controls:z,resize($,w){h($,w)},setFocus($,w){z.focus($,w)},launch(){m.launch()},beamPierce(){m.beamPierce()},subagentStarted($){m.subagentStarted($)},subagentEnded($){m.subagentEnded($)},testFromBelow(){m.testFromBelow()},testFromAbove(){m.testFromAbove()},testSubagentBelow(){m.testSubagentBelow()},testSubagentAbove(){m.testSubagentAbove()},apply($){m.apply($)},render($,w){z.update(w);const A=z.viewport(f,b,$);m.update(w,A),l.setTransform(a,0,0,a,0,0),l.clearRect(0,0,f,b),m.draw(l,A)},dispose(){m.dispose(),t.width=0,t.height=0}}}var oa=k.template("<label class=csg-row><span class=csg-row-name></span><span class=csg-row-value></span><input class=csg-range type=range>"),na=k.template('<label class="csg-row csg-row--color"><span class=csg-row-name></span><input class=csg-color type=color>'),sa=k.template('<div class=csg-settings><div class=csg-settings-head><span class=csg-settings-title>Настройки</span><div class=csg-tests><button type=button class=csg-test title="Тест: луч снизу">↑</button><button type=button class=csg-test title="Тест: луч сверху">↓</button><button type=button class="csg-test csg-test--sub"title="Тест: сабагентный луч снизу · можно нажимать много раз">S↑</button><button type=button class="csg-test csg-test--sub"title="Тест: сабагентный луч сверху · можно нажимать много раз">S↓</button><button type=button title="A: периодически выпускать случайные лучи">A</button></div></div><div class=csg-tabs><button type=button>Мембр.</button><button type=button>Поле</button><button type=button>Туман</button><button type=button>Луч</button><button type=button>Искры</button><button type=button>Сцена</button></div><div class=csg-settings-body></div><div class=csg-settings-foot><span>В конфиг</span><button type=button class=csg-reset>Сброс'),ra=k.template("<div class=csg-fallback>Canvas 2D недоступен"),ia=k.template(`<div class=csg><style>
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
</style><canvas class=csg-canvas>`);const la=t=>{const e=String(t),s=e.indexOf(".");return s<0?0:e.length-s-1};function bt(t){const e=()=>t.value.toFixed(la(t.step));return(()=>{var s=oa(),l=s.firstChild,a=l.nextSibling,f=a.nextSibling;return k.insert(l,()=>t.label),k.insert(a,e),f.$$input=b=>t.onChange(Number(b.currentTarget.value)),k.effect(b=>{var h=t.hint,z=t.min,m=t.max,$=t.step;return h!==b.e&&k.setAttribute(s,"title",b.e=h),z!==b.t&&k.setAttribute(f,"min",b.t=z),m!==b.a&&k.setAttribute(f,"max",b.a=m),$!==b.o&&k.setAttribute(f,"step",b.o=$),b},{e:void 0,t:void 0,a:void 0,o:void 0}),k.effect(()=>f.value=t.value),s})()}function le(t){return(()=>{var e=na(),s=e.firstChild,l=s.nextSibling;return k.insert(s,()=>t.label),l.$$input=a=>t.onChange(a.currentTarget.value),k.effect(()=>l.value=t.value),e})()}function ca(t){const e=Dt.usePlugin(),[s,l]=at.createSignal(!1),[a,f]=at.createSignal("film"),b=()=>t.settingsOpen?.()??!1,[h,z]=at.createSignal(Ot(P));let m,$,w=null;const[A,I]=at.createSignal(!1);let x;const S=()=>{const M=Math.random();M<.34?w?.testFromBelow():M<.68?w?.testFromAbove():M<.84?w?.testSubagentBelow():w?.testSubagentAbove()},T=()=>{x=setTimeout(()=>{x=void 0,A()&&(S(),T())},1100+Math.random()*1500)},E=()=>{x!==void 0&&(clearTimeout(x),x=void 0)},B=()=>{const M=!A();I(M),E(),M&&(S(),T())};at.onCleanup(E);const J=.8,H=(M,X=m?.clientWidth??460)=>{const C=b();M?.setFocus(C?Math.min(112,X*.24):0,C?J:1)};at.createEffect(()=>H(w));let G=Ot(P),D=Ot(P),v,o=!1;const i=async()=>{try{if(!await e.client.rpc(pe).save({config:JSON.stringify(Ot(G))}))throw new Error("config not written");o=!1}catch{if(o)return;o=!0;try{e.toast.show({title:"Не удалось сохранить настройки"})}catch{}}},R=()=>{v!==void 0&&clearTimeout(v),v=setTimeout(()=>{v=void 0,i()},220)},n=()=>{v!==void 0&&(clearTimeout(v),v=void 0,i())},r=()=>{z(Ot(G)),w?.apply(G),R()},c=(M,X,C)=>{const _=G[M];_[X]=C,r()},F=()=>{Se(G,D),r()};return at.onMount(()=>{if(!$||!m)return;const M=m,X=$,C=[];let _=null,K=!1,L=0,V=performance.now(),Q=!0;const it=()=>{L!==0&&(cancelAnimationFrame(L),L=0)};(async()=>{let lt=P;try{lt=Ae(JSON.parse(await e.client.rpc(pe).config({})))}catch{}if(K)return;G=lt,D=Ot(lt),z(Ot(lt));const ut=aa(X,lt);if(!ut){l(!0);return}_=ut,w=ut,H(ut);const $t=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches??!1;ut.controls.driftEnabled=!$t;const g=y=>{const et=Math.min(.05,(y-V)/1e3);V=y,_?.render(y/1e3,et),L=requestAnimationFrame(g)},u=()=>{L===0&&(V=performance.now(),L=requestAnimationFrame(g))},p=()=>{const y=M.getBoundingClientRect();_?.resize(y.width,y.height),H(_,y.width)},d=new ResizeObserver(p);d.observe(M),p(),C.push(()=>d.disconnect());const N=new IntersectionObserver(y=>{Q=y.some(et=>et.isIntersecting),Q&&!document.hidden?u():it()});N.observe(M),C.push(()=>N.disconnect());const O=()=>{document.hidden?it():Q&&u()};document.addEventListener("visibilitychange",O),C.push(()=>document.removeEventListener("visibilitychange",O)),u();const Y=new Set;let Z=t.session?.();const j=async()=>{if(!Z)return;const y=Z;try{const et=await e.client.session.list({});if(Z!==y)return;const st=et.data,ft=new Map(st.map(rt=>[rt.id,rt])),mt=rt=>{const Mt=new Set;let gt=ft.get(rt);for(;gt?.parentID&&!Mt.has(gt.parentID);){if(gt.parentID===y)return!0;Mt.add(gt.parentID),gt=ft.get(gt.parentID)}return!1};for(const rt of st)mt(rt.id)&&Y.add(rt.id)}catch{}};j();const U=new AbortController,tt=()=>U.abort();e.signal.addEventListener("abort",tt),(async()=>{for(;!U.signal.aborted;){try{for await(const y of e.client.event.subscribe({types:["session.created","session.step.started","session.step.ended","session.step.failed","session.idle"],signal:U.signal})){const et=t.session?.();if(et!==Z&&(Z=et,Y.clear(),j()),y.type==="session.created"){const ft=y.data.parentID;ft&&Z&&(ft===Z||Y.has(ft))&&Y.add(y.data.sessionID);continue}if(!Q||document.hidden||!Z)continue;const st="sessionID"in y.data?y.data.sessionID:void 0;st&&(st===Z?y.type==="session.step.started"?ut.launch():ut.beamPierce():Y.has(st)&&(y.type==="session.step.started"?ut.subagentStarted(st):ut.subagentEnded(st)))}}catch{if(U.signal.aborted)return}if(U.signal.aborted)return;await new Promise(y=>setTimeout(y,1e3))}})(),C.push(()=>{e.signal.removeEventListener("abort",tt),U.abort()})})(),at.onCleanup(n),at.onCleanup(()=>{K=!0,w=null,it();for(const lt of C.reverse())lt();_?.dispose()})}),(()=>{var M=ia(),X=M.firstChild,C=X.nextSibling,_=m;typeof _=="function"?k.use(_,M):m=M;var K=$;return typeof K=="function"?k.use(K,C):$=C,k.insert(M,k.createComponent(at.Show,{get when(){return b()},get children(){var L=sa(),V=L.firstChild,Q=V.firstChild,it=Q.nextSibling,vt=it.firstChild,lt=vt.nextSibling,ut=lt.nextSibling,$t=ut.nextSibling,g=$t.nextSibling,u=V.nextSibling,p=u.firstChild,d=p.nextSibling,N=d.nextSibling,O=N.nextSibling,Y=O.nextSibling,Z=Y.nextSibling,j=u.nextSibling,U=j.nextSibling,tt=U.firstChild,ht=tt.nextSibling;return vt.$$click=()=>w?.testFromBelow(),lt.$$click=()=>w?.testFromAbove(),ut.$$click=()=>w?.testSubagentBelow(),$t.$$click=()=>w?.testSubagentAbove(),g.$$click=B,p.$$click=()=>f("film"),d.$$click=()=>f("field"),N.$$click=()=>f("fog"),O.$$click=()=>f("beam"),Y.$$click=()=>f("motes"),Z.$$click=()=>f("scene"),k.insert(j,k.createComponent(at.Show,{get when(){return a()==="film"},get children(){return[k.createComponent(bt,{label:"Свечение",get value(){return h().film.opacity},min:0,max:1,step:.01,onChange:y=>c("film","opacity",y)}),k.createComponent(bt,{label:"Размах",get value(){return h().film.spread},min:.5,max:10,step:.1,onChange:y=>c("film","spread",y)}),k.createComponent(bt,{label:"Разрыв",get value(){return h().film.tear},min:.05,max:3,step:.01,onChange:y=>c("film","tear",y)}),k.createComponent(le,{label:"Цвет",get value(){return h().film.color},onChange:y=>c("film","color",y)})]}}),null),k.insert(j,k.createComponent(at.Show,{get when(){return a()==="field"},get children(){return[k.createComponent(bt,{label:"Прогиб",get value(){return h().field.wobble},min:0,max:.3,step:.005,onChange:y=>c("field","wobble",y)}),k.createComponent(bt,{label:"Радиус",get value(){return h().field.radius},min:.2,max:6,step:.05,onChange:y=>c("field","radius",y)}),k.createComponent(bt,{label:"Память",get value(){return h().field.memory},min:.1,max:10,step:.1,onChange:y=>c("field","memory",y)})]}}),null),k.insert(j,k.createComponent(at.Show,{get when(){return a()==="fog"},get children(){return[k.createComponent(bt,{label:"Плотность",get value(){return h().fog.density},min:0,max:2,step:.01,onChange:y=>c("fog","density",y)}),k.createComponent(bt,{label:"Непрозр.",get value(){return h().fog.opacity},min:0,max:1,step:.01,onChange:y=>c("fog","opacity",y)}),k.createComponent(le,{label:"Цвет",get value(){return h().fog.color},onChange:y=>c("fog","color",y)})]}}),null),k.insert(j,k.createComponent(at.Show,{get when(){return a()==="beam"},get children(){return[k.createComponent(bt,{label:"Заряд",get value(){return h().beam.chargeTime},min:.1,max:8,step:.1,onChange:y=>c("beam","chargeTime",y)}),k.createComponent(bt,{label:"Толщина",get value(){return h().beam.radius},min:.01,max:1,step:.005,onChange:y=>c("beam","radius",y)}),k.createComponent(bt,{label:"Вспышка",get value(){return h().beam.impactSize},min:.05,max:3,step:.01,onChange:y=>c("beam","impactSize",y)}),k.createComponent(le,{label:"Цвет",get value(){return h().beam.color},onChange:y=>c("beam","color",y)})]}}),null),k.insert(j,k.createComponent(at.Show,{get when(){return a()==="motes"},get children(){return[k.createComponent(bt,{label:"Размер",get value(){return h().motes.size},min:.005,max:.4,step:.005,onChange:y=>c("motes","size",y)}),k.createComponent(bt,{label:"Жизнь",get value(){return h().motes.life},min:.15,max:5,step:.05,onChange:y=>c("motes","life",y)})]}}),null),k.insert(j,k.createComponent(at.Show,{get when(){return a()==="scene"},get children(){return[k.createComponent(bt,{label:"Субагенты",get value(){return h().subagent.scale},min:.1,max:1,step:.01,onChange:y=>c("subagent","scale",y)}),k.createComponent(bt,{label:"Дрейф",get value(){return h().camera.drift},min:0,max:.5,step:.005,onChange:y=>c("camera","drift",y)})]}}),null),ht.$$click=F,k.effect(y=>{var et=`csg-test csg-test--auto${A()?" csg-test--on":""}`,st=A(),ft=`csg-tab${a()==="film"?" csg-tab--on":""}`,mt=`csg-tab${a()==="field"?" csg-tab--on":""}`,rt=`csg-tab${a()==="fog"?" csg-tab--on":""}`,Mt=`csg-tab${a()==="beam"?" csg-tab--on":""}`,gt=`csg-tab${a()==="motes"?" csg-tab--on":""}`,Rt=`csg-tab${a()==="scene"?" csg-tab--on":""}`;return et!==y.e&&k.className(g,y.e=et),st!==y.t&&k.setAttribute(g,"aria-pressed",y.t=st),ft!==y.a&&k.className(p,y.a=ft),mt!==y.o&&k.className(d,y.o=mt),rt!==y.i&&k.className(N,y.i=rt),Mt!==y.n&&k.className(O,y.n=Mt),gt!==y.s&&k.className(Y,y.s=gt),Rt!==y.h&&k.className(Z,y.h=Rt),y},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),L}}),null),k.insert(M,k.createComponent(at.Show,{get when(){return s()},get children(){return ra()}}),null),k.effect(L=>{var V=`${t.compact?200:h().panel.minHeight}px`,Q=`linear-gradient(180deg, var(--v2-background-bg-base, ${h().panel.background[0]}) 0%, var(--v2-background-bg-layer-01, ${h().panel.background[1]}) 60%, var(--v2-background-bg-deep, ${h().panel.background[2]}) 100%)`;return V!==L.e&&k.setStyleProperty(M,"min-height",L.e=V),Q!==L.t&&k.setStyleProperty(M,"background",L.t=Q),L},{e:void 0,t:void 0}),M})()}k.delegateEvents(["input","click"]);var da=k.template(`<div class=csf role=dialog style="max-width:calc(100vw - 16px);max-height:calc(100vh - 16px)"><style>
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
</style><div class=csf-tools><button type=button>⚙</button><button type=button class=csf-tool>×</button></div><div class=csf-resize role=separator></div><div class=csf-body>`);const _t=460,Lt=300,xe=320,ve=220,xt=16,ke="2d-stargate:floating-position",ze="2d-stargate:floating-size",$e="2d-stargate:open",ua=()=>{try{const t=localStorage.getItem($e);return t===null?!0:t==="1"}catch{return!0}},[ha,fa]=at.createSignal(ua()),ue=ha,Qt=t=>{fa(t);try{localStorage.setItem($e,t?"1":"0")}catch{}},te=(t,e,s)=>Math.min(s,Math.max(e,t)),pa=()=>{try{const t=localStorage.getItem(ke);if(!t)return null;const e=JSON.parse(t);return typeof e.x!="number"||typeof e.y!="number"||!Number.isFinite(e.x)||!Number.isFinite(e.y)?null:{x:e.x,y:e.y}}catch{return null}},ce=t=>{try{localStorage.setItem(ke,JSON.stringify(t))}catch{}},he=t=>{const e=Math.max(xe,window.innerWidth-xt*2),s=Math.max(ve,window.innerHeight-xt*2);return{w:te(Math.round(t.w),xe,e),h:te(Math.round(t.h),ve,s)}},ma=()=>{try{const t=localStorage.getItem(ze);if(!t)return{w:_t,h:Lt};const e=JSON.parse(t);return typeof e.w!="number"||typeof e.h!="number"?{w:_t,h:Lt}:!Number.isFinite(e.w)||!Number.isFinite(e.h)?{w:_t,h:Lt}:he({w:e.w,h:e.h})}catch{return{w:_t,h:Lt}}},ga=t=>{try{localStorage.setItem(ze,JSON.stringify(t))}catch{}},we=(t=_t,e=Lt)=>({x:Math.max(xt,window.innerWidth-t-xt),y:Math.max(xt,window.innerHeight-e-xt)}),Gt=(t,e=_t,s=Lt)=>({x:te(t.x,xt,Math.max(xt,window.innerWidth-e-xt)),y:te(t.y,xt,Math.max(xt,window.innerHeight-s-xt))});function ba(){const t=Dt.usePlugin();let e,s=null,l=null;const[a,f]=at.createSignal(ma()),[b,h]=at.createSignal(Gt(pa()??we(a().w,a().h),a().w,a().h)),[z,m]=at.createSignal(!1),$=()=>t.sessions.current()?.id??"";at.onMount(()=>{const S=()=>{const E=he(a());f(E),h(B=>Gt(B,E.w,E.h))};S();const T=E=>{E.key==="Escape"&&Qt(!1)};window.addEventListener("resize",S),window.addEventListener("keydown",T),at.onCleanup(()=>{window.removeEventListener("resize",S),window.removeEventListener("keydown",T),s?.(),l?.()})});const w=S=>{if(S.button!==0)return;S.preventDefault(),S.stopPropagation();const T=b(),E=S.clientX-T.x,B=S.clientY-T.y,J=S.pointerId,H=o=>{o.pointerId===J&&(o.preventDefault(),h(Gt({x:o.clientX-E,y:o.clientY-B},e?.offsetWidth??_t,e?.offsetHeight??Lt)))},G=()=>{window.removeEventListener("pointermove",H,!0),window.removeEventListener("pointerup",D,!0),window.removeEventListener("pointercancel",D,!0),s===G&&(s=null)},D=o=>{o.pointerId===J&&(G(),ce(b()))};s?.(),s=G,window.addEventListener("pointermove",H,!0),window.addEventListener("pointerup",D,!0),window.addEventListener("pointercancel",D,!0);const v=S.target;if(v instanceof Element)try{v.setPointerCapture(J)}catch{}},A=S=>{if(S.button!==0)return;S.preventDefault(),S.stopPropagation();const T={x:S.clientX,y:S.clientY,w:a().w,h:a().h},E=S.pointerId,B=D=>{if(D.pointerId!==E)return;D.preventDefault();const v=he({w:T.w+D.clientX-T.x,h:T.h+D.clientY-T.y});f(v),h(o=>Gt(o,v.w,v.h))},J=()=>{window.removeEventListener("pointermove",B,!0),window.removeEventListener("pointerup",H,!0),window.removeEventListener("pointercancel",H,!0),l===J&&(l=null)},H=D=>{D.pointerId===E&&(J(),ga(a()),ce(b()))};l?.(),l=J,window.addEventListener("pointermove",B,!0),window.addEventListener("pointerup",H,!0),window.addEventListener("pointercancel",H,!0);const G=S.target;if(G instanceof Element)try{G.setPointerCapture(E)}catch{}},I=()=>{const S=Gt(we(a().w,a().h),a().w,a().h);h(S),ce(S)},x=S=>{const T=S.target;return T instanceof Element&&!!T.closest("button, input, textarea, select, a, label, .csg-settings, .csf-resize")};return(()=>{var S=da(),T=S.firstChild,E=T.nextSibling,B=E.firstChild,J=B.nextSibling,H=E.nextSibling,G=H.nextSibling;S.$$dblclick=v=>{x(v)||I()},S.$$pointerdown=v=>{x(v)||w(v)};var D=e;return typeof D=="function"?k.use(D,S):e=S,B.$$click=()=>m(!z()),B.$$pointerdown=v=>v.stopPropagation(),J.$$click=()=>Qt(!1),J.$$pointerdown=v=>v.stopPropagation(),H.$$pointerdown=A,k.insert(G,k.createComponent(ca,{session:$,compact:!0,settingsOpen:z})),k.effect(v=>{var o=`${b().x}px`,i=`${b().y}px`,R=`${a().w}px`,n=`${a().h}px`,r=t.t("panel.title"),c=`csf-tool${z()?" csf-tool--on":""}`,F=t.t("window.settings"),M=t.t("window.settings"),X=z(),C=t.t("window.close"),_=t.t("window.close"),K=t.t("window.resize"),L=t.t("window.resize");return o!==v.e&&k.setStyleProperty(S,"left",v.e=o),i!==v.t&&k.setStyleProperty(S,"top",v.t=i),R!==v.a&&k.setStyleProperty(S,"width",v.a=R),n!==v.o&&k.setStyleProperty(S,"height",v.o=n),r!==v.i&&k.setAttribute(S,"aria-label",v.i=r),c!==v.n&&k.className(B,v.n=c),F!==v.s&&k.setAttribute(B,"title",v.s=F),M!==v.h&&k.setAttribute(B,"aria-label",v.h=M),X!==v.r&&k.setAttribute(B,"aria-pressed",v.r=X),C!==v.d&&k.setAttribute(J,"title",v.d=C),_!==v.l&&k.setAttribute(J,"aria-label",v.l=_),K!==v.u&&k.setAttribute(H,"aria-label",v.u=K),L!==v.c&&k.setAttribute(H,"title",v.c=L),v},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0}),S})()}function ya(){return k.createComponent(at.Show,{get when(){return ue()},get children(){return k.createComponent(k.Portal,{get mount(){return document.body},get children(){return k.createComponent(ba,{})}})}})}k.delegateEvents(["pointerdown","dblclick","click"]);const Ma=Dt.Plugin.define({...Te,setup(t){const e=()=>{if(ue()){Qt(!1);return}if(!t.sessions.current()){t.toast.show({title:t.t("toast.noSession")});return}Qt(!0)};t.add(Dt.Command,()=>({id:"open",title:t.t("command.open"),description:t.t("command.open.description"),keywords:"2d stargate панель окно",group:t.t("panel.title"),section:"navigation",bind:"mod+shift+alt+d",run:e})),t.add(Dt.MenuItem,()=>({menu:"session.panel",id:"main",title:t.t("panel.title"),icon:"grid-plus",opened:ue(),run:e})),t.add(Dt.Slot,{at:"window.bottom",render:()=>k.createComponent(ya,{})})}});exports.default=Ma;
