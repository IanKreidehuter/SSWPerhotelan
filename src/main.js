import S from './bab1.js';import {start} from './anim.js';
import('./fonts.js').catch(()=>{});
const KEY='ssw-v1',app=document.getElementById('app');
let st={done:{},wrong:[],last:'bab1',exam:'',off:{},dark:false};
try{Object.assign(st,JSON.parse(localStorage.getItem(KEY))||{})}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}};
const ruby=s=>s.replace(/\{(.+?)\|(.+?)\}/g,'<ruby>$1<rt>$2</rt></ruby>');
// Latihan buatan Bab 1: [soal, jawaban, penjelasan, halaman]
const Q=[['100{部屋|へや}がすべて{使|つか}われている{状態|じょうたい}は「{空室|くうしつ}」です。','×','Itu 満室 (penuh).',7],['{日本人以外|にほんじんいがい}の{外国人|がいこくじん}の{宿泊客|しゅくはくきゃく}は、パスポートのコピーを{保管|ほかん}する。','○','Buku teks: diwajibkan hukum Jepang.',13],['{客室|きゃくしつ}は、ノックすれば{返事|へんじ}がなくても{入|はい}ってよい。','×','Harus menunggu izin tamu.',19],['{日本|にほん}では、チップを{受|う}け{取|と}る{習慣|しゅうかん}がある。','×','Tidak ada budaya tip.',21]];
const count=()=>Object.keys(st.done).length;
const toggle=(k,l)=>`<button data-t="${k}" aria-pressed="${k==='dark'?st.dark:!st.off[k]}">${l}</button>`;
const views={
beranda:()=>`<h1>Meja Depan 宿泊</h1><div class="card"><a class="btn" href="#${st.last}">Lanjutkan belajar</a><p>Review salah hari ini: <b>${st.wrong.length}</b></p><label>Tanggal ujian <input type="date" id="exam" value="${st.exam}"></label><p>${st.exam?Math.ceil((new Date(st.exam+'T00:00')-Date.now())/864e5)+' hari lagi':''}</p></div><h2>Direktori lantai</h2>`+
['フロント|Front desk','企画・広報|Perencanaan & humas','接客|Layanan tamu','レストランサービス|Restoran','安全衛生管理|Keselamatan & kebersihan'].map((x,i)=>{const[j,d]=x.split('|'),n=i?0:count();return `<${i?'div':'a href="#bab1"'} class="card key"><b lang="ja">${i+1}F ${j}</b><br>${d}${i?' · segera hadir':''}<progress max="4" value="${n}" aria-label="Progres ${d}"></progress>${n===4?'<span class="hanko" role="img" aria-label="Bab dikuasai">済</span>':''}</${i?'div':'a'}>`}).join('')+
`<h2>Data</h2><button id="exp">Ekspor progres</button> <label class="btn">Impor <input type="file" id="imp" accept=".json"></label>`,
bab1:()=>`<h1 lang="ja">${ruby('フロントで{行|おこな}う{主|おも}な{業務|ぎょうむ}')}</h1><ol class="flow"><li>Reservasi</li><li>Check-in</li><li>Menginap</li><li>Check-out</li></ol>`+S.map((s,i)=>`<section><h2 lang="ja">${ruby(s.t)}</h2><div class="card"><b>${s.i}</b> <span class="tag">hlm. ${s.p}</span>${s.ja.map(x=>`<p lang="ja">${ruby(x)}</p>`).join('')}<p class="tid">${s.id} <span class="tag">AI</span></p><p class="ten" lang="en">${s.en} <span class="tag">AI translation</span></p>${s.w.map(w=>`<button class="word" lang="ja" data-w="${w[1]} — ${w[2]}"><ruby>${w[0]}<rt>${w[1]}</rt></ruby></button>`).join('')}<p role="status" class="def"></p></div><div class="card"><span class="tag">Latihan buatan${st.done[i]?' · ✓ lulus':''}</span><p lang="ja">${ruby(Q[i][0])}</p><button data-q="${i}" data-a="○">○</button><button data-q="${i}" data-a="×">×</button><p role="status" class="res"></p></div></section>`).join(''),
sumber:()=>`<h1>Sumber</h1><div class="card"><p>学習用テキスト 特定技能1号（宿泊分野）, 全国旅館ホテル生活衛生同業組合連合会. Hak cipta milik penerbit.</p><p>Kanji SSW BAB I; Kotoba Bab 2–5; Kosakata SSW Perhotelan.</p><p>Untuk belajar pribadi, tidak dijual dan tidak dipublikasikan.</p></div>`};
function apply(){const c=document.documentElement.classList;c.toggle('dark',st.dark);for(const k of['furi','id','en','anim'])c.toggle('no-'+k,!!st.off[k])}
function render(){
 const v=views[location.hash.slice(1)]?location.hash.slice(1):'beranda';if(v!=='beranda'&&v!=='sumber'){st.last=v;save()}
 apply();app.innerHTML=`<div role="group" aria-label="Tampilan">${toggle('furi','Furigana')}${toggle('id','Indonesia')}${toggle('en','English')}${toggle('anim','Animasi')}${toggle('dark','Gelap')}</div>`+views[v]();
 document.querySelectorAll('#nav a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 start(app.appendChild(app.lastElementChild).parentElement);
}
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.t){if(d.t==='dark')st.dark=!st.dark;else st.off[d.t]=!st.off[d.t];save();apply();b.setAttribute('aria-pressed',d.t==='dark'?st.dark:!st.off[d.t]);if(d.t==='anim')render()}
 else if(d.w)b.parentElement.querySelector('.def').textContent=d.w;
 else if(d.q){const i=+d.q,ok=d.a===Q[i][1];if(ok){st.done[i]=1;st.wrong=st.wrong.filter(x=>x!==i)}else if(!st.wrong.includes(i))st.wrong.push(i);save();b.parentElement.querySelector('.res').textContent=`${ok?'Benar':'Salah'}. ${Q[i][2]} (hlm. ${Q[i][3]})`}
 else if(b.id==='exp'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(st)],{type:'application/json'}));a.download='progres-ssw.json';a.click()}});
app.addEventListener('change',async e=>{const t=e.target;if(t.id==='exam'){st.exam=t.value;save();render()}
 if(t.id==='imp'){try{const o=JSON.parse(await t.files[0].text());if(typeof o.done!=='object'||!Array.isArray(o.wrong))throw 0;Object.assign(st,o);save();render()}catch{alert('File progres tidak valid')}}});
addEventListener('hashchange',()=>{scrollTo(0,0);render()});render();
