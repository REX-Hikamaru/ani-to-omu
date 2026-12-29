const P={ani:{img:"ani.jpg",name:"医学・看護・介護クイズ",msg:"アニさん、看護師の道、頑張ってください！",ico:"🩺💉🌸"},
omu:{img:"omu.jpg",name:"車・ファッションクイズ",msg:"オム（サメ）ちゃん、元気で彼氏と幸せに！",ico:"🦈💕🚗"}};
// 問題|正解|誤り×3|解説
const Q={ani:[[
"成人の安静時の脈拍の目安は？|60〜100回/分|20〜40回/分|120〜140回/分|150〜180回/分|100回を超えると頻脈、60回未満は徐脈です。",
"基本的なバイタルサインに含まれないものは？|身長|体温|脈拍|血圧|呼吸や意識レベルもバイタルサインです。",
"成人の胸骨圧迫のテンポは？|100〜120回/分|40〜60回/分|70〜80回/分|160〜180回/分|強く、速く、絶え間なく。",
"介助者の腰を守る姿勢は？|足を広げ重心を低くする|足をそろえて立つ|腕の力だけで持つ|体をひねって持つ|ボディメカニクスの基本です。"],[
"SpO2が表すものは？|経皮的動脈血酸素飽和度|血糖値|心拍出量|呼吸回数|パルスオキシメーターで測ります。",
"片麻痺の人が服を着るときは？|患側から着る|健側から着る|両側同時に着る|順番は決めない|「脱健着患」と覚えます。",
"仰向けで褥瘡ができやすい代表的な部位は？|仙骨部|手のひら|腹部|前腕の内側|骨が出ている所に圧がかかります。",
"低血糖の症状として代表的なものは？|冷汗と手の震え|口の渇きと多尿|むくみ|黄疸|意識があれば糖分をとります。"],[
"JCSで「痛み刺激に全く反応しない」のは？|300|3|30|100|数字が大きいほど重い意識障害です。",
"GCSの満点は？|15点|10点|12点|20点|開眼4、言語5、運動6の合計です。",
"高カリウム血症で見られやすい心電図変化は？|テント状T波|U波の出現|デルタ波|QT延長のみ|U波は低カリウム血症で目立ちます。",
"介護保険の第2号被保険者の年齢は？|40〜64歳|20〜39歳|65〜74歳|75歳以上|65歳以上は第1号です。"]],
omu:[[
"プリウスを作っているメーカーは？|トヨタ|ホンダ|日産|スズキ|代表的なハイブリッド車です。",
"4つの輪のエンブレムは？|アウディ|BMW|ボルボ|プジョー|4社の合併が由来です。",
"ユニクロを展開する会社は？|ファーストリテイリング|しまむら|良品計画|ワールド|GUも同じグループです。",
"ワニのロゴで知られるブランドは？|ラコステ|プーマ|ナイキ|ラルフローレン|テニス選手の愛称が由来です。"],[
"跳ね馬のエンブレムで有名なのは？|フェラーリ|ランボルギーニ|マセラティ|ジャガー|ランボルギーニは闘牛です。",
"「ロードスター」を作るメーカーは？|マツダ|スバル|三菱|ダイハツ|人気の小型オープンカーです。",
"ルイ・ヴィトンが生まれた国は？|フランス|イタリア|イギリス|スペイン|旅行かばんから始まりました。",
"グッチが生まれた国は？|イタリア|フランス|アメリカ|スイス|フィレンツェで創業しました。"],[
"水平対向エンジンで知られる日本のメーカーは？|スバル|マツダ|ホンダ|日産|ボクサーエンジンとも呼びます。",
"ポルシェの本社がある都市は？|シュトゥットガルト|ミュンヘン|ベルリン|ハンブルク|メルセデス・ベンツの本拠地でもあります。",
"バーバリーのトレンチコートで有名な生地は？|ギャバジン|デニム|コーデュロイ|フランネル|創業者が開発した丈夫な綾織りです。",
"シャネルが広めた黒いドレスの通称は？|リトル・ブラック・ドレス|ニュールック|Aライン|サックドレス|「ニュールック」はディオールです。"]]};
const $=s=>document.querySelector(s),mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
let timers=[];
function view(h){timers.forEach(clearInterval);timers=[];$('#m').innerHTML=`<div class="pop">${h}</div>`;scrollTo(0,0)}
function btn(t,f){const b=document.createElement('button');b.textContent=t;b.onclick=f;return b}
function back(){$('#m').firstChild.append(document.createElement('br'),btn('ホームへ戻る',home))}
function home(){view(`<h1>サプライズ<br>乾杯パーティー🥤</h1><p>クリアするとプレゼントが届くよ</p><div class="two">${Object.keys(P).map(k=>`<button data-k="${k}"><img src="${P[k].img}" alt="">${P[k].name}</button>`).join('')}</div><div class="two"><button id="g1">🃏 神経衰弱</button><button id="g2">🍊 ジュースキャッチ</button></div>`);
document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>levels(b.dataset.k));$('#g1').onclick=memory;$('#g2').onclick=catcher}
function levels(k){view(`<img class="face" src="${P[k].img}" alt=""><h2>${P[k].name}</h2><div class="col" id="l"></div>`);['🌱 初級','🔥 中級','👑 上級'].forEach((t,i)=>$('#l').append(btn(t,()=>quiz(k,i))));back()}
function quiz(k,l){const list=mix(Q[k][l]);let n=0,s=0;
(function next(){if(n==list.length)return gift(k,`${s} / ${n}問 正解！`);
const [q,a,b,c,d,ex]=list[n].split('|');
view(`<img class="face" src="${P[k].img}" alt=""><div class="bar"><i style="width:${n/list.length*100}%"></i></div><h2>${q}</h2><div class="col" id="o"></div><p id="e" aria-live="polite"></p>`);
let done=false;mix([a,b,c,d]).forEach(t=>$('#o').append(btn(t,function(){if(done)return;done=true;const hit=t==a;if(hit){s++;burst(60)}this.className=hit?'ok':'ng';[...$('#o').children].find(x=>x.textContent==a).className='ok';$('#e').textContent=(hit?'⭕ 正解！ ':'❌ おしい！ ')+ex;n++;$('#e').after(btn('次へ',next))})));back()})()}
function gift(k,score){view(`<h2>${score}</h2><p>プレゼントが届いています。タップして開けてね</p><button class="gift" aria-label="プレゼントを開ける">🎁</button>`);$('.gift').onclick=()=>surprise(k);back()}
function surprise(k){const p=P[k];view(`<h2 style="font-size:44px">${p.ico}</h2><img class="face" style="width:210px;height:210px" src="${p.img}" alt=""><h1 id="t" style="min-height:4.5em"></h1>`);
let i=0;const ch=[...p.msg];timers.push(setInterval(()=>{if(i<ch.length)$('#t').textContent+=ch[i++]},110));
let r=0;timers.push(setInterval(()=>{if(r++<14)burst(90,Math.random()*innerWidth,Math.random()*innerHeight*.6)},450));back()}
function pick(score){view(`<h2>${score}</h2><p>どちらへのプレゼントを開ける？</p><div class="two">${Object.keys(P).map(k=>`<button data-k="${k}"><img src="${P[k].img}" alt="">🎁</button>`).join('')}</div>`);document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>surprise(b.dataset.k));back()}
function memory(){view(`<h2>神経衰弱</h2><p id="s">同じ絵を2枚そろえよう</p><div class="cards" id="g"></div>`);let open=[],got=0,turn=0;
mix([...'🩺💉🚗👗🦈🍊👜💕'].flatMap(x=>[x,x])).forEach(x=>{const b=btn('？',()=>{if(open.length>1||b.className)return;b.textContent=x;b.className='open';open.push(b);if(open.length<2)return;turn++;const [u,v]=open;
if(u.textContent==v.textContent){open=[];burst(30);if(++got==8)setTimeout(()=>{if(b.isConnected)pick(`${turn}手でクリア！`)},800)}else setTimeout(()=>{open.forEach(y=>{y.textContent='？';y.className=''});open=[]},800);$('#s').textContent=turn+'手目'});$('#g').append(b)});back()}
function catcher(){view(`<h2>ジュースキャッチ</h2><p id="s">20秒で🍊を10点集めよう。💣は−2点</p><div id="field"></div>`);let s=0,t=20;const f=$('#field');
timers.push(setInterval(()=>{const bad=Math.random()<.25,b=btn(bad?'💣':'🍊');b.onpointerdown=()=>{s+=bad?-2:1;if(!bad)burst(12);b.remove();$('#s').textContent=`${s}点　残り${t}秒`};b.style.left=Math.random()*80+'%';b.onanimationend=()=>b.remove();f.append(b)},550));
timers.push(setInterval(()=>{$('#s').textContent=`${s}点　残り${--t}秒`;if(t>0)return;if(s>=10)pick(`${s}点でクリア！`);else{view(`<h2>${s}点。あと${10-s}点！</h2>`);$('#m').firstChild.append(btn('もう一度遊ぶ',catcher));back()}},1000));back()}
const cv=$('#c'),x=cv.getContext('2d');let ps=[],run=false;
function burst(n,px=innerWidth/2,py=innerHeight/2){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;cv.width=innerWidth;cv.height=innerHeight;
for(let i=0;i<n;i++){const a=Math.random()*7,v=Math.random()*8+2;ps.push({x:px,y:py,u:Math.cos(a)*v,v:Math.sin(a)*v-3,l:80,c:`hsl(${Math.random()*360} 90% 62%)`})}if(!run){run=true;draw()}}
function draw(){x.clearRect(0,0,cv.width,cv.height);ps=ps.filter(p=>p.l-->0);for(const p of ps){p.x+=p.u;p.y+=p.v;p.v+=.2;p.u*=.98;x.fillStyle=p.c;x.fillRect(p.x,p.y,8,p.l%12)}if(ps.length)requestAnimationFrame(draw);else run=false}
home();
