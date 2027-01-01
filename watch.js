// SPDX-License-Identifier: GPL-3.0-or-later
// Compact viewing interface. Original vector pictograms; no external icon dependency.
import {CATEGORIES,elapsed,timecode} from './core.js';
import {dict,categoryLabels} from './i18n.js';

const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
  image:'<rect x="3" y="6" width="18" height="15" rx="2"/><path d="m8 6 1.5-3h5L16 6"/><circle cx="12" cy="13" r="3.3"/>',
  music:'<path d="M9 17V5l11-2v12M9 8l11-2"/><ellipse cx="6" cy="17.5" rx="3" ry="2.5"/><ellipse cx="17" cy="15.5" rx="3" ry="2.5"/>',
  sound:'<path d="M3 10v4M6 7v10M9 4v16M12 2v20M15 6v12M18 9v6M21 11v2"/>',
  characters:'<circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6M17 13a5 5 0 0 1 4 5v3"/>',
  edit:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8 8 12 12M8 16 20 4M13 11l1 1"/>',
  story:'<path d="M12 5c-3-2.5-6-2.5-10-2v16c4-.5 7 0 10 3 3-3 6-3.5 10-3V3c-4-.5-7-.5-10 2zM12 5v17"/>',
  themes:'<path d="M8 16c0-2-4-3.5-4-8a8 8 0 1 1 16 0c0 4.5-4 6-4 8zM8 19h8M10 22h4"/>',
  emotion:'<path d="M20.8 4.6c-2.7-2.7-6.7-1.5-8.8 1.8C9.9 3.1 5.9 1.9 3.2 4.6-1 8.8 4.6 15.5 12 21c7.4-5.5 13-12.2 8.8-16.4Z"/>',
  scene:'<path d="M6 4h12a1 1 0 0 1 1 1v16l-7-5-7 5V5a1 1 0 0 1 1-1Z"/>',
  back:'<path d="M4 5v14M19 5 8 12l11 7z"/>',
  forward:'<path d="M20 5v14M5 5l11 7-11 7z"/>',
  play:'<path d="M8 5v14l12-7Z" fill="currentColor" stroke="none"/>',
  pause:'<path d="M8 5v14M16 5v14" stroke-width="3.5"/>',
  pencil:'<path d="m4 16-1 5 5-1L20 8l-4-4L4 16ZM13 7l4 4"/>',
  remove:'<path d="M6 6l12 12M18 6 6 18"/>',
  moon:'<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>'
};
const icon=(name,cls='watch-icon')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name]||paths.scene}</svg>`;

/** A progress track reflects actual user-entered duration; no guessed runtime. */
export function filmProgress(duration,seconds){
  const max=Number(duration)*60;
  if(!Number.isFinite(max)||max<=0)return null;
  return {max,value:Math.min(max,Math.max(0,Number(seconds)||0))};
}

export function viewingScreen({r,lang,category,kind,noteDraft,discrete,adjustOpen=false,editing=null,editDraft=null,now=Date.now()}){
  const t=dict[lang], labels=categoryLabels[lang], seconds=elapsed(r,now);
  const time=timecode(seconds), running=r.runningSince!==null, progress=filmProgress(r.film.duration,seconds);
  const notes=[...r.notes].reverse().sort((a,b)=>b.at-a.at);
  const editor=editing?notes.find(n=>n.id===editing):null;
  const editForm=n=>`<form id="edit-observation" class="note-editor" data-note-id="${esc(n.id)}"><h3>${t.editingNote}</h3><div class="field"><label for="edit-note-time">${t.editTime}</label><input id="edit-note-time" value="${esc(editDraft?.time??timecode(n.at))}" autocomplete="off" required></div><div class="fields"><div class="field"><label for="edit-note-category">${t.category}</label><select id="edit-note-category">${CATEGORIES.map(k=>`<option value="${k}" ${k===(editDraft?.category??n.category)?'selected':''}>${labels[k]}</option>`).join('')}</select></div><div class="field"><label for="edit-note-kind">${t.kind}</label><select id="edit-note-kind">${['plus','neutral','minus'].map(k=>`<option value="${k}" ${k===(editDraft?.kind??n.kind)?'selected':''}>${t[k]}</option>`).join('')}</select></div></div><div class="field"><label for="edit-note-text">${t.noteText}</label><textarea id="edit-note-text" rows="3">${esc(editDraft?.text??n.text)}</textarea></div><div class="row"><button type="submit" class="primary">${t.saveEdit}</button><button type="button" id="cancel-edit">${t.cancel}</button></div></form>`;
  return `<div class="watch-screen">
    <div class="watch-top"><h1>${t.watchTitle}</h1><button class="ghost watch-discreet" id="discreet" aria-pressed="${discrete}" title="${t.cinemaHint}">${icon('moon')}<span>${t.cinema}</span></button></div>
    <section class="watch-timer" aria-label="${t.filmTimer}">
      <button id="timer-open-adjust" class="watch-clock" aria-expanded="${adjustOpen}" aria-controls="timer-adjust-panel" title="${t.editTimer}">
        <span id="timer-value" class="timer-value" aria-live="off">${time}</span>
        <span class="watch-clock-caption">${t.filmTimer}</span><span class="watch-clock-edit">${icon('pencil')} ${t.editTimer}</span>
      </button>
      ${progress ? `<progress id="watch-progress" class="watch-progress" max="${progress.max}" value="${progress.value}" aria-label="${t.progressFilm}"></progress>` : `<div class="watch-progress watch-progress-unknown" role="img" aria-label="${t.durationUnknown}"></div>`}
      <div class="watch-transport" role="group" aria-label="${t.filmTimer}">
        <button id="timer-minus" class="watch-transport-skip" aria-label="${t.backTen}" title="${t.backTen}">${icon('back')}<span>−10 s</span></button>
        <button id="timer-toggle" class="watch-transport-play" aria-label="${running?t.pause:t.start}" title="${running?t.pause:t.start}">${icon(running?'pause':'play')}</button>
        <button id="timer-plus" class="watch-transport-skip" aria-label="${t.forwardTen}" title="${t.forwardTen}">${icon('forward')}<span>+10 s</span></button>
      </div>
      <p id="timer-state" class="watch-timer-state" role="status">${running?t.timerRunning:t.timerPaused}</p>
      <div id="timer-adjust-panel"${adjustOpen?'':' hidden'} class="watch-adjust">
        <form id="timer-adjust-form"><label for="timer-adjust">${t.editTimer}</label><p id="clock-help" class="hint">${t.clockHelp}</p>
          <div class="watch-adjust-fields"><input id="timer-adjust" type="text" inputmode="text" autocomplete="off" spellcheck="false" aria-describedby="clock-help" placeholder="HH:MM:SS" value="${time}"><button id="apply-time" type="submit" class="primary">${t.setTime}</button><button id="cancel-time" type="button" class="ghost">${t.cancel}</button></div>
        </form>
      </div>
    </section>
    <section class="watch-quick" aria-labelledby="watch-note-heading">
      <h2 id="watch-note-heading">${t.quickNote}</h2>
      <div class="categories watch-categories" role="group" aria-label="${t.category}">${CATEGORIES.map(k=>`<button data-category="${k}" aria-pressed="${category===k}">${icon(k,'watch-category-icon')}<span>${labels[k]}</span></button>`).join('')}</div>
      <label class="visually-hidden" for="note-draft">${t.noteText}</label><textarea id="note-draft" rows="2" placeholder="${t.notePlaceholder}">${esc(noteDraft)}</textarea>
      <div class="kinds watch-kinds" role="group" aria-label="${t.kind}">${['plus','neutral','minus'].map(k=>`<button data-kind="${k}" aria-pressed="${kind===k}"><span aria-hidden="true">${k==='plus'?'+':k==='minus'?'−':'·'}</span>${t[k]}</button>`).join('')}</div>
      <button id="save-note" class="watch-save primary full">+ ${t.addNote}</button>
    </section>
    <section class="watch-recent" aria-labelledby="watch-recent-heading"><h2 id="watch-recent-heading">${t.recentNotes} <span>${notes.length}</span></h2>
      <div class="watch-note-list">${notes.map(n=>`<article class="watch-note-item"><time class="watch-note-time">${timecode(n.at)}</time><span class="watch-note-category" title="${esc(labels[n.category]||n.category)}">${icon(n.category)}<span class="visually-hidden">${esc(labels[n.category]||n.category)}</span></span><div class="watch-note-text"><p>${esc(n.text||labels[n.category]||'')}</p><small>${esc(t[n.kind]||t.neutral)}</small></div><div class="watch-note-actions"><button class="ghost watch-note-remove" data-edit-note="${esc(n.id)}" aria-label="${t.editNote} ${timecode(n.at)}" title="${t.editNote}" aria-expanded="${editor?.id===n.id}">${icon('pencil')}</button><button class="ghost watch-note-remove" data-delete-note="${esc(n.id)}" aria-label="${t.removeNote} ${timecode(n.at)}" title="${t.removeNote}">${icon('remove')}</button></div>${editor?.id===n.id?editForm(n):''}</article>`).join('')||`<p class="hint">${t.noteEmpty}</p>`}</div>
    </section>
    <div class="step-actions watch-finish"><button id="finish" class="ghost">${t.finish} →</button></div>
  </div>`;
}
