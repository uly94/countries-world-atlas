// Logica dell’interfaccia: rendering, ricerca, ordinamento ed esportazione CSV.
const countries = window.ATLANTE_COUNTRIES;
;
let activeContinent = 'Europe';
const body = document.getElementById('tableBody');
const search = document.getElementById('search');
const itSort = new Intl.Collator('it', {sensitivity:'base',numeric:true});
const columns = [
  'name','map','area_km2','capital','major_cities_8','population_millions','average_age_years',
  'government','utc_offsets','currencies','highest_points_3','major_rivers_3','major_lakes_3',
  'religions_3_with_percentages','languages_3_with_percentages','calling_code','internet_domain',
  'iso_codes','national_airline','national_railway_operator'
];
let sortKey = 'name';
let sortDirection = 1; // 1 = crescente, -1 = decrescente
const metricPatterns = {
  capital: /(\d[\d.]*\s*ab\.)/i,
  major_cities_8: /(\d[\d.]*\s*ab\.)/i,
  highest_points_3: /(\d[\d.]*\s*m\b)/i,
  major_rivers_3: /(\d[\d.]*\s*km\b)/i,
  major_lakes_3: /(\d[\d.]*\s*km²)/i,
  religions_3_with_percentages: /(\d[\d.,]*\s*%)/,
  languages_3_with_percentages: /(\d[\d.,]*\s*%)/
};
function metricValue(value,key){
  if(value===null||value===undefined||value==='')return null;
  if(typeof value==='number')return Number.isFinite(value)?value:null;
  const pattern=metricPatterns[key];
  if(!pattern)return null;
  const match=String(value).match(pattern);
  if(!match)return null;
  const number=match[1].match(/\d[\d.,]*/)?.[0];
  if(!number)return null;
  const parsed=Number(number.replace(/\./g,'').replace(',','.'));
  return Number.isFinite(parsed)?parsed:null;
}
function sortValue(country,key){
  if(key==='map'){
    const lat=Number(country.capital_lat),lon=Number(country.capital_lon);
    return Number.isFinite(lat)&&Number.isFinite(lon)?[lat,lon]:null;
  }
  if(key==='capital')return metricValue(country.capital_display,key);
  if(key==='utc_offsets'){
    const m=String(country.utc_offsets??'').match(/UTC([+-])(\d{2}):(\d{2})/);
    return m?(m[1]==='-'?-1:1)*(Number(m[2])*60+Number(m[3])):null;
  }
  if(['area_km2','population_millions','average_age_years'].includes(key)){
    return typeof country[key]==='number'&&Number.isFinite(country[key])?country[key]:null;
  }
  if(metricPatterns[key])return metricValue(country[key],key);
  const value=country[key];
  return value===null||value===undefined||value===''?null:String(value);
}
function compareSortValues(a,b){
  // I valori non quantificabili restano sempre in fondo, in entrambi i versi.
  const aMissing=a===null||a===undefined,bMissing=b===null||b===undefined;
  if(aMissing||bMissing)return aMissing?(bMissing?0:1):-1;
  if(Array.isArray(a)&&Array.isArray(b)){
    for(let i=0;i<Math.max(a.length,b.length);i++){
      const diff=(a[i]??0)-(b[i]??0);if(diff)return diff;
    }
    return 0;
  }
  if(typeof a==='number'&&typeof b==='number')return a-b;
  return itSort.compare(String(a),String(b));
}
function updateSortIndicators(){
  document.querySelectorAll('thead th[data-sort-key]').forEach(th=>{
    const selected=th.dataset.sortKey===sortKey;
    th.setAttribute('aria-sort',selected?(sortDirection===1?'ascending':'descending'):'none');
    const icon=th.querySelector('.sort-icon');
    if(icon)icon.textContent=selected?(sortDirection===1?'↑':'↓'):'↕';
    const button=th.querySelector('button');
    if(button)button.setAttribute('aria-label',`${th.textContent.trim().replace(/[↑↓↕]/g,'').trim()}: ordina ${selected?(sortDirection===1?'in ordine crescente':'in ordine decrescente'):'in ordine crescente'}`);
  });
}
document.querySelectorAll('thead th[data-sort-key] button').forEach(button=>{
  button.addEventListener('click',()=>{
    const key=button.closest('th').dataset.sortKey;
    if(sortKey===key)sortDirection*=-1;
    else{sortKey=key;sortDirection=1;}
    render();
  });
});
const missing = '<span class="muted">Non disponibile</span>';
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function fmt(v){if(v===null||v===undefined||v==='')return missing;return esc(v);}
function num(v,d=2){if(v===null||v===undefined||v==='')return missing;const n=Number(v);return Number.isFinite(n)?'<span class="num">'+n.toLocaleString('it-IT',{maximumFractionDigits:d})+'</span>':fmt(v);}
const boundaryFeatures = Array.isArray(window.ATLANTE_BOUNDARIES) ? window.ATLANTE_BOUNDARIES : [];
const boundaryIndex = new Map(boundaryFeatures.map(feature => [feature.k, feature.c]));
const regionalMapCache = new Map();
const boundaryAliases = {
  XKX: "KOS",
  "Cipro del Nord": "CYN",
  Somaliland: "SOL"
};
function unwrapLongitude(value, reference) {
  const longitude = Number(value);
  return reference + (((longitude - reference + 540) % 360) - 180);
}
function mapPolygonBounds(polygon, referenceLon) {
  const ring = polygon && polygon[0] ? polygon[0] : [];
  if (!ring.length) return null;
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const point of ring) {
    const x = unwrapLongitude(point[0], referenceLon);
    const y = Number(point[1]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    minX = Math.min(minX, x); maxX = Math.max(maxX, x);
    minY = Math.min(minY, y); maxY = Math.max(maxY, y);
  }
  if (!Number.isFinite(minX)) return null;
  return {minX, maxX, minY, maxY, centerX:(minX+maxX)/2, centerY:(minY+maxY)/2};
}
function mapPolygonPath(polygon, project) {
  let path = "";
  for (const ring of polygon) {
    if (!ring || ring.length < 4) continue;
    for (let i = 0; i < ring.length; i++) {
      const point = project(ring[i]);
      path += (i === 0 ? "M" : "L") + point[0].toFixed(1) + " " + point[1].toFixed(1) + " ";
    }
    path += "Z ";
  }
  return path.trim();
}
function mapBoundsIntersect(a, b) {
  return a.maxX >= b.minX && a.minX <= b.maxX && a.maxY >= b.minY && a.minY <= b.maxY;
}
function mapSvg(c) {
  const cacheKey = String(c.iso3 || c.name);
  if (regionalMapCache.has(cacheKey)) return regionalMapCache.get(cacheKey);
  const lat = Number(c.capital_lat), lon = Number(c.capital_lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return '<span class="muted">Mappa n/d</span>';

  let targetKey = c.iso3 && boundaryIndex.has(c.iso3) ? c.iso3 : null;
  if (!targetKey && boundaryAliases[c.iso3] && boundaryIndex.has(boundaryAliases[c.iso3])) targetKey = boundaryAliases[c.iso3];
  if (!targetKey && boundaryAliases[c.name] && boundaryIndex.has(boundaryAliases[c.name])) targetKey = boundaryAliases[c.name];

  const sourcePolygons = targetKey ? (boundaryIndex.get(targetKey) || []) : [];
  const polygonInfo = sourcePolygons.map(polygon => {
    const bounds = mapPolygonBounds(polygon, lon);
    if (!bounds) return null;
    const dx = (bounds.centerX - lon) * Math.max(0.25, Math.cos(lat * Math.PI / 180));
    const dy = bounds.centerY - lat;
    return {polygon, bounds, distance:Math.hypot(dx, dy)};
  }).filter(Boolean);

  let selectedPolygons = [];
  if (polygonInfo.length) {
    const nearest = polygonInfo.reduce((best, item) => item.distance < best.distance ? item : best, polygonInfo[0]);
    // Keep the national landmass and nearby islands, while leaving remote overseas components out of the regional view.
    selectedPolygons = polygonInfo.filter(item => item.distance <= 26);
    if (!selectedPolygons.includes(nearest)) selectedPolygons.push(nearest);
  }

  let rawBounds;
  if (selectedPolygons.length) {
    rawBounds = {
      minX:Math.min(...selectedPolygons.map(item=>item.bounds.minX)),
      maxX:Math.max(...selectedPolygons.map(item=>item.bounds.maxX)),
      minY:Math.min(...selectedPolygons.map(item=>item.bounds.minY)),
      maxY:Math.max(...selectedPolygons.map(item=>item.bounds.maxY))
    };
  } else {
    // At 1:50m scale some microstates have no separate polygon: show their regional position and capital marker.
    rawBounds = {minX:lon-3.8,maxX:lon+3.8,minY:lat-2.8,maxY:lat+2.8};
  }

  const width = Math.max(0.25, rawBounds.maxX - rawBounds.minX);
  const height = Math.max(0.25, rawBounds.maxY - rawBounds.minY);
  const padX = Math.max(2.2, width * 0.30);
  const padY = Math.max(1.8, height * 0.30);
  const viewBounds = {
    minX:rawBounds.minX-padX, maxX:rawBounds.maxX+padX,
    minY:Math.max(-88,rawBounds.minY-padY), maxY:Math.min(88,rawBounds.maxY+padY)
  };
  const centerLon = (viewBounds.minX + viewBounds.maxX) / 2;
  const centerLat = (viewBounds.minY + viewBounds.maxY) / 2;
  const longitudeScale = Math.max(0.25, Math.cos(centerLat * Math.PI / 180));
  const usableWidth = 132, usableHeight = 76;
  const scale = Math.min(
    usableWidth / Math.max(0.2,(viewBounds.maxX-viewBounds.minX)*longitudeScale),
    usableHeight / Math.max(0.2,viewBounds.maxY-viewBounds.minY)
  );
  const project = point => [
    72 + (unwrapLongitude(point[0],centerLon)-centerLon)*longitudeScale*scale,
    44 - (Number(point[1])-centerLat)*scale
  ];

  const neighborPaths = [];
  for (const feature of boundaryFeatures) {
    if (feature.k === targetKey) continue;
    for (const polygon of feature.c) {
      const bounds = mapPolygonBounds(polygon, centerLon);
      if (!bounds || !mapBoundsIntersect(bounds,viewBounds)) continue;
      const path = mapPolygonPath(polygon,project);
      if (path) neighborPaths.push('<path d="' + path + '" fill="#dfe8ed" stroke="#a9b8c3" stroke-width=".75" fill-rule="evenodd" vector-effect="non-scaling-stroke"/>');
    }
  }

  const activePaths = [];
  for (const item of selectedPolygons) {
    const path = mapPolygonPath(item.polygon,project);
    if (path) activePaths.push('<path d="' + path + '" fill="#d99a70" stroke="#8b4e34" stroke-width="1.35" fill-rule="evenodd" vector-effect="non-scaling-stroke"/>');
  }

  const capital = project([lon,lat]);
  const marker = '<circle cx="' + capital[0].toFixed(1) + '" cy="' + capital[1].toFixed(1) + '" r="4.0" fill="#ffffff" stroke="#8b4e34" stroke-width="1.4"/>' +
    '<circle cx="' + capital[0].toFixed(1) + '" cy="' + capital[1].toFixed(1) + '" r="1.7" fill="#8b4e34"/>';

  const description = selectedPolygons.length
    ? 'contorno dello Stato evidenziato; il cerchio indica la capitale'
    : 'area regionale; il cerchio indica la capitale, il contorno non è disponibile a questa scala';
  const svg = '<svg class="map" viewBox="0 0 144 88" role="img" aria-label="Mappa regionale di ' + esc(c.name) + ': ' + description + '">' +
    '<title>' + esc(c.name) + ' — ' + description + '</title>' +
    '<rect x="0" y="0" width="144" height="88" rx="7" fill="#edf4f7"/>' +
    '<path d="M0 22H144 M0 66H144 M36 0V88 M108 0V88" stroke="#dce7ed" stroke-width=".55" stroke-dasharray="2 3" fill="none"/>' +
    '<g stroke-linejoin="round" stroke-linecap="round">' + neighborPaths.join("") + activePaths.join("") + '</g>' +
    marker +
    '<rect x="4" y="4" width="36" height="10" rx="3" fill="#ffffff" fill-opacity=".85"/>' +
    '<text x="7" y="11.2" font-size="5.3" font-family="system-ui,sans-serif" fill="#516879">AREA REGIONALE</text>' +
    '</svg>';
  regionalMapCache.set(cacheKey,svg);
  return svg;
}
function flagHtml(c){return `<img class="flag" src="${esc(c.flag_url)}" alt="Bandiera ${esc(c.name)}" loading="lazy" onerror="this.outerHTML='<span class=&quot;flag-fallback&quot;>${esc(c.flag_emoji||'🏳️')}</span>'">`;}
function rowHtml(c){
 const vals={name:`<div class="country-cell">${flagHtml(c)}<span>${esc(c.name)}${c.status&&c.status!=='Stato membro ONU'?`<small class="status-note">${esc(c.status)}</small>`:''}</span></div>`,map:mapSvg(c),area_km2:num(c.area_km2,0),capital:fmt(c.capital_display),major_cities_8:fmt(c.major_cities_8),population_millions:num(c.population_millions,3),average_age_years:num(c.average_age_years,1),government:fmt(c.government),utc_offsets:fmt(c.utc_offsets),currencies:fmt(c.currencies),highest_points_3:fmt(c.highest_points_3),major_rivers_3:fmt(c.major_rivers_3),major_lakes_3:fmt(c.major_lakes_3),religions_3_with_percentages:fmt(c.religions_3_with_percentages),languages_3_with_percentages:fmt(c.languages_3_with_percentages),calling_code:fmt(c.calling_code),internet_domain:fmt(c.internet_domain),iso_codes:fmt(c.iso_codes),national_airline:fmt(c.national_airline),national_railway_operator:fmt(c.national_railway_operator)};
 return `<tr>${columns.map(k=>`<td class="${k==='name'?'country':k==='major_cities_8'?'cities':''}">${vals[k]??missing}</td>`).join('')}</tr>`;
}
function render(){
 const query=search.value.trim().toLocaleLowerCase('it'); let rows=countries.filter(c=>activeContinent&&c.continent===activeContinent);
 if(query)rows=rows.filter(c=>[c.name,c.capital,c.iso2,c.iso3,c.calling_code,c.status].filter(Boolean).join(' ').toLocaleLowerCase('it').includes(query));
 rows.sort((a,b)=>{const av=sortValue(a,sortKey),bv=sortValue(b,sortKey);const aMissing=av===null||av===undefined,bMissing=bv===null||bv===undefined;if(aMissing||bMissing)return compareSortValues(av,bv)||itSort.compare(a.name,b.name);return compareSortValues(av,bv)*sortDirection||itSort.compare(a.name,b.name);}); updateSortIndicators(); document.getElementById('visibleCount').textContent=rows.length;
 const title=activeContinent==='America'?'America':activeContinent==='Europe'?'Europa':activeContinent||'';
 document.getElementById('sectionTitle').textContent=activeContinent?title:'Seleziona un continente';
 document.getElementById('tableTitle').textContent=activeContinent?`${title} · ${rows.length} Stati`:'Seleziona un continente';
 document.getElementById('subtitle').textContent=activeContinent?'Stati sovrani, osservatori ONU e Stati a riconoscimento limitato o de facto':'Cinque continenti · 205 Stati censiti';
 document.getElementById('rowHint').textContent=query?`Risultati per “${search.value}” · Paese in terracotta, Paesi vicini in grigio, punto = capitale`:'Paese in terracotta · Paesi vicini in grigio · punto = capitale';
 if(!activeContinent){body.innerHTML='<tr><td class="empty" colspan="20">Seleziona uno dei cinque continenti qui sopra.</td></tr>';return;}
 if(!rows.length){body.innerHTML='<tr><td class="empty" colspan="20">Nessuno Stato corrisponde alla ricerca.</td></tr>';return;}
 body.innerHTML=rows.map(rowHtml).join('');
}
document.querySelectorAll('.continent').forEach(b=>b.addEventListener('click',()=>{activeContinent=b.dataset.continent;document.querySelectorAll('.continent').forEach(x=>x.classList.toggle('active',x===b));render();}));
search.addEventListener('input',render);
const csvColumns=[["Continente","continent"],["Nome Stato","name"],["Status internazionale","status"],["Bandiera (emoji)","flag_emoji"],["Codici ISO 3166-1 (alpha-2, alpha-3)","iso_codes"],["URL bandiera","flag_url"],["Superficie (km²)","area_km2"],["Capitale (abitanti)","capital_display"],["Latitudine capitale","capital_lat"],["Longitudine capitale","capital_lon"],["Città principali (abitanti)","major_cities_8"],["Popolazione (milioni; UN WPP 2024, stima 2026)","population_millions"],["Fonte popolazione","population_source"],["Età media (anni)","average_age_years"],["Fonte età media","mean_age_source"],["Forma e sistema di governo","government"],["Fuso orario","utc_offsets"],["Valuta / moneta","currencies"],["Vetta più elevata (altitudine in m)","highest_points_3"],["Fiumi principali documentati (fino a 3)","major_rivers_3"],["Laghi principali documentati (fino a 3)","major_lakes_3"],["Principali religioni (percentuali)","religions_3_with_percentages"],["Fonte religioni","religions_source"],["Principali lingue (percentuali)","languages_3_with_percentages"],["Fonte lingue","languages_source"],["Prefisso telefonico","calling_code"],["Dominio internet","internet_domain"],["Compagnia aerea di bandiera","national_airline"],["Operatore ferroviario nazionale (se identificato)","national_railway_operator"],["Fonte ONU - popolazione","un_population_source"],["Fonte CIA World Factbook (archivio; cessato nel 2026)","cia_source"],["Fonte Wikidata","wikidata_source"],["Fonte dati geografici e istituzionali","geography_source"],["Data di riferimento delle fonti","geography_updated_at"],["Nota qualità dati","data_quality_note"],["Fonte compagnie di trasporto","carriers_source"]];
function exportCsv(){const q=v=>{let s=v===null||v===undefined?'':String(v);return '"'+s.replace(/"/g,'""')+'"';};const lines=[csvColumns.map(x=>q(x[0])).join(';')];for(const c of countries){const row=csvColumns.map(x=>q(x[1]==='continent'&&c.continent==='Europe'?'Europa':c[x[1]]));lines.push(row.join(';'));}const blob=new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8;'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='paesi_mondo.csv';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);}
document.getElementById('downloadCsv').addEventListener('click',e=>{e.preventDefault();exportCsv();});
render();
