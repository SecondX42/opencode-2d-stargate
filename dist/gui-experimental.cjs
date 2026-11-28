"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const z=require("solid-js/web"),Lt=require("@opencode/plugin/gui"),et=require("solid-js"),Wt=require("effect"),Re=require("@opencode/plugin/rpc"),Te=Lt.Plugin.define({i18n:{en:{"command.open":"Open 2D stargate","command.open.description":"Show or hide the floating 2D stargate window","panel.title":"2D stargate","toast.noSession":"Open a session to show the stargate","window.close":"Close","window.settings":"Settings","window.resize":"Resize"},ru:{"command.open":"Открыть 2D stargate","command.open.description":"Показать или скрыть плавающее окно 2D stargate","panel.title":"2D stargate","toast.noSession":"Откройте сессию, чтобы показать stargate","window.close":"Закрыть","window.settings":"Настройки","window.resize":"Изменить размер"}}}),T={panel:{minHeight:250,background:["#02060d","#000409","#000206"]},window:{minWidth:240,minHeight:160},film:{color:"#7fdcff",opacity:.36,spread:4.6,tear:.55,tearLife:1.2},beam:{color:"#ff6f24",coreColor:"#fff4dc",radius:.075,coreRadius:.032,length:6.5,chargeTime:1.4,descendTime:.14,pierceTime:.45,fadeTime:.35,impactKick:.09,falloff:.9,impactColor:"#ffb877",impactSize:.55,impactOpacity:.9,impactRadiusMin:.2,impactRadiusMax:8},launch:{color:"#7fdcff",coreColor:"#eafcff",radius:.06,coreRadius:.026,length:2.4,riseTime:.3,fadeTime:.12,falloff:1.2,radiusMin:.2,radiusMax:8},subagent:{scale:.45,max:4},motes:{size:.075,life:1.2,burst:56,speed:1.25,spread:.8,drag:1.8,rise:.55,wake:80},field:{wobble:.1,radius:1.9,speed:46,damping:4.5,memory:2.6},fog:{color:"#aac6da",opacity:.68,density:.46,life:4,gather:1.2,hold:.6,scale:1.1,layers:3,thickness:.34,thicken:1,relax:.5,damp:3,puffs:44},camera:{zoom:1,minZoom:.6,maxZoom:1.8,drift:.12,driftSpeed:.35}};function ve(t,e){const r=t,c=e;for(const s of Object.keys(c)){const f=c[s],u=r[s]??={};for(const m of Object.keys(f)){const S=f[m];u[m]=Array.isArray(S)?[...S]:S}}}function Ot(t){return{panel:{...t.panel,background:[...t.panel.background]},window:{...t.window},film:{...t.film},beam:{...t.beam},launch:{...t.launch},subagent:{...t.subagent},motes:{...t.motes},field:{...t.field},fog:{...t.fog},camera:{...t.camera}}}const N=(t,e,r,c)=>{const s=typeof t=="number"?t:Number(t);return Number.isFinite(s)?Math.min(r,Math.max(e,s)):c},Gt=(t,e,r,c)=>Math.round(N(t,e,r,c)),At=(t,e)=>typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t.trim())?t.trim().toLowerCase():e,Ae=(t,e)=>{const r=(Array.isArray(t)?t:[]).map(c=>At(c,e[0])).slice(0,8);return r.length?r:[...e]},vt=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:{};function Se(t){const e=vt(t),r=vt(e.panel),c=vt(e.window),s=vt(e.film),f=vt(e.beam),u=vt(e.launch),m=vt(e.subagent),S=vt(e.motes),b=vt(e.field),w=vt(e.fog),v=vt(e.camera),A=Ae(r.background,T.panel.background);for(;A.length<3;)A.push(A[A.length-1]);const R=N(v.minZoom,.2,4,T.camera.minZoom),y=Math.max(R,N(v.maxZoom,.3,6,T.camera.maxZoom)),Y=N(v.zoom,R,y,T.camera.zoom),D=N(f.radius,.01,1,T.beam.radius),G=Math.min(D,N(f.coreRadius,.004,1,T.beam.coreRadius)),J=N(f.impactRadiusMin,0,8,T.beam.impactRadiusMin),at=Math.max(J,N(f.impactRadiusMax,0,8,T.beam.impactRadiusMax)),$=N(u.radius,.01,1,T.launch.radius),_=Math.min($,N(u.coreRadius,.004,1,T.launch.coreRadius)),F=N(u.radiusMin,0,8,T.launch.radiusMin),I=Math.max(F,N(u.radiusMax,0,8,T.launch.radiusMax));return{panel:{minHeight:N(r.minHeight,200,900,T.panel.minHeight),background:A},window:{minWidth:N(c.minWidth,160,2e3,T.window.minWidth),minHeight:N(c.minHeight,100,1400,T.window.minHeight)},film:{color:At(s.color,T.film.color),opacity:N(s.opacity,0,1,T.film.opacity),spread:N(s.spread,.5,10,T.film.spread),tear:N(s.tear,.05,3,T.film.tear),tearLife:N(s.tearLife,.2,6,T.film.tearLife)},beam:{color:At(f.color,T.beam.color),coreColor:At(f.coreColor,T.beam.coreColor),radius:D,coreRadius:G,length:N(f.length,.5,12,T.beam.length),chargeTime:N(f.chargeTime,.1,8,T.beam.chargeTime),descendTime:N(f.descendTime,.05,5,T.beam.descendTime),pierceTime:N(f.pierceTime,.05,5,T.beam.pierceTime),fadeTime:N(f.fadeTime,.05,5,T.beam.fadeTime),impactKick:N(f.impactKick,0,.4,T.beam.impactKick),falloff:N(f.falloff,.1,6,T.beam.falloff),impactColor:At(f.impactColor,T.beam.impactColor),impactSize:N(f.impactSize,.05,3,T.beam.impactSize),impactOpacity:N(f.impactOpacity,0,1,T.beam.impactOpacity),impactRadiusMin:J,impactRadiusMax:at},launch:{color:At(u.color,T.launch.color),coreColor:At(u.coreColor,T.launch.coreColor),radius:$,coreRadius:_,length:N(u.length,.5,12,T.launch.length),riseTime:N(u.riseTime,.05,5,T.launch.riseTime),fadeTime:N(u.fadeTime,.05,5,T.launch.fadeTime),falloff:N(u.falloff,.1,6,T.launch.falloff),radiusMin:F,radiusMax:I},subagent:{scale:N(m.scale,.1,1,T.subagent.scale),max:Gt(m.max,1,12,T.subagent.max)},motes:{size:N(S.size,.005,.4,T.motes.size),life:N(S.life,.15,5,T.motes.life),burst:Gt(S.burst,0,400,T.motes.burst),speed:N(S.speed,0,8,T.motes.speed),spread:N(S.spread,0,3,T.motes.spread),drag:N(S.drag,0,12,T.motes.drag),rise:N(S.rise,-3,6,T.motes.rise),wake:N(S.wake,0,400,T.motes.wake)},field:{wobble:N(b.wobble,0,.3,T.field.wobble),radius:N(b.radius,.2,6,T.field.radius),speed:N(b.speed,1,200,T.field.speed),damping:N(b.damping,.1,30,T.field.damping),memory:N(b.memory,.1,10,T.field.memory)},fog:{color:At(w.color,T.fog.color),opacity:N(w.opacity,0,1,T.fog.opacity),density:N(w.density,0,2,T.fog.density),life:N(w.life,.3,8,T.fog.life),gather:N(w.gather,0,2,T.fog.gather),hold:N(w.hold,0,1,T.fog.hold),scale:N(w.scale,.2,8,T.fog.scale),layers:Gt(w.layers,1,4,T.fog.layers),thickness:N(w.thickness,0,1.5,T.fog.thickness),thicken:N(w.thicken,0,3,T.fog.thicken),relax:N(w.relax,.05,3,T.fog.relax),damp:N(w.damp,.5,12,T.fog.damp),puffs:Gt(w.puffs,0,80,T.fog.puffs)},camera:{zoom:Y,minZoom:R,maxZoom:y,drift:N(v.drift,0,1.5,T.camera.drift),driftSpeed:N(v.driftSpeed,0,4,T.camera.driftSpeed)}}}const Xt=Wt.Schema.toStandardSchemaV1,he=Re.Rpc.define({id:"2d-stargate",methods:{config:{input:Xt(Wt.Schema.Struct({})),output:Xt(Wt.Schema.String)},save:{input:Xt(Wt.Schema.Struct({config:Wt.Schema.String})),output:Xt(Wt.Schema.Boolean)}},events:{}}),ge=(t,e,r)=>Math.min(r,Math.max(e,t)),Ie=10,Pe=.98,se=Math.PI/4,Ut=.5,Oe=Math.sqrt(1-Ut*Ut);class Ee{driftEnabled=!0;options;shake=0;insetX=0;goalInsetX=0;scale=1;goalScale=1;constructor(e){this.options=e}update(e){const r=1-Math.exp(-e*8);this.insetX+=(this.goalInsetX-this.insetX)*r,this.scale+=(this.goalScale-this.scale)*r,this.shake*=Math.exp(-e*16),this.shake<5e-4&&(this.shake=0)}kick(e){this.shake=Math.max(this.shake,e)}focus(e,r){this.goalInsetX=e,this.goalScale=ge(r,.3,2)}viewport(e,r,c){const s=r/Math.max(.02,Ut),u=Math.min(e,s)*Pe/Ie*ge(this.options.zoom,this.options.minZoom,this.options.maxZoom)*this.scale,m=this.driftEnabled?this.options.drift:0,S=Math.sin(c*this.options.driftSpeed)*m*u,b=Math.cos(c*this.options.driftSpeed*.83+.7)*m*u*.7,w=this.shake*u,v=(Math.random()-.5)*w,A=(Math.random()-.5)*w;return{width:e,height:r,cx:e/2+this.insetX+S+v,cy:r/2+b+A,unit:u,yaw:se,cosYaw:Math.cos(se),sinYaw:Math.sin(se),squash:Ut,lift:Oe,time:c}}}const kt=(t,e,r)=>t<e?e:t>r?r:t,nt=t=>kt(t,0,1),qt=(t,e,r)=>{const c=nt((r-t)/(e-t));return c*c*(3-2*c)},Bt=(t,e,r)=>{let c=Math.imul(t|0,374761393)+Math.imul(e|0,668265263)+Math.imul(r|0,1447);return c=Math.imul(c^c>>>13,1274126177),c^=c>>>16,(c>>>0)/4294967296},be=t=>t*t*(3-2*t);function Ce(t,e,r=0){const c=Math.floor(t),s=Math.floor(e),f=be(t-c),u=be(e-s),m=Bt(c,s,r),S=Bt(c+1,s,r),b=Bt(c,s+1,r),w=Bt(c+1,s+1,r),v=m+(S-m)*f,A=b+(w-b)*f;return v+(A-v)*u}function Ft(t,e,r=4,c=0){let s=0,f=.5,u=1,m=0;for(let S=0;S<r;S+=1)s+=f*Ce(t*u,e*u,c+S*97),m+=f,u*=2.03,f*=.5;return m>0?s/m:0}function Nt(t,e,r){return{x:t.cx+(e*t.cosYaw-r*t.sinYaw)*t.unit,y:t.cy+(e*t.sinYaw+r*t.cosYaw)*t.squash*t.unit}}function Fe(t,e){return-e*t.lift*t.unit}const It=Math.PI*2,Et={r:255,g:255,b:255},Yt=t=>{const e=/^#?([0-9a-f]{6})$/i.exec(t.trim());if(!e)return Et;const r=parseInt(e[1],16);return{r:r>>16&255,g:r>>8&255,b:r&255}},ot=(t,e)=>`rgba(${t.r},${t.g},${t.b},${nt(e)})`,Dt=(t,e,r)=>({r:Math.round(t.r+(e.r-t.r)*r),g:Math.round(t.g+(e.g-t.g)*r),b:Math.round(t.b+(e.b-t.b)*r)}),re=(t,e,r,c,s,f,u)=>{t.beginPath();for(let S=0;S<30;S+=1){const b=S/30*It,v=1+(Ft(Math.cos(b)*2.3+f*4.7,Math.sin(b)*2.3+u*4.7,3,19)-.5)*.46,A=e+Math.cos(b)*c*v,R=r+Math.sin(b)*s*v;S===0?t.moveTo(A,R):t.lineTo(A,R)}t.closePath()};function Le(t){const e=t.film,r=t.field,c=t.beam,s=Math.max(1,t.subagent.max+3),f=Array.from({length:s},()=>({x:0,z:0,amount:0,memory:0,used:0})),u=Array.from({length:s},()=>({x:0,z:0,age:0,scale:1,used:0,active:!1,open:0,heal:0,radius:0}));let m=0,S=0,b=null,w=null,v=0,A=0;const R=n=>{b||(b=document.createElement("canvas"),w=b.getContext("2d"));const i=Math.max(1,Math.round(n.width)),C=Math.max(1,Math.round(n.height));return(i!==v||C!==A)&&(b.width=i,b.height=C,v=i,A=C),w},y=(n,i,C)=>{n.save(),n.translate(i.cx,i.cy),n.scale(i.unit,i.unit*Math.max(.02,i.squash)),n.rotate(i.yaw),C(n),n.restore()},Y=(n,i)=>{const C=Yt(e.color),o=nt(e.opacity),a=Math.max(.05,e.spread*i.unit);n.save(),n.translate(i.cx,i.cy),n.scale(1,Math.max(.02,i.squash));const l=n.createRadialGradient(0,0,0,0,0,a);l.addColorStop(0,ot(C,.13*o)),l.addColorStop(.42,ot(C,.085*o)),l.addColorStop(.74,ot(C,.045*o)),l.addColorStop(1,ot(C,0)),n.fillStyle=l,n.fillRect(-a,-a,a*2,a*2),n.restore()},D=(n,i)=>{const C=Math.max(.05,e.spread*i.unit);n.save(),n.globalCompositeOperation="destination-in",n.translate(i.cx,i.cy),n.scale(1,Math.max(.02,i.squash));const o=n.createRadialGradient(0,0,0,0,0,C);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.55,"rgba(255,255,255,0.96)"),o.addColorStop(.86,"rgba(255,255,255,0.42)"),o.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=o,n.fillRect(-i.width*2,-i.height*2,i.width*4,i.height*4),n.restore()},G=(n,i)=>{const C=Math.max(.05,e.spread*i.unit);if(C<4)return;n.save(),n.translate(i.cx,i.cy),n.scale(1,Math.max(.02,i.squash));const o=n.createRadialGradient(0,0,0,0,0,C);o.addColorStop(0,"rgba(2, 8, 16, 0.9)"),o.addColorStop(.72,"rgba(2, 8, 16, 0.78)"),o.addColorStop(.94,"rgba(2, 8, 16, 0.42)"),o.addColorStop(1,"rgba(2, 8, 16, 0)"),n.fillStyle=o,n.beginPath(),n.arc(0,0,C,0,It),n.fill(),n.restore()},J=(n,i)=>{const C=Yt(e.color),o=nt(e.opacity),a=Math.max(.05,e.spread*i.unit);if(a<4)return;const l=a*Math.max(.02,i.squash),O=Math.max(4,a*.12),x=i.cx,X=i.cy;n.save(),n.beginPath(),n.ellipse(x,X,a,l,0,0,Math.PI,!1),n.lineTo(x-a,X+O),n.ellipse(x,X+O,a,l,0,Math.PI,0,!0),n.closePath();const k=n.createLinearGradient(0,X,0,X+O+l);k.addColorStop(0,ot(C,.22*o)),k.addColorStop(.45,"rgba(2,12,22,0.86)"),k.addColorStop(1,"rgba(0,4,8,0.95)"),n.fillStyle=k,n.fill(),n.strokeStyle=ot(Dt(C,Et,.18),.24*o),n.lineWidth=Math.max(1,i.unit*.01),n.beginPath(),n.ellipse(x,X+O,a,l,0,0,Math.PI,!1),n.stroke(),n.restore()},at=(n,i)=>{const C=Yt(e.color),o=nt(e.opacity),a=Math.max(.05,e.spread*i.unit),l=Math.max(.02,i.squash);if(a<4)return;n.save(),n.globalCompositeOperation="lighter",n.save(),n.translate(i.cx,i.cy),n.scale(1,l);const O=n.createRadialGradient(0,0,a*.9,0,0,a*1.08);O.addColorStop(0,ot(C,0)),O.addColorStop(.45,ot(C,.16*o)),O.addColorStop(.72,ot(Dt(C,Et,.35),.28*o)),O.addColorStop(1,ot(C,0)),n.fillStyle=O,n.beginPath(),n.arc(0,0,a*1.08,0,It),n.fill(),n.restore(),n.strokeStyle=ot(Dt(C,Et,.3),.32*o),n.lineWidth=Math.max(1,i.unit*.015),n.beginPath(),n.ellipse(i.cx,i.cy,a*.975,a*.975*l,0,0,It),n.stroke(),n.strokeStyle=ot(C,.14*o),n.lineWidth=Math.max(1,i.unit*.006),n.beginPath(),n.ellipse(i.cx,i.cy,a*.92,a*.92*l,0,0,It),n.stroke();const x=9;n.strokeStyle=ot(Dt(C,Et,.5),.3*o),n.lineWidth=Math.max(1,i.unit*.018);for(let X=0;X<x;X+=1){const k=X/x*It-Math.PI/2,E=a*.94,Z=a*1.015;n.beginPath(),n.moveTo(i.cx+Math.cos(k)*E,i.cy+Math.sin(k)*E*l),n.lineTo(i.cx+Math.cos(k)*Z,i.cy+Math.sin(k)*Z*l),n.stroke()}n.restore()},$=(n,i)=>{const C=nt(e.opacity),o=Yt(c.impactColor),a=Dt(o,Et,.55),l=Math.max(.2,r.radius),O=i.time;for(const x of f)x.memory<=.002||y(n,i,X=>{X.globalCompositeOperation="destination-out";const k=X.createRadialGradient(x.x,x.z,0,x.x,x.z,l*.92),E=nt((.08+r.wobble*1.4)*x.memory);k.addColorStop(0,`rgba(0,0,0,${E})`),k.addColorStop(.55,`rgba(0,0,0,${E*.45})`),k.addColorStop(1,"rgba(0,0,0,0)"),X.fillStyle=k,X.fillRect(x.x-l,x.z-l,l*2,l*2)});for(const x of f){if(x.amount<=.002)continue;const X=Math.min(1.6,x.amount);y(n,i,k=>{k.globalCompositeOperation="lighter";const E=.68+.32*Math.sin(O*r.speed+x.x*1.7+x.z*2.3),Z=l*(.58+.1*E),L=k.createRadialGradient(x.x,x.z,0,x.x,x.z,Z);L.addColorStop(0,ot(o,.5*X*C*E)),L.addColorStop(.34,ot(o,.22*X*C*E)),L.addColorStop(1,ot(o,0)),k.fillStyle=L,k.fillRect(x.x-Z,x.z-Z,Z*2,Z*2),k.lineCap="round";for(let j=0;j<2;j+=1){const U=((O*r.speed*.018+j*.52+x.x*.11+x.z*.17)%1+1)%1,st=l*(.12+U*.88),yt=(1-U)*(1-U);k.globalAlpha=nt(yt*X*.6),k.strokeStyle=ot(a,.9),k.lineWidth=.012+.012*(1-U),k.beginPath(),k.arc(x.x,x.z,st,0,It),k.stroke()}})}for(const x of f){if(x.memory<=.002)continue;const X=nt(x.memory);y(n,i,k=>{k.globalCompositeOperation="lighter";const E=l*1.12,Z=k.createRadialGradient(x.x,x.z,0,x.x,x.z,E);Z.addColorStop(0,ot(o,.09*X*C)),Z.addColorStop(1,ot(o,0)),k.fillStyle=Z,k.fillRect(x.x-E,x.z-E,E*2,E*2),k.lineCap="round";for(let L=0;L<3;L+=1){const j=Ce(x.x*3.1+L*7.3,x.z*3.1-L*5.1,41),U=O*.26*(L%2===0?1:-1)+L*1.9+j*It,st=l*(.3+L*.16);k.globalAlpha=nt(.14*X),k.strokeStyle=ot(a,1),k.lineWidth=.009+L*.004,k.beginPath(),k.arc(x.x,x.z,st,U,U+1.35+j*.7),k.stroke()}})}},_=(n,i)=>{const C=nt(e.opacity),o=Dt(Yt(c.impactColor),Et,.62);for(const a of u){if(!a.active||a.radius<=.001)continue;const l=Nt(i,a.x,a.z),O=Math.max(.5,a.radius*i.unit),x=Math.max(.5,O*Math.max(.02,i.squash)),X=nt(a.open*a.heal);n.save(),n.globalCompositeOperation="destination-out",n.fillStyle="#000000",re(n,l.x,l.y,O,x,a.x,a.z),n.fill(),n.globalCompositeOperation="lighter",re(n,l.x,l.y,O*1.16+1,x*1.16+1,a.x,a.z),n.strokeStyle=ot(o,.16*X*C),n.lineWidth=Math.max(2,(O+x)*.16),n.stroke(),re(n,l.x,l.y,O*1.04+.5,x*1.04+.5,a.x,a.z),n.strokeStyle=ot(o,.62*X*C),n.lineWidth=Math.max(1,(O+x)*.045),n.stroke(),n.restore()}};return{stress:(n,i,C)=>{if(n<=5e-4)return;let o=f[0],a=1/0;for(const l of f){const O=Math.hypot(l.x-i,l.z-C);O<a&&(a=O,o=l)}a>.6&&(o=f.reduce((l,O)=>O.used<l.used?O:l,f[0]),o.amount=0,o.memory=0),o.x=i,o.z=C,o.used=++m,o.amount=Math.max(o.amount,n),n>=.6&&(o.memory=1)},tear:(n,i,C=1)=>{let o,a=1/0;for(const l of u){if(!l.active)continue;const O=Math.hypot(l.x-n,l.z-i);O<a&&(a=O,o=l)}(!o||a>.6)&&(o=u.find(l=>!l.active)),o||(o=u.reduce((l,O)=>O.used<l.used?O:l,u[0])),o.x=n,o.z=i,o.age=0,o.scale=C,o.used=++S,o.active=!0,o.open=0,o.heal=1,o.radius=0},apply(){},update(n){if(!(n<=0)){for(const i of f)i.amount<=5e-4?i.amount=0:i.amount*=Math.exp(-n*r.damping),i.memory*=Math.exp(-n/Math.max(.1,r.memory)),i.memory<.002&&(i.memory=0);for(const i of u)i.active&&(i.age+=n,i.open=Math.min(1,i.age/.1),i.heal=1-qt(.35,e.tearLife,i.age),i.radius=e.tear*i.scale*i.open*i.heal,i.age>=e.tearLife&&(i.active=!1,i.open=0,i.heal=0,i.radius=0))}},draw(n,i){if(i.width<1||i.height<1)return;const C=R(i);C&&(C.clearRect(0,0,C.canvas.width,C.canvas.height),Y(C,i),D(C,i),at(C,i),$(C,i),_(C,i),J(n,i),G(n,i),n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=1,n.drawImage(b,0,0,i.width,i.height),n.restore())},dispose(){b&&(b.width=0,b.height=0),b=null,w=null,v=0,A=0,f.length=0,u.length=0}}}const De=6,St=10,ye=.12,H=128,Mt=St/H,Zt=.5,_e=1.6,Kt=.34,We=.14,Ne=.55,Vt=Math.PI*2,ue={r:255,g:255,b:255},ie=t=>{const e=/^#?([0-9a-f]{6})$/i.exec(t.trim());if(!e)return ue;const r=parseInt(e[1],16);return{r:r>>16&255,g:r>>8&255,b:r&255}},Me=(t,e,r)=>({r:Math.round(t.r+(e.r-t.r)*r),g:Math.round(t.g+(e.g-t.g)*r),b:Math.round(t.b+(e.b-t.b)*r)}),Ye=t=>`rgb(${t.r},${t.g},${t.b})`,qe=(t,e,r,c,s,f,u)=>{t.beginPath();for(let S=0;S<30;S+=1){const b=S/30*Vt,v=1+(Ft(Math.cos(b)*2.3+f*4.7,Math.sin(b)*2.3+u*4.7,3,19)-.5)*.46,A=e+Math.cos(b)*c*v,R=r+Math.sin(b)*s*v;S===0?t.moveTo(A,R):t.lineTo(A,R)}t.closePath()},le=()=>{let t=new Float32Array(H*H);for(let s=0;s<t.length;s+=1)t[s]=Math.random()*2-1;let e=new Float32Array(H*H);for(let s=0;s<3;s+=1){for(let u=0;u<H;u+=1)for(let m=0;m<H;m+=1){let S=0,b=0;for(let w=-2;w<=2;w+=1){const v=Math.min(H-1,Math.max(0,u+w));for(let A=-2;A<=2;A+=1){const R=Math.min(H-1,Math.max(0,m+A));S+=t[v*H+R],b+=1}}e[u*H+m]=S/b}const f=t;t=e,e=f}let r=0;for(const s of t)r=Math.max(r,Math.abs(s));const c=r>0?1/r:0;for(let s=0;s<t.length;s+=1)t[s]*=c;return t};function He(t,e,r){const c=Array.from({length:De},()=>({x:0,z:0,suction:0,radius:0,strength:0,burst:0,blast:0,open:0,grip:0,heal:0,touched:!1,used:0,active:!1})),s=new Float32Array(H*H).fill(Zt),f=new Float32Array(H*H),u=new Float32Array(H*H),m=new Float32Array(H*H),S=le(),b=le(),w=le(),v=(g,h)=>{let p=c[0],d=1/0;for(const P of c){const q=Math.hypot(P.x-g,P.z-h);q<d&&(d=q,p=P)}if(d<.45)return p;const W=c.find(P=>!P.active);return W||c.reduce((P,q)=>q.used<P.used?q:P,c[0])},A=(g,h)=>{let p=null,d=1/0;for(const W of c){const P=Math.hypot(W.x-g,W.z-h);P<d&&(d=P,p=W)}return d<.6?p:null},R=(g,h,p)=>{const d=kt(h,0,H-1),W=kt(p,0,H-1),P=Math.floor(d),q=Math.floor(W),B=P<H-1?P+1:P,K=q<H-1?q+1:q,V=d-P,Q=W-q,ut=g[q*H+P],M=g[q*H+B],tt=g[K*H+P],it=g[K*H+B];return(ut+(M-ut)*V)*(1-Q)+(tt+(it-tt)*V)*Q},y=g=>(g+St/2)/Mt-.5,Y=g=>(g+St/2)/Mt-.5,D=(g,h)=>{let p=1;for(const d of c){if(d.strength<=.001||d.radius<=.001)continue;const W=g-d.x,P=h-d.z,q=Math.hypot(W,P),B=Math.atan2(P,W),K=R(w,y(g),Y(h)),V=e.tear*d.radius*d.strength*d.open*(1+.12*Math.sin(B*5+E*.8)+.45*K),Q=nt((q-V*.9)/Math.max(1e-4,V*.25)),ut=Q*Q*(3-2*Q),M=nt(V/.18),tt=M*M*(3-2*M);p*=1-(1-ut)*tt}return p},G=(g,h)=>{const p=y(g.x+Z),d=Y(g.z+L),W=2.1/Mt,P=.4+kt(t.thicken,0,3)*.6,q=g.suction*t.gather*5*h*P,B=g.suction*t.gather*2.4*h*P,K=Math.max(0,Math.ceil(p-W)),V=Math.min(H-1,Math.floor(p+W)),Q=Math.max(0,Math.ceil(d-W)),ut=Math.min(H-1,Math.floor(d+W));for(let M=Q;M<=ut;M+=1){const tt=M-d;for(let it=K;it<=V;it+=1){const ft=it-p,pt=Math.hypot(ft,tt);if(pt>W||pt<1e-4)continue;const lt=M*H+it,xt=S[lt],gt=b[lt],Rt=pt*Mt,ne=Math.max(.16,.6*(1+.55*xt)),ct=Math.min(1,Rt/ne),Tt=ct*ct*(3-2*ct),mt=(1-pt/W)**2*Tt,zt=.65+.7*(.5+.5*xt),dt=.75+.6*(.5+.5*gt),Pt=ft/pt,Ct=tt/pt;u[lt]+=(-Ct*q*dt-Pt*B*zt)*mt,m[lt]+=(Pt*q*dt-Ct*B*zt)*mt}}},J=(g,h)=>{const p=1-g.blast/Kt,d=g.burst*Math.pow(1-p,.7);if(d<=.002)return;const W=y(g.x),P=Y(g.z),q=Math.pow(kt(g.strength,.16,1),.7),B=Math.max(.32,e.tear*.95)*q,K=B+Math.max(.2,e.tear*.9)*q,V=Math.max(.2,e.tear*.7)*q,Q=(K+V)/Mt,ut=K-V,M=K+V,tt=26*d*h,it=Math.min(1,h/Kt*2.4),ft=Math.max(0,Math.ceil(W-Q)),pt=Math.min(H-1,Math.floor(W+Q)),lt=Math.max(0,Math.ceil(P-Q)),xt=Math.min(H-1,Math.floor(P+Q));let gt=0;for(let ct=lt;ct<=xt;ct+=1){const Tt=ct-P;for(let mt=ft;mt<=pt;mt+=1){const zt=mt-W,dt=Math.hypot(zt,Tt);if(dt>Q)continue;const Pt=(1-dt/Q)**2,Ct=ct*H+mt;if(dt>1e-4&&(u[Ct]+=zt/dt*tt*Pt,m[Ct]+=Tt/dt*tt*Pt),dt*Mt<=B){const pe=s[Ct]*it;s[Ct]-=pe,gt+=pe}}}if(gt<=0)return;let Rt=0;for(let ct=lt;ct<=xt;ct+=1){const Tt=ct-P;for(let mt=ft;mt<=pt;mt+=1){const zt=mt-W,dt=Math.hypot(zt,Tt)*Mt;dt<ut||dt>M||(Rt+=1-Math.abs(dt-K)/V)}}if(Rt<=0)return;const ne=gt/Rt*2;for(let ct=lt;ct<=xt;ct+=1){const Tt=ct-P;for(let mt=ft;mt<=pt;mt+=1){const zt=mt-W,dt=Math.hypot(zt,Tt)*Mt;if(dt<ut||dt>M)continue;const Pt=1-Math.abs(dt-K)/V,Ct=ct*H+mt;s[Ct]=Math.min(_e,s[Ct]+ne*Pt)}}},at=g=>{const h=Math.min(g,.05),p=Math.exp(-h*t.damp),d=Math.exp(-h*t.relax),W=h/Mt;for(let P=0;P<H;P+=1)for(let q=0;q<H;q+=1){const B=P*H+q,K=q-u[B]*W,V=P-m[B]*W,Q=R(s,K,V);f[B]=Zt+(Q-Zt)*d,u[B]*=p,m[B]*=p}s.set(f)},$=new Float32Array(H*H),_=new Float32Array(H*H);let F=Number.NaN;for(let g=0;g<H;g+=1)for(let h=0;h<H;h+=1){const p=(h+.5)*Mt-St/2,d=(g+.5)*Mt-St/2;_[g*H+h]=qt(4.4,2.4,Math.hypot(p,d))}const I=()=>{const g=kt(t.scale,.2,8);F=t.scale;for(let h=0;h<H;h+=1)for(let p=0;p<H;p+=1){const d=(p+.5)*Mt-St/2,W=(h+.5)*Mt-St/2,P=d*g,q=W*g,B=Ft(P*.42+4.7,q*.42-2.3,3,5),K=Ft(P+B*1.15+7.1,q+B*.9-3.8,4,17),V=Ft(P*1.9-B*.7-5.2,q*1.9+1.9,3,31),Q=Ft(P*4.1+2.6,q*4.1-6.4,2,43),ut=Ft(P*.3-3.2,q*.3+8.5,3,59),M=K*.62+V*.26+Q*.12,tt=qt(.24,.7,M)*qt(.12,.62,ut+.24);$[h*H+p]=.28+.72*tt}};I();const n=document.createElement("canvas");n.width=H,n.height=H;const i=n.getContext("2d"),C=i?.createImageData(H,H)??new ImageData(H,H);let o=!0,a=null,l=null,O=0,x=0;const X=g=>{a||(a=document.createElement("canvas"),l=a.getContext("2d"));const h=Math.max(1,Math.round(g.width)),p=Math.max(1,Math.round(g.height));return(h!==O||p!==x)&&(a.width=h,a.height=p,O=h,x=p),l},k=()=>{const g=ie(t.color),h=Math.max(0,t.density)*nt(t.opacity)*Ne,p=C.data;for(let d=0;d<H*H;d+=1){const W=nt(h*s[d]*$[d]*_[d]),P=d*4;p[P]=g.r,p[P+1]=g.g,p[P+2]=g.b,p[P+3]=Math.round(W*255)}o=!0};let E=0,Z=0,L=0,j=0;const U=[],st=()=>{const g=kt(Math.round(t.puffs),0,80);U.length=0;for(let h=0;h<g;h+=1){const p=Math.random()*Vt,d=Math.sqrt(Math.random())*3;U.push({x:Math.cos(p)*d,z:Math.sin(p)*d,baseY:.04+Math.random()*.3,size:1.2+Math.random()*1.7,opacity:.08+Math.random()*.13,phase:Math.random()*Vt,angle:Math.random()*Vt,alpha:0})}};st();let yt=Me(ie(t.color),ue,.42);const rt=g=>{const h=Math.min(g,.05);for(const p of U){const d=y(p.x),W=Y(p.z),P=R(s,d,W),q=R(u,d,W),B=R(m,d,W);p.x+=(q*.55+Math.cos(p.angle)*.05)*h,p.z+=(B*.55+Math.sin(p.angle)*.05)*h;const K=Math.hypot(p.x,p.z);K>3.15&&(p.x=p.x/K*3.15,p.z=p.z/K*3.15);const V=kt(P/Zt,.3,2.1),Q=1-nt((K-2.2)/.95),ut=.82+.18*Math.sin(E*.23+p.phase),M=Math.max(.2,e.spread),tt=1-qt(M*.82,M*1.02,K);p.alpha=kt(p.opacity*V*Q*ut*tt*D(p.x,p.z),0,.7)*nt(t.opacity)}};rt(0),k();const ht=(g,h)=>{for(const p of c){if(p.strength<=.001||p.radius<=.001||p.open<=.001)continue;const d=e.tear*p.radius*p.strength*p.open;if(d<=.001)continue;const W=Nt(h,p.x,p.z),P=Math.max(.5,d*h.unit),q=Math.max(.5,P*Math.max(.02,h.squash));g.save(),g.globalCompositeOperation="destination-out",g.fillStyle="#000000",qe(g,W.x,W.y,P,q,p.x,p.z),g.fill(),g.restore()}},$t=(g,h)=>{if(U.length===0)return;const p=r.tint(r.cloud,Ye(yt));g.save(),g.globalCompositeOperation="source-over";for(const d of U){if(d.alpha<=.004)continue;const W=Nt(h,d.x,d.z),P=d.size*h.unit,q=P*.58;if(P<1)continue;const B=Fe(h,d.baseY+Math.sin(E*.18+d.phase)*.07),K=W.x-P/2,V=W.y+B-q/2;K>h.width||K+P<0||V>h.height||V+q<0||(g.globalAlpha=d.alpha,g.drawImage(p,K,V,P,q))}g.restore()};return{apply(){yt=Me(ie(t.color),ue,.42),t.scale!==F&&I(),Math.round(t.puffs)!==U.length&&(st(),rt(0)),k()},gather(g,h,p){if(p<=.001)return;const d=v(g,h);d.x=g,d.z=h,d.used=++j,d.active=!0,d.suction=Math.max(d.suction,Math.min(1,p)),d.touched=!0},strike(g,h,p){if(p<=.001)return;const d=v(g,h),W=Math.min(1,p),P=d.strength<=.001&&d.blast<=0;d.x=g,d.z=h,d.used=++j,d.active=!0,d.suction=0,d.strength=P?W:Math.max(d.strength,W),d.burst=P?W:Math.max(d.burst,W),d.blast=Kt,d.open=0,d.radius=1,d.grip=ye},hold(g,h){const p=A(g,h);!p||p.strength<=.001||(p.x=g,p.z=h,p.used=++j,p.grip=ye,p.touched=!0)},release(g,h,p=1){const d=A(g,h);if(!d)return;const W=Math.min(1,Math.max(0,p));d.grip=0,d.heal=0,d.radius=1,d.strength=Math.max(d.strength,W),d.burst=Math.max(d.burst,W),d.blast=Kt,d.used=++j,d.active=!0},update(g){E+=g,Z=Math.sin(E*.53)*.11+Math.sin(E*.19+1.3)*.06,L=Math.cos(E*.47+.7)*.11+Math.cos(E*.23+2.1)*.06;for(const h of c){if(h.suction>0&&(h.touched?h.touched=!1:(h.suction*=Math.exp(-g*3.5),h.suction<.002&&(h.suction=0)),h.suction>0&&G(h,Math.min(g,1/20))),h.blast>0){const p=Math.min(g,.05);J(h,p),h.blast=Math.max(0,h.blast-p)}h.strength>0&&(h.grip=Math.max(0,h.grip-g),h.open=Math.min(1,h.open+g/We),h.grip>0?(h.heal=0,h.radius+=(t.hold-h.radius)*(1-Math.exp(-g*12))):(h.heal=Math.min(1,h.heal+g/t.life),h.radius=Math.pow(1-h.heal,1.25),h.heal>=1&&(h.radius=0,h.strength=0,h.active=!1)))}at(g),k(),rt(g)},draw(g,h){if(h.width<1||h.height<1||nt(t.opacity)<=.001)return;const d=X(h);if(!d||!i)return;d.clearRect(0,0,d.canvas.width,d.canvas.height),o&&(i.putImageData(C,0,0),o=!1);const W=kt(Math.round(t.layers),1,4);d.save(),d.globalCompositeOperation="source-over",d.translate(h.cx,h.cy),d.scale(h.unit,h.unit*Math.max(.02,h.squash)),d.rotate(h.yaw);for(let B=0;B<W;B+=1){const K=W===1?0:B/(W-1),V=(K-.5)*t.thickness*.9,Q=Math.sin(E*.07+B*1.7)*.04;d.globalAlpha=nt(.55-K*.25),d.drawImage(n,-St/2,-St/2+V+Q,St,St)}d.restore(),ht(d,h);const P=Math.max(1,e.spread*h.unit);d.save(),d.globalCompositeOperation="destination-in",d.translate(h.cx,h.cy),d.scale(1,Math.max(.02,h.squash));const q=d.createRadialGradient(0,0,0,0,0,P);q.addColorStop(0,"rgba(255,255,255,1)"),q.addColorStop(.88,"rgba(255,255,255,1)"),q.addColorStop(1,"rgba(255,255,255,0)"),d.fillStyle=q,d.fillRect(-d.canvas.width,-d.canvas.height,d.canvas.width*2,d.canvas.height*2),d.restore(),g.save(),g.globalCompositeOperation="source-over",g.globalAlpha=1,g.drawImage(a,0,0,h.width,h.height),g.restore(),$t(g,h)},dispose(){a&&(a.width=0,a.height=0),a=null,l=null,O=0,x=0,n.width=0,n.height=0,U.length=0,c.length=0,s.fill(0),f.fill(0),u.fill(0),m.fill(0)}}}function xe(t,e,r,c){const s=Math.max(1,Math.floor(c)),f=new Float32Array(s*3),u=new Float32Array(s*3),m=new Float32Array(s),S=new Float32Array(s);for(let y=0;y<s;y+=1)m[y]=1,S[y]=1;let b=e,w=0;return{emit:(y,Y,D,G,J,at)=>{for(let $=0;$<G;$+=1){const _=w;w=(w+1)%s;const F=_*3;f[F]=y+(Math.random()-.5)*r.size,f[F+1]=Y+(Math.random()-.5)*r.size,f[F+2]=D+(Math.random()-.5)*r.size;const I=Math.random()*Math.PI*2,n=(.25+Math.random()*.75)*at;u[F]=Math.cos(I)*n*J,u[F+1]=(.2+Math.random()*.8)*J,u[F+2]=Math.sin(I)*n*J,m[_]=0,S[_]=r.life*(.55+Math.random()*.9)}},apply(y){b=y},update:y=>{if(y<=0)return;const Y=Math.exp(-r.drag*y);for(let D=0;D<s;D+=1){if(m[D]>=S[D])continue;const G=D*3;if(m[D]+=y,m[D]>=S[D]){m[D]=S[D];continue}u[G]*=Y,u[G+1]=u[G+1]*Y+r.rise*y,u[G+2]*=Y,f[G]+=u[G]*y,f[G+1]+=u[G+1]*y,f[G+2]+=u[G+2]*y}},draw:(y,Y)=>{const D=t.tint(t.mote,b),G=Math.max(1,r.size*Y.unit*1.5),J=G/2,at=Y.lift*Y.unit;let $=!1;for(let _=0;_<s;_+=1){if(m[_]>=S[_])continue;const F=_*3,I=m[_]/S[_],n=(1-I)*(1-I);if(n<=.004)continue;const i=Nt(Y,f[F],f[F+2]),C=i.x,o=i.y-f[F+1]*at;C<-J||C>Y.width+J||o<-J||o>Y.height+J||($||(y.save(),y.globalCompositeOperation="lighter",$=!0),y.globalAlpha=n,y.drawImage(D,C-J,o-J,G,G))}$&&y.restore()},dispose(){f.fill(0),u.fill(0),m.fill(1),S.fill(1),w=0}}}const Ge=.3;function Xe(t,e,r,c,s,f,u,m,S,b,w){let v=0,A=0,R="idle",y=0,Y=0,D=0,G=0,J=0,at=0,$=!1,_=0,F=1,I=0,n=!1,i=0,C=s.impactSize*.5,o=0,a=0;const l=(k,E,Z,L)=>{_+=k*Z;const j=Math.floor(_);if(!(j<=0)){_-=j;for(let U=0;U<j;U+=1){const st=.5+Math.random()*.5;e.emit(o,E+s.length*st,a,1,L,1.2)}}},O=(k,E)=>{G=k,I=E},x=()=>{R="idle",n=!1,I=0,i=0,F=1},X=()=>{R="pierce",y=0,at=0,J=G,Y=1,D=1,F=1,C=s.impactSize*2.6,i=s.impactOpacity,u?.(),m?.(1,o,a),S?.release(o,a),b?.(o,a),e.emit(o,.05,a,Math.max(8,Math.round(r.burst*f)),r.speed,r.spread)};return{apply(){},start(){v=-c.half*3.4,A=c.half*1.25,R="charge",y=0,Y=0,D=0,$=!1,_=0,F=1,I=0,n=!1,i=0,C=s.impactSize*.5;const k=Math.max(.05,w?.()??s.impactRadiusMax),E=Math.min(s.impactRadiusMin,k),Z=Math.max(E,Math.min(s.impactRadiusMax,k)),L=Math.random()*Math.PI*2,j=E+Math.sqrt(Math.random())*(Z-E);o=Math.cos(L)*j,a=Math.sin(L)*j},pierce(){R==="idle"||R==="pierce"||R==="fade"||(R==="press"?X():$=!0)},update(k){if(R==="idle")return;if(y+=k,R==="charge"){const L=Math.min(1,y/s.chargeTime);S?.gather(o,a,Math.pow(L,.55)),L>=1&&(R="descend",y=0,n=!0,O(A,1));return}let E=0,Z=1;if(R==="pierce"||R==="fade"){at+=k;const L=Math.min(1,at/(s.pierceTime+s.fadeTime));E=J+(v-J)*(1-Math.pow(1-L,2.2))}if(R==="descend"){const L=Math.min(1,y/s.descendTime);E=A+(.02-A)*L*L,i=0,l(k,E,r.wake*f,r.speed*.16),L>=1&&(R="press",y=0,Y=1,m?.(.9,o,a),S?.strike(o,a,.9))}else if(R==="press"){E=.02,F=.9+.1*Math.sin(y*47),m?.(.9,o,a),S?.hold(o,a),Y=Math.max(0,Y-k*4),i=s.impactOpacity*(.65+.35*Math.sin(y*18)),C=s.impactSize*(1+.08*Math.sin(y*12)),_+=k*r.wake*.3*f;const L=Math.floor(_);if(L>0&&(_-=L,e.emit(o,.05,a,L,r.speed*.3,1)),$&&y>Ge){X();return}}else if(R==="pierce"){const L=Math.min(1,y/s.pierceTime);Y=Math.max(0,1-L*1.4),D=Math.max(0,D-k*6),F=1,Z=1-L*.2,l(k,E,r.wake*2.2*f,r.speed*.22),C=s.impactSize*(1+2.2*D),i=Math.min(1,s.impactOpacity*(1-L)*(.45+1.2*D)),L>=1&&(R="fade",y=0)}else{const L=Math.min(1,y/s.fadeTime);if(Z=.8*Math.pow(1-L,1.5),i=0,L>=1){x();return}}O(E,Z),R!=="press"&&R!=="pierce"&&(i=0)},draw(k,E){if(R==="idle"||R==="charge"||!n||I<=.002)return;const Z=Nt(E,o,a),L=E.lift*E.unit,j=Math.min(Math.max(s.length,c.half*3)*L,E.height*4);if(j<1)return;const U=Z.y-G*L,st=U-j,yt=Math.max(1,s.radius*E.unit*4.8),rt=Math.max(1,Math.min(s.coreRadius,s.radius)*E.unit*4.8),ht=t.tint(t.fire.shell,s.color),$t=t.tint(t.fire.core,s.coreColor),g=t.tint(t.glow,s.coreColor),h=i>.002?t.tint(t.glow,s.impactColor):null;k.save(),k.globalCompositeOperation="lighter",k.globalAlpha=.5*I*F,k.drawImage(ht,Z.x-yt/2,st,yt,j),k.globalAlpha=.95*I*F,k.drawImage($t,Z.x-rt/2,st,rt,j);const p=Math.max(1,s.radius*14*E.unit*(1+Y*.5));if(k.globalAlpha=.95*I,k.drawImage(g,Z.x-p/2,U-p/2,p,p),h){const d=Math.max(1,C*E.unit*2);k.globalAlpha=Math.min(1,i),k.drawImage(h,Z.x-d,Z.y-d,d*2,d*2)}k.restore()},dispose(){x(),$=!1,o=0,a=0}}}function Be(t,e,r,c,s,f,u,m,S){let b=0,w=0,v="idle",A=0,R=0,y=0,Y=b,D=0,G=!1,J=0,at=!1;const $=(F,I)=>{Y=F,D=I},_=(F,I)=>{J+=F*r.wake*.55*f;const n=Math.floor(J);if(!(n<=0)){J-=n;for(let i=0;i<n;i+=1){const C=.65+Math.random()*.35;e.emit(R,I-s.length*C,y,1,r.speed*.12,1.4)}}};return{apply(){},start(){b=-c.half*1.15,w=c.half*1.15,v="rise",A=0,J=0,at=!1,G=!0;const F=Math.max(.05,S?.()??s.radiusMax),I=Math.min(s.radiusMin,F),n=Math.max(I,Math.min(s.radiusMax,F)),i=Math.random()*Math.PI*2,C=I+Math.sqrt(Math.random())*(n-I);R=Math.cos(i)*C,y=Math.sin(i)*C,$(b,1)},update(F){if(v==="idle")return;if(A+=F,v==="rise"){const i=Math.min(1,A/s.riseTime),C=b+(w-b)*i;$(C,1),_(F,C),!at&&C>=0&&(at=!0,u?.(.18,R,y),m?.strike(R,y,.18)),i>=1&&(v="fade",A=0);return}const I=Math.min(1,A/s.fadeTime),n=w+I*1.6;$(n,1-I),_(F,n),I>=1&&(v="idle",G=!1,D=0)},draw(F,I){if(!G||D<=.002)return;const n=Nt(I,R,y),i=n.y-Y*I.lift*I.unit,C=Math.max(1,s.length*I.lift*I.unit),o=Math.max(1,s.radius*I.unit*4.4),a=Math.max(1,Math.min(s.coreRadius,s.radius)*I.unit*4.4),l=t.tint(t.launch.shell,s.color),O=t.tint(t.launch.core,s.coreColor),x=t.tint(t.glow,s.coreColor);F.save(),F.globalCompositeOperation="lighter",F.globalAlpha=.55*D,F.drawImage(l,n.x-o/2,i,o,C),F.globalAlpha=.95*D,F.drawImage(O,n.x-a/2,i,a,C);const X=Math.max(1,s.radius*14*I.unit);F.globalAlpha=.95*D,F.drawImage(x,n.x-X/2,i-X/2,X,X),F.restore()},dispose(){v="idle",G=!1,D=0,R=0,y=0,Y=b}}}const Ze=(t,e)=>({...t,radius:t.radius*e,coreRadius:t.coreRadius*e,length:t.length*e}),Ke=(t,e)=>({...t,radius:t.radius*e,coreRadius:t.coreRadius*e,length:t.length*e,impactSize:t.impactSize*e});function ce(t,e,r,c,s=1,f,u,m,S){const b=s===1?c.launch:Ze(c.launch,s),w=s===1?c.beam:Ke(c.beam,s),v=()=>{const D=Math.max(c.field.radius,c.beam.impactSize,c.film.tear)+.1;return Math.max(.05,c.film.spread-D)},A=Be(t,e.launch,c.motes,r,b,s,u,m,v),R=Xe(t,e.fire,c.motes,r,w,s,f,u,m,S,v);let y=0,Y=!1;return{launch(){A.start(),y=b.riseTime,Y=!1},launchOnly(){Y=!1,y=0,A.start()},strikeOnly(){Y=!1,y=0,R.start()},pierce(){Y=!0,R.pierce()},apply(){s!==1&&(Object.assign(b,c.launch),b.radius*=s,b.coreRadius*=s,b.length*=s,Object.assign(w,c.beam),w.radius*=s,w.coreRadius*=s,w.length*=s,w.impactSize*=s)},update(D){A.update(D),y>0&&(y-=D,y<=0&&(y=0,R.start(),Y&&R.pierce())),R.update(D)},draw(D,G){A.draw(D,G),R.draw(D,G)},dispose(){A.dispose(),R.dispose()}}}function oe(t,e,r){const c=document.createElement("canvas");c.width=t,c.height=e;const s=c.getContext("2d");return s&&r(s),c}function jt(t){const e=t.width??64,r=t.height??256,c=t.softness??1.8,s=t.falloff??1,f=t.tail??.22,u=t.taper??0,m=t.headAt==="top";return oe(e,r,S=>{const b=S.createImageData(e,r);for(let w=0;w<r;w+=1){const v=1-w/(r-1),A=m?v:1-v,R=f+(1-f)*Math.pow(A,s),y=1-u+u*Math.pow(A,1.1);for(let Y=0;Y<e;Y+=1){const D=Math.pow(Math.max(0,1-Math.abs(Y/(e-1)*2-1)/y),c),G=(w*e+Y)*4;b.data[G]=255,b.data[G+1]=255,b.data[G+2]=255,b.data[G+3]=Math.round(nt(D*R)*255)}}S.putImageData(b,0,0)})}function je(t=128){return oe(t,t,e=>{const r=t/2,c=e.createRadialGradient(r,r,0,r,r,r);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.22,"rgba(214,246,255,0.8)"),c.addColorStop(.55,"rgba(140,220,255,0.22)"),c.addColorStop(1,"rgba(120,200,255,0)"),e.fillStyle=c,e.fillRect(0,0,t,t)})}function Je(t=64){return oe(t,t,e=>{const r=t/2,c=e.createRadialGradient(r,r,0,r,r,r);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.35,"rgba(255,255,255,0.7)"),c.addColorStop(.72,"rgba(255,255,255,0.16)"),c.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=c,e.fillRect(0,0,t,t)})}function Ve(t=256){const e=t/2;let r=5370791;const c=()=>(r=(r*1664525+1013904223)%4294967296,r/4294967296);return oe(t,t,s=>{s.clearRect(0,0,t,t);for(let u=0;u<9;u+=1){const m=c()*Math.PI*2,S=c()*t*.18,b=e+Math.cos(m)*S,w=e+Math.sin(m)*S,v=t*(.18+c()*.2),A=s.createRadialGradient(b,w,0,b,w,v);A.addColorStop(0,"rgba(255,255,255,0.34)"),A.addColorStop(.55,"rgba(255,255,255,0.14)"),A.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=A,s.fillRect(0,0,t,t)}s.globalCompositeOperation="destination-in";const f=s.createRadialGradient(e,e,0,e,e,e);f.addColorStop(0,"rgba(255,255,255,1)"),f.addColorStop(.55,"rgba(255,255,255,0.9)"),f.addColorStop(.82,"rgba(255,255,255,0.35)"),f.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=f,s.fillRect(0,0,t,t),s.globalCompositeOperation="source-over"})}function Ue(t){const e=je(128),r=Je(),c=Ve(),s={shell:jt({headAt:"top",softness:1.8,falloff:t.launch.falloff,tail:.05,taper:.6}),core:jt({headAt:"top",softness:3.2,falloff:t.launch.falloff*.6,tail:.12,taper:.75})},f={shell:jt({headAt:"bottom",softness:1.9,falloff:t.beam.falloff,tail:.03,taper:.15}),core:jt({headAt:"bottom",softness:3.6,falloff:t.beam.falloff*.6,tail:.04,taper:.2})},u=new WeakMap,m=new Map;let S=0;const b=(v,A)=>{let R=u.get(v);R===void 0&&(R=S,S+=1,u.set(v,R));const y=`${R}:${A}`,Y=m.get(y);if(Y)return Y;if(m.size>64){const J=m.keys().next().value;J!==void 0&&m.delete(J)}const D=document.createElement("canvas");D.width=v.width,D.height=v.height;const G=D.getContext("2d");return G&&(G.drawImage(v,0,0),G.globalCompositeOperation="source-in",G.fillStyle=A,G.fillRect(0,0,D.width,D.height)),m.set(y,D),D},w=()=>{m.clear()};return{glow:e,mote:r,cloud:c,launch:s,fire:f,tint:b,clearTints:w,dispose(){w();for(const v of[e,r,c,s.shell,s.core,f.shell,f.core])v.width=0,v.height=0}}}const Qe=t=>Array.from({length:t},()=>({x:Math.random(),y:Math.random(),size:.4+Math.random()*1.5,brightness:.18+Math.random()*.7,phase:Math.random()*Math.PI*2}));function ta(t,e){const r=Ue(t),c={half:9},s=Le(t),f=He(t.fog,t.film,r),u=o=>({gather:(a,l,O)=>f.gather(a,l,O*o),strike:(a,l,O)=>f.strike(a,l,O*o),hold:(a,l)=>f.hold(a,l),release:(a,l)=>f.release(a,l,o)}),m={launch:xe(r,t.launch.color,t.motes,320),fire:xe(r,t.beam.impactColor,t.motes,640)},S=ce(r,m,c,t,1,()=>e?.(t.beam.impactKick),(o,a,l)=>{a!==void 0&&l!==void 0&&s.stress(o,a,l)},u(1),(o,a)=>s.tear(o,a)),b=()=>ce(r,m,c,t,1,()=>e?.(t.beam.impactKick),(o,a,l)=>{a!==void 0&&l!==void 0&&s.stress(o,a,l)},u(1),(o,a)=>s.tear(o,a)),w=16,v=new Map;let A=0;const R=()=>{if(v.size>=w){const l=v.keys().next().value;l!==void 0&&(v.get(l)?.dispose(),v.delete(l))}A+=1;const o=`test-main:${A}`,a=b();return v.set(o,a),a},y=new Map,Y=t.subagent.max,D=(o=t.subagent.scale)=>ce(r,m,c,t,o,()=>e?.(t.beam.impactKick*o),(a,l,O)=>{l!==void 0&&O!==void 0&&s.stress(a,l,O)},u(o),(a,l)=>s.tear(a,l,o)),G=o=>{const a=y.get(o);a&&(a.dispose(),y.delete(o))},J=o=>{const a=y.get(o);if(a)return a;if(y.size>=Y){const O=y.keys().next().value;O!==void 0&&G(O)}const l=D();return y.set(o,l),l},at=16,$=new Map,_=[];let F=0;const I=()=>{if($.size>=at){const l=$.keys().next().value;l!==void 0&&($.get(l)?.dispose(),$.delete(l))}F+=1;const o=`test:${F}`,a=D();return $.set(o,a),a},n=Qe(150),i=(o,a)=>{const l=Math.max(a.width,a.height)*.75,O=o.createRadialGradient(a.cx,a.cy-a.height*.08,0,a.cx,a.cy-a.height*.08,l);O.addColorStop(0,"rgba(70, 150, 220, 0.10)"),O.addColorStop(.45,"rgba(40, 90, 150, 0.05)"),O.addColorStop(1,"rgba(0, 0, 0, 0)"),o.save(),o.globalCompositeOperation="lighter",o.fillStyle=O,o.fillRect(0,0,a.width,a.height);for(const x of n){const X=.75+.25*Math.sin(a.time*.8+x.phase),k=x.brightness*X,E=a.cx+(x.x-.5)*a.width*1.15,Z=a.cy+(x.y-.5)*a.height*1.15;o.globalAlpha=k,o.fillStyle=x.brightness>.62?"#cfeeff":"#7fb8e8",o.beginPath(),o.arc(E,Z,x.size,0,Math.PI*2),o.fill()}o.restore()},C=(o,a)=>{S.draw(o,a);for(const l of v.values())l.draw(o,a);for(const l of y.values())l.draw(o,a);for(const l of $.values())l.draw(o,a)};return{launch(){S.launch()},beamPierce(){S.pierce()},subagentStarted(o){J(o).launch()},subagentEnded(o){y.get(o)?.pierce()},testFromBelow(){R().launchOnly()},testFromAbove(){const o=R();o.strikeOnly(),_.push({strike:o,in:t.beam.chargeTime+t.beam.descendTime+.9})},testSubagentBelow(){I().launchOnly()},testSubagentAbove(){const o=I();o.strikeOnly(),_.push({strike:o,in:t.beam.chargeTime+t.beam.descendTime+.9})},apply(o){ve(t,o),f.apply(),m.launch.apply(t.launch.color),m.fire.apply(t.beam.impactColor),S.apply();for(const a of v.values())a.apply();for(const a of y.values())a.apply();for(const a of $.values())a.apply()},update(o,a){c.half=Math.max(6,a.height/(2*Math.max(.001,a.unit*a.lift))+1.5),S.update(o);for(let l=_.length-1;l>=0;l-=1){const O=_[l];O.in-=o,!(O.in>0)&&(O.strike.pierce(),_.splice(l,1))}for(const l of v.values())l.update(o);for(const l of y.values())l.update(o);for(const l of $.values())l.update(o);m.launch.update(o),m.fire.update(o),f.update(o),s.update(o)},draw(o,a){i(o,a),s.draw(o,a),f.draw(o,a),C(o,a),m.launch.draw(o,a),m.fire.draw(o,a)},dispose(){for(const o of v.values())o.dispose();for(const o of y.values())o.dispose();for(const o of $.values())o.dispose();v.clear(),y.clear(),$.clear(),_.length=0,S.dispose(),m.launch.dispose(),m.fire.dispose(),f.dispose(),s.dispose(),r.dispose(),n.length=0}}}function ea(t,e){const r=t.getContext("2d",{alpha:!0});if(!r)return null;const c=r;c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high";let s=Math.min(window.devicePixelRatio||1,2),f=1,u=1;const m=(w,v)=>{if(w<1||v<1)return;const A=Math.min(window.devicePixelRatio||1,2),R=Math.max(1,Math.round(w*A)),y=Math.max(1,Math.round(v*A));if(s===A&&t.width===R&&t.height===y){f=w,u=v;return}f=w,u=v,s=A,t.width=R,t.height=y,c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high"};m(t.clientWidth||1,t.clientHeight||1);const S=new Ee(e.camera),b=ta(e,w=>S.kick(w));return{controls:S,resize(w,v){m(w,v)},setFocus(w,v){S.focus(w,v)},launch(){b.launch()},beamPierce(){b.beamPierce()},subagentStarted(w){b.subagentStarted(w)},subagentEnded(w){b.subagentEnded(w)},testFromBelow(){b.testFromBelow()},testFromAbove(){b.testFromAbove()},testSubagentBelow(){b.testSubagentBelow()},testSubagentAbove(){b.testSubagentAbove()},apply(w){b.apply(w)},render(w,v){S.update(v);const A=S.viewport(f,u,w);b.update(v,A),c.setTransform(s,0,0,s,0,0),c.clearRect(0,0,f,u),b.draw(c,A)},dispose(){b.dispose(),t.width=0,t.height=0}}}var aa=z.template("<label class=csg-row><span class=csg-row-name></span><span class=csg-row-value></span><input class=csg-range type=range>"),oa=z.template('<label class="csg-row csg-row--color"><span class=csg-row-name></span><input class=csg-color type=color>'),na=z.template('<div class=csg-settings><div class=csg-settings-head><span class=csg-settings-title>Настройки</span><div class=csg-tests><button type=button class=csg-test title="Тест: луч снизу">↑</button><button type=button class=csg-test title="Тест: луч сверху">↓</button><button type=button class="csg-test csg-test--sub"title="Тест: сабагентный луч снизу · можно нажимать много раз">S↑</button><button type=button class="csg-test csg-test--sub"title="Тест: сабагентный луч сверху · можно нажимать много раз">S↓</button><button type=button title="A: периодически выпускать случайные лучи">A</button></div></div><div class=csg-tabs><button type=button>Мембр.</button><button type=button>Поле</button><button type=button>Туман</button><button type=button>Луч</button><button type=button>Искры</button><button type=button>Сцена</button></div><div class=csg-settings-body></div><div class=csg-settings-foot><span>В конфиг</span><button type=button class=csg-reset>Сброс'),sa=z.template("<div class=csg-fallback>Canvas 2D недоступен"),ra=z.template(`<div class=csg><style>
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
</style><canvas class=csg-canvas>`);const ia=t=>{const e=String(t),r=e.indexOf(".");return r<0?0:e.length-r-1};function bt(t){const e=()=>t.value.toFixed(ia(t.step));return(()=>{var r=aa(),c=r.firstChild,s=c.nextSibling,f=s.nextSibling;return z.insert(c,()=>t.label),z.insert(s,e),f.$$input=u=>t.onChange(Number(u.currentTarget.value)),z.effect(u=>{var m=t.hint,S=t.min,b=t.max,w=t.step;return m!==u.e&&z.setAttribute(r,"title",u.e=m),S!==u.t&&z.setAttribute(f,"min",u.t=S),b!==u.a&&z.setAttribute(f,"max",u.a=b),w!==u.o&&z.setAttribute(f,"step",u.o=w),u},{e:void 0,t:void 0,a:void 0,o:void 0}),z.effect(()=>f.value=t.value),r})()}function de(t){return(()=>{var e=oa(),r=e.firstChild,c=r.nextSibling;return z.insert(r,()=>t.label),c.$$input=s=>t.onChange(s.currentTarget.value),z.effect(()=>c.value=t.value),e})()}function la(t){const e=Lt.usePlugin(),[r,c]=et.createSignal(!1),[s,f]=et.createSignal("film"),u=()=>t.settingsOpen?.()??!1,[m,S]=et.createSignal(Ot(T));let b,w,v=null;const[A,R]=et.createSignal(!1);let y;const Y=()=>{const x=Math.random();x<.34?v?.testFromBelow():x<.68?v?.testFromAbove():x<.84?v?.testSubagentBelow():v?.testSubagentAbove()},D=()=>{y=setTimeout(()=>{y=void 0,A()&&(Y(),D())},1100+Math.random()*1500)},G=()=>{y!==void 0&&(clearTimeout(y),y=void 0)},J=()=>{const x=!A();R(x),G(),x&&(Y(),D())};et.onCleanup(G);const at=.8,$=(x,X=b?.clientWidth??460)=>{const k=u();x?.setFocus(k?Math.min(112,X*.24):0,k?at:1)};et.createEffect(()=>$(v));let _=Ot(T),F=Ot(T),I,n=!1;const i=async()=>{try{if(!await e.client.rpc(he).save({config:JSON.stringify(Ot(_))}))throw new Error("config not written");n=!1}catch{if(n)return;n=!0;try{e.toast.show({title:"Не удалось сохранить настройки"})}catch{}}},C=()=>{I!==void 0&&clearTimeout(I),I=setTimeout(()=>{I=void 0,i()},220)},o=()=>{I!==void 0&&(clearTimeout(I),I=void 0,i())},a=()=>{S(Ot(_)),v?.apply(_),C()},l=(x,X,k)=>{const E=_[x];E[X]=k,a()},O=()=>{ve(_,F),a()};return et.onMount(()=>{if(!w||!b)return;const x=b,X=w,k=[];let E=null,Z=!1,L=0,j=performance.now(),U=!0;const st=()=>{L!==0&&(cancelAnimationFrame(L),L=0)};(async()=>{let rt=T;try{rt=Se(JSON.parse(await e.client.rpc(he).config({})))}catch{}if(Z)return;_=rt,F=Ot(rt),S(Ot(rt));const ht=ea(X,rt);if(!ht){c(!0);return}E=ht,v=ht,$(ht);const $t=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches??!1;ht.controls.driftEnabled=!$t;const g=M=>{const tt=Math.min(.05,(M-j)/1e3);j=M,E?.render(M/1e3,tt),L=requestAnimationFrame(g)},h=()=>{L===0&&(j=performance.now(),L=requestAnimationFrame(g))},p=()=>{const M=x.getBoundingClientRect();E?.resize(M.width,M.height),$(E,M.width)},d=new ResizeObserver(p);d.observe(x),p(),k.push(()=>d.disconnect());const W=new IntersectionObserver(M=>{U=M.some(tt=>tt.isIntersecting),U&&!document.hidden?h():st()});W.observe(x),k.push(()=>W.disconnect());const P=()=>{document.hidden?st():U&&h()};document.addEventListener("visibilitychange",P),k.push(()=>document.removeEventListener("visibilitychange",P)),h();const q=new Set;let B=t.session?.();const K=async()=>{if(!B)return;const M=B;try{const tt=await e.client.session.list({});if(B!==M)return;const it=tt.data,ft=new Map(it.map(lt=>[lt.id,lt])),pt=lt=>{const xt=new Set;let gt=ft.get(lt);for(;gt?.parentID&&!xt.has(gt.parentID);){if(gt.parentID===M)return!0;xt.add(gt.parentID),gt=ft.get(gt.parentID)}return!1};for(const lt of it)pt(lt.id)&&q.add(lt.id)}catch{}};K();const V=new AbortController,Q=()=>V.abort();e.signal.addEventListener("abort",Q),(async()=>{for(;!V.signal.aborted;){try{for await(const M of e.client.event.subscribe({types:["session.created","session.step.started","session.step.ended","session.step.failed","session.idle"],signal:V.signal})){const tt=t.session?.();if(tt!==B&&(B=tt,q.clear(),K()),M.type==="session.created"){const ft=M.data.parentID;ft&&B&&(ft===B||q.has(ft))&&q.add(M.data.sessionID);continue}if(!U||document.hidden||!B)continue;const it="sessionID"in M.data?M.data.sessionID:void 0;it&&(it===B?M.type==="session.step.started"?ht.launch():ht.beamPierce():q.has(it)&&(M.type==="session.step.started"?ht.subagentStarted(it):ht.subagentEnded(it)))}}catch{if(V.signal.aborted)return}if(V.signal.aborted)return;await new Promise(M=>setTimeout(M,1e3))}})(),k.push(()=>{e.signal.removeEventListener("abort",Q),V.abort()})})(),et.onCleanup(o),et.onCleanup(()=>{Z=!0,v=null,st();for(const rt of k.reverse())rt();E?.dispose()})}),(()=>{var x=ra(),X=x.firstChild,k=X.nextSibling,E=b;typeof E=="function"?z.use(E,x):b=x;var Z=w;return typeof Z=="function"?z.use(Z,k):w=k,z.insert(x,z.createComponent(et.Show,{get when(){return u()},get children(){var L=na(),j=L.firstChild,U=j.firstChild,st=U.nextSibling,yt=st.firstChild,rt=yt.nextSibling,ht=rt.nextSibling,$t=ht.nextSibling,g=$t.nextSibling,h=j.nextSibling,p=h.firstChild,d=p.nextSibling,W=d.nextSibling,P=W.nextSibling,q=P.nextSibling,B=q.nextSibling,K=h.nextSibling,V=K.nextSibling,Q=V.firstChild,ut=Q.nextSibling;return yt.$$click=()=>v?.testFromBelow(),rt.$$click=()=>v?.testFromAbove(),ht.$$click=()=>v?.testSubagentBelow(),$t.$$click=()=>v?.testSubagentAbove(),g.$$click=J,p.$$click=()=>f("film"),d.$$click=()=>f("field"),W.$$click=()=>f("fog"),P.$$click=()=>f("beam"),q.$$click=()=>f("motes"),B.$$click=()=>f("scene"),z.insert(K,z.createComponent(et.Show,{get when(){return s()==="film"},get children(){return[z.createComponent(bt,{label:"Свечение",get value(){return m().film.opacity},min:0,max:1,step:.01,onChange:M=>l("film","opacity",M)}),z.createComponent(bt,{label:"Размах",get value(){return m().film.spread},min:.5,max:10,step:.1,onChange:M=>l("film","spread",M)}),z.createComponent(bt,{label:"Разрыв",get value(){return m().film.tear},min:.05,max:3,step:.01,onChange:M=>l("film","tear",M)}),z.createComponent(de,{label:"Цвет",get value(){return m().film.color},onChange:M=>l("film","color",M)})]}}),null),z.insert(K,z.createComponent(et.Show,{get when(){return s()==="field"},get children(){return[z.createComponent(bt,{label:"Прогиб",get value(){return m().field.wobble},min:0,max:.3,step:.005,onChange:M=>l("field","wobble",M)}),z.createComponent(bt,{label:"Радиус",get value(){return m().field.radius},min:.2,max:6,step:.05,onChange:M=>l("field","radius",M)}),z.createComponent(bt,{label:"Память",get value(){return m().field.memory},min:.1,max:10,step:.1,onChange:M=>l("field","memory",M)})]}}),null),z.insert(K,z.createComponent(et.Show,{get when(){return s()==="fog"},get children(){return[z.createComponent(bt,{label:"Плотность",get value(){return m().fog.density},min:0,max:2,step:.01,onChange:M=>l("fog","density",M)}),z.createComponent(bt,{label:"Непрозр.",get value(){return m().fog.opacity},min:0,max:1,step:.01,onChange:M=>l("fog","opacity",M)}),z.createComponent(de,{label:"Цвет",get value(){return m().fog.color},onChange:M=>l("fog","color",M)})]}}),null),z.insert(K,z.createComponent(et.Show,{get when(){return s()==="beam"},get children(){return[z.createComponent(bt,{label:"Заряд",get value(){return m().beam.chargeTime},min:.1,max:8,step:.1,onChange:M=>l("beam","chargeTime",M)}),z.createComponent(bt,{label:"Толщина",get value(){return m().beam.radius},min:.01,max:1,step:.005,onChange:M=>l("beam","radius",M)}),z.createComponent(bt,{label:"Вспышка",get value(){return m().beam.impactSize},min:.05,max:3,step:.01,onChange:M=>l("beam","impactSize",M)}),z.createComponent(de,{label:"Цвет",get value(){return m().beam.color},onChange:M=>l("beam","color",M)})]}}),null),z.insert(K,z.createComponent(et.Show,{get when(){return s()==="motes"},get children(){return[z.createComponent(bt,{label:"Размер",get value(){return m().motes.size},min:.005,max:.4,step:.005,onChange:M=>l("motes","size",M)}),z.createComponent(bt,{label:"Жизнь",get value(){return m().motes.life},min:.15,max:5,step:.05,onChange:M=>l("motes","life",M)})]}}),null),z.insert(K,z.createComponent(et.Show,{get when(){return s()==="scene"},get children(){return[z.createComponent(bt,{label:"Субагенты",get value(){return m().subagent.scale},min:.1,max:1,step:.01,onChange:M=>l("subagent","scale",M)}),z.createComponent(bt,{label:"Дрейф",get value(){return m().camera.drift},min:0,max:.5,step:.005,onChange:M=>l("camera","drift",M)})]}}),null),ut.$$click=O,z.effect(M=>{var tt=`csg-test csg-test--auto${A()?" csg-test--on":""}`,it=A(),ft=`csg-tab${s()==="film"?" csg-tab--on":""}`,pt=`csg-tab${s()==="field"?" csg-tab--on":""}`,lt=`csg-tab${s()==="fog"?" csg-tab--on":""}`,xt=`csg-tab${s()==="beam"?" csg-tab--on":""}`,gt=`csg-tab${s()==="motes"?" csg-tab--on":""}`,Rt=`csg-tab${s()==="scene"?" csg-tab--on":""}`;return tt!==M.e&&z.className(g,M.e=tt),it!==M.t&&z.setAttribute(g,"aria-pressed",M.t=it),ft!==M.a&&z.className(p,M.a=ft),pt!==M.o&&z.className(d,M.o=pt),lt!==M.i&&z.className(W,M.i=lt),xt!==M.n&&z.className(P,M.n=xt),gt!==M.s&&z.className(q,M.s=gt),Rt!==M.h&&z.className(B,M.h=Rt),M},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),L}}),null),z.insert(x,z.createComponent(et.Show,{get when(){return r()},get children(){return sa()}}),null),z.effect(L=>{var j=`${t.compact?0:m().panel.minHeight}px`,U=`linear-gradient(180deg, var(--v2-background-bg-base, ${m().panel.background[0]}) 0%, var(--v2-background-bg-layer-01, ${m().panel.background[1]}) 60%, var(--v2-background-bg-deep, ${m().panel.background[2]}) 100%)`;return j!==L.e&&z.setStyleProperty(x,"min-height",L.e=j),U!==L.t&&z.setStyleProperty(x,"background",L.t=U),L},{e:void 0,t:void 0}),x})()}z.delegateEvents(["input","click"]);var ca=z.template(`<div class=csf role=dialog style="max-width:calc(100vw - 16px);max-height:calc(100vh - 16px)"><style>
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
</style><div class=csf-tools><button type=button>⚙</button><button type=button class=csf-tool>×</button></div><div class=csf-resize role=separator></div><div class=csf-body>`);const Qt=460,te=300,wt=16,ke="2d-stargate:floating-position",ze="2d-stargate:floating-size",$e="2d-stargate:open",da=()=>{try{const t=localStorage.getItem($e);return t===null?!0:t==="1"}catch{return!0}},[ha,ua]=et.createSignal(da()),fe=ha,ee=t=>{ua(t);try{localStorage.setItem($e,t?"1":"0")}catch{}},ae=(t,e,r)=>Math.min(r,Math.max(e,t)),fa=()=>{try{const t=localStorage.getItem(ke);if(!t)return null;const e=JSON.parse(t);return typeof e.x!="number"||typeof e.y!="number"||!Number.isFinite(e.x)||!Number.isFinite(e.y)?null:{x:e.x,y:e.y}}catch{return null}},Jt=t=>{try{localStorage.setItem(ke,JSON.stringify(t))}catch{}},Ht=(t,e)=>{const r=Math.max(100,window.innerWidth-wt*2),c=Math.max(100,window.innerHeight-wt*2),s=Math.min(e.w,r),f=Math.min(e.h,c);return{w:ae(Math.round(t.w),s,r),h:ae(Math.round(t.h),f,c)}},me={w:160,h:100},ma=()=>{try{const t=localStorage.getItem(ze);if(!t)return null;const e=JSON.parse(t);return typeof e.w!="number"||typeof e.h!="number"||!Number.isFinite(e.w)||!Number.isFinite(e.h)?null:Ht({w:e.w,h:e.h},me)}catch{return null}},pa=t=>{try{localStorage.setItem(ze,JSON.stringify(t))}catch{}},we=(t=Qt,e=te)=>({x:Math.max(wt,window.innerWidth-t-wt),y:Math.max(wt,window.innerHeight-e-wt)}),_t=(t,e=Qt,r=te)=>({x:ae(t.x,wt,Math.max(wt,window.innerWidth-e-wt)),y:ae(t.y,wt,Math.max(wt,window.innerHeight-r-wt))});function ga(){const t=Lt.usePlugin();let e,r=null,c=null;const[s,f]=et.createSignal({...me}),[u,m]=et.createSignal(ma()??Ht({w:Qt,h:te},me)),[S,b]=et.createSignal(_t(fa()??we(u().w,u().h),u().w,u().h)),[w,v]=et.createSignal(!1),A=()=>t.sessions.current()?.id??"";let R="";const y=$=>{const _=`${$.w}x${$.h}`;_!==R&&(R=_,pa($))},Y=()=>{y(u()),Jt(S())};et.onMount(()=>{(async()=>{try{const I=Se(JSON.parse(await t.client.rpc(he).config({}))),n={w:I.window.minWidth,h:I.window.minHeight};f(n);const i=Ht(u(),n);m(i),b(C=>_t(C,i.w,i.h)),y(i)}catch{f({w:T.window.minWidth,h:T.window.minHeight})}})();const $=()=>{const I=Ht(u(),s());m(I),b(n=>_t(n,I.w,I.h))};$();const _=I=>{I.key==="Escape"&&ee(!1)},F=()=>{document.visibilityState==="hidden"&&Y()};window.addEventListener("resize",$),window.addEventListener("keydown",_),window.addEventListener("pagehide",Y),document.addEventListener("visibilitychange",F),et.onCleanup(()=>{window.removeEventListener("resize",$),window.removeEventListener("keydown",_),window.removeEventListener("pagehide",Y),document.removeEventListener("visibilitychange",F),r?.(),c?.()})});const D=$=>{if($.button!==0)return;$.preventDefault(),$.stopPropagation();const _=S(),F=$.clientX-_.x,I=$.clientY-_.y,n=$.pointerId,i=l=>{l.pointerId===n&&(l.preventDefault(),b(_t({x:l.clientX-F,y:l.clientY-I},e?.offsetWidth??Qt,e?.offsetHeight??te)))},C=()=>{window.removeEventListener("pointermove",i,!0),window.removeEventListener("pointerup",o,!0),window.removeEventListener("pointercancel",o,!0),r===C&&(r=null)},o=l=>{l.pointerId===n&&(C(),Jt(S()))};r?.(),r=C,window.addEventListener("pointermove",i,!0),window.addEventListener("pointerup",o,!0),window.addEventListener("pointercancel",o,!0);const a=$.target;if(a instanceof Element)try{a.setPointerCapture(n)}catch{}},G=$=>{if($.button!==0)return;$.preventDefault(),$.stopPropagation();const _={x:$.clientX,y:$.clientY,w:u().w,h:u().h},F=$.pointerId,I=o=>{if(o.pointerId!==F)return;o.preventDefault();const a=Ht({w:_.w+o.clientX-_.x,h:_.h+o.clientY-_.y},s());m(a),b(l=>_t(l,a.w,a.h)),y(a)},n=()=>{window.removeEventListener("pointermove",I,!0),window.removeEventListener("pointerup",i,!0),window.removeEventListener("pointercancel",i,!0),c===n&&(c=null)},i=o=>{o.pointerId===F&&(n(),y(u()),Jt(S()))};c?.(),c=n,window.addEventListener("pointermove",I,!0),window.addEventListener("pointerup",i,!0),window.addEventListener("pointercancel",i,!0);const C=$.target;if(C instanceof Element)try{C.setPointerCapture(F)}catch{}},J=()=>{const $=_t(we(u().w,u().h),u().w,u().h);b($),Jt($)},at=$=>{const _=$.target;return _ instanceof Element&&!!_.closest("button, input, textarea, select, a, label, .csg-settings, .csf-resize")};return(()=>{var $=ca(),_=$.firstChild,F=_.nextSibling,I=F.firstChild,n=I.nextSibling,i=F.nextSibling,C=i.nextSibling;$.$$dblclick=a=>{at(a)||J()},$.$$pointerdown=a=>{at(a)||D(a)};var o=e;return typeof o=="function"?z.use(o,$):e=$,I.$$click=()=>v(!w()),I.$$pointerdown=a=>a.stopPropagation(),n.$$click=()=>ee(!1),n.$$pointerdown=a=>a.stopPropagation(),i.$$pointerdown=G,z.insert(C,z.createComponent(la,{session:A,compact:!0,settingsOpen:w})),z.effect(a=>{var l=`${S().x}px`,O=`${S().y}px`,x=`${u().w}px`,X=`${u().h}px`,k=t.t("panel.title"),E=`csf-tool${w()?" csf-tool--on":""}`,Z=t.t("window.settings"),L=t.t("window.settings"),j=w(),U=t.t("window.close"),st=t.t("window.close"),yt=t.t("window.resize"),rt=t.t("window.resize");return l!==a.e&&z.setStyleProperty($,"left",a.e=l),O!==a.t&&z.setStyleProperty($,"top",a.t=O),x!==a.a&&z.setStyleProperty($,"width",a.a=x),X!==a.o&&z.setStyleProperty($,"height",a.o=X),k!==a.i&&z.setAttribute($,"aria-label",a.i=k),E!==a.n&&z.className(I,a.n=E),Z!==a.s&&z.setAttribute(I,"title",a.s=Z),L!==a.h&&z.setAttribute(I,"aria-label",a.h=L),j!==a.r&&z.setAttribute(I,"aria-pressed",a.r=j),U!==a.d&&z.setAttribute(n,"title",a.d=U),st!==a.l&&z.setAttribute(n,"aria-label",a.l=st),yt!==a.u&&z.setAttribute(i,"aria-label",a.u=yt),rt!==a.c&&z.setAttribute(i,"title",a.c=rt),a},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0}),$})()}function ba(){return z.createComponent(et.Show,{get when(){return fe()},get children(){return z.createComponent(z.Portal,{get mount(){return document.body},get children(){return z.createComponent(ga,{})}})}})}z.delegateEvents(["pointerdown","dblclick","click"]);const ya=Lt.Plugin.define({...Te,setup(t){const e=()=>{if(fe()){ee(!1);return}if(!t.sessions.current()){t.toast.show({title:t.t("toast.noSession")});return}ee(!0)};t.add(Lt.Command,()=>({id:"open",title:t.t("command.open"),description:t.t("command.open.description"),keywords:"2d stargate панель окно",group:t.t("panel.title"),section:"navigation",bind:"mod+shift+alt+d",run:e})),t.add(Lt.MenuItem,()=>({menu:"session.panel",id:"main",title:t.t("panel.title"),icon:"grid-plus",opened:fe(),run:e})),t.add(Lt.Slot,{at:"window.bottom",render:()=>z.createComponent(ba,{})})}});exports.default=ya;
