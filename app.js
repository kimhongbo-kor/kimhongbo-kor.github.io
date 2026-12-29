'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const byId = id => courses.find(c=>c.id === id);
const homeTitle = document.title;
const dialog = $('#detail');
const live = $('#live');
const selected = new Set();
let filter = 'all';
let program = 'all';
let page;
let pairIndex = 0;
let previewAll = false;
const slim = matchMedia('(max-width: 760px)');
const compact = matchMedia('(max-width: 1020px)');

$$('[data-symbol]').forEach(el => { el.innerHTML = icon(el.dataset.symbol); });
function selectionLabel(c, inPicker = false) {
  return `<label class="check ${inPicker ? 'picker '+c.id : ''}">
    <input type="checkbox" name="compare" value="${c.id}" ${selected.has(c.id) ? 'checked' : ''} aria-label="${c.title} 비교 선택">
    <span class="checkmark">${icon('tick', 15)}</span>
    <span>${inPicker ? c.title : '비교 담기'}</span>
  </label>`;
}
const category = c => `<span class="tag">${c.kind}</span>`;
const artwork = c => `<div class="art ${c.id}" aria-hidden="true"></div>`;

function renderCards() {
  const matches = filtered(filter,program);
  document.querySelectorAll('[data-program]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.program===program)));
  const ids = new Set(matches.map(c => c.id));
  for (const card of $$('#cards [data-course]')) card.hidden = !ids.has(card.dataset.course);
  $('#cards .no-results').hidden = matches.length > 0;
}

function renderFilters() {
  for (const el of $$('.filters')) {
    el.innerHTML = groups.map(([id, label])=>`<button type="button" data-filter="${id}" aria-pressed="${filter===id}">${label}</button>`).join('');
  }
}
function refreshSelection() {
  for (const el of $$('.nav-count, .count')) {
    el.textContent = selected.size;
    el.hidden = !selected.size;
  }
  for (const el of $$('input[name="compare"]')) {
    el.checked = selected.has(el.value) || (previewAll && !!el.closest('#compare, #detail'));
  }
  for (const el of $$('.compare-link')) {
    el.setAttribute('aria-label', selected.size ? '강좌 비교하기, '+selected.size+'개 선택' : '강좌 비교하기');
  }
}
function setFilter(id) {
  filter = id;
  $$('.filters button').forEach(el=>el.setAttribute('aria-pressed', String(el.dataset.filter === filter)));
  renderCards();
  renderSchedule();
  live.textContent = groups.find(g=>g[0]===filter)[1]+'에 해당하는 강좌 '+filtered(id,page==='courses'?program:'all').length+'개';
}

function lectureBlock(c) {
  const day = weekday(c);
  const row = (minutes(c.start)-780)/30 + 2;
  const span = (minutes(c.end)-minutes(c.start))/30;
  return `<button class="lesson ${c.id}" style="grid-column:${dayNames.indexOf(day)+1};grid-row:${row}/span ${span}" data-detail="${c.id}" aria-label="${c.title} 매주 ${day}요일 ${time(c)} 1월 ${c.day}일 개강" aria-haspopup="dialog">
    <span class="lesson-day">${day}<small>요일</small></span>
    <span class="lesson-main"><span class="lesson-kind">${c.kind}</span><strong>${c.title}</strong>
    <span class="lesson-time">${time(c)}</span><span class="lesson-first">1월 ${c.day}일 개강</span></span>
  </button>`;
}
function renderSchedule() {
  const dayRow = [...'월화수목금토일'].map((day,i)=>`<div class="dow" style="grid-column:${i+2};grid-row:1">${day}<span>요일</span></div>`).join('');
  const lines = Array.from({length:10},(_,i)=>
    `<div aria-hidden="true" class="hour" style="grid-row:${i*2+2};grid-column:1"><span>${13+i}:00</span></div>`).join('');
  $('#calendar').innerHTML = `<div class="week" aria-label="요일별 수업 시간">
      <div class="corner">시간</div>${dayRow}${lines}
      <div class="ruled" aria-hidden="true"></div>${filtered(filter).map(lectureBlock).join('')}
    </div>`;
}

function showDetails(id) {
  const c = byId(id);
  const preview = courseBook(c);
  const info = [
    ['users','대상',c.audience], ['calendar','개강일','2027년 '+firstDay(c)],
    ['clock','수업 시간','매주 '+weekday(c)+'요일 '+time(c)], ['book','수강 기간',c.period]
  ];
  $('#detail-inner').innerHTML = `
    <div class="detail-content ${c.id}">
      <div class="detail-top">${artwork(c)}<div class="top-text">${category(c)}<h2 id="detail-title">${c.title}</h2></div>
        <button type="button" class="close" autofocus aria-label="상세 보기 닫기">${icon('close',23)}</button>
      </div>
      <div class="detail-scroll" tabindex="0" role="region" aria-label="강좌 세부 정보">
        <dl class="facts">${info.map(([i,k,v])=>`<div><dt>${icon(i,18)}${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        <div class="duration">${c.duration}${c.warmup ? ' · 예열 30분 포함' : ''}</div>
        ${preview ? bookVideo('h3') + preview : ''}
        <h3>수업 특징</h3>
        <ul class="features">${c.features.map(f=>`<li>${f}</li>`).join('')}</ul>
        <div class="curriculum-title"><h3>주차별 커리큘럼</h3><span>1~2월</span></div>
        <ol class="weeks">${c.weeks.map(([area,topic],i)=>`<li><b>${i+1}주</b><span>${area}</span><strong>${topic}</strong></li>`).join('')}</ol>
        ${c.samples ? `<details class="samples"><summary>${c.id==='classic'?'교재 수록 작품 24편':'교재 수록 지문과 작품 예시'}${icon('plus')}</summary>
          ${c.samples.map(([subject,items])=>`<h4>${subject}</h4><p>${items}</p>`).join('')}</details>` : ''}
        <a class="course-page-link" href="courses/${c.id}/">${c.title} 강좌 페이지 열기 <span aria-hidden="true">→</span></a>
      </div>
      <div class="detail-footer">${selectionLabel(c)}
        ${page==='compare'?'<button class="button primary" type="button" data-return>비교표 보기</button>':'<a class="button primary" href="#compare">'+icon('compare')+'강좌 비교하기<span class="count" hidden></span></a>'}
      </div>
    </div>`;
  refreshSelection();
  dialog.showModal();
  syncHomeVideo();
}
function compareCourses() {
  return previewAll ? courses : courses.filter(c=>selected.has(c.id));
}
function drawComparison() {
  const list = compareCourses();
  const maxCols = slim.matches ? 2 : compact.matches ? 3 : 4;
  const total = list.length;
  const results = $('#results');
  const paging = total > maxCols;
  pairIndex = Math.max(0, Math.min(pairIndex, total-maxCols));
  const shown = list.slice(pairIndex,pairIndex+maxCols);
  $('#reset').disabled = !total;
  $('#compare .page-heading p').textContent = total >= 2 ? '선택한 강좌의 수업 시간과 주차별 학습 내용을 비교해 보세요.' : '비교할 강좌를 두 개 이상 선택해 주세요.';
  if (total < 2) {
    results.innerHTML = `<div class="empty">${icon('compare',40)}<h2>${total ? '강좌를 하나 더 선택해 주세요.' : '비교할 강좌를 선택해 주세요.'}</h2>
      <p>${total ? list[0].title+' 강좌를 선택했습니다.' : '위 목록에서 두 개 이상 고르면 비교표가 열립니다.'}</p></div>`;
    return;
  }
  const rows = [
    ['수강 대상', c=>c.audience],
    ['개강일', c=>firstDay(c)],
    ['수업 시간', c=>`매주 ${weekday(c)}요일 <b class="no-break">${time(c)}</b>`],
    ['수강 기간', c=>c.period],
    ['수업 횟수·시간', c=>c.duration + (c.warmup?'<br>예열 30분 포함':'')],
    ['수업 특징', c=>c.summary],
    ['학습 방법', c=>`<ul class="features">${c.features.map(f=>`<li>${f}</li>`).join('')}</ul>`]
  ];
  const makeRow = ([title, fn]) => `<div class="compare-row" role="row"><div class="row-title" role="rowheader">${title}</div>${shown.map(c=>`<div role="cell" class="${c.id}">${fn(c)}</div>`).join('')}</div>`;
  results.innerHTML = `
    <div class="comparison" role="table" aria-label="강좌별 수업과 주차별 진도 비교" style="--cols:${shown.length}">
      <div class="sticky-heading" role="rowgroup">
      ${paging ? `<div class="pager"><button type="button" data-step="-1" ${pairIndex===0?'disabled':''}>이전</button>
      <span>${pairIndex+1}–${pairIndex+shown.length} / ${total}개 강좌</span>
      <button type="button" data-step="1" ${pairIndex + maxCols >= total ? 'disabled':''}>다음</button></div>` : ''}
      <div class="compare-row compare-head" role="row"><div class="row-title" role="columnheader">강좌명</div>
      ${shown.map(c=>`<div role="columnheader" class="${c.id}"><button data-detail="${c.id}" type="button" aria-haspopup="dialog" aria-label="${c.title} 상세 보기">${c.title}</button></div>`).join('')}</div>
      </div>
      ${rows.map(makeRow).join('')}
      <div class="table-divider" role="row"><div role="cell" aria-colspan="${shown.length+1}">주차별 커리큘럼 <span>1~2월</span></div></div>
      ${Array.from({length:8},(_,i)=>makeRow([(i+1)+'주', c=>`<span class="area">${c.weeks[i][0]}</span><br><b>${c.weeks[i][1]}</b>`])).join('')}
      ${makeRow(['강좌 안내',c=>`<button type="button" class="small-btn" data-detail="${c.id}" aria-label="${c.title} 상세 보기" aria-haspopup="dialog">상세 보기</button>`])}
    </div>`;
}

// Detach the home player while it is hidden to stop playback behind another view.
const homeFrame = $('#books .short-frame');
const homePlayer = homeFrame.querySelector('video,iframe');
function syncHomeVideo() {
  if (page !== 'courses' || dialog.open) homePlayer.remove();
  else if (!homePlayer.isConnected) homeFrame.append(homePlayer);
}

function go() {
  const hash = location.hash.slice(1);
  if (hash==='main') { $('#main').focus(); return; }
  page = ['schedule','compare','about'].includes(hash) ? hash : 'courses';
  if (['home','regular','winter','courses'].includes(hash)) {
    program = ['regular','winter'].includes(hash) ? hash : 'all';
    if (hash!=='courses') setFilter('all');
    else renderCards();
  }
  if (dialog.open) dialog.close();
  previewAll = page==='compare' && !selected.size;
  if (page==='compare') {
    pairIndex = 0;
    $('.choices').innerHTML = courses.map(c=>selectionLabel(c,true)).join('');
    drawComparison();
  }
  for(const id of ['courses','schedule','compare','about']) {
    $('#'+id).hidden = page!==id;
    const link = $('nav a[href="#'+id+'"]');
    if (id===page) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  refreshSelection();
  document.title = page==='courses' ? homeTitle :
    ({schedule:'2027 주간 시간표',about:'학원 소개',compare:'2027 강좌 비교'})[page]+' | 김홍보 국어학원';
  syncHomeVideo();
  const target = hash==='books' ? $('#books') : hash==='special' ? $('#special') : hash==='contact' ? $('#contact') : ['regular','winter','courses'].includes(hash) ? $('.catalog') : null;
  if(target) {
    target.scrollIntoView({block:'start'});
    target.focus({preventScroll:true});
  } else { window.scrollTo(0,0); $('#main').focus({preventScroll:true}); }
}

document.addEventListener('click', event=>{
  const btn = event.target.closest('a,button');
  if (!btn) return;
  if (btn.matches('[data-program],[data-clear]')) {
    program = btn.dataset.program || 'all';
    const target=program==='all'?'courses':program;
    if (location.hash !== '#'+target) history.replaceState(null, '', '#'+target);
    if (btn.hasAttribute('data-clear') || !filtered(filter,program).length) setFilter('all');
    else renderCards();
    live.textContent=filtered(filter,program).length+'개 강좌가 있습니다.';
  }
  if (btn.hasAttribute('data-detail')) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button) return;
    event.preventDefault();
    showDetails(btn.dataset.detail);
  }
  if (btn.hasAttribute('data-filter')) setFilter(btn.dataset.filter);
  if (btn.matches('.close,[data-return]')) dialog.close();
  if (btn.matches('#reset')) {
    previewAll=false;
    selected.clear();
    refreshSelection();
    drawComparison();
    $('.choices input').focus({preventScroll:true});
    live.textContent='비교할 강좌 선택을 해제했습니다.';
  }
  if (btn.dataset.step) {
    pairIndex+=Number(btn.dataset.step);
    drawComparison();
    const next = $('.pager button[data-step="'+btn.dataset.step+'"]:enabled') || $('.pager button:enabled');
    next?.focus({preventScroll:true});
    live.textContent = $('.pager span').textContent;
  }
  if (btn.matches('a[href^="#"]') && btn.hash === '#main') {
    event.preventDefault();
    $('#main').focus({preventScroll:true});
    window.scrollTo(0,0);
    return;
  }
  if (btn.matches('a[href^="#"]')) {
    event.preventDefault();
    if (dialog.open) dialog.close();
    if (location.hash !== btn.hash) history.pushState(null,'',btn.hash);
    go();
  }
});
document.addEventListener('change', e=>{
  const box = e.target;
  if (!box.matches('input[name="compare"]')) return;
  if (previewAll) courses.forEach(c=>selected.add(c.id));
  previewAll = false;
  if (box.checked) selected.add(box.value);
  else selected.delete(box.value);
  refreshSelection();
  if (page==='compare') {
    if (box.checked) {
      const pos = compareCourses().findIndex(c=>c.id===box.value);
      const max = slim.matches?2:compact.matches?3:4;
      if (pos < pairIndex || pos >= pairIndex+max) pairIndex = Math.max(0,pos-max+1);
    }
    drawComparison();
  }
  live.textContent=byId(box.value).title+(box.checked ? ' 선택, ' : ' 해제, ')+selected.size+'개 강좌 선택됨';
});
dialog.addEventListener('click', e=>{ if (e.target===dialog) dialog.close(); });
dialog.addEventListener('close', ()=>{
  $('#detail-inner').replaceChildren();
  syncHomeVideo();
});
for (const mq of [slim, compact]) mq.addEventListener('change',()=>{ if(page==='compare') drawComparison(); });
$('#copy-link').addEventListener('click', async function () {
  const field = $('#site-url');
  try {
    await navigator.clipboard.writeText(field.value);
    this.textContent = '복사 완료';
    live.textContent='홈페이지 주소를 복사했습니다.';
    setTimeout(()=>{this.textContent='주소 복사';},2400);
  } catch {
    field.hidden=false;
    field.focus();
    field.select();
    live.textContent='선택한 주소를 복사해 주세요.';
  }
});
window.addEventListener('popstate',go);
if ('scrollRestoration' in history) history.scrollRestoration='manual';
renderFilters();
renderCards();
renderSchedule();
go();
