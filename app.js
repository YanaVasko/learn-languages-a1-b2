// ── STATE ─────────────────────────────────────────────────────
let level = 'A1';
let currentTopic = null;
let currentTab = 'flashcard';
let fcIdx = 0, fcKnown = 0;
let mcIdx = 0, mcQs = [];
let fibIdx = 0;
let lqIdx = 0;
let rdgAns = {};
let gramIdx = 0, gramQIdx = 0, gramScore = 0;
let examQs = [], examIdx = 0, examScore = 0, examTimer = null, examSecs = 0;
let recog = null, recInt = null, isRec = false;
let dashCurrentTab = 'plan';
let progress = {};  // {topicId: true}

function loadProgress(){try{progress=JSON.parse(localStorage.getItem('fr_prog')||'{}')}catch(e){progress={}}}
function saveProgress(){try{localStorage.setItem('fr_prog',JSON.stringify(progress))}catch(e){}}
loadProgress();

// ── NAVIGATION ────────────────────────────────────────────────
function show(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function goLevel(){
  location.href='index.html';
}

function goBack(){
  stopRec();
  const active=document.querySelector('.screen.active').id;
  if(active==='screen-exam')stopExam();
  show('screen-dash');
  document.getElementById('back-btn').style.display='none';
  document.getElementById('topbar-title').textContent='🇫🇷 Learn French';
}

function openTopic(topicId){
  currentTopic=topicId;
  fcIdx=0;fcKnown=0;mcIdx=0;fibIdx=0;lqIdx=0;rdgAns={};
  const week=PLAN[level].find(w=>w.topic===topicId);
  document.getElementById('topbar-title').textContent=week?week.icon+' '+week.title:topicId.charAt(0).toUpperCase()+topicId.slice(1);
  document.getElementById('back-btn').style.display='inline-block';
  show('screen-topic');
  renderExTabs();
  showTab('words');
}

const EX_TABS=['words','flashcard','quiz','fill','dialogue','speak','listen','read'];
const EX_TAB_LABELS={words:'Words',flashcard:'Flashcards',quiz:'Quiz',fill:'Fill Blank',dialogue:'Dialogue',speak:'Speak',listen:'Listen',read:'Read'};

function renderExTabs(){
  document.getElementById('ex-tabs').innerHTML=EX_TABS.map(t=>`<button class="tab-btn${t==='words'?' active':''}" onclick="showTab('${t}',this)">${EX_TAB_LABELS[t]}</button>`).join('');
}

function showTab(t,btn){
  currentTab=t;
  stopRec();
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  else{const idx=EX_TABS.indexOf(t);const all=document.querySelectorAll('.tab-btn');if(all[idx])all[idx].classList.add('active');}
  setPb(0);
  if(t==='words')renderWords();
  else if(t==='flashcard')renderFC();
  else if(t==='quiz')renderMC();
  else if(t==='fill')renderFIB();
  else if(t==='dialogue')renderDialogue();
  else if(t==='speak')renderSpeak();
  else if(t==='listen')renderListen();
  else if(t==='read')renderRead();
}

function setPb(p){document.getElementById('prog-bar').style.width=p+'%';}

// ── DASHBOARD ─────────────────────────────────────────────────
const LEVEL_TITLES = {A1:'A1 – Beginner Plan', A2:'A2 – Elementary Plan', B1:'B1 – Intermediate Plan', B2:'B2 – Upper-Intermediate Plan'};

function renderDash(){
  const hdr=document.getElementById('dash-header');
  const done=PLAN[level].filter(w=>progress[w.topic]).length;
  const lvlClass='lvl-'+level.toLowerCase();
  hdr.className='dash-header '+lvlClass;
  const screenDash=document.getElementById('screen-dash');
  screenDash.classList.remove('lvl-a1','lvl-a2','lvl-b1','lvl-b2');
  screenDash.classList.add(lvlClass);
  document.getElementById('dash-title').textContent=LEVEL_TITLES[level];
  document.getElementById('stat-done').textContent=done;
  document.getElementById('stat-total').textContent=PLAN[level].length;
  document.getElementById('stat-pct').textContent=Math.round(done/PLAN[level].length*100)+'%';
}

function dashTab(tab,btn){
  dashCurrentTab=tab;
  document.querySelectorAll('.bn-item').forEach(b=>b.classList.remove('active'));
  if(btn)btn.classList.add('active');
  const c=document.getElementById('dash-content');
  if(tab==='plan')renderPlan(c);
  else if(tab==='topics')renderTopicList(c);
  else if(tab==='grammar')renderGrammarList(c);
  else if(tab==='tables')renderTables(c);
  else if(tab==='exam')renderExamIntro(c);
}

function renderPlan(c){
  const weeks=PLAN[level];
  let html=`<p class="section-label">8-Week Learning Plan</p>`;
  weeks.forEach((w,i)=>{
    const done=progress[w.topic];
    const isCurrent=!done&&(i===0||progress[weeks[i-1]?.topic]);
    html+=`<div class="week-card${done?' done':isCurrent?' active':''}" onclick="openTopic('${w.topic}')">
      <span class="wk-num">W${w.week}</span>
      <div class="wk-info"><div class="wk-title">${w.icon} ${w.title}</div><div class="wk-sub">${w.focus}</div>
        <div class="wk-progress"><div class="wk-progress-fill" style="width:${done?100:0}%"></div></div>
      </div>
      ${done?'<span class="wk-check">✅</span>':'<span class="wk-badge">→</span>'}
    </div>`;
  });
  c.innerHTML=html;
}

function renderTopicList(c){
  let html=`<p class="section-label">All Topics</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">`;
  PLAN[level].forEach(w=>{
    const done=progress[w.topic];
    html+=`<button onclick="openTopic('${w.topic}')" style="background:#fff;border-radius:var(--r);padding:14px;border:2px solid ${done?'var(--green)':'var(--gray-m)'};cursor:pointer;text-align:left">
      <div style="font-size:24px;margin-bottom:6px">${w.icon}</div>
      <div style="font-size:14px;font-weight:700">${w.title}</div>
      ${done?'<div style="font-size:11px;color:var(--green);margin-top:4px">✅ Complete</div>':''}
    </button>`;
  });
  html+=`</div>`;
  c.innerHTML=html;
}

function renderGrammarList(c){
  const rules=GRAMMAR[level]||[];
  let html=`<p class="section-label">${level} Grammar Lessons</p>`;
  rules.forEach((r,i)=>{
    html+=`<div class="week-card" onclick="openGrammar(${i})">
      <span class="wk-num">${i+1}</span>
      <div class="wk-info"><div class="wk-title">📐 ${r.title}</div></div>
      <span class="wk-badge">→</span>
    </div>`;
  });
  c.innerHTML=html;
}

function openGrammar(idx){
  gramIdx=idx;gramQIdx=0;gramScore=0;
  document.getElementById('topbar-title').textContent='📐 Grammar';
  document.getElementById('back-btn').style.display='inline-block';
  show('screen-grammar');
  renderGrammarLesson();
}

function renderGrammarLesson(){
  const r=GRAMMAR[level][gramIdx];
  document.getElementById('grammar-content').innerHTML=`
    <div class="gram-rule"><h3>${r.title}</h3>${r.content}</div>
    <button class="check-btn" onclick="startGrammarQuiz()" style="margin-bottom:20px">Practice Quiz →</button>`;
}

function startGrammarQuiz(){
  gramQIdx=0;gramScore=0;
  renderGrammarQ();
}

function renderGrammarQ(){
  const r=GRAMMAR[level][gramIdx];
  if(gramQIdx>=r.quiz.length){
    document.getElementById('grammar-content').innerHTML=`
      <div class="complete"><div class="icon">🏅</div>
      <h3>Quiz Complete!</h3>
      <p>Score: <span class="sbadge ${gramScore>=r.quiz.length*.6?'g':'r'}">${gramScore}/${r.quiz.length}</span></p>
      <button class="check-btn" style="margin-top:14px" onclick="renderGrammarLesson()">Review Lesson</button>
      <button class="check-btn" style="margin-top:10px;background:var(--gray-l);color:var(--text)" onclick="goBack()">Back</button></div>`;
    return;
  }
  const q=r.quiz[gramQIdx];
  document.getElementById('grammar-content').innerHTML=`
    <div style="font-size:12px;color:var(--gray);margin-bottom:6px">Question ${gramQIdx+1}/${r.quiz.length}</div>
    <div class="card"><div class="mc-q">${q.q}</div></div>
    <div class="mc-opts">${q.o.map((o,i)=>`<button class="mc-opt" onclick="checkGramQ(${i},${q.a})">${o}</button>`).join('')}</div>
    <div class="fb" id="gfb"></div>
    <button class="next-btn" id="gnxt" onclick="nextGramQ()">Next →</button>`;
}

function checkGramQ(chosen,correct){
  const fb=document.getElementById('gfb');
  if(fb.classList.contains('show'))return;
  document.querySelectorAll('.mc-opt')[correct].classList.add('correct');
  if(chosen===correct){gramScore++;fb.textContent='✅ Correct!';fb.className='fb show ok';}
  else{document.querySelectorAll('.mc-opt')[chosen].classList.add('wrong');fb.textContent='❌ Incorrect.';fb.className='fb show bad';}
  document.getElementById('gnxt').classList.add('show');
}

function nextGramQ(){gramQIdx++;renderGrammarQ();}

// ── REFERENCE TABLES ──────────────────────────────────────────
function renderTables(c){
  c.innerHTML=`
  <div class="quick-nav" id="tbl-nav">
    <button class="qn-btn active" onclick="showTable('numbers',this)">🔢 Numbers</button>
    <button class="qn-btn" onclick="showTable('months',this)">📅 Months</button>
    <button class="qn-btn" onclick="showTable('days',this)">📆 Days</button>
    <button class="qn-btn" onclick="showTable('colors',this)">🎨 Colors</button>
    <button class="qn-btn" onclick="showTable('verbs',this)">📝 Key Verbs</button>
    <button class="qn-btn" onclick="showTable('phrases',this)">🗣️ Phrases</button>
  </div>
  <div id="tbl-content"></div>`;
  showTable('numbers');
}

const TABLES={
  numbers:`<p class="section-label">Numbers 0–100</p>
  <div class="ref-table-wrap"><table class="ref-table">
  <tr><th>Number</th><th>French</th><th>Pronunciation</th></tr>
  <tr><td>0</td><td>zéro</td><td>[ZAY-ro]</td></tr>
  <tr><td>1</td><td>un / une</td><td>[uh / ewn]</td></tr>
  <tr><td>2</td><td>deux</td><td>[duh]</td></tr>
  <tr><td>3</td><td>trois</td><td>[twah]</td></tr>
  <tr><td>4</td><td>quatre</td><td>[KAT-ruh]</td></tr>
  <tr><td>5</td><td>cinq</td><td>[sank]</td></tr>
  <tr><td>6</td><td>six</td><td>[sees]</td></tr>
  <tr><td>7</td><td>sept</td><td>[set]</td></tr>
  <tr><td>8</td><td>huit</td><td>[weet]</td></tr>
  <tr><td>9</td><td>neuf</td><td>[nuhf]</td></tr>
  <tr><td>10</td><td>dix</td><td>[dees]</td></tr>
  <tr><td>11</td><td>onze</td><td>[onz]</td></tr>
  <tr><td>12</td><td>douze</td><td>[dooz]</td></tr>
  <tr><td>13</td><td>treize</td><td>[trehz]</td></tr>
  <tr><td>14</td><td>quatorze</td><td>[ka-TORZ]</td></tr>
  <tr><td>15</td><td>quinze</td><td>[kanz]</td></tr>
  <tr><td>16</td><td>seize</td><td>[sez]</td></tr>
  <tr><td>17</td><td>dix-sept</td><td>[dee-SET]</td></tr>
  <tr><td>18</td><td>dix-huit</td><td>[dee-ZWEET]</td></tr>
  <tr><td>19</td><td>dix-neuf</td><td>[dee-ZNUHF]</td></tr>
  <tr><td>20</td><td>vingt</td><td>[vah]</td></tr>
  <tr><td>21</td><td>vingt et un</td><td>[vah tay uh]</td></tr>
  <tr><td>30</td><td>trente</td><td>[tront]</td></tr>
  <tr><td>40</td><td>quarante</td><td>[ka-RONT]</td></tr>
  <tr><td>50</td><td>cinquante</td><td>[san-KONT]</td></tr>
  <tr><td>60</td><td>soixante</td><td>[swah-SONT]</td></tr>
  <tr><td>70</td><td>soixante-dix</td><td>[swah-sont-DEES]</td></tr>
  <tr><td>80</td><td>quatre-vingts</td><td>[kat-ruh-VAH]</td></tr>
  <tr><td>90</td><td>quatre-vingt-dix</td><td>[kat-ruh-vah-DEES]</td></tr>
  <tr><td>100</td><td>cent</td><td>[sah]</td></tr>
  </table></div>`,
  months:`<p class="section-label">Months of the Year</p>
  <div class="ref-table-wrap"><table class="ref-table">
  <tr><th>🗓️</th><th>English</th><th>French</th><th>Pronunciation</th></tr>
  <tr><td>01</td><td>January</td><td>janvier</td><td>[zhahn-VYAY]</td></tr>
  <tr><td>02</td><td>February</td><td>février</td><td>[fay-VRYAY]</td></tr>
  <tr><td>03</td><td>March</td><td>mars</td><td>[mars]</td></tr>
  <tr><td>04</td><td>April</td><td>avril</td><td>[a-VREEL]</td></tr>
  <tr><td>05</td><td>May</td><td>mai</td><td>[meh]</td></tr>
  <tr><td>06</td><td>June</td><td>juin</td><td>[zhwah]</td></tr>
  <tr><td>07</td><td>July</td><td>juillet</td><td>[zhwee-YAY]</td></tr>
  <tr><td>08</td><td>August</td><td>août</td><td>[oot]</td></tr>
  <tr><td>09</td><td>September</td><td>septembre</td><td>[sep-TOM-bruh]</td></tr>
  <tr><td>10</td><td>October</td><td>octobre</td><td>[ok-TOB-ruh]</td></tr>
  <tr><td>11</td><td>November</td><td>novembre</td><td>[no-VOM-bruh]</td></tr>
  <tr><td>12</td><td>December</td><td>décembre</td><td>[day-SOM-bruh]</td></tr>
  </table></div>
  <div class="gram-rule"><div class="example-box">Mon anniversaire est <strong>en</strong> janvier. (My birthday is in January.)<br>Nous sommes <strong>en</strong> mars. (It is March.)</div></div>`,
  days:`<p class="section-label">Days of the Week</p>
  <div class="ref-table-wrap"><table class="ref-table">
  <tr><th>🗓️</th><th>English</th><th>French</th><th>Pronunciation</th></tr>
  <tr><td>Mon</td><td>Monday</td><td>lundi</td><td>[luhn-DEE]</td></tr>
  <tr><td>Tue</td><td>Tuesday</td><td>mardi</td><td>[mar-DEE]</td></tr>
  <tr><td>Wed</td><td>Wednesday</td><td>mercredi</td><td>[mehr-kruh-DEE]</td></tr>
  <tr><td>Thu</td><td>Thursday</td><td>jeudi</td><td>[zhuh-DEE]</td></tr>
  <tr><td>Fri</td><td>Friday</td><td>vendredi</td><td>[von-druh-DEE]</td></tr>
  <tr><td>Sat</td><td>Saturday</td><td>samedi</td><td>[sam-DEE]</td></tr>
  <tr><td>Sun</td><td>Sunday</td><td>dimanche</td><td>[dee-MONSH]</td></tr>
  </table></div>
  <div class="gram-rule"><div class="example-box">Le lundi = on Mondays (every Monday)<br>Lundi = this Monday</div></div>`,
  colors:`<p class="section-label">Colors</p>
  <div class="ref-table-wrap"><table class="ref-table">
  <tr><th>Color</th><th>English</th><th>French (m/f)</th><th>Pronunciation</th></tr>
  <tr><td><span class="color-swatch" style="background:#ef4444"></span></td><td>Red</td><td>rouge / rouge</td><td>[roozh]</td></tr>
  <tr><td><span class="color-swatch" style="background:#3b82f6"></span></td><td>Blue</td><td>bleu / bleue</td><td>[bluh]</td></tr>
  <tr><td><span class="color-swatch" style="background:#22c55e"></span></td><td>Green</td><td>vert / verte</td><td>[vehr / vehrt]</td></tr>
  <tr><td><span class="color-swatch" style="background:#facc15;border:1px solid #ccc"></span></td><td>Yellow</td><td>jaune / jaune</td><td>[zhon]</td></tr>
  <tr><td><span class="color-swatch" style="background:#f97316"></span></td><td>Orange</td><td>orange / orange</td><td>[oh-RONZH]</td></tr>
  <tr><td><span class="color-swatch" style="background:#a855f7"></span></td><td>Purple</td><td>violet / violette</td><td>[vyo-LAY / vyo-LET]</td></tr>
  <tr><td><span class="color-swatch" style="background:#ec4899"></span></td><td>Pink</td><td>rose / rose</td><td>[roz]</td></tr>
  <tr><td><span class="color-swatch" style="background:#111827"></span></td><td>Black</td><td>noir / noire</td><td>[nwahr]</td></tr>
  <tr><td><span class="color-swatch" style="background:#f9fafb;border:1px solid #ccc"></span></td><td>White</td><td>blanc / blanche</td><td>[blah / blonsh]</td></tr>
  <tr><td><span class="color-swatch" style="background:#6b7280"></span></td><td>Grey</td><td>gris / grise</td><td>[gree / greez]</td></tr>
  <tr><td><span class="color-swatch" style="background:#92400e"></span></td><td>Brown</td><td>marron / marron</td><td>[ma-ROH]</td></tr>
  </table></div>
  <div class="gram-rule"><div class="example-box">une robe <strong>rouge</strong> · un livre <strong>bleu</strong> · des chaussures <strong>noires</strong></div>
  <div class="note">⚠️ Colors agree with noun gender: un chat <strong>noir</strong> · une voiture <strong>noire</strong></div></div>`
};

function showTable(name,btn){
  if(btn){document.querySelectorAll('#tbl-nav .qn-btn').forEach(b=>{b.classList.remove('active');b.style.background='';b.style.borderColor='';});btn.classList.add('active');}
  if(name==='phrases'){renderPhrasesTable();return;}
  if(name==='verbs'){renderVerbConjugationsTable();return;}
  document.getElementById('tbl-content').innerHTML=TABLES[name]||'';
}

function renderVerbConjugationsTable(){
  const pronouns=['je','tu','il','nous','vous','ils'];
  let html='<p class="section-label">20 Essential Verbs — Present / Past / Future</p>';
  VERB_CONJUGATIONS.forEach((v,vi)=>{
    html+=`<div class="card"><h3>${v.infinitive} <span style="font-weight:400;color:var(--gray);font-size:13px">(${v.english})</span> <span style="font-size:16px;cursor:pointer" onclick="ttsVerb(${vi})">🔊</span></h3>
      <div class="ref-table-wrap"><table class="ref-table">
      <tr><th></th><th>Présent</th><th>Passé Composé</th><th>Futur Simple</th></tr>
      ${pronouns.map(p=>`<tr><td>${p}</td><td>${v.present[p]}</td><td>${v.passeCompose[p]}</td><td>${v.futurSimple[p]}</td></tr>`).join('')}
      </table></div>
    </div>`;
  });
  document.getElementById('tbl-content').innerHTML=html;
}
function ttsVerb(i){const v=VERB_CONJUGATIONS[i];if(v)tts(v.infinitive);}

function renderPhrasesTable(){
  let html='<p class="section-label">Useful Everyday Phrases</p>';
  Object.keys(PHRASES).forEach(key=>{
    const group=PHRASES[key];
    html+=`<div class="card"><h3>${group.icon} ${group.title}</h3>`;
    group.items.forEach((item,i)=>{
      html+=`<div class="phrase-row"><div style="flex:2"><div class="fr">${item.fr}</div><div style="font-size:11px;color:var(--gray)">${item.ph}</div></div><span class="en">${item.en}</span><span style="font-size:20px;cursor:pointer" onclick="ttsPhrase('${key}',${i})">🔊</span></div>`;
    });
    html+='</div>';
  });
  document.getElementById('tbl-content').innerHTML=html;
}
function ttsPhrase(key,i){
  const item=PHRASES[key]&&PHRASES[key].items[i];
  if(item)tts(item.fr);
}

// ── EXAM (multi-section, DELF/DALF-style) ──────────────────────
const EXAM_NAME={A1:'DELF A1',A2:'DELF A2',B1:'DELF B1',B2:'DALF B2'};
let examSectionScores={reading:0,listening:0,grammar:0};
let examSectionTotals={reading:0,listening:0,grammar:0};

function renderExamIntro(c){
  const ex=EXAMS[level];
  const rTotal=ex.readingPassage.qs.length, lTotal=ex.listening.length, gTotal=ex.grammarVocab.length;
  c.innerHTML=`
  <div class="exam-intro">
    <div class="big-icon">🎓</div>
    <h2>${level} Certificate Exam Prep</h2>
    <p>This mock test mirrors the real ${EXAM_NAME[level]} exam structure: a reading passage, a listening section (text-to-speech), and grammar &amp; vocabulary.<br><br>
    <strong>${rTotal+lTotal+gTotal} questions · 25 minutes · Pass mark: 50/100</strong></p>
    <button class="exam-start-btn" onclick="startExam()">Start Mock Exam 🚀</button>
  </div>
  <div class="gram-rule" style="margin-top:0">
    <h3>📋 Exam Sections</h3>
    <table>
      <tr><th>Section</th><th>Questions</th><th>Points</th></tr>
      <tr><td>📖 Reading</td><td>${rTotal}</td><td>25</td></tr>
      <tr><td>🎧 Listening</td><td>${lTotal}</td><td>25</td></tr>
      <tr><td>📝 Grammar &amp; Vocabulary</td><td>${gTotal}</td><td>50</td></tr>
    </table>
    <div class="note">⚠️ Total: 100 points. You need 50 to pass. The real ${EXAM_NAME[level]} also tests writing and speaking, which this app doesn't auto-grade.</div>
  </div>`;
}

function startExam(){
  const ex=EXAMS[level];
  examQs=[
    ...ex.readingPassage.qs.map(q=>({section:'reading',passageText:ex.readingPassage.text,q:q.q,o:q.o,a:q.a})),
    ...ex.listening.map(item=>({section:'listening',audioText:item.fr,q:item.q,o:item.o,a:item.a})),
    ...ex.grammarVocab.map(q=>({section:'grammar',q:q.q,o:q.o,a:q.a})),
  ];
  examSectionScores={reading:0,listening:0,grammar:0};
  examSectionTotals={reading:ex.readingPassage.qs.length,listening:ex.listening.length,grammar:ex.grammarVocab.length};
  examIdx=0;examScore=0;
  document.getElementById('topbar-title').textContent='🎓 Mock '+EXAM_NAME[level];
  document.getElementById('back-btn').style.display='inline-block';
  show('screen-exam');
  examSecs=25*60;
  renderExamQ();
  examTimer=setInterval(()=>{
    examSecs--;
    const el=document.getElementById('exam-timer');
    if(el){
      const m=Math.floor(examSecs/60),s=examSecs%60;
      el.textContent=m+':'+(s<10?'0':'')+s;
      el.className='exam-timer'+(examSecs<120?' ':'ok');
    }
    if(examSecs<=0){clearInterval(examTimer);finishExam();}
  },1000);
}

function stopExam(){clearInterval(examTimer);examTimer=null;}

const SECTION_LABEL={reading:'📖 Reading',listening:'🎧 Listening',grammar:'📝 Grammar & Vocabulary'};

function renderExamQ(){
  if(examIdx>=examQs.length){finishExam();return;}
  const q=examQs[examIdx];
  const m=Math.floor(examSecs/60),s=examSecs%60;
  const sectionIdxWithin=examQs.slice(0,examIdx+1).filter(x=>x.section===q.section).length;
  let extra='';
  if(q.section==='reading'){
    extra=`<div class="reading-text">${q.passageText}</div>`;
  }else if(q.section==='listening'){
    extra=`<button style="width:100%;padding:13px;border-radius:10px;border:none;background:var(--yellow-l);color:var(--yellow);font-size:15px;font-weight:600;cursor:pointer;margin-bottom:10px" onclick="tts(document.getElementById('exam-audio-text').textContent)">🔊 Play audio</button><span id="exam-audio-text" style="display:none">${q.audioText}</span>`;
    setTimeout(()=>tts(q.audioText),400);
  }
  document.getElementById('exam-content').innerHTML=`
    <div class="exam-timer ok" id="exam-timer">${m}:${s<10?'0':''}${s}</div>
    <div class="pb-wrap"><div class="pb" style="width:${examIdx/examQs.length*100}%"></div></div>
    <div class="exam-qnum">${SECTION_LABEL[q.section]} — ${sectionIdxWithin}/${examSectionTotals[q.section]}</div>
    ${extra}
    <div class="card"><div class="mc-q">${q.q}</div></div>
    <div class="mc-opts">${q.o.map((o,i)=>`<button class="mc-opt" onclick="checkExamQ(${i},${q.a})">${o}</button>`).join('')}</div>
    <div class="fb" id="efb"></div>
    <button class="next-btn" id="enxt" onclick="nextExamQ()">Next →</button>`;
}

function checkExamQ(chosen,correct){
  const fb=document.getElementById('efb');
  if(fb.classList.contains('show'))return;
  const q=examQs[examIdx];
  document.querySelectorAll('#exam-content .mc-opt')[correct].classList.add('correct');
  if(chosen===correct){examScore++;examSectionScores[q.section]++;fb.textContent='✅ Correct!';fb.className='fb show ok';}
  else{document.querySelectorAll('#exam-content .mc-opt')[chosen].classList.add('wrong');fb.textContent='❌ Incorrect. The right answer is highlighted.';fb.className='fb show bad';}
  document.getElementById('enxt').classList.add('show');
}

function nextExamQ(){examIdx++;renderExamQ();}

function finishExam(){
  stopExam();
  const readingPts=Math.round(examSectionScores.reading/examSectionTotals.reading*25);
  const listeningPts=Math.round(examSectionScores.listening/examSectionTotals.listening*25);
  const grammarPts=Math.round(examSectionScores.grammar/examSectionTotals.grammar*50);
  const total=readingPts+listeningPts+grammarPts;
  const pass=total>=50;
  document.getElementById('exam-content').innerHTML=`
    <div class="exam-result">
      <div class="grade ${pass?'pass':'fail'}">${total}/100</div>
      <h2>${pass?'🎉 Passed!':'😕 Not yet…'}</h2>
      <p>${examScore} / ${examQs.length} questions correct</p>
      ${pass?`<div class="cert-badge"><h3>🏅 ${level} Ready</h3><p>You demonstrate ${level}-level knowledge!<br>Consider booking the real ${EXAM_NAME[level]} exam.</p></div>`:`<div style="background:var(--red-l);border-radius:var(--r);padding:14px;margin:14px 0;font-size:14px">Keep practising! Aim for 50/100 to pass.</div>`}
      <div class="gram-rule" style="text-align:left;margin-top:14px">
        <h3>Score breakdown</h3>
        <p style="font-size:13px;margin-top:6px">📖 Reading: <strong>${examSectionScores.reading}/${examSectionTotals.reading}</strong> → ${readingPts}/25 pts</p>
        <p style="font-size:13px;margin-top:4px">🎧 Listening: <strong>${examSectionScores.listening}/${examSectionTotals.listening}</strong> → ${listeningPts}/25 pts</p>
        <p style="font-size:13px;margin-top:4px">📝 Grammar & Vocabulary: <strong>${examSectionScores.grammar}/${examSectionTotals.grammar}</strong> → ${grammarPts}/50 pts</p>
        <p style="font-size:13px;margin-top:8px">Total: <strong>${total}/100</strong> · Pass mark: <strong>50/100</strong></p>
        <p style="font-size:13px;margin-top:4px">Status: <strong style="color:${pass?'var(--green)':'var(--red)'}">${pass?'PASS ✅':'FAIL ❌'}</strong></p>
      </div>
      <button class="check-btn" style="margin-top:10px" onclick="startExam()">Retry Exam 🔄</button>
      <button class="check-btn" style="margin-top:8px;background:var(--gray-l);color:var(--text)" onclick="goBack()">Back to Dashboard</button>
    </div>`;
}

// ── WORDS (full vocab list + topic phrases) ────────────────────
function renderWords(){
  const words=VOCAB[currentTopic]||[];
  const phrases=(typeof TOPIC_PHRASES!=='undefined'&&TOPIC_PHRASES[currentTopic])||[];
  setPb(100);
  let html=`<div class="card"><h3>📚 Words You'll Learn</h3><p class="desc">${words.length} words in this topic. Tap 🔊 to hear each one.</p>`;
  html+=words.map((w,i)=>`<div class="phrase-row"><div style="flex:2"><div class="fr">${w.fr}</div><div style="font-size:11px;color:var(--gray)">${w.ph}</div></div><span class="en">${w.en}</span><span style="font-size:20px;cursor:pointer" onclick="ttsWord(${i})">🔊</span></div>`).join('');
  html+=`</div>`;
  if(phrases.length){
    html+=`<div class="card"><h3>💡 Useful Phrases</h3><p class="desc">Handy sentences for this topic. Tap 🔊 to hear each one.</p>`;
    html+=phrases.map((p,i)=>`<div class="phrase-row"><div style="flex:2"><div class="fr">${p.fr}</div><div style="font-size:11px;color:var(--gray)">${p.ph}</div></div><span class="en">${p.en}</span><span style="font-size:20px;cursor:pointer" onclick="ttsTopicPhrase(${i})">🔊</span></div>`).join('');
    html+=`</div>`;
  }
  document.getElementById('exercise-area').innerHTML=html;
}
function ttsWord(i){const w=(VOCAB[currentTopic]||[])[i];if(w)tts(w.fr);}
function ttsTopicPhrase(i){const p=(typeof TOPIC_PHRASES!=='undefined'&&TOPIC_PHRASES[currentTopic])||[];if(p[i])tts(p[i].fr);}

// ── FLASHCARDS ────────────────────────────────────────────────
function renderFC(){
  fcIdx=0;fcKnown=0;
  showFC();
}
function showFC(){
  const cards=VOCAB[currentTopic]||[];
  if(fcIdx>=cards.length){
    setPb(100);
    document.getElementById('exercise-area').innerHTML=`<div class="complete"><div class="icon">🎉</div><h3>All done!</h3><p>You reviewed ${cards.length} cards.<br>Known: <span class="sbadge g">${fcKnown}/${cards.length}</span></p><button class="check-btn" onclick="markDone();renderFC()">Restart</button></div>`;
    markDone();return;
  }
  setPb(Math.round(fcIdx/cards.length*100));
  const c=cards[fcIdx];
  document.getElementById('exercise-area').innerHTML=`
    <div class="fc-wrap"><div class="fc" id="fc" onclick="document.getElementById('fc').classList.toggle('flipped')">
      <div class="cf cf-front"><div class="big">${c.fr}</div><div class="ph">${c.ph}</div><div class="hint">Tap to reveal</div></div>
      <div class="cf cf-back"><div class="en">${c.en}</div><div class="ex">"${c.ex}"</div></div>
    </div></div>
    <div class="fc-nav"><button class="btn-again" onclick="fcAns(false)">🔁 Again</button><button class="btn-know" onclick="fcAns(true)">✓ Got it</button></div>
    <div class="fc-prog">${fcIdx+1}/${cards.length} · ✓ ${fcKnown} known</div>`;
}
function fcAns(know){if(know)fcKnown++;fcIdx++;showFC();}

// ── MULTIPLE CHOICE ───────────────────────────────────────────
function renderMC(){
  const cards=VOCAB[currentTopic]||[];
  mcQs=cards.map((c,i)=>{
    const wrong=cards.filter((_,j)=>j!==i).sort(()=>Math.random()-.5).slice(0,3).map(x=>x.en);
    const opts=[...wrong,c.en].sort(()=>Math.random()-.5);
    return{q:`What does "${c.fr}" mean?`,sub:c.ph,opts,ans:opts.indexOf(c.en)};
  });
  mcIdx=0;showMC();
}
function showMC(){
  if(mcIdx>=mcQs.length){setPb(100);document.getElementById('exercise-area').innerHTML=`<div class="complete"><div class="icon">🏆</div><h3>Quiz complete!</h3><button class="check-btn" onclick="renderMC()">Restart</button></div>`;return;}
  setPb(Math.round(mcIdx/mcQs.length*100));
  const q=mcQs[mcIdx];
  document.getElementById('exercise-area').innerHTML=`
    <div class="card"><div class="mc-q">${q.q}</div><div class="mc-sub">${q.sub}</div></div>
    <div class="mc-opts">${q.opts.map((o,i)=>`<button class="mc-opt" onclick="checkMC(${i},${q.ans})">${o}</button>`).join('')}</div>
    <div class="fb" id="mfb"></div><button class="next-btn" id="mnxt" onclick="mcIdx++;showMC()">Next →</button>`;
}
function checkMC(chosen,correct){
  const fb=document.getElementById('mfb');if(fb.classList.contains('show'))return;
  document.querySelectorAll('.mc-opt')[correct].classList.add('correct');
  if(chosen===correct){fb.textContent='✅ Correct!';fb.className='fb show ok';}
  else{document.querySelectorAll('.mc-opt')[chosen].classList.add('wrong');fb.textContent='❌ Incorrect.';fb.className='fb show bad';}
  document.getElementById('mnxt').classList.add('show');
}

// ── FILL IN BLANK ─────────────────────────────────────────────
// NOTE: previously this JSON.stringify()'d the data array straight into an
// onclick="..." attribute. FIB sentences/hints contain double quotes (the
// hint strings are literally wrapped in "…"), so the serialized JSON broke
// out of the double-quoted attribute and silently corrupted the button's
// markup — Check never fired. Fixed by looking FIB[currentTopic] up fresh
// inside each handler instead of round-tripping it through HTML.
function renderFIB(){
  fibIdx=0;showFIB();
}
function showFIB(){
  const data=FIB[currentTopic]||[];
  if(fibIdx>=data.length){setPb(100);document.getElementById('exercise-area').innerHTML=`<div class="complete"><div class="icon">✍️</div><h3>All done!</h3><button class="check-btn" onclick="renderFIB()">Restart</button></div>`;return;}
  setPb(Math.round(fibIdx/data.length*100));
  const item=data[fibIdx];
  const disp=item.s.replace('_____','<span style="color:var(--blue);font-weight:700">_____</span>');
  document.getElementById('exercise-area').innerHTML=`
    <div class="card"><div class="fib-sentence">${disp}</div>
      <input class="fib-inp" id="fi" placeholder="Type the missing word…" autocomplete="off" autocorrect="off" spellcheck="false">
      <div class="fib-hint">💡 ${item.h}</div>
      <div class="fb" id="ffb"></div>
      <button class="check-btn" onclick="checkFIB()">Check ✓</button>
    </div>`;
  document.getElementById('fi').onkeydown=e=>{if(e.key==='Enter')checkFIB();};
  document.getElementById('fi').focus();
}
function checkFIB(){
  const data=FIB[currentTopic]||[];
  const inp=document.getElementById('fi');
  const val=inp.value.trim().toLowerCase().replace(/['']/g,"'");
  const ans=data[fibIdx].b.toLowerCase().replace(/['']/g,"'");
  const fb=document.getElementById('ffb');
  if(val===ans){inp.classList.add('correct');fb.textContent='✅ Correct! "'+data[fibIdx].b+'"';fb.className='fb show ok';setTimeout(()=>{fibIdx++;showFIB();},1100);}
  else{inp.classList.add('wrong');fb.textContent='❌ Answer: '+data[fibIdx].b;fb.className='fb show bad';setTimeout(()=>{inp.classList.remove('wrong');fb.className='fb';inp.value='';},2000);}
}

// ── DIALOGUE ──────────────────────────────────────────────────
function renderDialogue(){
  const d=DIALOGUES[currentTopic];
  if(!d){document.getElementById('exercise-area').innerHTML='<div class="card"><p>No dialogue for this topic yet.</p></div>';return;}
  setPb(100);
  document.getElementById('exercise-area').innerHTML=`
    <div class="card"><h3>💬 ${d.title}</h3><p class="desc">Tap a line to reveal its translation, tap 🔊 to hear it.</p>
      ${d.lines.map((l,i)=>`
        <div class="dlg-line">
          <div class="dlg-who dlg-who-${l.who==='A'?'a':'b'}">${l.who}</div>
          <div class="dlg-body">
            <div class="dlg-fr-row">
              <div class="dlg-fr" onclick="toggleDialogueLine(${i})">${l.fr}</div>
              <span class="dlg-speak" onclick="ttsDialogueLine(${i})">🔊</span>
            </div>
            <div class="dlg-en" id="dlg-en-${i}">${l.en}</div>
          </div>
        </div>`).join('')}
    </div>`;
}
function toggleDialogueLine(i){
  const el=document.getElementById('dlg-en-'+i);
  if(el)el.classList.toggle('show');
}
function ttsDialogueLine(i){
  const d=DIALOGUES[currentTopic];
  if(d&&d.lines[i])tts(d.lines[i].fr);
}

// ── SPEAK ─────────────────────────────────────────────────────
function renderSpeak(){
  showSpeakPhrase(0);
}
function showSpeakPhrase(idx){
  const phrases=(VOCAB[currentTopic]||[]).slice(0,10).map(c=>c.fr);
  document.getElementById('exercise-area').innerHTML=`
    <div class="card"><h3>🎙️ Say this aloud</h3><p class="desc">Tap mic, speak, compare with the phrase.</p>
      <div style="text-align:center;padding:20px 0">
        <div style="font-size:26px;font-weight:800;margin-bottom:6px">${phrases[idx]}</div>
        <div style="font-size:12px;color:var(--gray);margin-bottom:16px">${(VOCAB[currentTopic]||[])[idx]?.ph||''}</div>
        <button class="speak-btn" id="sb" onclick="toggleRec()">🎤 Tap to speak</button>
        <div id="rs" style="font-size:13px;color:var(--gray);margin-top:10px"></div>
      </div>
      <div style="display:flex;gap:8px;margin-top:8px">
        ${idx>0?`<button class="check-btn" style="background:var(--gray-l);color:var(--text)" onclick="showSpeakPhrase(${idx-1})">← Prev</button>`:''}
        ${idx<phrases.length-1?`<button class="check-btn" onclick="showSpeakPhrase(${idx+1})">Next →</button>`:''}
      </div>
    </div>
    <div class="card"><h3>All phrases</h3><p class="desc">Tap to practice any phrase.</p>
      ${phrases.map((p,i)=>`<div class="phrase-row" style="cursor:pointer" onclick="showSpeakPhrase(${i})"><span class="fr">${p}</span><span style="font-size:18px">${i===idx?'🎤':'▶️'}</span></div>`).join('')}
    </div>`;
}

function toggleRec(){
  if(isRec){stopRec();return;}
  const sb=document.getElementById('sb'),rs=document.getElementById('rs');
  if('webkitSpeechRecognition' in window||'SpeechRecognition' in window){
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    recog=new SR();recog.lang='fr-FR';recog.interimResults=true;recog.continuous=false;
    recog.onstart=()=>{isRec=true;sb.className='speak-btn rec';sb.textContent='⏹ Stop';rs.textContent='🔴 Listening…';};
    recog.onresult=e=>{rs.textContent='📝 Heard: '+Array.from(e.results).map(r=>r[0].transcript).join('');};
    recog.onend=()=>{stopRec();if(!rs.textContent.startsWith('📝'))rs.textContent='✅ Compare with phrase above!';};
    recog.onerror=()=>{stopRec();rs.textContent='⚠️ Allow microphone access.';};
    recog.start();
  } else {
    isRec=true;sb.className='speak-btn rec';sb.textContent='⏹ Stop';rs.textContent='🔴 Recording…';
    recInt=setTimeout(()=>{stopRec();if(rs)rs.textContent='✅ Compare with phrase above!';},3000);
  }
}
function stopRec(){
  isRec=false;
  if(recog){try{recog.stop();}catch(e){}recog=null;}
  if(recInt){clearTimeout(recInt);recInt=null;}
  const sb=document.getElementById('sb');
  if(sb){sb.className='speak-btn';sb.textContent='🎤 Tap to speak';}
}

// ── LISTEN ────────────────────────────────────────────────────
function renderListen(){
  lqIdx=0;
  const cards=(VOCAB[currentTopic]||[]).slice(0,12);
  document.getElementById('exercise-area').innerHTML=`
    <div class="card"><h3>🎧 Tap to hear</h3><p class="desc">Tap 🔊 to hear the pronunciation using text-to-speech.</p>
      ${cards.map((c,i)=>`<div class="phrase-row"><div style="flex:2"><div class="fr">${c.fr}</div><div style="font-size:11px;color:var(--gray)">${c.ph}</div></div><span class="en">${c.en}</span><span style="font-size:20px;cursor:pointer" onclick="ttsIdx(${i})">🔊</span></div>`).join('')}
    </div>
    <div class="card" id="lq-card"><h3>🎯 Listen Quiz</h3><p class="desc">Press play, pick the meaning.</p><div id="lq"></div></div>`;
  showLQ();
}
function tts(t){if('speechSynthesis' in window){const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';u.rate=0.85;window.speechSynthesis.cancel();window.speechSynthesis.speak(u);}}
function ttsIdx(i){const cards=(VOCAB[currentTopic]||[]).slice(0,12);if(cards[i])tts(cards[i].fr);}
function showLQ(){
  const cards=(VOCAB[currentTopic]||[]).slice(0,12);
  const c=cards[lqIdx%cards.length];
  const wrong=cards.filter((_,i)=>i!==lqIdx%cards.length).sort(()=>Math.random()-.5).slice(0,3).map(x=>x.en);
  const opts=[...wrong,c.en].sort(()=>Math.random()-.5);
  document.getElementById('lq').innerHTML=`
    <button style="width:100%;padding:13px;border-radius:10px;border:none;background:var(--yellow-l);color:var(--yellow);font-size:15px;font-weight:600;cursor:pointer;margin-bottom:10px" onclick="tts(document.getElementById('lq-audio-text').textContent)">🔊 Play audio</button>
    <span id="lq-audio-text" style="display:none">${c.fr}</span>
    <div class="mc-opts">${opts.map((o,i)=>`<button class="mc-opt" onclick="checkLQ(this,${o===c.en})">${o}</button>`).join('')}</div>
    <div class="fb" id="lfb"></div>
    <button class="next-btn" id="lnxt" onclick="lqIdx++;showLQ()">Next →</button>`;
  setTimeout(()=>tts(c.fr),400);
}
function checkLQ(btn,ok){
  const fb=document.getElementById('lfb');if(fb.classList.contains('show'))return;
  const cards=(VOCAB[currentTopic]||[]).slice(0,12);
  const c=cards[lqIdx%cards.length];
  if(ok){btn.classList.add('correct');fb.textContent='✅ Correct!';fb.className='fb show ok';}
  else{btn.classList.add('wrong');fb.textContent='❌ It means: '+c.en;fb.className='fb show bad';document.querySelectorAll('#lq .mc-opt').forEach(b=>{if(b.textContent===c.en)b.classList.add('correct');});}
  document.getElementById('lnxt').classList.add('show');
}

// ── READ ──────────────────────────────────────────────────────
function renderRead(){
  const r=READINGS[currentTopic];
  if(!r){document.getElementById('exercise-area').innerHTML='<div class="card"><p>No reading for this topic yet.</p></div>';return;}
  rdgAns={};
  document.getElementById('exercise-area').innerHTML=`
    <div class="card"><h3>📖 ${r.title}</h3><p class="desc">Read then answer the questions.</p>
      <div class="reading-text">${r.text}</div>
    </div>
    <div class="card"><h3>Comprehension</h3>
      ${r.qs.map((q,qi)=>`
        <div style="margin-bottom:14px">
          <div style="font-size:14px;font-weight:700;margin-bottom:8px">${qi+1}. ${q.q}</div>
          <div class="mc-opts">${q.o.map((o,oi)=>`<button class="mc-opt" id="rq${qi}_${oi}" onclick="checkRQ(${qi},${oi})">${o}</button>`).join('')}</div>
          <div class="fb" id="rfb${qi}"></div>
        </div>`).join('')}
    </div>`;
}
function checkRQ(qi,chosen){
  const r=READINGS[currentTopic];
  const correct=r.qs[qi].a;
  const fb=document.getElementById('rfb'+qi);if(fb.classList.contains('show'))return;
  document.getElementById('rq'+qi+'_'+correct).classList.add('correct');
  if(chosen===correct){fb.textContent='✅ Correct!';fb.className='fb show ok';}
  else{document.getElementById('rq'+qi+'_'+chosen).classList.add('wrong');fb.textContent='❌ Correct: '+r.qs[qi].o[correct];fb.className='fb show bad';}
  rdgAns[qi]=chosen===correct;
  setPb(Math.round(Object.keys(rdgAns).length/r.qs.length*100));
}

function markDone(){
  if(currentTopic){progress[currentTopic]=true;saveProgress();renderDash();}
}

// ── INIT ──────────────────────────────────────────────────────
(function init(){
  const params=new URLSearchParams(location.search);
  const VALID_LEVELS=['A1','A2','B1','B2'];
  level=params.get('level')||localStorage.getItem('fr_level')||'A1';
  if(!VALID_LEVELS.includes(level))level='A1';
  localStorage.setItem('fr_level',level);
  document.getElementById('level-badge').textContent=level;
  renderDash();
  dashTab('plan',document.querySelector('.bn-item'));
})();
