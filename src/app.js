
(() => {
  const UNITS = [
    "速度と変位","等速直線運動","等加速度直線運動","落体の運動","力とそのはたらき","力の合成・分解","運動の法則","摩擦を受ける運動","仕事とエネルギー","位置エネルギー","力学的エネルギーの保存","熱と物質の状態","熱と仕事","波の基本","波の重ね合わせ","音の性質","発音体の振動と共振・共鳴","電流と電圧","電気回路","電力とジュール熱","静電気","電流と磁界"
  ];
  const SAMPLE_CARDS = [
    {name:"速度",unit:"速度と変位",rarity:"N",kind:"進化"},
    {name:"変位",unit:"速度と変位",rarity:"N",kind:"進化"},
    {name:"加速度",unit:"等加速度直線運動",rarity:"R",kind:"進化"},
    {name:"自由落下",unit:"落体の運動",rarity:"SR",kind:"進化"},
    {name:"力",unit:"力とそのはたらき",rarity:"N",kind:"進化"},
    {name:"仕事",unit:"仕事とエネルギー",rarity:"R",kind:"進化"},
    {name:"運動エネルギー",unit:"仕事とエネルギー",rarity:"SR",kind:"進化"},
    {name:"熱量",unit:"熱と物質の状態",rarity:"SR",kind:"進化"},
    {name:"連続波",unit:"波の基本",rarity:"R",kind:"進化"},
    {name:"定在波",unit:"波の重ね合わせ",rarity:"SR",kind:"進化"},
    {name:"電圧",unit:"電流と電圧",rarity:"N",kind:"進化"},
    {name:"電気抵抗",unit:"電気回路",rarity:"N",kind:"進化"}
  ];
  const KEY = "physics-pocket-local-v1";
  const fresh = () => ({role:null, studentName:"", classCode:"", teacherName:"", className:"物理基礎クラス", units:[], packs:[{id:"starter",name:"はじめの物理パック",units:["速度と変位","力とそのはたらき"],published:true}], collection:[], pt:1000, fp:100, deck:[], history:[]});
  let state;
  try { state = {...fresh(), ...JSON.parse(localStorage.getItem(KEY) || "{}")}; } catch { state = fresh(); }
  const save = () => localStorage.setItem(KEY, JSON.stringify(state));
  const screen = document.getElementById("screen");
  const topActions = document.getElementById("topActions");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const btn = (label, action, cls="") => `<button class="${cls}" data-action="${action}">${label}</button>`;
  const go = (page) => { render(page); };
  document.getElementById("homeLink").addEventListener("click", e => {e.preventDefault(); go("home");});
  function header(){ topActions.innerHTML = state.role ? `<button class="secondary" data-action="home">ホーム</button> <button class="secondary" data-action="reset">この端末のデータを初期化</button>` : ""; }
  function render(page="home"){
    header();
    if(page==="home" || !state.role){
      screen.innerHTML = `<section class="hero"><div class="eyebrow">PHYSICS × CARD BATTLE</div><h1>Physics Pocket</h1><h2>物理を集めて、学んで、バトルしよう。</h2><p>物理基礎の学習をカード収集と対戦で楽しむアプリです。生徒用・先生用の画面を用意しています。</p><div class="actions">${btn("生徒として使う","student-start")}${btn("先生として使う","teacher-start","secondary")}</div></section><div class="notice"><b>開発版について</b><br>現在はGitHub Pagesで動作する端末内保存の試作版です。データはこのブラウザに保存され、別の端末や他の人とは共有されません。オンライン対戦・アカウント認証・カード交換などはまだ実装されていません。</div><div class="grid"><article class="card"><span class="pill">生徒</span><h3>カードを集める</h3><p>公開されたパックを開封し、カードを集める機能を試せます。</p></article><article class="card"><span class="pill">先生</span><h3>学習範囲を設定</h3><p>クラスの学習範囲やパック公開状態を、この端末内で設定できます。</p></article><article class="card"><span class="pill">22単元</span><h3>物理基礎の範囲</h3><p>22単元を登録済みです。内容は今後の正式カードデータに合わせて拡張します。</p></article></div>`;
      return;
    }
    if(page==="student-start"){
      screen.innerHTML=`<div class="panel"><div class="eyebrow">STUDENT</div><h1>生徒の登録</h1><p class="muted">試作版では端末内に表示名を保存します。</p><div class="field"><label>表示名</label><input id="studentName" value="${esc(state.studentName)}" placeholder="例：物理好き"></div><div class="field"><label>クラスID（任意・試作版）</label><input id="classCode" value="${esc(state.classCode)}" placeholder="先生から伝えられたID"></div>${btn("生徒画面へ進む","save-student")}</div>`;
      return;
    }
    if(page==="teacher-start"){
      screen.innerHTML=`<div class="panel"><div class="eyebrow">TEACHER</div><h1>先生の画面</h1><p class="muted">試作版のため、先生アカウント認証はありません。</p><div class="field"><label>先生の表示名</label><input id="teacherName" value="${esc(state.teacherName)}" placeholder="例：物理先生"></div><div class="field"><label>クラス名</label><input id="className" value="${esc(state.className)}" placeholder="例：1年A組"></div>${btn("先生画面へ進む","save-teacher")}</div>`;
      return;
    }
    if(page==="student"){
      const unlocked = state.packs.filter(p=>p.published);
      screen.innerHTML=`<div class="row"><div><div class="eyebrow">STUDENT HOME</div><h1>こんにちは、${esc(state.studentName||"生徒")}さん</h1><p class="muted">${esc(state.className)} ・ クラスID ${esc(state.classCode||"未設定")}</p></div><div class="row"><div class="card"><div class="small muted">所持pt</div><div class="stat">${state.pt}</div></div><div class="card"><div class="small muted">FP</div><div class="stat">${state.fp}</div></div></div></div><div class="nav"><button class="active" data-action="student">ホーム</button><button data-action="collection">カード図鑑</button><button data-action="deck">デッキ</button></div><div class="stack"><section><h2>公開中のパック</h2><div class="grid">${unlocked.length?unlocked.map(p=>`<article class="card"><span class="pill">5枚入り・100pt</span><h3>${esc(p.name)}</h3><p>${p.units.length}単元が対象</p>${btn("パックを開封","open-pack:"+p.id)}</article>`).join(""):`<div class="empty">現在公開中のパックはありません。</div>`}</div></section><section class="panel"><h2>バトル</h2><p class="muted">正式版のオンライン対戦は未実装です。試作版では対戦機能の準備状況のみ表示します。</p><span class="pill">オンライン対戦：準備中</span></section></div>`;
      return;
    }
    if(page==="teacher"){
      screen.innerHTML=`<div class="eyebrow">TEACHER CONSOLE</div><h1>${esc(state.teacherName||"先生")}の管理画面</h1><p class="muted">${esc(state.className)} ・ クラスID（試作）: ${esc(state.classCode||"未発行")}</p><div class="grid"><div class="card"><div class="small muted">登録単元</div><div class="stat">${state.units.length}/22</div></div><div class="card"><div class="small muted">パック数</div><div class="stat">${state.packs.length}</div></div><div class="card"><div class="small muted">公開パック</div><div class="stat">${state.packs.filter(p=>p.published).length}</div></div></div><div class="panel" style="margin-top:16px"><div class="row"><h2>学習範囲の設定</h2>${btn("全単元を選択","all-units","secondary")}</div><p class="muted small">授業で扱った単元にチェックを入れて保存します。</p><div class="unit-list">${UNITS.map((u,i)=>`<label class="unit"><input type="checkbox" data-unit="${i}" ${state.units.includes(u)?"checked":""}><span>${String(i+1).padStart(2,"0")}　${u}</span></label>`).join("")}</div><div class="actions">${btn("学習範囲を保存","save-units")}</div></div><div class="panel" style="margin-top:16px"><h2>パック管理</h2><div class="field"><label>新しいパック名</label><input id="packName" placeholder="例：第1編 運動とエネルギー"></div><div class="field"><label>収録する単元</label><div class="unit-list">${UNITS.map((u,i)=>`<label class="unit"><input type="checkbox" data-pack-unit="${i}"><span>${u}</span></label>`).join("")}</div></div><div class="actions">${btn("パックを作成","create-pack")}</div><hr><div class="stack">${state.packs.map(p=>`<div class="row"><div><b>${esc(p.name)}</b><div class="small muted">${p.units.map(esc).join("・")}</div></div><div>${p.published?'<span class="pill">公開中</span>':'<span class="pill">非公開</span>'} ${btn(p.published?"非公開にする":"公開する","toggle-pack:"+p.id,"secondary")}</div></div>`).join("")}</div></div><div class="notice">この試作版の管理設定はこのブラウザ内だけに保存されます。正式版では先生アカウント、複数クラス、生徒との同期、権限管理を実装する必要があります。</div>`;
      return;
    }
    if(page==="collection"){
      const cards=state.collection;
      screen.innerHTML=`<div class="row"><div><div class="eyebrow">COLLECTION</div><h1>カード図鑑</h1><p class="muted">所持カード ${cards.length}枚</p></div>${btn("生徒ホームへ","student","secondary")}</div>${cards.length?`<div class="card-list">${cards.map(c=>`<div class="game-card"><div class="rarity">${c.rarity}</div><strong>${esc(c.name)}</strong><small>${esc(c.unit)}</small></div>`).join("")}</div>`:`<div class="empty">まだカードを持っていません。パックを開封してカードを集めましょう。</div>`}`;
      return;
    }
    if(page==="deck"){
      const owned=[...new Set(state.collection.map(c=>c.name))];
      screen.innerHTML=`<div class="row"><div><div class="eyebrow">DECK</div><h1>デッキ編集</h1><p class="muted">試作版：所持カードから最大20枚を選択します。</p></div>${btn("生徒ホームへ","student","secondary")}</div><div class="panel"><p>選択中：${state.deck.length}/20枚</p><div class="stack">${owned.length?owned.map(n=>`<label class="unit"><input type="checkbox" data-deck="${esc(n)}" ${state.deck.includes(n)?"checked":""}><span>${esc(n)}</span></label>`).join(""):'<div class="empty">所持カードがありません。</div>'}</div><div class="actions">${btn("デッキを保存","save-deck")}</div></div>`;
      return;
    }
  }
  function openPack(id){
    const p=state.packs.find(x=>x.id===id); if(!p||!p.published)return;
    if(state.pt<100){alert("ptが足りません。");return;}
    const pool=SAMPLE_CARDS.filter(c=>p.units.includes(c.unit));
    if(!pool.length){alert("このパックに対応するカードデータはまだありません。先生がカードを登録する機能は正式版で実装します。");return;}
    state.pt-=100;
    const got=Array.from({length:5},()=>{const r=Math.random()*100;const rarity=r<3?"SR":r<20?"R":"N";const candidates=pool.filter(c=>c.rarity===rarity);return {...(candidates.length?candidates[Math.floor(Math.random()*candidates.length)]:pool[Math.floor(Math.random()*pool.length)])};});
    state.collection.push(...got); save();
    screen.innerHTML=`<div class="eyebrow">PACK OPENED</div><h1>パック開封！</h1><p class="muted">100ptを消費しました。獲得したカードはこちらです。</p><div class="card-list">${got.map(c=>`<div class="game-card"><div class="rarity">${c.rarity}</div><strong>${esc(c.name)}</strong><small>${esc(c.unit)}</small></div>`).join("")}</div><div class="actions">${btn("生徒ホームへ戻る","student")}${btn("カード図鑑を見る","collection","secondary")}</div>`;
  }
  screen.addEventListener("click", e=>{
    const b=e.target.closest("[data-action]"); if(!b)return; const a=b.dataset.action;
    if(a==="home"){go("home");return}
    if(a==="reset"){if(confirm("このブラウザに保存された試作データを初期化しますか？")){localStorage.removeItem(KEY);state=fresh();go("home")}return}
    if(a==="student-start"||a==="teacher-start"){go(a);return}
    if(a==="save-student"){state.studentName=document.getElementById("studentName").value.trim()||"生徒";state.classCode=document.getElementById("classCode").value.trim();state.role="student";save();go("student");return}
    if(a==="save-teacher"){state.teacherName=document.getElementById("teacherName").value.trim()||"先生";state.className=document.getElementById("className").value.trim()||"物理基礎クラス";state.role="teacher";if(!state.classCode)state.classCode=String(Math.floor(1000+Math.random()*9000));save();go("teacher");return}
    if(a==="student"||a==="teacher"||a==="collection"||a==="deck"){go(a);return}
    if(a==="all-units"){document.querySelectorAll("[data-unit]").forEach(x=>x.checked=true);return}
    if(a==="save-units"){state.units=[...document.querySelectorAll("[data-unit]:checked")].map(x=>UNITS[Number(x.dataset.unit)]);save();alert("学習範囲を保存しました。");go("teacher");return}
    if(a==="create-pack"){const name=document.getElementById("packName").value.trim();const units=[...document.querySelectorAll("[data-pack-unit]:checked")].map(x=>UNITS[Number(x.dataset.packUnit)]);if(!name||!units.length){alert("パック名と単元を選択してください。");return}state.packs.push({id:"p"+Date.now(),name,units,published:false});save();go("teacher");return}
    if(a.startsWith("toggle-pack:")){const p=state.packs.find(x=>x.id===a.split(":")[1]);if(p){p.published=!p.published;save();go("teacher")}return}
    if(a.startsWith("open-pack:")){openPack(a.split(":")[1]);return}
    if(a==="save-deck"){state.deck=[...document.querySelectorAll("[data-deck]:checked")].map(x=>x.dataset.deck).slice(0,20);save();alert("デッキを保存しました。");go("deck");return}
  });
  render("home");
})();
