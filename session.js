// SPDX-License-Identifier: GPL-3.0-or-later
import {SOURCES,META,CATEGORIES,parseTime} from './core.js';

/** Normalize non-secret provider preferences. Selection order is the search/display order. */
export function sourcePreferences(value){
  const strategy=['multiple','single','manual'].includes(value?.strategy)?value.strategy:'multiple';
  let chosen=Array.isArray(value?.chosen)?[...new Set(value.chosen.filter(s=>SOURCES.includes(s)))]:['wikidata'];
  if(strategy==='single')chosen=[chosen[0]||'wikidata'];
  return {strategy,chosen};
}
export function changeSourceOrder(chosen,source,direction){
  const next=[...chosen],from=next.indexOf(source),to=from+direction;
  if(from>=0&&to>=0&&to<next.length)[next[from],next[to]]=[next[to],next[from]];
  return next;
}
/** Compare only candidates with at least one shared stable ID and no contradictory ID. */
export function matchingFilm(a,b){
  const common=['imdbId','tmdbId','wikidataId'].filter(k=>a?.[k]&&b?.[k]);
  return common.length>0&&common.every(k=>String(a[k])===String(b[k]));
}
export function fieldDifferences(candidate,results,field){
  if(!META.includes(field))return [];
  return results.filter(other=>other!==candidate&&other.source!==candidate.source&&matchingFilm(candidate.fields,other.fields)&&other.fields[field]&&String(other.fields[field])!==String(candidate.fields[field])).map(other=>({source:other.source,value:String(other.fields[field])}));
}
export function editObservation(review,noteId,{time,category,kind,text}){
  const note=review.notes.find(n=>n.id===noteId);
  const at=typeof time==='string'?parseTime(time):null;
  if(!note||at===null||!CATEGORIES.includes(category)||!['plus','neutral','minus'].includes(kind)||typeof text!=='string')return false;
  Object.assign(note,{at,category,kind,text:text.trim()});
  return true;
}
export function backupPlan(incoming,existing){
  const seen=new Set(existing.map(v=>v.id)),add=[];
  for(const review of incoming){if(!seen.has(review.id)){seen.add(review.id);add.push(review);}}
  return {add,skipped:incoming.length-add.length};
}
