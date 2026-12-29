var e=document.querySelector(`[data-lookup]`);e&&t(e);function t(e){let t=JSON.parse(e.dataset.lookup),n=e.querySelector(`[data-lk-form]`),r=e.querySelector(`[data-lk-q]`),i=e.querySelector(`[data-lk-go]`),a=[...e.querySelectorAll(`[data-lk-example]`)],o=e.querySelector(`[data-lk-status]`),s=e.querySelector(`[data-lk-results]`),c=e.querySelector(`[data-lk-matched]`),l=e.querySelector(`[data-lk-badges]`),u=e.querySelector(`[data-lk-reps]`),d=e.querySelector(`[data-lk-ladder]`),f=e.querySelector(`[data-lk-svg]`),p=e.querySelector(`[data-lk-map-layers]`),m=e.querySelector(`[data-lk-map-key]`),h=[...e.querySelectorAll(`[data-lk-switcher] button`)],g=`both`,_=0,v=null,y=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),b=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``),x=e=>e.split(/\s+/).filter(Boolean).slice(0,2).map(e=>e[0]).join(``).toUpperCase()||`?`,S=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),C=S(t.bbox.north),w=t.W/((t.bbox.east-t.bbox.west)*Math.PI/180),T=e=>[(e[0]-t.bbox.west)*Math.PI/180*w,(C-S(e[1]))*w];function E(e,t){let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let a=t[r][0],o=t[r][1],s=t[i][0],c=t[i][1];o>e[1]!=c>e[1]&&e[0]<(s-a)*(e[1]-o)/(c-o)+a&&(n=!n)}return n}function D(e,t){if(!E(e,t[0]))return!1;for(let n=1;n<t.length;n++)if(E(e,t[n]))return!1;return!0}function O(e,t){for(let n of e.features){let e=n.geometry;if(e.type===`Polygon`&&D(t,e.coordinates)||e.type===`MultiPolygon`&&e.coordinates.some(e=>D(t,e)))return n}return null}function k(e){let t=e.type===`Polygon`?[e.coordinates]:e.coordinates,n=``;for(let e of t)for(let t of e)t.length<3||(n+=`M`+t.map(e=>{let[t,n]=T(e);return`${t.toFixed(1)},${n.toFixed(1)}`}).join(`L`)+`Z`);return n}let A=new Map;function j(e){return A.has(e)||A.set(e,fetch(e).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.json()})),A.get(e)}let M=e=>j(t.geo+e);function N(e){let t=e.trim();return!!(/^\d{5}(-\d{4})?$/.test(t)||/^[a-zA-Z.\s]+(,\s*(ID|Idaho))?(\s+\d{5})?$/i.test(t)&&!/\d/.test(t.replace(/\d{5}/,``)))}class P extends Error{}class F extends Error{}class I extends Error{}let L=0;function R(e,t,n=12e3){return new Promise((r,i)=>{let a=`__lkCensus${Date.now().toString(36)}${L++}`,o=document.createElement(`script`),s=!1,c=()=>{clearTimeout(l),delete window[a],o.remove()},l=setTimeout(()=>{s||(s=!0,c(),i(Error(`timeout`)))},n);window[a]=e=>{s||(s=!0,c(),t===_?r(e):i(Error(`stale`)))},o.onerror=()=>{s||(s=!0,c(),i(Error(`network`)))},o.src=`${e}&format=jsonp&callback=${a}`,o.referrerPolicy=`no-referrer`,document.head.appendChild(o)})}async function z(e,t){let n=(await R(`https://geocoding.geo.census.gov/geocoder/geographies/onelineaddress?`+new URLSearchParams({address:e,benchmark:`Public_AR_Current`,vintage:`Current_Current`,layers:`all`}).toString(),t))?.result?.addressMatches?.[0];if(!n)return null;if(n.addressComponents?.state&&n.addressComponents.state!==`ID`)throw new P;return{pt:[n.coordinates.x,n.coordinates.y],label:n.matchedAddress,via:`census`,vague:!1}}let B=0;async function V(e){let t=1050-(Date.now()-B);t>0&&await new Promise(e=>setTimeout(e,t)),B=Date.now();let n=/\b(id|idaho)\b/i.test(e)?e:`${e}, Idaho`,r=`https://nominatim.openstreetmap.org/search?`+new URLSearchParams({q:n,format:`jsonv2`,countrycodes:`us`,limit:`1`,addressdetails:`1`}).toString(),i=await fetch(r,{referrerPolicy:`strict-origin-when-cross-origin`,headers:{Accept:`application/json`}});if(i.status===503||i.status===429)throw new I;if(!i.ok)throw Error(`Nominatim HTTP ${i.status}`);let a=(await i.json())?.[0];if(!a)return null;if(a.address?.state&&a.address.state!==`Idaho`)throw new P;let o=new Set([`postcode`,`city`,`town`,`village`,`municipality`,`county`,`administrative`,`state`]),s=N(e)||o.has(a.addresstype||``)||o.has(a.type||``)||!a.address?.house_number;return{pt:[Number(a.lon),Number(a.lat)],label:a.display_name.replace(/, United States$/,``),via:`osm`,vague:s}}async function H(e,t){let n=N(e);if(!n){try{let n=await z(e,t);if(n)return n}catch(e){if(e?.message===`stale`||e instanceof P)throw e}if(t!==_)throw Error(`stale`);W(`Checking OpenStreetMap…`)}let r=await V(e);if(r)return{...r,vague:r.vague||n};throw new F}function U(e){i.disabled=e,i.textContent=e?`Looking up…`:`Look up`,a.forEach(t=>{t.disabled=e})}function W(e,t=``){o.textContent=e,t?o.dataset.kind=t:delete o.dataset.kind}function G(e,n){return e.ph?`<span class="at-avatar ${n}"><img src="${y(t.base+e.ph)}" alt="${y(e.n)}" loading="lazy" /></span>`:`<span class="at-avatar ${n}">${y(x(e.n))}</span>`}function K(e,t){return e.map(e=>e.u?`<a class="src-chip" href="${y(e.u)}" target="_blank" rel="noopener">${y(e.n)}</a>`:`<span class="src-chip">${y(e.n)}</span>`).join(``)+(t?`<span>As of ${y(t)}</span>`:``)}function q(e,n,r,i){let a=e===`gop`,o=a?`Republican · IDGOP`:`Democratic · IDP`,s=a?`pill--gop`:`pill--dem`,c=a?`at-avatar--gop`:`at-avatar--dem`,l=r??n?.o??[],u=l[0],d=l.slice(1),f=i?`<div style="font-size:.74rem;color:var(--ink-3)">${y(i)}</div>`:``;if(!u)return`<div class="lk-party-box lk-party-box--${e}">
        <span class="pill ${s}">${o}</span>
        ${f}
        <div style="font-size:.82rem;color:var(--ink-3)">No officer currently listed in public records.</div>
      </div>`;let p=!a&&l.length===2&&/representative/i.test(l[0].r)&&/representative/i.test(l[1].r),m=p?l:[u],h=p?[]:d;return`<div class="lk-party-box lk-party-box--${e}">
      <span class="pill ${s}">${o}</span>
      ${f}
      ${m.map(e=>`
      <div class="lk-person-row">
        ${G(e,c)}
        <div>
          <div class="lk-person-role">${y(e.r)}</div>
          ${e.u?`<a class="lk-person-name" href="${y(t.base+e.u)}">${y(e.n)}</a>`:`<span class="lk-person-name">${y(e.n)}</span>`}
          ${e.single?`<span class="lk-single-tag">Single source · likely, not confirmed</span>`:``}
        </div>
      </div>
    `).join(``)}
      ${h.length?`
      <details class="lk-more-officers">
        <summary>Show officers (${h.length})</summary>
        <ul class="lk-officers-list">
          ${h.map(e=>`<li>${e.u?`<a href="${y(t.base+e.u)}">${y(e.n)}</a>`:`<strong>${y(e.n)}</strong>`}<span>${y(e.r)}</span></li>`).join(``)}
        </ul>
      </details>
    `:``}
    </div>`}function J(e){let n=[];if(e.county&&n.push(`<path d="${k(e.county.geometry)}" fill="rgba(111,143,163,.16)" stroke="#8FB2C7" stroke-width="1.3" />`),e.ld&&!e.vague&&n.push(`<path d="${k(e.ld.geometry)}" fill="rgba(140,90,43,.20)" stroke="#D9A76A" stroke-width="1.2" />`),e.pc&&!e.vague&&n.push(`<path d="${k(e.pc.geometry)}" fill="rgba(247,244,238,.28)" stroke="#F7F4EE" stroke-width="1.3" />`),e.geo?.pt&&!e.vague){let[t,r]=T(e.geo.pt);n.push(`<circle cx="${t.toFixed(1)}" cy="${r.toFixed(1)}" r="4.5" fill="#F7F4EE" stroke="#1F211C" stroke-width="1.5" />`)}p.innerHTML=n.join(``);let r=e.county?.geometry;if(r){let e=r.type===`Polygon`?[r.coordinates]:r.coordinates,n=1/0,i=1/0,a=-1/0,o=-1/0;for(let t of e)for(let e of t[0]){let[t,r]=T(e);t<n&&(n=t),t>a&&(a=t),r<i&&(i=r),r>o&&(o=r)}let s=Math.max(12,(a-n)*.25,(o-i)*.25),c=Math.max(0,n-s),l=Math.max(0,i-s),u=Math.min(t.W-c,a-n+s*2),d=Math.min(t.H-l,o-i+s*2);f.setAttribute(`viewBox`,`${c.toFixed(1)} ${l.toFixed(1)} ${u.toFixed(1)} ${d.toFixed(1)}`)}else f.setAttribute(`viewBox`,`0 0 ${t.W} ${t.H}`);m.innerHTML=e.vague?`<strong>${y(e.cdata.name)}</strong> · Enter a street address to zoom to your exact precinct and legislative district.`:`<strong>${y(e.cdata.name)}</strong>${e.ld?` · LD ${e.ld.properties.ld}`:``}${e.pc?` · Precinct ${y(e.pc.properties.no||e.pc.properties.n)}`:``}`}function Y(e){v=e,s.hidden=!1;let n=e.vague?null:e.ld?.properties?.ld??null,r=e.vague?null:e.cd?.properties?.cd??null,i=e.vague?null:e.pc?.properties?.no||e.pc?.properties?.n||null,a=e.vague?null:e.pc?.properties?.u||(i?`precinct-${e.cslug}-${i}`:null);c.textContent=e.geo?.label??e.cdata.name;let o=[];i&&o.push(`<span class="lk-badge">Precinct ${y(i)}</span>`),n!=null&&o.push(`<span class="lk-badge">Legislative District ${n}</span>`),o.push(`<span class="lk-badge">${y(e.cdata.name)}</span>`),r!=null&&o.push(`<span class="lk-badge">Congressional District ${r}</span>`),l.innerHTML=o.join(``),e.vague?W(`Enter a street address for your exact precinct. A ZIP code or city can span several precincts and districts, so only the county match is shown.`,`warn`):W(``);let f=n==null?null:e.state.lds[n],p=r==null?null:e.state.cds[r],m=e.state.senate,h=[...f?.leg??[],...p?.o??[],...m?.o??[]];h.length?u.innerHTML=`
        <section class="lk-reps" aria-label="Your representatives">
          <div class="lk-reps__head">
            <h2>Your representatives</h2>
            <span class="lk-reps__sub">${n==null?`Idaho federal delegation`:`Legislative District ${n}`}${r==null?``:` · Congressional District ${r}`}</span>
          </div>
          <div class="lk-reps__grid">
            ${h.map(e=>{let n=e.party===`dem`?`D`:e.party===`gop`?`R`:``,r=e.party===`dem`?`dem`:`gop`,i=`
                ${G(e,`at-avatar--${r}`)}
                <div>
                  <div class="lk-rep-name">${n?`<span class="pbadge pbadge--${r}">${n}</span>`:``}${y(e.n)}</div>
                  <div class="lk-rep-role">${y(e.r)}${e.seat?` · ${y(e.seat)}`:``}</div>
                </div>
              `;return e.u?`<a class="lk-rep-card" href="${y(t.base+e.u)}">${i}</a>`:`<div class="lk-rep-card">${i}</div>`}).join(``)}
          </div>
          <div class="lk-reps__foot">
            <div class="lk-rung__srcs">${K(f?.legSrc??[],f?.legAsOf??null)}</div>
            <a href="${y(t.base+`legislature/`)}" style="color:var(--amber-2);font-weight:600;text-decoration:none">Balance of power · who holds each seat →</a>
          </div>
        </section>
      `:u.innerHTML=``;let _=g===`both`||g===`gop`,b=g===`both`||g===`dem`,x=g===`both`?`lk-split`:`lk-split lk-split--single`,S=[];if(!e.vague&&a){let t=e.cdata.gop?.precincts?.[a]??null,n=e.cdata.dem?.precincts?.[a]??null,r=[...t?.src??[],...n?.src??[]].slice(0,2),o=n?.as_of??t?.as_of??null;S.push(`
        <article class="lk-rung">
          <div class="lk-rung__num">1</div>
          <div class="lk-rung__card">
            <div class="lk-rung__top">
              <div><span class="lk-rung__lbl">Precinct</span><span class="lk-rung__title">${y(e.cdata.name)}, Precinct ${y(i??``)}</span></div>
              <div class="lk-rung__srcs">${K(r,o)}</div>
            </div>
            <div class="${x}">
              ${_?q(`gop`,null,t?.t??[]):``}
              ${b?q(`dem`,null,n?.t??[]):``}
            </div>
          </div>
        </article>
      `)}let C=[..._?e.cdata.gop?.src??[]:[],...b?e.cdata.dem?.src??[]:[]].slice(0,2);if(S.push(`
      <article class="lk-rung">
        <div class="lk-rung__num">2</div>
        <div class="lk-rung__card">
          <div class="lk-rung__top">
            <div><span class="lk-rung__lbl">County</span><a class="lk-rung__title" href="${y(t.base+e.cdata.u)}">${y(e.cdata.name)}</a></div>
            <div class="lk-rung__srcs">${K(C,e.cdata.dem?.as_of??e.cdata.gop?.as_of??null)}</div>
          </div>
          <div class="${x}">
            ${_?q(`gop`,e.cdata.gop):``}
            ${b?q(`dem`,e.cdata.dem):``}
          </div>
        </div>
      </article>
    `),f){let e=[..._?f.gop?.src??[]:[],...b?f.dem?.src??[]:[]].slice(0,2);S.push(`
        <article class="lk-rung">
          <div class="lk-rung__num">3</div>
          <div class="lk-rung__card">
            <div class="lk-rung__top">
              <div><span class="lk-rung__lbl">Legislative District</span><a class="lk-rung__title" href="${y(t.base+f.u)}">${y(f.n)}</a></div>
              <div class="lk-rung__srcs">${K(e,f.dem?.as_of??f.gop?.as_of??null)}</div>
            </div>
            <div class="${x}">
              ${_?q(`gop`,f.gop):``}
              ${b?q(`dem`,f.dem):``}
            </div>
          </div>
        </article>
      `)}let w=e.cdata.gop?.region?e.state.regions.gop[e.cdata.gop.region]:null,T=e.cdata.dem?.region?e.state.regions.dem[e.cdata.dem.region]:null;if(w||T){let e=w&&T?`Party regions differ · GOP ${w.n} · IDP ${T.n}`:w?.n??T?.n??`Region`,t=[..._?w?.src??[]:[],...b?T?.src??[]:[]].slice(0,2);S.push(`
        <article class="lk-rung">
          <div class="lk-rung__num">4</div>
          <div class="lk-rung__card">
            <div class="lk-rung__top">
              <div><span class="lk-rung__lbl">Region</span><span class="lk-rung__title">${y(e)}</span></div>
              <div class="lk-rung__srcs">${K(t,T?.as_of??w?.as_of??null)}</div>
            </div>
            <div class="${x}">
              ${_?q(`gop`,w,void 0,w?`IDGOP ${w.n}`:void 0):``}
              ${b?q(`dem`,T,void 0,T?`IDP ${T.n}`:void 0):``}
            </div>
          </div>
        </article>
      `)}let E=e.state.parties.gop,D=e.state.parties.dem,O=[..._?E?.src??[]:[],...b?D?.src??[]:[]].slice(0,2);S.push(`
      <article class="lk-rung">
        <div class="lk-rung__num">5</div>
        <div class="lk-rung__card">
          <div class="lk-rung__top">
            <div><span class="lk-rung__lbl">State</span><span class="lk-rung__title">State party chairs</span></div>
            <div class="lk-rung__srcs">${K(O,D?.as_of??E?.as_of??null)}</div>
          </div>
          <div class="${x}">
            ${_?q(`gop`,E):``}
            ${b?q(`dem`,D):``}
          </div>
        </div>
      </article>
    `),d.innerHTML=S.join(``),J(e)}async function X(e){let n=e.trim();if(!n)return;let i=++_;r.value=n,U(!0),W(`Finding address…`);try{let e=await H(n,i);if(i!==_)return;W(`Matching Idaho boundaries…`);let r=await M(`county.json`);if(i!==_)return;let a=O(r,e.pt);if(!a)throw new P;let o=b(a.properties.name),s=!e.vague&&t.coverage.includes(o),[c,l,u,d,f]=await Promise.all([M(`ld.json`),M(`cd.json`),s?M(`precincts/${o}.json`):Promise.resolve(null),j(t.data+`state.json`),j(t.data+`county-${o}.json`)]);if(i!==_)return;let p=e.vague?null:O(c,e.pt),m=e.vague?null:O(l,e.pt),h=!e.vague&&u?O(u,e.pt):null;Y({geo:e,vague:e.vague,county:a,ld:p,cd:m,pc:h,cslug:o,state:d,cdata:f})}catch(e){if(i!==_||e?.message===`stale`)return;s.hidden=!0,e instanceof P?W(`That address appears to be outside Idaho. Try an Idaho street address.`,`error`):e instanceof I?W(`Lookup service busy, try again.`,`error`):e instanceof F?W(`No matching Idaho address found. Try including a street number, city, and ZIP code.`,`error`):W(`Lookup service busy, try again.`,`error`)}finally{i===_&&U(!1)}}async function Z(e){let n=e.get(`county`);if(!n)return;if(!t.counties.includes(n)){W(`We couldn’t find a county named “${n}”. Enter an Idaho street address above or browse all 44 counties.`,`error`);return}let r=++_;U(!0);try{let[i,a,o,s,c]=await Promise.all([M(`county.json`),M(`ld.json`),M(`cd.json`),j(t.data+`state.json`),j(t.data+`county-${n}.json`)]);if(r!==_)return;let l=i.features.find(e=>b(e.properties.name)===n)??null,u=e.get(`ld`)?Number(e.get(`ld`)):null,d=e.get(`cd`)?Number(e.get(`cd`)):null,f=u==null?null:a.features.find(e=>e.properties.ld===u)??null,p=d==null?null:o.features.find(e=>e.properties.cd===d)??null;Y({geo:null,vague:f==null,county:l,ld:f,cd:p,pc:null,cslug:n,state:s,cdata:c})}catch{r===_&&W(`Lookup service busy, try again.`,`error`)}finally{r===_&&U(!1)}}n.addEventListener(`submit`,e=>{e.preventDefault(),X(r.value)}),a.forEach(e=>e.addEventListener(`click`,()=>X(e.dataset.lkExample||``))),h.forEach(e=>e.addEventListener(`click`,()=>{g=e.dataset.party||`both`,h.forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),v&&Y(v)}));let Q=new URLSearchParams(location.search),$=Q.get(`q`);$?X($):(Q.has(`county`)||Q.has(`ld`)||Q.has(`precinct`))&&Z(Q)}