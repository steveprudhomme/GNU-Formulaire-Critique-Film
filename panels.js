// SPDX-License-Identifier: GPL-3.0-or-later
import {CRITERIA,score} from './core.js';
import {dict,criteriaLabels,sourceLabels} from './i18n.js';
import {equivalentStars,escapeHtml as esc,platformText} from './exports.js';

// Original line pictograms; no third-party assets.
const paths={
 day:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 night:'<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>',
 pdf:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 md:'<path d="m8 6-5 6 5 6m8-12 5 6-5 6m-3-15-2 18"/>',
 csv:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M10 3v18"/>',
 json:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M10 12l-2 2 2 2m4-4 2 2-2 2"/>',
 html:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 bib:'<path d="M12 5C9 3 6 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1zm0 0v15"/>',
 letterboxd:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16m10-16v16M3 9h4m-4 6h4m10-6h4m-4 6h4"/>',
 imdb:'<path d="m12 3 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',
 rottentomatoes:'<path d="M20 11a8 8 0 0 1-8 8H4l2-4a8 8 0 1 1 14-4z"/>',
 allocine:'<rect x="4" y="9" width="16" height="12" rx="2"/><path d="m4 9-1-5 15-3 2 5-16 3m4-6 3 4m3-5 3 4"/>',
 facebook:'<circle cx="5" cy="12" r="3"/><circle cx="19" cy="5" r="3"/><circle cx="19" cy="19" r="3"/><path d="m8 11 8-5M8 13l8 5"/>'
};
export const symbol=k=>'<svg class="ui-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[k]||paths.pdf)+'</svg>';
const num=(n,lang)=>n.toLocaleString(lang==='fr'?'fr-CA':'en-CA',{minimumFractionDigits:1,maximumFractionDigits:1});
export function scoreDisplay(r,lang){
 const t=dict[lang],s=score(r),stars=equivalentStars(s.value);
 return {value:s.value===null?'—':num(s.value,lang),stars:stars===null?'—':num(stars,lang),status:s.value===null?t.scoreWarn:s.complete?t.scoreComplete:t.provisional+' · '+s.scored+'/'+CRITERIA.length};
}
export function rubric(r,lang){
 const t=dict[lang],labels=criteriaLabels[lang],s=scoreDisplay(r,lang);
 return '<section class="panel rubric" aria-labelledby="rubric-heading"><h2 id="rubric-heading">'+t.score+'</h2><p class="hint">'+t.scoreHint+'</p><div class="score-summary" aria-live="polite"><div><span class="muted">'+t.weighted+'</span><div class="score-number"><strong id="score-value">'+s.value+'</strong><small> / 100</small></div></div><div><span class="muted">'+t.indicative+'</span><div class="star-number"><strong id="score-stars">'+s.stars+'</strong> / 5</div></div><p id="score-status" class="muted">'+s.status+'</p></div>'+CRITERIA.map(([k,w])=>{
 const v=r.scores[k].value, rated=typeof v==='number', label=labels[k];
 return '<div class="rubric-row"><div class="rubric-label"><div><label for="range-'+k+'">'+label+'</label><small>'+t.weight+': '+w+' %</small></div><output id="out-'+k+'" for="range-'+k+'">'+(rated?v+'/10':v==='na'?t.na:'—')+'</output></div><input class="rubric-range" id="range-'+k+'" data-range="'+k+'" type="range" min="0" max="10" step="1" value="'+(rated?v:0)+'" aria-label="'+esc(label)+'" aria-valuetext="'+(rated?v+'/10':v==='na'?t.na:t.none)+'" style="--range-value:'+(rated?v*10:0)+'%"><details><summary>'+t.scoreOptions+'</summary><label for="score-'+k+'">'+t.scoreState+'</label><select id="score-'+k+'" data-score="'+k+'"><option value="" '+(v===null?'selected':'')+'>'+t.none+'</option><option value="na" '+(v==='na'?'selected':'')+'>'+t.na+'</option>'+Array.from({length:11},(_,n)=>'<option value="'+n+'" '+(v===n?'selected':'')+'>'+n+'/10</option>').join('')+'</select><label for="why-'+k+'">'+t.why+'</label><input id="why-'+k+'" data-why="'+k+'" placeholder="'+esc(t.hintScore)+'" value="'+esc(r.scores[k].why)+'"></details></div>';
 }).join('')+'<p class="hint">'+t.indicativeHint+'</p></section>';
}
const links={letterboxd:'https://letterboxd.com/import/',imdb:'https://www.imdb.com/',rottentomatoes:'https://www.rottentomatoes.com/',allocine:'https://www.allocine.fr/',facebook:'https://www.facebook.com/'};
export function exportCards(r,lang,target,length){
 const t=dict[lang],name=k=>k==='facebook'?'Facebook':sourceLabels[k],format=[['pdf','PDF','print',t.pdfDesc],['md','Markdown','export-md',t.mdDesc],['csv','CSV','export-csv',t.csvDesc],['json','JSON','export-json',t.jsonDesc],['html','HTML','export-html',t.htmlDesc],['bib','BibTeX','export-bib',t.bibDesc]];
 const targets=['letterboxd','imdb','rottentomatoes','allocine','facebook'];
 const description={letterboxd:t.lbDesc,imdb:t.imdbDesc,rottentomatoes:t.rtDesc,allocine:t.acDesc,facebook:t.fbDesc};
 return '<section class="panel export-actions"><h2>'+t.destination+'</h2><div class="destination-list">'+targets.map(k=>'<button class="destination" data-target="'+k+'" aria-pressed="'+(target===k)+'">'+symbol(k)+'<span><strong>'+name(k)+'</strong><small>'+description[k]+'</small></span><span class="destination-arrow" aria-hidden="true">›</span></button>').join('')+'<a class="destination" href="#file-exports">'+symbol('pdf')+'<span><strong>PDF / Markdown / HTML</strong><small>'+t.independentDesc+'</small></span><span aria-hidden="true">›</span></a></div><div id="platform-panel" class="platform-panel"><h3>'+name(target)+' · '+t.reviewPreview+'</h3><p class="hint">'+t.manualExport+'</p>'+(target==='facebook'?'<label for="export-length">'+t.postLength+'</label><select id="export-length"><option value="short" '+(length==='short'?'selected':'')+'>'+t.shortPost+'</option><option value="long" '+(length==='long'?'selected':'')+'>'+t.longPost+'</option></select>':'')+'<label class="visually-hidden" for="platform-preview">'+t.reviewPreview+'</label><textarea id="platform-preview" readonly rows="6">'+esc(platformText(r,target,lang,length))+'</textarea><div class="row"><button class="primary" id="copy-platform">'+t.copy+'</button><a class="button" href="'+links[target]+'" target="_blank" rel="noopener noreferrer">'+t.openPlatform+' ↗</a>'+(target==='letterboxd'?'<button id="export-csv-platform">'+t.exportCsv+'</button>':'')+'</div></div></section><section class="panel export-actions" id="file-exports"><h2>'+t.fileFormats+'</h2><div class="format-grid">'+format.map(([k,label,id,desc])=>'<button class="format-card" id="'+id+'">'+symbol(k)+'<strong>'+label+'</strong><small>'+desc+'</small></button>').join('')+'</div><div class="export-extras"><button id="export-all">'+t.exportAll+'</button><button id="import-json">'+t.importJson+'</button><a class="button" href="./Formulaire-critique-film.fr.pdf" download>'+t.pdfForm+' ↓</a></div><input type="file" accept=".json,application/json" id="backup-file" hidden><p class="hint">'+t.pdfLimit+'</p></section>';
}
