// 둘러보기용: 실제 저장소에 연결하지 않고 이 브라우저 안에서만 움직인다. 이름과 기록은 모두 가상이다.
(()=>{
const K='kh-demo-4',p=n=>String(n).padStart(2,'0'),day=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())};
const seed=()=>{
 const N=[['김가온','가람고','3',['level','classic']],['이나래','나루고','3',['level']],['박다온','다솔고','2',['classic','language']],['최라온','가람고','3',['level','language']],['정마루','마당고','2',['classic']],['한바다','나루고','3',['level','classic']],['윤새솔','다솔고','',['classic','language']],['서아람','마당고','3',['level']]];
 const students={},marks={};
 N.forEach(([name,school,grade,courses],i)=>{const id='d'+(i+1);students[id]={name,school,grade,courses,phone:'010-0000-000'+(i+1),parent:'010-0000-010'+(i+1),rel:'모',order:i+1,open:i<6,code:'DEMA'+'BCDEFGHJ'[i]+'22222'};
  courses.forEach(c=>{for(let w=1;w<=3;w++){const x=(i*3+w*5+c.length)%9,m={c,w,s:id,a:x===4?'l':x===7?'x':'o',h:x===7?'n':x%4===3?'p':'d',ev:'',evy:'',y:''};if(c==='level'&&w>1&&m.a!=='x'){m.y=x%4===1?'p':'d'}marks[c+'-'+w+'-'+id]=m}})});
 const ev=(k,t)=>{if(marks[k])marks[k].ev=t};
 marks['level-3-d1'].evy='예열 지문에서 첫 문단의 질문을 정확히 찾았습니다. 이 방법을 계속 써 보세요.';ev('level-1-d1','독서 지문을 문단별로 요약하는 힘이 좋습니다. 선택지 근거에 밑줄 치는 연습을 더 해 봅시다.');ev('level-3-d1','주간지를 밀리지 않고 풀었습니다. 이번 주는 현대소설 인물 관계를 한 줄로 정리해 오세요.');ev('classic-2-d1','화자의 상황을 정확히 찾았습니다.');ev('level-2-d2','루틴 주간지 3일차부터 다시 풀어 오세요.');ev('classic-3-d5','결석한 부분은 다음 시간 30분 전에 보충하겠습니다.');
 const mt='석 주 동안 결석 없이 나왔고, 주간지도 꾸준히 풀었습니다. 다음 달에는 틀린 문제의 이유를 한 줄씩 적는 데까지 가 봅시다.';const pr='독서 지문의 원리 (2) 끝까지, 현대시는 두 번째 작품 2연까지 읽었습니다.\n다음 시간은 3연부터 이어 갑니다.';const lessons={'level-2':{prog:pr},'month-level-0-d1':{text:mt,open:true},'level-notice':{text:'다음 시간에는 루틴 주간지를 꼭 가져오세요.',until:''},'post-a':{title:'이번 주, 한 줄만 적어 봅시다',text:'틀린 문제를 넘기지 말고, 왜 틀렸는지 한 줄로 적어 보세요.\n그 한 줄이 쌓이면 같은 자리에서 다시 틀리지 않습니다.',link:'',date:day(1),c:['level','classic','language']},'post-b':{title:'문제를 풀기 전에 할 일',text:'지문을 읽기 전에 첫 문단에서 무엇을 묻는 글인지 먼저 찾아보세요.',link:'',date:day(8),c:['level','classic','language']}};
 const records={};for(const[id,s]of Object.entries(students))if(s.open)records[s.code]={name:s.name,courses:s.courses,...(id==='d1'?{months:{level:{0:mt}}}:{}),notice:s.courses.includes('level')?{level:lessons['level-notice']}:{},posts:['post-a','post-b'].map(k=>({...lessons[k],id:k,c:lessons[k].c.filter(c=>s.courses.includes(c))})),weeks:Object.fromEntries(s.courses.map(c=>[c,Array.from({length:8},(_,i)=>{const m=marks[c+'-'+(i+1)+'-'+id]||{};return{a:m.a||'',h:m.h||'',ev:m.ev||'',evy:m.evy||'',y:m.y||'',...(c==='level'&&i===1?{prog:pr}:{})}})]))};
 return{students,marks,lessons,records}};
let mem=null;const get=()=>{if(!mem){try{mem=JSON.parse(localStorage.getItem(K))}catch(e){}if(!mem){mem=seed();save()}}return mem},save=()=>{try{localStorage.setItem(K,JSON.stringify(mem))}catch(e){}};
const copy=v=>JSON.parse(JSON.stringify(v)),subs=[],fire=()=>subs.slice().forEach(f=>f()),sn=(c,i)=>{const v=(get()[c]||{})[i];return{id:i,exists:!!v,metadata:{},data:()=>v&&copy(v)}};
addEventListener('storage',e=>{if(e.key===K||e.key===null){mem=null;fire()}});
const write=(c,i,v)=>new Promise(r=>setTimeout(()=>{try{const n=JSON.parse(localStorage.getItem(K));if(n)mem=n}catch(e){}const d=get();d[c]=d[c]||{};v?d[c][i]=copy(v):delete d[c][i];save();fire();r()},60));
const on=(h)=>{subs.push(h);setTimeout(h,30);return()=>{const n=subs.indexOf(h);if(n>=0)subs.splice(n,1)}};
const doc=(c,i)=>({set:v=>write(c,i,v),delete:()=>write(c,i,null),onSnapshot:f=>on(()=>f(sn(c,i)))});
const db={doc:x=>doc(...x.split('/')),collection:c=>({doc:i=>doc(c,i),onSnapshot:f=>on(()=>f({metadata:{},docs:Object.keys(get()[c]||{}).map(i=>sn(c,i))}))})};
const auth=()=>({onAuthStateChanged:f=>setTimeout(()=>f({demo:true}),0),signInWithPopup:async()=>{},signOut:()=>location.assign('./')});auth.GoogleAuthProvider=function(){};
window.firebase={initializeApp(){},auth,firestore:()=>db};
window.DEMO={reset(){mem=seed();save();fire()},code:()=>Object.values(get().students).find(s=>s.open&&s.code)?.code||''};
})();
