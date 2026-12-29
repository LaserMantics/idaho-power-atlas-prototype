function e(e,t,n){e.classList.add(`addr-field`);let r=document.createElement(`ul`);r.id=`address-suggestions`,r.className=`addr-suggestions`,r.setAttribute(`role`,`listbox`),r.setAttribute(`aria-label`,`Suggested Idaho addresses`),r.hidden=!0,e.after(r);let i=document.createElement(`div`);i.className=`addr-wrap`,e.before(i),i.append(e,r),t.id||=`address-lookup-input`,t.setAttribute(`role`,`combobox`),t.setAttribute(`aria-autocomplete`,`list`),t.setAttribute(`aria-expanded`,`false`),t.setAttribute(`aria-controls`,r.id),t.setAttribute(`autocomplete`,`off`);let a,o=null,s=[],c=-1,l=0;function u(){window.clearTimeout(a),a=void 0,o?.abort(),o=null,l++}function d(){u(),s=[],c=-1,r.replaceChildren(),r.hidden=!0,t.setAttribute(`aria-expanded`,`false`),t.removeAttribute(`aria-activedescendant`)}function f(e){if(c=e,[...r.children].forEach((t,n)=>{t.setAttribute(`aria-selected`,String(n===e))}),e>=0){let n=r.children[e];t.setAttribute(`aria-activedescendant`,n.id),n.scrollIntoView({block:`nearest`})}else t.removeAttribute(`aria-activedescendant`)}function p(e){let r=s[e];r&&(t.value=r.label,d(),n(r))}function m(e){s=e,c=-1,t.removeAttribute(`aria-activedescendant`),r.replaceChildren(),s.length?(s.forEach((e,t)=>{let n=document.createElement(`li`);n.id=`address-suggestion-`+t,n.setAttribute(`role`,`option`),n.setAttribute(`aria-selected`,`false`);let i=document.createElement(`span`);if(i.textContent=e.label,n.append(i),e.name){let t=document.createElement(`span`);t.className=`addr-suggestion-name`,t.textContent=e.name,n.append(t)}n.addEventListener(`mousedown`,e=>e.preventDefault()),n.addEventListener(`click`,()=>p(t)),r.append(n)}),r.hidden=!1,t.setAttribute(`aria-expanded`,`true`)):(r.hidden=!0,t.setAttribute(`aria-expanded`,`false`))}function h(e){let t=[],n=new Set,r=Array.isArray(e?.features)?e.features:[];for(let e of r){let r=e?.properties??{};if(String(r.state??``).toLowerCase()!==`idaho`)continue;let i=e?.geometry?.coordinates;if(!Array.isArray(i)||i.length<2||!Number.isFinite(i[0])||!Number.isFinite(i[1]))continue;let a=r.city||r.town||r.village||r.locality||r.district||``,o=[r.housenumber,r.street].filter(Boolean).join(` `);o||=r.type===`city`||r.type===`district`||r.type===`locality`||r.type===`county`||r.type===`state`?``:r.name||``;let s=a||(o?``:r.name||``),c=[`ID`,r.postcode||``].filter(Boolean).join(` `),l=[...new Set([o,s].filter(Boolean)),c].join(`, `);if(n.has(l.toLowerCase()))continue;n.add(l.toLowerCase());let u=!r.housenumber&&!r.street&&([`city`,`district`,`locality`,`county`,`state`].includes(r.type)||r.osm_key===`place`||r.osm_key===`boundary`||r.type===`postcode`),d=r.name&&r.name!==o&&r.name!==s?String(r.name):void 0;t.push({label:l,name:d,pt:[i[0],i[1]],vague:u})}return t}return t.addEventListener(`input`,e=>{u(),s=[],c=-1,r.replaceChildren(),r.hidden=!0,t.setAttribute(`aria-expanded`,`false`),t.removeAttribute(`aria-activedescendant`);let n=t.value.trim();if(n.length<3||e.isComposing)return;let i=l;a=window.setTimeout(async()=>{a=void 0,o?.abort();let e=new AbortController;o=e;let r=window.setTimeout(()=>e.abort(),8e3);try{let r=`https://photon.komoot.io/api/?`+new URLSearchParams({q:n,limit:`6`,lang:`en`,bbox:`-117.25,41.98,-111.04,49.0`}).toString(),a=await fetch(r,{signal:e.signal,referrerPolicy:`strict-origin-when-cross-origin`});if(!a.ok)throw Error(`suggestions unavailable`);let o=await a.json();if(i!==l||document.activeElement!==t)return;m(h(o))}catch{i===l&&m([])}finally{window.clearTimeout(r),o===e&&(o=null)}},280)}),t.addEventListener(`compositionend`,()=>t.dispatchEvent(new Event(`input`))),t.addEventListener(`keydown`,e=>{if(!e.isComposing){if(e.key===`ArrowDown`||e.key===`ArrowUp`){if(!s.length||r.hidden)return;e.preventDefault(),e.key===`ArrowDown`?f(c+1>=s.length?0:c+1):f(c<=0?s.length-1:c-1)}else e.key===`Enter`?!r.hidden&&c>=0?(e.preventDefault(),p(c)):d():e.key===`Escape`&&(!r.hidden||a!==void 0||o)&&(e.preventDefault(),e.stopPropagation(),d())}}),t.addEventListener(`blur`,()=>{window.setTimeout(()=>{document.activeElement!==t&&!i.contains(document.activeElement)&&d()},150)}),t.form?.addEventListener(`submit`,()=>d()),{close:d}}var t=document.querySelector(`[data-lookup]`);t&&n(t);function n(t){let n=JSON.parse(t.dataset.lookup),r=t.querySelector(`[data-lk-form]`),i=t.querySelector(`[data-lk-q]`),a=t.querySelector(`[data-lk-go]`),o=[...t.querySelectorAll(`[data-lk-example]`)],s=t.querySelector(`[data-lk-status]`),c=t.querySelector(`[data-lk-results]`),l=t.querySelector(`[data-lk-matched]`),u=t.querySelector(`[data-lk-badges]`),d=t.querySelector(`[data-lk-reps]`),f=t.querySelector(`[data-lk-ladder]`),p=t.querySelector(`[data-lk-svg]`),m=t.querySelector(`[data-lk-map-bg]`),h=t.querySelector(`[data-lk-map-layers]`),g=t.querySelector(`[data-lk-map-key]`),_=[...t.querySelectorAll(`[data-lk-switcher] button`)],v=t.querySelector(`[data-lk-copy]`),y=`both`,b=0,x=null,S=!1,C=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),w=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``),T=e=>e.split(/\s+/).filter(Boolean).slice(0,2).map(e=>e[0]).join(``).toUpperCase()||`?`,E=new Set([`ID`,`NE`,`NW`,`SE`,`SW`,`N`,`S`,`E`,`W`,`US`,`PO`,`RR`,`HC`]);function D(e){if(!e)return e;let t=e.replace(/[^A-Za-z]/g,``),n=e.replace(/[^A-Z]/g,``);return t.length<4||n.length/t.length<.75?e:e.toLowerCase().replace(/\b([a-z0-9']+)\b/g,e=>{let t=e.toUpperCase();return E.has(t)?t:/^\d+(st|nd|rd|th)$/i.test(e)?e:e.charAt(0).toUpperCase()+e.slice(1)}).replace(/, ID, (\d{5})/,`, ID $1`).replace(/\bCoeur D(?:'| )Alene\b/i,`Coeur d'Alene`)}function O(e){let t=(e.r||``).trim(),n=(e.seat||``).trim();if(!n)return t;let r=t.toLowerCase(),i=n.toLowerCase();if(r.includes(i))return t;let a=/^(LD\s+\d+)\s+Seat\s+[AB]$/i.exec(n);return a&&/seat\s+[ab]/i.test(t)?`${t} · ${a[1]}`:`${t} · ${n}`}let k=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),ee=k(n.bbox.north),te=n.W/((n.bbox.east-n.bbox.west)*Math.PI/180),A=e=>[(e[0]-n.bbox.west)*Math.PI/180*te,(ee-k(e[1]))*te];function j(e,t){let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let a=t[r][0],o=t[r][1],s=t[i][0],c=t[i][1];o>e[1]!=c>e[1]&&e[0]<(s-a)*(e[1]-o)/(c-o)+a&&(n=!n)}return n}function M(e,t){if(!j(e,t[0]))return!1;for(let n=1;n<t.length;n++)if(j(e,t[n]))return!1;return!0}function N(e,t){for(let n of e.features){let e=n.geometry;if(e.type===`Polygon`&&M(t,e.coordinates)||e.type===`MultiPolygon`&&e.coordinates.some(e=>M(t,e)))return n}return null}function P(e){let t=e.type===`Polygon`?[e.coordinates]:e.coordinates,n=``;for(let e of t)for(let t of e)t.length<3||(n+=`M`+t.map(e=>{let[t,n]=A(e);return`${t.toFixed(2)},${n.toFixed(2)}`}).join(`L`)+`Z`);return n}class F extends Error{}class I extends Error{}class L extends Error{}class R extends Error{}let z=new Map;function B(e){if(!z.has(e)){let t=fetch(e).then(e=>{if(!e.ok)throw new R(`HTTP ${e.status}`);return e.json()}).catch(t=>{throw z.delete(e),t instanceof R?t:new R(t?.message||`load failed`)});z.set(e,t)}return z.get(e)}let V=e=>B(n.geo+e);function H(e){let t=e.trim();return!!(/^\d{5}(-\d{4})?$/.test(t)||/^[a-zA-Z.\s]+(,\s*(ID|Idaho))?(\s+\d{5})?$/i.test(t)&&!/\d/.test(t.replace(/\d{5}/,``)))}let ne=0;function re(e,t,n=12e3){return new Promise((r,i)=>{let a=`__lkCensus${Date.now().toString(36)}${ne++}`,o=document.createElement(`script`),s=!1,c=()=>{clearTimeout(l),delete window[a],o.remove()},l=setTimeout(()=>{s||(s=!0,c(),i(Error(`timeout`)))},n);window[a]=e=>{s||(s=!0,c(),t===b?r(e):i(Error(`stale`)))},o.onerror=()=>{s||(s=!0,c(),i(Error(`network`)))},o.src=`${e}&format=jsonp&callback=${a}`,o.referrerPolicy=`no-referrer`,document.head.appendChild(o)})}async function ie(e,t){let n=(await re(`https://geocoding.geo.census.gov/geocoder/geographies/onelineaddress?`+new URLSearchParams({address:e,benchmark:`Public_AR_Current`,vintage:`Current_Current`,layers:`all`}).toString(),t))?.result?.addressMatches?.[0];if(!n)return null;if(n.addressComponents?.state&&n.addressComponents.state!==`ID`)throw new F;return{pt:[n.coordinates.x,n.coordinates.y],label:D(n.matchedAddress),via:`census`,vague:!1}}let U=0;async function ae(e){let t=1050-(Date.now()-U);t>0&&await new Promise(e=>setTimeout(e,t)),U=Date.now();let n=/\b(id|idaho)\b/i.test(e)?e:`${e}, Idaho`,r=`https://nominatim.openstreetmap.org/search?`+new URLSearchParams({q:n,format:`jsonv2`,countrycodes:`us`,limit:`5`,addressdetails:`1`,viewbox:`-117.25,49.0,-111.04,41.98`}).toString(),i=await fetch(r,{referrerPolicy:`strict-origin-when-cross-origin`,headers:{Accept:`application/json`},signal:AbortSignal.timeout(12e3)});if(i.status===503||i.status===429)throw new L;if(!i.ok)throw Error(`Nominatim HTTP ${i.status}`);let a=await i.json();if(!Array.isArray(a)||!a.length)return null;let o=a.find(e=>!e.address?.state||e.address.state===`Idaho`);if(!o){if(/\b(id|idaho)\b/i.test(e)||/\b83[2-8]\d{2}\b/.test(e))return null;throw new F}let s=new Set([`postcode`,`city`,`town`,`village`,`municipality`,`county`,`administrative`,`state`]),c=H(e)||s.has(o.addresstype||``)||s.has(o.type||``)||!o.address?.house_number;return{pt:[Number(o.lon),Number(o.lat)],label:D(o.display_name.replace(/, United States$/,``)),via:`osm`,vague:c}}async function oe(e,t){let n=H(e);if(!n){try{let n=await ie(e,t);if(n)return n}catch(e){if(e?.message===`stale`||e instanceof F)throw e}if(t!==b)throw Error(`stale`);G(`Checking OpenStreetMap…`)}let r=await ae(e);if(r)return{...r,vague:r.vague||n};throw new I}function W(e){a.disabled=e,a.textContent=e?`Looking up…`:`Look up`,o.forEach(t=>{t.disabled=e})}function G(e,t=``){s.textContent=e,t?s.dataset.kind=t:delete s.dataset.kind}function K(e,t){return e.ph?`<span class="at-avatar ${t}"><img src="${C(n.base+e.ph)}" alt="${C(e.n)}" loading="lazy" /></span>`:`<span class="at-avatar ${t}">${C(T(e.n))}</span>`}function q(e,t){return e.map(e=>e.u?`<a class="src-chip" href="${C(e.u)}" target="_blank" rel="noopener">${C(e.n)}</a>`:`<span class="src-chip">${C(e.n)}</span>`).join(``)+(t?`<span class="lk-asof">As of ${C(t)}</span>`:``)}function J(e,t,r){let i=e===`gop`,a=i?`Republican · IDGOP`:`Democratic · IDP`,o=i?`pill--gop`:`pill--dem`,s=i?`at-avatar--gop`:`at-avatar--dem`,c=r?.customRows??t?.o??[],l=r?.srcs??t?.src??[],u=r?.asOf===void 0?t?.as_of??null:r.asOf,d=r?.unitUrl===void 0?t?.u??null:r.unitUrl,f=r?.subtitle,p=f?d?`<a class="lk-box-sub" href="${C(n.base+d)}">${C(f)} →</a>`:`<div class="lk-box-sub">${C(f)}</div>`:d?`<a class="lk-box-sub" href="${C(n.base+d)}">View committee page →</a>`:``,m=l.length||u?`<div class="lk-box-srcs">${q(l,u)}</div>`:``,h=c[0],g=c.slice(1);if(!h)return`<div class="lk-party-box lk-party-box--${e}">
        <span class="pill ${o}">${a}</span>
        ${p}
        <div style="font-size:.82rem;color:var(--ink-3)">No officer currently listed in public records.</div>
        ${m}
      </div>`;let _=!i&&c.length===2&&/representative/i.test(c[0].r)&&/representative/i.test(c[1].r),v=_?c:[h],y=_?[]:g;return`<div class="lk-party-box lk-party-box--${e}">
      <span class="pill ${o}">${a}</span>
      ${p}
      ${v.map(e=>`
      <div class="lk-person-row">
        ${K(e,s)}
        <div>
          <div class="lk-person-role">${C(e.r)}</div>
          ${e.u?`<a class="lk-person-name" href="${C(n.base+e.u)}">${C(e.n)}</a>`:`<span class="lk-person-name">${C(e.n)}</span>`}
        </div>
      </div>
    `).join(``)}
      ${y.length?`
      <details class="lk-more-officers">
        <summary>Show officers (${y.length})</summary>
        <ul class="lk-officers-list">
          ${y.map(e=>`<li>${e.u?`<a href="${C(n.base+e.u)}">${C(e.n)}</a>`:`<strong>${C(e.n)}</strong>`}<span>${C(e.r)}</span></li>`).join(``)}
        </ul>
      </details>
    `:``}
      ${m}
    </div>`}function se(e){S||(S=!0,m.innerHTML=`<image href="${C(n.terrain)}" x="0" y="0" width="${n.W}" height="${n.H}" preserveAspectRatio="none" />`);let t=0,r=0,i=n.W,a=n.H,o=e.county?.geometry;if(o){let e=o.type===`Polygon`?[o.coordinates]:o.coordinates,s=1/0,c=1/0,l=-1/0,u=-1/0;for(let t of e)for(let e of t[0]){let[t,n]=A(e);t<s&&(s=t),t>l&&(l=t),n<c&&(c=n),n>u&&(u=n)}let d=Math.max(8,(l-s)*.2,(u-c)*.2);t=Math.max(0,s-d),r=Math.max(0,c-d),i=Math.min(n.W-t,l-s+d*2),a=Math.min(n.H-r,u-c+d*2)}p.setAttribute(`viewBox`,`${t.toFixed(2)} ${r.toFixed(2)} ${i.toFixed(2)} ${a.toFixed(2)}`);let s=[];if(e.county&&s.push(`<path d="${P(e.county.geometry)}" fill="rgba(111,143,163,.16)" stroke="#8FB2C7" stroke-width="1.6" vector-effect="non-scaling-stroke" />`),e.ld&&!e.vague&&s.push(`<path d="${P(e.ld.geometry)}" fill="rgba(140,90,43,.22)" stroke="#D9A76A" stroke-width="1.8" vector-effect="non-scaling-stroke" />`),e.pc&&!e.vague&&s.push(`<path d="${P(e.pc.geometry)}" fill="rgba(247,244,238,.28)" stroke="#F7F4EE" stroke-width="1.8" vector-effect="non-scaling-stroke" />`),e.geo?.pt&&!e.vague){let[t,n]=A(e.geo.pt),r=Math.max(i,a)*.015;s.push(`<circle cx="${t.toFixed(2)}" cy="${n.toFixed(2)}" r="${r.toFixed(2)}" fill="#F7F4EE" stroke="#1F211C" stroke-width="2" vector-effect="non-scaling-stroke" />`)}h.innerHTML=s.join(``);let c=[`<span><i class="lk-sw lk-sw--county"></i> County</span>`,!e.vague&&e.ld?`<span><i class="lk-sw lk-sw--ld"></i> LD ${e.ld.properties.ld}</span>`:``,!e.vague&&e.pc?`<span><i class="lk-sw lk-sw--pc"></i> Precinct</span>`:``,!e.vague&&e.geo?.pt?`<span><i class="lk-sw lk-sw--pin"></i> Address</span>`:``].filter(Boolean).join(``),l=e.vague?`<strong>${C(e.cdata.name)}</strong> · Enter a street address to zoom to your exact precinct and legislative district.`:`<strong>${C(e.cdata.name)}</strong>${e.ld?` · LD ${e.ld.properties.ld}`:``}${e.pc?` · Precinct ${C(e.pc.properties.no||e.pc.properties.n)}`:``}`;g.innerHTML=`
      <div>${l}</div>
      <div class="lk-map-legend">${c}</div>
      <div class="lk-map-attr">Boundaries: U.S. Census TIGER/Line. Terrain: CGIAR-CSI SRTM.</div>
    `}function Y(e){let t=new URL(location.href);return t.search=``,t.searchParams.set(`county`,e.cslug),!e.vague&&e.ld?.properties?.ld!=null&&t.searchParams.set(`ld`,String(e.ld.properties.ld)),!e.vague&&e.cd?.properties?.cd!=null&&t.searchParams.set(`cd`,String(e.cd.properties.cd)),y!==`both`&&t.searchParams.set(`party`,y),t.toString()}function ce(e){let t=e.party===`dem`?`D`:e.party===`gop`?`R`:``,r=e.party===`dem`?`dem`:`gop`,i=`
      ${K(e,`at-avatar--${r}`)}
      <div>
        <div class="lk-rep-name">${t?`<span class="pbadge pbadge--${r}">${t}</span>`:``}${C(e.n)}</div>
        <div class="lk-rep-role">${C(O(e))}</div>
      </div>
    `;return e.u?`<a class="lk-rep-card" href="${C(n.base+e.u)}">${i}</a>`:`<div class="lk-rep-card">${i}</div>`}function X(e,t,n,r){return t.length?`
      <div class="lk-rep-group">
        <div class="lk-rep-group__head">
          <h3>${C(e)}</h3>
          <div class="lk-rung__srcs">${q(n,r)}</div>
        </div>
        <div class="lk-reps__grid">${t.map(ce).join(``)}</div>
      </div>
    `:``}function Z(e,r=!1){x=e,c.hidden=!1,t.classList.add(`lk-has-results`);let i=e.vague?null:e.ld?.properties?.ld??null,a=e.vague?null:e.cd?.properties?.cd??null,o=e.vague?null:e.pc?.properties?.no||e.pc?.properties?.n||null,s=e.vague?null:e.pc?.properties?.u||(o?`precinct-${e.cslug}-${o}`:null);l.textContent=e.geo?.label??e.cdata.name;try{let t=Y(e);history.replaceState(null,``,t)}catch{}let p=[];o&&p.push(`<span class="lk-badge">Precinct ${C(o)}</span>`),i!=null&&p.push(`<span class="lk-badge">Legislative District ${i}</span>`),p.push(`<span class="lk-badge">${C(e.cdata.name)}</span>`),a!=null&&p.push(`<span class="lk-badge">Congressional District ${a}</span>`),u.innerHTML=p.join(``),e.vague?G(`Enter a street address for your exact precinct. A ZIP code or city can span several precincts and districts, so only the county match is shown.`,`warn`):G(``);let m=i==null?null:e.state.lds[i],h=a==null?null:e.state.cds[a],g=e.state.senate,_=e.state.gov,v=[m?.leg?.length?X(`Idaho Legislature · District ${i} (69th Legislature)`,m.leg,m.legSrc??[],m.legAsOf??null):``,h?.o?.length?X(`U.S. House · Congressional District ${a}`,h.o,h.src??[],h.as_of??null):``,g?.o?.length?X(`U.S. Senate · Idaho`,g.o,g.src??[],g.as_of??null):``,_?.o?.length?X(`Statewide executive officials`,_.o,_.src??[],_.as_of??null):``].filter(Boolean).join(``);v?d.innerHTML=`
        <section class="lk-reps" aria-label="Your representatives">
          <div class="lk-reps__head">
            <h2>Your representatives</h2>
            <a href="${C(n.base+`legislature/`)}" style="color:var(--amber-2);font-weight:600;text-decoration:underline;font-size:.82rem">Balance of power →</a>
          </div>
          ${v}
        </section>
      `:d.innerHTML=``;let b=y===`both`||y===`gop`,S=y===`both`||y===`dem`,w=y===`both`?`lk-split`:`lk-split lk-split--single`,T=[];if(!e.vague&&s){let t=e.cdata.gop?.precincts?.[s]??null,n=e.cdata.dem?.precincts?.[s]??null;T.push(`
        <article class="lk-rung">
          <div class="lk-rung__num">1</div>
          <div class="lk-rung__card">
            <div class="lk-rung__top">
              <div><span class="lk-rung__lbl">Precinct</span><span class="lk-rung__title">${C(e.cdata.name)}, Precinct ${C(o??``)}</span></div>
            </div>
            <div class="${w}">
              ${b?J(`gop`,null,{customRows:t?.t??[],subtitle:t?`Precinct ${o} (GOP)`:void 0,unitUrl:t?.u??null,srcs:t?.src??[],asOf:t?.as_of??null}):``}
              ${S?J(`dem`,null,{customRows:n?.t??[],subtitle:n?`Precinct ${o} (Dem)`:void 0,unitUrl:n?.u??null,srcs:n?.src??[],asOf:n?.as_of??null}):``}
            </div>
          </div>
        </article>
      `)}T.push(`
      <article class="lk-rung">
        <div class="lk-rung__num">2</div>
        <div class="lk-rung__card">
          <div class="lk-rung__top">
            <div><span class="lk-rung__lbl">County</span><a class="lk-rung__title" href="${C(n.base+e.cdata.u)}">${C(e.cdata.name)}</a></div>
          </div>
          <div class="${w}">
            ${b?J(`gop`,e.cdata.gop):``}
            ${S?J(`dem`,e.cdata.dem):``}
          </div>
        </div>
      </article>
    `),m&&T.push(`
        <article class="lk-rung">
          <div class="lk-rung__num">3</div>
          <div class="lk-rung__card">
            <div class="lk-rung__top">
              <div><span class="lk-rung__lbl">Legislative District</span><a class="lk-rung__title" href="${C(n.base+m.u)}">${C(m.n)}</a></div>
            </div>
            <div class="${w}">
              ${b?J(`gop`,m.gop):``}
              ${S?J(`dem`,m.dem):``}
            </div>
          </div>
        </article>
      `);let E=e.cdata.gop?.region?e.state.regions.gop[e.cdata.gop.region]:null,D=e.cdata.dem?.region?e.state.regions.dem[e.cdata.dem.region]:null;if(E||D){let e=E&&D?`Party regions · GOP ${E.n} · IDP ${D.n}`:E?.n??D?.n??`Region`;T.push(`
        <article class="lk-rung">
          <div class="lk-rung__num">4</div>
          <div class="lk-rung__card">
            <div class="lk-rung__top">
              <div><span class="lk-rung__lbl">Region</span><span class="lk-rung__title">${C(e)}</span></div>
            </div>
            <div class="${w}">
              ${b?J(`gop`,E,{subtitle:E?`IDGOP ${E.n}`:void 0}):``}
              ${S?J(`dem`,D,{subtitle:D?`IDP ${D.n}`:void 0}):``}
            </div>
          </div>
        </article>
      `)}let O=e.state.parties.gop,k=e.state.parties.dem;T.push(`
      <article class="lk-rung">
        <div class="lk-rung__num">5</div>
        <div class="lk-rung__card">
          <div class="lk-rung__top">
            <div><span class="lk-rung__lbl">State</span><span class="lk-rung__title">State party chairs</span></div>
          </div>
          <div class="${w}">
            ${b?J(`gop`,O):``}
            ${S?J(`dem`,k):``}
          </div>
        </div>
      </article>
    `),f.innerHTML=T.join(``),se(e),r&&(c.scrollIntoView({behavior:`smooth`,block:`start`}),l.focus({preventScroll:!0}))}let le=e(i.closest(`.lk-field`),i,e=>{Q(e.label,{pt:e.pt,label:e.label,via:`osm`,vague:e.vague})});async function Q(e,t){let r=e.trim();if(!r)return;le.close();let a=++b;i.value=r,W(!0),G(`Finding address…`);try{let e=t??await oe(r,a);if(a!==b)return;G(`Matching Idaho boundaries…`);let i=await V(`county.json`);if(a!==b)return;let o=N(i,e.pt);if(!o)throw new F;let s=w(o.properties.name),c=!e.vague&&n.coverage.includes(s),[l,u,d,f,p]=await Promise.all([V(`ld.json`),V(`cd.json`),c?V(`precincts/${s}.json`):Promise.resolve(null),B(n.data+`state.json`),B(n.data+`county-${s}.json`)]);if(a!==b)return;let m=e.vague?null:N(l,e.pt),h=e.vague?null:N(u,e.pt),g=!e.vague&&d?N(d,e.pt):null;Z({geo:e,vague:e.vague,county:o,ld:m,cd:h,pc:g,cslug:s,state:f,cdata:p},!0)}catch(e){if(a!==b||e?.message===`stale`)return;c.hidden=!0,e instanceof F?G(`That address appears to be outside Idaho. Try an Idaho street address.`,`error`):e instanceof R?G(`Couldn’t load district directory data right now. Please try again.`,`error`):e instanceof L?G(`Geocoder service busy, please try again in a moment.`,`error`):e instanceof I?G(`No matching Idaho address found. Try including a street number, city, and ZIP code.`,`error`):G(`Geocoder service busy, please try again in a moment.`,`error`)}finally{a===b&&W(!1)}}async function ue(e){let t=e.get(`county`);if(!t)return;if(!n.counties.includes(t)){G(`We couldn’t find a county named “${t}”. Enter an Idaho street address above or browse all 44 counties.`,`error`);return}let r=e.get(`party`);(r===`gop`||r===`dem`||r===`both`)&&(y=r,_.forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.party===y))));let i=++b;W(!0);try{let[r,a,o,s,c]=await Promise.all([V(`county.json`),V(`ld.json`),V(`cd.json`),B(n.data+`state.json`),B(n.data+`county-${t}.json`)]);if(i!==b)return;let l=r.features.find(e=>w(e.properties.name)===t)??null,u=e.get(`ld`)?Number(e.get(`ld`)):null,d=e.get(`cd`)?Number(e.get(`cd`)):null,f=u==null?null:a.features.find(e=>e.properties.ld===u)??null,p=d==null?null:o.features.find(e=>e.properties.cd===d)??null;Z({geo:null,vague:f==null,county:l,ld:f,cd:p,pc:null,cslug:t,state:s,cdata:c},!1)}catch(e){i===b&&G(e instanceof R?`Couldn’t load district directory data right now. Please try again.`:`Lookup service busy, try again.`,`error`)}finally{i===b&&W(!1)}}r.addEventListener(`submit`,e=>{e.preventDefault(),Q(i.value)}),o.forEach(e=>e.addEventListener(`click`,()=>Q(e.dataset.lkExample||``))),_.forEach(e=>e.addEventListener(`click`,()=>{y=e.dataset.party||`both`,_.forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),x&&Z(x,!1)})),v?.addEventListener(`click`,async()=>{if(!x)return;let e=Y(x);try{await navigator.clipboard.writeText(e),v.textContent=`District link copied`,setTimeout(()=>{v.textContent=`Copy district link`},2200)}catch{v.textContent=`Link ready in address bar`,setTimeout(()=>{v.textContent=`Copy district link`},2200)}});let $=new URLSearchParams(location.search),de=$.get(`q`);de?Q(de):($.has(`county`)||$.has(`ld`)||$.has(`precinct`))&&ue($)}