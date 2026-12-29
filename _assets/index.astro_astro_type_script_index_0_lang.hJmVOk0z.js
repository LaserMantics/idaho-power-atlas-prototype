var e=document.querySelector(`[data-lookup]`);e&&t(e);function t(e){let t=JSON.parse(e.dataset.lookup),n=e.querySelector(`[data-lk-form]`),r=e.querySelector(`[data-lk-q]`),i=e.querySelector(`[data-lk-go]`),a=[...e.querySelectorAll(`[data-lk-example]`)],o=e.querySelector(`[data-lk-status]`),s=e.querySelector(`[data-lk-results]`),c=e.querySelector(`[data-lk-matched]`),l=e.querySelector(`[data-lk-badges]`),u=e.querySelector(`[data-lk-reps]`),d=e.querySelector(`[data-lk-ladder]`),f=e.querySelector(`[data-lk-svg]`),p=e.querySelector(`[data-lk-map-bg]`),m=e.querySelector(`[data-lk-map-layers]`),h=e.querySelector(`[data-lk-map-key]`),g=[...e.querySelectorAll(`[data-lk-switcher] button`)],_=e.querySelector(`[data-lk-copy]`),v=`both`,y=0,b=null,x=!1,S=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),C=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``),w=e=>e.split(/\s+/).filter(Boolean).slice(0,2).map(e=>e[0]).join(``).toUpperCase()||`?`,T=new Set([`ID`,`NE`,`NW`,`SE`,`SW`,`N`,`S`,`E`,`W`,`US`,`PO`,`RR`,`HC`]);function E(e){if(!e)return e;let t=e.replace(/[^A-Za-z]/g,``),n=e.replace(/[^A-Z]/g,``);return t.length<4||n.length/t.length<.75?e:e.toLowerCase().replace(/\b([a-z0-9']+)\b/g,e=>{let t=e.toUpperCase();return T.has(t)?t:/^\d+(st|nd|rd|th)$/i.test(e)?e:e.charAt(0).toUpperCase()+e.slice(1)})}function D(e){let t=(e.r||``).trim(),n=(e.seat||``).trim();if(!n)return t;let r=t.toLowerCase(),i=n.toLowerCase();if(r.includes(i))return t;let a=/^(LD\s+\d+)\s+Seat\s+[AB]$/i.exec(n);return a&&/seat\s+[ab]/i.test(t)?`${t} · ${a[1]}`:`${t} · ${n}`}let O=e=>Math.log(Math.tan(Math.PI/4+e*Math.PI/360)),k=O(t.bbox.north),A=t.W/((t.bbox.east-t.bbox.west)*Math.PI/180),j=e=>[(e[0]-t.bbox.west)*Math.PI/180*A,(k-O(e[1]))*A];function M(e,t){let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let a=t[r][0],o=t[r][1],s=t[i][0],c=t[i][1];o>e[1]!=c>e[1]&&e[0]<(s-a)*(e[1]-o)/(c-o)+a&&(n=!n)}return n}function ee(e,t){if(!M(e,t[0]))return!1;for(let n=1;n<t.length;n++)if(M(e,t[n]))return!1;return!0}function N(e,t){for(let n of e.features){let e=n.geometry;if(e.type===`Polygon`&&ee(t,e.coordinates)||e.type===`MultiPolygon`&&e.coordinates.some(e=>ee(t,e)))return n}return null}function P(e){let t=e.type===`Polygon`?[e.coordinates]:e.coordinates,n=``;for(let e of t)for(let t of e)t.length<3||(n+=`M`+t.map(e=>{let[t,n]=j(e);return`${t.toFixed(2)},${n.toFixed(2)}`}).join(`L`)+`Z`);return n}class F extends Error{}class I extends Error{}class L extends Error{}class R extends Error{}let z=new Map;function B(e){if(!z.has(e)){let t=fetch(e).then(e=>{if(!e.ok)throw new R(`HTTP ${e.status}`);return e.json()}).catch(t=>{throw z.delete(e),t instanceof R?t:new R(t?.message||`load failed`)});z.set(e,t)}return z.get(e)}let V=e=>B(t.geo+e);function H(e){let t=e.trim();return!!(/^\d{5}(-\d{4})?$/.test(t)||/^[a-zA-Z.\s]+(,\s*(ID|Idaho))?(\s+\d{5})?$/i.test(t)&&!/\d/.test(t.replace(/\d{5}/,``)))}let te=0;function ne(e,t,n=12e3){return new Promise((r,i)=>{let a=`__lkCensus${Date.now().toString(36)}${te++}`,o=document.createElement(`script`),s=!1,c=()=>{clearTimeout(l),delete window[a],o.remove()},l=setTimeout(()=>{s||(s=!0,c(),i(Error(`timeout`)))},n);window[a]=e=>{s||(s=!0,c(),t===y?r(e):i(Error(`stale`)))},o.onerror=()=>{s||(s=!0,c(),i(Error(`network`)))},o.src=`${e}&format=jsonp&callback=${a}`,o.referrerPolicy=`no-referrer`,document.head.appendChild(o)})}async function re(e,t){let n=(await ne(`https://geocoding.geo.census.gov/geocoder/geographies/onelineaddress?`+new URLSearchParams({address:e,benchmark:`Public_AR_Current`,vintage:`Current_Current`,layers:`all`}).toString(),t))?.result?.addressMatches?.[0];if(!n)return null;if(n.addressComponents?.state&&n.addressComponents.state!==`ID`)throw new F;return{pt:[n.coordinates.x,n.coordinates.y],label:E(n.matchedAddress),via:`census`,vague:!1}}let U=0;async function ie(e){let t=1050-(Date.now()-U);t>0&&await new Promise(e=>setTimeout(e,t)),U=Date.now();let n=/\b(id|idaho)\b/i.test(e)?e:`${e}, Idaho`,r=`https://nominatim.openstreetmap.org/search?`+new URLSearchParams({q:n,format:`jsonv2`,countrycodes:`us`,limit:`1`,addressdetails:`1`}).toString(),i=await fetch(r,{referrerPolicy:`strict-origin-when-cross-origin`,headers:{Accept:`application/json`}});if(i.status===503||i.status===429)throw new L;if(!i.ok)throw Error(`Nominatim HTTP ${i.status}`);let a=(await i.json())?.[0];if(!a)return null;if(a.address?.state&&a.address.state!==`Idaho`)throw new F;let o=new Set([`postcode`,`city`,`town`,`village`,`municipality`,`county`,`administrative`,`state`]),s=H(e)||o.has(a.addresstype||``)||o.has(a.type||``)||!a.address?.house_number;return{pt:[Number(a.lon),Number(a.lat)],label:E(a.display_name.replace(/, United States$/,``)),via:`osm`,vague:s}}async function ae(e,t){let n=H(e);if(!n){try{let n=await re(e,t);if(n)return n}catch(e){if(e?.message===`stale`||e instanceof F)throw e}if(t!==y)throw Error(`stale`);G(`Checking OpenStreetMap…`)}let r=await ie(e);if(r)return{...r,vague:r.vague||n};throw new I}function W(e){i.disabled=e,i.textContent=e?`Looking up…`:`Look up`,a.forEach(t=>{t.disabled=e})}function G(e,t=``){o.textContent=e,t?o.dataset.kind=t:delete o.dataset.kind}function K(e,n){return e.ph?`<span class="at-avatar ${n}"><img src="${S(t.base+e.ph)}" alt="${S(e.n)}" loading="lazy" /></span>`:`<span class="at-avatar ${n}">${S(w(e.n))}</span>`}function q(e,t){return e.map(e=>e.u?`<a class="src-chip" href="${S(e.u)}" target="_blank" rel="noopener">${S(e.n)}</a>`:`<span class="src-chip">${S(e.n)}</span>`).join(``)+(t?`<span class="lk-asof">As of ${S(t)}</span>`:``)}function J(e,n,r){let i=e===`gop`,a=i?`Republican · IDGOP`:`Democratic · IDP`,o=i?`pill--gop`:`pill--dem`,s=i?`at-avatar--gop`:`at-avatar--dem`,c=r?.customRows??n?.o??[],l=r?.srcs??n?.src??[],u=r?.asOf===void 0?n?.as_of??null:r.asOf,d=r?.unitUrl===void 0?n?.u??null:r.unitUrl,f=r?.subtitle,p=f?d?`<a class="lk-box-sub" href="${S(t.base+d)}">${S(f)} →</a>`:`<div class="lk-box-sub">${S(f)}</div>`:d?`<a class="lk-box-sub" href="${S(t.base+d)}">View committee page →</a>`:``,m=l.length||u?`<div class="lk-box-srcs">${q(l,u)}</div>`:``,h=c[0],g=c.slice(1);if(!h)return`<div class="lk-party-box lk-party-box--${e}">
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
          <div class="lk-person-role">${S(e.r)}</div>
          ${e.u?`<a class="lk-person-name" href="${S(t.base+e.u)}">${S(e.n)}</a>`:`<span class="lk-person-name">${S(e.n)}</span>`}
        </div>
      </div>
    `).join(``)}
      ${y.length?`
      <details class="lk-more-officers">
        <summary>Show officers (${y.length})</summary>
        <ul class="lk-officers-list">
          ${y.map(e=>`<li>${e.u?`<a href="${S(t.base+e.u)}">${S(e.n)}</a>`:`<strong>${S(e.n)}</strong>`}<span>${S(e.r)}</span></li>`).join(``)}
        </ul>
      </details>
    `:``}
      ${m}
    </div>`}function oe(e){x||(x=!0,p.innerHTML=`<image href="${S(t.terrain)}" x="0" y="0" width="${t.W}" height="${t.H}" preserveAspectRatio="none" />`);let n=0,r=0,i=t.W,a=t.H,o=e.county?.geometry;if(o){let e=o.type===`Polygon`?[o.coordinates]:o.coordinates,s=1/0,c=1/0,l=-1/0,u=-1/0;for(let t of e)for(let e of t[0]){let[t,n]=j(e);t<s&&(s=t),t>l&&(l=t),n<c&&(c=n),n>u&&(u=n)}let d=Math.max(8,(l-s)*.2,(u-c)*.2);n=Math.max(0,s-d),r=Math.max(0,c-d),i=Math.min(t.W-n,l-s+d*2),a=Math.min(t.H-r,u-c+d*2)}f.setAttribute(`viewBox`,`${n.toFixed(2)} ${r.toFixed(2)} ${i.toFixed(2)} ${a.toFixed(2)}`);let s=[];if(e.county&&s.push(`<path d="${P(e.county.geometry)}" fill="rgba(111,143,163,.16)" stroke="#8FB2C7" stroke-width="1.6" vector-effect="non-scaling-stroke" />`),e.ld&&!e.vague&&s.push(`<path d="${P(e.ld.geometry)}" fill="rgba(140,90,43,.22)" stroke="#D9A76A" stroke-width="1.8" vector-effect="non-scaling-stroke" />`),e.pc&&!e.vague&&s.push(`<path d="${P(e.pc.geometry)}" fill="rgba(247,244,238,.28)" stroke="#F7F4EE" stroke-width="1.8" vector-effect="non-scaling-stroke" />`),e.geo?.pt&&!e.vague){let[t,n]=j(e.geo.pt),r=Math.max(i,a)*.015;s.push(`<circle cx="${t.toFixed(2)}" cy="${n.toFixed(2)}" r="${r.toFixed(2)}" fill="#F7F4EE" stroke="#1F211C" stroke-width="2" vector-effect="non-scaling-stroke" />`)}m.innerHTML=s.join(``);let c=[`<span><i class="lk-sw lk-sw--county"></i> County</span>`,!e.vague&&e.ld?`<span><i class="lk-sw lk-sw--ld"></i> LD ${e.ld.properties.ld}</span>`:``,!e.vague&&e.pc?`<span><i class="lk-sw lk-sw--pc"></i> Precinct</span>`:``,!e.vague&&e.geo?.pt?`<span><i class="lk-sw lk-sw--pin"></i> Address</span>`:``].filter(Boolean).join(``),l=e.vague?`<strong>${S(e.cdata.name)}</strong> · Enter a street address to zoom to your exact precinct and legislative district.`:`<strong>${S(e.cdata.name)}</strong>${e.ld?` · LD ${e.ld.properties.ld}`:``}${e.pc?` · Precinct ${S(e.pc.properties.no||e.pc.properties.n)}`:``}`;h.innerHTML=`
      <div>${l}</div>
      <div class="lk-map-legend">${c}</div>
      <div class="lk-map-attr">Boundaries: U.S. Census TIGER/Line. Terrain: CGIAR-CSI SRTM.</div>
    `}function Y(e){let t=new URL(location.href);return t.search=``,t.searchParams.set(`county`,e.cslug),!e.vague&&e.ld?.properties?.ld!=null&&t.searchParams.set(`ld`,String(e.ld.properties.ld)),!e.vague&&e.cd?.properties?.cd!=null&&t.searchParams.set(`cd`,String(e.cd.properties.cd)),v!==`both`&&t.searchParams.set(`party`,v),t.toString()}function se(e){let n=e.party===`dem`?`D`:e.party===`gop`?`R`:``,r=e.party===`dem`?`dem`:`gop`,i=`
      ${K(e,`at-avatar--${r}`)}
      <div>
        <div class="lk-rep-name">${n?`<span class="pbadge pbadge--${r}">${n}</span>`:``}${S(e.n)}</div>
        <div class="lk-rep-role">${S(D(e))}</div>
      </div>
    `;return e.u?`<a class="lk-rep-card" href="${S(t.base+e.u)}">${i}</a>`:`<div class="lk-rep-card">${i}</div>`}function X(e,t,n,r){return t.length?`
      <div class="lk-rep-group">
        <div class="lk-rep-group__head">
          <h3>${S(e)}</h3>
          <div class="lk-rung__srcs">${q(n,r)}</div>
        </div>
        <div class="lk-reps__grid">${t.map(se).join(``)}</div>
      </div>
    `:``}function Z(n,r=!1){b=n,s.hidden=!1,e.classList.add(`lk-has-results`);let i=n.vague?null:n.ld?.properties?.ld??null,a=n.vague?null:n.cd?.properties?.cd??null,o=n.vague?null:n.pc?.properties?.no||n.pc?.properties?.n||null,f=n.vague?null:n.pc?.properties?.u||(o?`precinct-${n.cslug}-${o}`:null);c.textContent=n.geo?.label??n.cdata.name;try{let e=Y(n);history.replaceState(null,``,e)}catch{}let p=[];o&&p.push(`<span class="lk-badge">Precinct ${S(o)}</span>`),i!=null&&p.push(`<span class="lk-badge">Legislative District ${i}</span>`),p.push(`<span class="lk-badge">${S(n.cdata.name)}</span>`),a!=null&&p.push(`<span class="lk-badge">Congressional District ${a}</span>`),l.innerHTML=p.join(``),n.vague?G(`Enter a street address for your exact precinct. A ZIP code or city can span several precincts and districts, so only the county match is shown.`,`warn`):G(``);let m=i==null?null:n.state.lds[i],h=a==null?null:n.state.cds[a],g=n.state.senate,_=n.state.gov,y=[m?.leg?.length?X(`Idaho Legislature · District ${i} (69th Legislature)`,m.leg,m.legSrc??[],m.legAsOf??null):``,h?.o?.length?X(`U.S. House · Congressional District ${a}`,h.o,h.src??[],h.as_of??null):``,g?.o?.length?X(`U.S. Senate · Idaho`,g.o,g.src??[],g.as_of??null):``,_?.o?.length?X(`Statewide executive officials`,_.o,_.src??[],_.as_of??null):``].filter(Boolean).join(``);y?u.innerHTML=`
        <section class="lk-reps" aria-label="Your representatives">
          <div class="lk-reps__head">
            <h2>Your representatives</h2>
            <a href="${S(t.base+`legislature/`)}" style="color:var(--amber-2);font-weight:600;text-decoration:underline;font-size:.82rem">Balance of power →</a>
          </div>
          ${y}
        </section>
      `:u.innerHTML=``;let x=v===`both`||v===`gop`,C=v===`both`||v===`dem`,w=v===`both`?`lk-split`:`lk-split lk-split--single`,T=[];if(!n.vague&&f){let e=n.cdata.gop?.precincts?.[f]??null,t=n.cdata.dem?.precincts?.[f]??null;T.push(`
        <article class="lk-rung">
          <div class="lk-rung__num">1</div>
          <div class="lk-rung__card">
            <div class="lk-rung__top">
              <div><span class="lk-rung__lbl">Precinct</span><span class="lk-rung__title">${S(n.cdata.name)}, Precinct ${S(o??``)}</span></div>
            </div>
            <div class="${w}">
              ${x?J(`gop`,null,{customRows:e?.t??[],subtitle:e?`Precinct ${o} (GOP)`:void 0,unitUrl:e?.u??null,srcs:e?.src??[],asOf:e?.as_of??null}):``}
              ${C?J(`dem`,null,{customRows:t?.t??[],subtitle:t?`Precinct ${o} (Dem)`:void 0,unitUrl:t?.u??null,srcs:t?.src??[],asOf:t?.as_of??null}):``}
            </div>
          </div>
        </article>
      `)}T.push(`
      <article class="lk-rung">
        <div class="lk-rung__num">2</div>
        <div class="lk-rung__card">
          <div class="lk-rung__top">
            <div><span class="lk-rung__lbl">County</span><a class="lk-rung__title" href="${S(t.base+n.cdata.u)}">${S(n.cdata.name)}</a></div>
          </div>
          <div class="${w}">
            ${x?J(`gop`,n.cdata.gop):``}
            ${C?J(`dem`,n.cdata.dem):``}
          </div>
        </div>
      </article>
    `),m&&T.push(`
        <article class="lk-rung">
          <div class="lk-rung__num">3</div>
          <div class="lk-rung__card">
            <div class="lk-rung__top">
              <div><span class="lk-rung__lbl">Legislative District</span><a class="lk-rung__title" href="${S(t.base+m.u)}">${S(m.n)}</a></div>
            </div>
            <div class="${w}">
              ${x?J(`gop`,m.gop):``}
              ${C?J(`dem`,m.dem):``}
            </div>
          </div>
        </article>
      `);let E=n.cdata.gop?.region?n.state.regions.gop[n.cdata.gop.region]:null,D=n.cdata.dem?.region?n.state.regions.dem[n.cdata.dem.region]:null;if(E||D){let e=E&&D?`Party regions · GOP ${E.n} · IDP ${D.n}`:E?.n??D?.n??`Region`;T.push(`
        <article class="lk-rung">
          <div class="lk-rung__num">4</div>
          <div class="lk-rung__card">
            <div class="lk-rung__top">
              <div><span class="lk-rung__lbl">Region</span><span class="lk-rung__title">${S(e)}</span></div>
            </div>
            <div class="${w}">
              ${x?J(`gop`,E,{subtitle:E?`IDGOP ${E.n}`:void 0}):``}
              ${C?J(`dem`,D,{subtitle:D?`IDP ${D.n}`:void 0}):``}
            </div>
          </div>
        </article>
      `)}let O=n.state.parties.gop,k=n.state.parties.dem;T.push(`
      <article class="lk-rung">
        <div class="lk-rung__num">5</div>
        <div class="lk-rung__card">
          <div class="lk-rung__top">
            <div><span class="lk-rung__lbl">State</span><span class="lk-rung__title">State party chairs</span></div>
          </div>
          <div class="${w}">
            ${x?J(`gop`,O):``}
            ${C?J(`dem`,k):``}
          </div>
        </div>
      </article>
    `),d.innerHTML=T.join(``),oe(n),r&&(s.scrollIntoView({behavior:`smooth`,block:`start`}),c.focus({preventScroll:!0}))}async function Q(e){let n=e.trim();if(!n)return;let i=++y;r.value=n,W(!0),G(`Finding address…`);try{let e=await ae(n,i);if(i!==y)return;G(`Matching Idaho boundaries…`);let r=await V(`county.json`);if(i!==y)return;let a=N(r,e.pt);if(!a)throw new F;let o=C(a.properties.name),s=!e.vague&&t.coverage.includes(o),[c,l,u,d,f]=await Promise.all([V(`ld.json`),V(`cd.json`),s?V(`precincts/${o}.json`):Promise.resolve(null),B(t.data+`state.json`),B(t.data+`county-${o}.json`)]);if(i!==y)return;let p=e.vague?null:N(c,e.pt),m=e.vague?null:N(l,e.pt),h=!e.vague&&u?N(u,e.pt):null;Z({geo:e,vague:e.vague,county:a,ld:p,cd:m,pc:h,cslug:o,state:d,cdata:f},!0)}catch(e){if(i!==y||e?.message===`stale`)return;s.hidden=!0,e instanceof F?G(`That address appears to be outside Idaho. Try an Idaho street address.`,`error`):e instanceof R?G(`Couldn’t load district directory data right now. Please try again.`,`error`):e instanceof L?G(`Geocoder service busy, please try again in a moment.`,`error`):e instanceof I?G(`No matching Idaho address found. Try including a street number, city, and ZIP code.`,`error`):G(`Geocoder service busy, please try again in a moment.`,`error`)}finally{i===y&&W(!1)}}async function ce(e){let n=e.get(`county`);if(!n)return;if(!t.counties.includes(n)){G(`We couldn’t find a county named “${n}”. Enter an Idaho street address above or browse all 44 counties.`,`error`);return}let r=e.get(`party`);(r===`gop`||r===`dem`||r===`both`)&&(v=r,g.forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.party===v))));let i=++y;W(!0);try{let[r,a,o,s,c]=await Promise.all([V(`county.json`),V(`ld.json`),V(`cd.json`),B(t.data+`state.json`),B(t.data+`county-${n}.json`)]);if(i!==y)return;let l=r.features.find(e=>C(e.properties.name)===n)??null,u=e.get(`ld`)?Number(e.get(`ld`)):null,d=e.get(`cd`)?Number(e.get(`cd`)):null,f=u==null?null:a.features.find(e=>e.properties.ld===u)??null,p=d==null?null:o.features.find(e=>e.properties.cd===d)??null;Z({geo:null,vague:f==null,county:l,ld:f,cd:p,pc:null,cslug:n,state:s,cdata:c},!1)}catch(e){i===y&&G(e instanceof R?`Couldn’t load district directory data right now. Please try again.`:`Lookup service busy, try again.`,`error`)}finally{i===y&&W(!1)}}n.addEventListener(`submit`,e=>{e.preventDefault(),Q(r.value)}),a.forEach(e=>e.addEventListener(`click`,()=>Q(e.dataset.lkExample||``))),g.forEach(e=>e.addEventListener(`click`,()=>{v=e.dataset.party||`both`,g.forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),b&&Z(b,!1)})),_?.addEventListener(`click`,async()=>{if(!b)return;let e=Y(b);try{await navigator.clipboard.writeText(e),_.textContent=`District link copied`,setTimeout(()=>{_.textContent=`Copy district link`},2200)}catch{_.textContent=`Link ready in address bar`,setTimeout(()=>{_.textContent=`Copy district link`},2200)}});let $=new URLSearchParams(location.search),le=$.get(`q`);le?Q(le):($.has(`county`)||$.has(`ld`)||$.has(`precinct`))&&ce($)}