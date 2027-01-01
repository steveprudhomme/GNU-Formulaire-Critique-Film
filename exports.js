// SPDX-License-Identifier: GPL-3.0-or-later
import {score,timecode} from './core.js';
import {categoryLabels,dict} from './i18n.js';
export const equivalentStars=value=>value===null?null:Math.round(value/10)/2;
export const resolveTheme=(choice,discreet=false)=>!discreet&&choice==='day'?'day':'night';
export const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function exportHtml(r,lang='fr'){
  const name=escapeHtml(r.reviewTitle||r.film.title||r.film.original||(lang==='fr'?'Critique':'Review'));
  const t=dict[lang],f=r.film,s=score(r),p=v=>'<p>'+escapeHtml(v)+'</p>';
  const items=r.notes.map(n=>'<li>'+escapeHtml(timecode(n.at)+' · '+(categoryLabels[lang][n.category]||n.category)+' — '+n.text)+'</li>').join('');
  const sources=[...new Set([...Object.values(r.provenance),...r.links].map(x=>x.url))].map(x=>'<li>'+escapeHtml(x)+'</li>').join('');
  return '<!doctype html>\n<html lang="'+(lang==='en'?'en':'fr-CA')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+name+'</title><style>body{font:1rem/1.6 system-ui;max-width:72ch;margin:2rem auto;padding:0 1rem;color:#202020;background:#fff}p,li{white-space:pre-wrap;overflow-wrap:anywhere}</style></head><body><main><article><h1>'+name+'</h1>'+p([f.title,f.year,f.director].filter(Boolean).join(' · '))+p(t.date+': '+r.date)+p(t.personal+': '+(r.personal||'—'))+p(t.weighted+': '+(s.value===null?'—':s.value+'/100'+(s.complete?'':' — '+t.provisional)))+(r.spoilers?p(t.spoilers):'')+'<h2>'+t.review+'</h2>'+p(r.review)+'<h2>'+t.notes+'</h2><ul>'+items+'</ul><h2>'+t.references+'</h2><ul>'+sources+'</ul>'+p(r.references)+'</article></main></body></html>\n';
}
const bibEscape=s=>String(s??'').replace(/[\\{}%&#_$~^\n\r]/g,c=>({'\\':'\\textbackslash{}','{':'\\{','}':'\\}','%':'\\%','&':'\\&','#':'\\#','_':'\\_','$':'\\$','~':'\\textasciitilde{}','^':'\\textasciicircum{}','\n':' ','\r':' '}[c]));
const field=(key,val)=>val?'  '+key+' = {'+bibEscape(val)+'}':null;
const entry=(key,fields)=>'@misc{'+key+',\n'+fields.filter(Boolean).join(',\n')+'\n}';
export function exportBibtex(r){
  const entries=[];const title=r.film.original||r.film.title;
  if(title)entries.push(entry('film',[field('title',title),field('year',r.film.year),field('note',r.film.director?'Director / Réalisation : '+r.film.director:'')]));
  const links=new Map();
  for(const p of [...Object.values(r.provenance),...r.links]){if(typeof p.url==='string'&&p.url.startsWith('https://')){const old=links.get(p.url);if(!old||(!old.accessed&&p.accessed))links.set(p.url,p);}}
  let n=0;for(const [url,p] of links)entries.push(entry('source'+(++n),[field('title',p.source),field('howpublished',url),field('note',p.accessed?'Accessed / Consulté : '+p.accessed:'')]));
  return '% GNU FilmCritic — verify / vérifier les références APA-UQAM avant publication.\n'+entries.join('\n\n')+'\n';
}
export function platformText(r,target,lang='fr',length='long'){
  const f=r.film,en=lang==='en',title=f.title||f.original||'',heading=[title,f.year?'('+f.year+')':''].filter(Boolean).join(' ');
  const rating=r.personal===''?null:Number(r.personal);
  const note=rating===null?'':(en?'Personal rating':'Note personnelle')+': '+(target==='imdb'?Math.round(rating*2)+'/10':rating+'/5');
  const date=target==='letterboxd'&&r.date?(en?'Viewed':'Visionnement')+': '+r.date:'';
  const body=target==='facebook'&&length==='short'?(r.review.split(/\n\s*\n/)[0]||'').trim():r.review;
  const spoiler=r.spoilers?(en?'Spoilers.':'Divulgâcheurs.'):'';
  return [heading,note,date,spoiler,body].filter(Boolean).join('\n\n');
}
