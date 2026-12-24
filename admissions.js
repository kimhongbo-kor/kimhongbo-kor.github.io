'use strict';
(() => {
  const notice = document.getElementById('honors');
  const body = notice.querySelector('.honors-body');
  const storageKey = 'khb:admissions:2026:hide-on';
  const calendar = new Intl.DateTimeFormat('ko-KR', {
    timeZone:'Asia/Seoul', year:'numeric', month:'2-digit', day:'2-digit'
  });
  const today = () => calendar.format(new Date());
  function hiddenToday() {
    try {return localStorage.getItem(storageKey) === today();}
    catch {return false;}
  }
  function openNotice() {
    if (notice.open) return;
    notice.showModal();
    body.scrollTop = 0;
  }
  function dismiss() {
    notice.close();
    if (location.hash === '#admissions') history.replaceState(null,'', location.pathname + location.search);
  }
  for (const button of document.querySelectorAll('[data-honors]')) {
    button.addEventListener('click', openNotice);
  }
  notice.querySelectorAll('[data-dismiss]').forEach(button=>button.addEventListener('click',dismiss));
  notice.addEventListener('cancel',event=>{event.preventDefault();dismiss();});
  let outside = false;
  notice.addEventListener('pointerdown', event => { outside = event.target === notice; });
  notice.addEventListener('click',event=>{ if(outside && event.target === notice) dismiss(); });
  document.getElementById('honors-snooze').addEventListener('click',()=>{
    try {localStorage.setItem(storageKey,today());}
    catch {document.getElementById('live').textContent = '브라우저에 설정을 저장할 수 없어 이번만 명단을 닫았습니다.';}
    dismiss();
  });
  window.addEventListener('hashchange',()=>{
    if (location.hash === '#admissions') openNotice();
    else if (notice.open) notice.close();
  });
  if (location.hash === '#admissions' || (location.hash !== '#books' && !hiddenToday())) openNotice();
})();
