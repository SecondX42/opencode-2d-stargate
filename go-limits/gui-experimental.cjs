"use strict";Object.defineProperties(exports,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}});const $=require("@opencode/plugin/gui"),T=3e4,G=['[data-action="vertical-tabs-new-session"]','[data-action="mobile-tabs-new-session"]'],W=`
:host { display: block; margin: 4px 0 1px; }
* { box-sizing: border-box; }
.root {
  display: block;
  width: 100%;
  margin: 0;
  padding: 5px 6px 6px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--v2-text-text-faint, #8a8a8a);
  font-family: inherit;
  font-size: 9.5px;
  line-height: 1.2;
  text-align: start;
  cursor: pointer;
  user-select: none;
  transition: background-color .15s ease;
}
.root:hover { background: color-mix(in oklch, var(--v2-text-text-base, #888) 3%, transparent); }
.root:focus-visible { outline: 1px solid var(--v2-border-border-focus, #4d8dff); outline-offset: -1px; }
.head { margin-bottom: 3px; }
.brand {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: .01em;
  color: color-mix(in oklch, var(--v2-text-text-faint, #8a8a8a) 90%, transparent);
  white-space: nowrap;
}
.rows { display: flex; flex-direction: column; gap: 0; }
.row { display: grid; grid-template-columns: 25px minmax(0, 1fr) 28px; align-items: center; gap: 6px; padding: 2px 0; }
.label {
  font-size: 9.5px;
  color: var(--v2-text-text-faint, #8a8a8a);
  white-space: nowrap;
}
.bar {
  position: relative;
  height: 4px;
  overflow: hidden;
  border-radius: 999px;
  background: color-mix(in oklch, var(--v2-text-text-base, #888) 14%, transparent);
}
.fill {
  display: block;
  width: 0%;
  height: 100%;
  border-radius: 999px;
  background: color-mix(in oklch, var(--v2-text-text-base, #888) 62%, transparent);
  transition: width .45s cubic-bezier(.2,.7,.3,1), background-color .25s ease;
}
.pct {
  font-size: 9.5px;
  font-variant-numeric: tabular-nums;
  text-align: end;
  color: color-mix(in oklch, var(--v2-text-text-faint, #8a8a8a) 88%, transparent);
}
.row[data-state="warn"] .fill { background: color-mix(in oklch, var(--v2-state-fg-warning, #e0a200) 80%, transparent); }
.row[data-state="danger"] .fill { background: var(--v2-state-fg-danger, #e5484d); }
.row[data-state="danger"] .pct { color: var(--v2-state-fg-danger, #e5484d); }
.msg { display: none; padding: 1px 0; font-size: 9.5px; color: color-mix(in oklch, var(--v2-text-text-faint, #8a8a8a) 80%, transparent); }
.root[data-empty] .rows { display: none; }
.root[data-empty] .msg { display: block; }
@media (prefers-reduced-motion: reduce) { .fill { transition: none; } }
`;function _(o,n){if(!Number.isFinite(o)||o<=0)return n?"сейчас":"now";const c=Math.floor(o/6e4),a=Math.floor(c/1440),i=Math.floor(c%1440/60),d=c%60;return a>0?n?`${a} д ${i} ч`:`${a}d ${i}h`:i>0?n?`${i} ч ${d} мин`:`${i}h ${d}m`:n?`${d} мин`:`${d}m`}function H(o){return o.limited||o.percent>=95?"danger":o.percent>=75?"warn":"ok"}const I=$.Plugin.define({setup(o){if(typeof document>"u")return;const n=document.createElement("div");n.dataset.goLimits="sidebar";const c=n.attachShadow({mode:"open"});c.innerHTML=`
      <style>${W}</style>
      <div class="root" part="root" role="button" tabindex="0">
        <div class="head"><span class="brand">OpenCode Go</span></div>
        <div class="rows">
          <div class="row" data-key="rolling"><span class="label"></span><span class="bar"><span class="fill"></span></span><span class="pct">—</span></div>
          <div class="row" data-key="weekly"><span class="label"></span><span class="bar"><span class="fill"></span></span><span class="pct">—</span></div>
          <div class="row" data-key="monthly"><span class="label"></span><span class="bar"><span class="fill"></span></span><span class="pct">—</span></div>
        </div>
        <div class="msg"></div>
      </div>
    `;const a=c.querySelector(".root"),i=c.querySelector(".msg"),d=new Map;for(const e of["rolling","weekly","monthly"]){const t=c.querySelector(`.row[data-key="${e}"]`);d.set(e,{row:t,label:t.querySelector(".label"),fill:t.querySelector(".fill"),pct:t.querySelector(".pct")})}let u=null,h=!1,m=!1,w,v;const s=()=>o.locale.locale().toLowerCase().startsWith("ru"),q=()=>s()?{rolling:"5ч",weekly:"Нед",monthly:"Мес"}:{rolling:"5h",weekly:"Week",monthly:"Month"},z=()=>s()?{rolling:"5-часовой лимит",weekly:"Недельный лимит",monthly:"Месячный лимит"}:{rolling:"5-hour limit",weekly:"Weekly limit",monthly:"Monthly limit"};function x(){const e=q(),t=z(),r=u?.go;if(!r){a.dataset.empty="",i.textContent=h?s()?"Не удалось получить лимиты":"Could not load limits":s()?"Лимиты Go недоступны":"Go limits unavailable",a.setAttribute("aria-label",i.textContent??""),a.title=i.textContent??"";return}delete a.dataset.empty,i.textContent="";for(const l of["rolling","weekly","monthly"]){const g=r[l],f=d.get(l),E=Math.max(0,Math.min(100,g.percent)),b=Math.round(E),R=H(g),y=_(g.resetsAt-Date.now(),s());f.label.textContent=e[l],f.fill.style.width=`${E}%`,f.row.dataset.state=R,f.pct.textContent=g.limited?s()?"лимит":"max":`${b}%`,f.row.title=s()?`${t[l]}: ${b}% · сброс через ${y}`:`${t[l]}: ${b}% · resets in ${y}`,f.row.setAttribute("aria-label",s()?`${t[l]}: использовано ${b} процентов, сброс через ${y}`:`${t[l]}: ${b} percent used, resets in ${y}`)}const P=["rolling","weekly","monthly"].map(l=>`${e[l]} ${Math.round(r[l].percent)}%`).join(" · "),O=u?.workspace.name?`${u.workspace.name} · `:"";a.setAttribute("aria-label",P),a.title=u?.workspace.usageURL?s()?`${O}Лимиты OpenCode Go. Нажмите, чтобы открыть Console.`:`${O}OpenCode Go limits. Click to open Console.`:"OpenCode Go"}function A(){const e=o.servers.list();for(const t of e){const r=o.servers.get(t);if(r?.builtin&&r.connected)return r}for(const t of e){const r=o.servers.get(t);if(r?.connected&&r.local)return r}}async function p(){const e=A();if(!e)return;const t=o.sessions.current()?.location?.directory;try{const r=await e.client.experimental.usage.limits(t?{location:{directory:t}}:void 0);if(m)return;u=r.data??null,h=!1,x()}catch{if(m)return;h=!0,x()}}function k(){const e=u?.workspace.usageURL;e?o.system.openExternal(e):p()}function C(){if(!m){for(const e of G){const t=document.querySelector(e);if(t?.parentElement){n.nextElementSibling!==t&&t.before(n);return}}n.isConnected&&n.remove()}}const D=()=>{m||v!==void 0||(v=requestAnimationFrame(()=>{v=void 0,C()}))},F=()=>n.isConnected&&!!n.nextElementSibling?.matches(G.join(",")),S=new MutationObserver(()=>{F()||D()});S.observe(document.body,{childList:!0,subtree:!0}),document.addEventListener("visibilitychange",M),a.addEventListener("click",k),a.addEventListener("keydown",j),window.addEventListener("focus",L);function M(){document.visibilityState==="visible"&&p()}function L(){p()}function j(e){e.key!=="Enter"&&e.key!==" "||(e.preventDefault(),k())}return C(),x(),p(),w=window.setInterval(()=>{document.visibilityState==="visible"&&p()},T),o.add($.Command,()=>({id:"refresh",title:s()?"OpenCode Go: обновить лимиты":"OpenCode Go: refresh limits",keywords:"go limits usage quota subscription",group:"OpenCode Go",run:()=>p()})),o.add($.Command,()=>({id:"console",title:s()?"OpenCode Go: открыть Console":"OpenCode Go: open Console",keywords:"go usage console billing",group:"OpenCode Go",run:()=>k()})),()=>{m=!0,S.disconnect(),document.removeEventListener("visibilitychange",M),window.removeEventListener("focus",L),w!==void 0&&window.clearInterval(w),v!==void 0&&cancelAnimationFrame(v),n.remove()}}});exports.default=I;
