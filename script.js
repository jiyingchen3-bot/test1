/* 客語詞彙查詢、歌曲靈感與剪貼簿互動。 */
(() => {
  "use strict";
  // 詞彙示例的拼音與近似音是創作參考；實際讀音請以腔調與在地說法為準。
  const words = [
    ["油桐花","iuˇ tungˊ faˊ","rhiu tungˋ faˋ","/iu˨˩ tʰuŋ˥ fa˥/","iu tung fa","yoo tong fah","ユートンファ","五月山城裡，像雪一樣飄落的花。","自然風景"],
    ["茶","caˇ","caˊ","/t͡sʰa˨˩/","tsa","cha","チャ","一盞茶裡的山林與款待。","文化意象"],
    ["月光","ngiedˋ gongˊ","ngied gongˋ","/ŋiet̚ koŋ˥/","nyet gong","nyet gong","ニェッゴン","夜裡照著庄頭的月亮。","自然風景"],
    ["山歌","sanˊ goˊ","sanˋ goˋ","/san˥ ko˥/","san go","sahn goh","サンゴー","在山谷間迴盪的生活歌聲。","文化意象"],
    ["𠊎（我）","ngaiˇ","ngaiˊ","/ŋai˨˩/","ngai","ngai","ンガイ","帶著自己身世與口音的第一人稱。","情感抒發"],
    ["屋下","vugˋ haˊ","vug haˋ","/vuk̚ ha˥/","vuk ha","vook hah","ヴックハー","屋簷下，是一家人聚在一起的地方。","文化意象"],
    ["日頭","ngidˋ teuˇ","ngid teuˊ","/ŋit̚ tʰeu˨˩/","nyit teu","nyit tay-oh","ニッテウ","從山背升起，也慢慢落下的太陽。","自然風景"],
    ["溪水","heˊ suiˋ","heˋ shuiˇ","/he˥ sui˥/","he sui","heh sway","ヘースイ","流過田邊和記憶的小溪。","自然風景"],
    ["老街","loˊ gieˊ","loˋ gaiˋ","/lo˥ kai˥/","lo gie","loh gyeh","ローカイ","石板路上，還留著老故事的街巷。","文化意象"],
    ["𠊎愛你","ngaiˇ oi ngiˇ","ngaiˊ oi ngiˊ","/ŋai˨˩ oi ŋi˨˩/","ngai oi ngi","ngai oy ngi","ンガイ・オイ・ンギ","把心意說出口：我愛你。","情感抒發"],
    ["細人仔","seˋ nginˇ eˋ","seˇ nginˊ eˇ","/se˥ ŋin˨˩ e˥/","se ngin e","seh ngin eh","セーニンエー","童年時光裡的孩子模樣。","文化意象"],
    ["天光","tienˊ gongˊ","tienˋ gongˋ","/tʰien˥ koŋ˥/","tien gong","tyen gong","ティエンゴン","夜盡天明，新一天就要開始。","自然風景"],
    ["𠊎轉來咧","ngaiˇ zonˋ loiˇ leˊ","ngaiˊ zhonˇ loiˊ leˋ","/ŋai˨˩ t͡son˥ loi˨˩ le˥/","ngai zon loi le","ngai dzon loy leh","ンガイ・ゾン・ロイ・レー","我回來了；說給等候的人聽。","日常問候"],
    ["食飽吂","siidˋ bauˋ mangˇ","shid bauˇ mangˊ","/ʃit̚ pau˥ maŋ˨˩/","shid bau mang","shid bow mang","シッバウマン","吃飽了嗎？用熟悉的話問候彼此。","日常問候"],
    ["你好","ngiˇ hoˋ","ngiˊ hoˇ","/ŋi˨˩ ho˥/","ngi ho","ngi haw","ンギーホー","日常相見時的一聲問好。","日常問候"],
    ["細雨","seˋ iˋ","seˇ rhiˇ","/se˥ i˥/","se i","seh ee","セーイー","山城午後，落在窗沿的輕雨。","自然風景"],
    ["菸樓","ienˊ leuˇ","rhenˋ leuˊ","/ien˥ leu˨˩/","ien leu","yen loo","イエンロー","紅磚菸樓，記著菸葉與農家的歲月。","文化意象"],
    ["𠊎心肚","ngaiˇ simˊ duˋ","ngaiˊ simˋ duˇ","/ŋai˨˩ sim˥ tu˥/","ngai sim du","ngai seem doo","ンガイシムドゥ","心裡那一處，藏著說不完的掛念。","情感抒發"],
    ["過年","goˋ ngienˇ","goˇ ngienˊ","/ko˥ ŋien˨˩/","go ngien","gaw nyen","ゴーニェン","新歲團圓，餐桌上都是熟悉的味道。","文化意象"],
    ["好食","hoˋ siidˋ","hoˇ shid","/ho˥ ʃit̚/","ho shid","haw shid","ホーシッ","好吃的，也是一句真心的稱讚。","日常問候"],
    ["風吹","fungˊ coiˊ","fungˋ coiˋ","/fuŋ˥ t͡sʰoi˥/","fung coi","foong tsway","フンツォイ","山風吹來，帶著季節更迭的消息。","自然風景"],
    ["故鄉","guˋ hiongˊ","guˇ hiongˋ","/ku˥ hioŋ˥/","gu hiong","goo hyong","グーヒョン","走多遠，都放在心上的家鄉。","情感抒發"],
    ["承蒙","siinˇ mungˇ","shinˊ mungˊ","/ʃin˨˩ muŋ˨˩/","siin mung","sheen moong","シンムン","多謝照顧與相伴，心裡記得這份情。","日常問候"],
    ["藍衫","lamˇ samˊ","lamˊ samˋ","/lam˨˩ sam˥/","lam sam","lahm sahm","ラムサム","靛藍染成的衫，映著勤儉與日常。","文化意象"],
    ["禾埕","voˇ changˇ","voˊ changˋ","/vo˨˩ t͡ʃʰaŋ˨˩/","vo chang","vaw chang","ヴォーチャン","屋前曬穀、乘涼與聊天的空地。","文化意象"]
  ].map(([han,sixian,hailu,ipa,zh,en,ja,meaning,category]) => ({han,sixian,hailu,ipa,zh,en,ja,meaning,category}));

  const themes = ["油桐花落","山城茶香","離鄉遊子","老街黃昏","藍染記憶","庄頭个月光"];
  const styles = ["客家新民謠 Indie Folk","Lo-fi Hip Hop","抒情流行 Ballad","輕搖滾 Pop Rock","電子氛圍 Chillwave"];
  const moods = ["溫暖懷舊 · 85 BPM","輕快治癒 · 110 BPM","深情思念 · 72 BPM","靜謐沉澱 · 78 BPM"];
  const ideas = {
    "油桐花落": ["五月雪，落在回家的路","把油桐花寫成寄回庄頭的信；花落時，想起屋下等門的人。","油桐花開滿山路","iuˇ tungˊ faˊ","Snow-white tung blossoms line the mountain road","風吹過，𠊎想起屋下","fungˊ coiˊ goˋ, ngaiˇ xiongˋ hiˋ vugˋ haˊ","The breeze brings home the thought of you","月光照著舊个窗門","ngiedˋ gongˊ zeuˋ zhogˋ geˋ congˊ munˇ","Moonlight rests against the old window","𠊎轉來咧，𠊎轉來咧","ngaiˇ zonˋ loiˇ leˊ","I am coming home, I am coming home","花落个時節，心還係故鄉","faˊ logˋ geˋ siiˇ jiedˋ, simˊ hanˇ heˋ guˋ hiongˊ","When blossoms fall, my heart is still at home"],
    "山城茶香": ["一盞茶个山城時間","讓茶香像午後的光，在老屋與朋友的談笑之間慢慢散開。","茶香浮在老窗邊","caˇ hiongˊ puˇ coiˊ loˊ congˊ bienˊ","Tea fragrance drifts beside the old window","山風吹來唱山歌","sanˊ fungˊ coiˊ loiˇ congˋ sanˊ goˊ","The mountain breeze hums an old song","一盞暖茶，講毋盡个話","rhidˋ zamˋ nonˋ caˇ, gongˋ mˇ qinˋ geˋ faˋ","One warm cup, and stories without end","茶香牽等𠊎个心","caˇ hiongˊ kianˊ denˋ ngaiˇ geˋ simˊ","Tea fragrance gently calls my heart","行過千里，還係這片山","hangˇ goˋ cienˊ liˋ, hanˇ heˋ liaˋ pienˋ sanˊ","Across a thousand miles, these hills remain"],
    "離鄉遊子": ["行過千里，心在故鄉","把離家的路程寫成慢慢前進的旋律，想念裡有勇氣，也有盼望。","車窗外个燈火遠去","caˊ congˊ ngoiˋ geˋ denˊ foˋ ienˋ hiˋ","The lights beyond the window fade away","𠊎心肚還有故鄉个聲","ngaiˇ simˊ duˋ hanˇ iuˇ guˋ hiongˊ geˋ sangˊ","My hometown's voice still lives inside","行過大海，行過長路","hangˇ goˋ taiˋ hoiˋ, hangˇ goˋ congˇ luˋ","Across the sea and every winding road","𠊎个心，跈等月光轉屋下","ngaiˇ geˋ simˊ, tenˋ denˋ ngiedˋ gongˊ zonˋ vugˋ haˊ","My heart follows moonlight home","故鄉个歌，喊𠊎莫愁","guˋ hiongˊ geˋ goˊ, hemˋ ngaiˇ mogˋ seuˇ","My hometown's song says, do not be afraid"],
    "老街黃昏": ["老街行到日頭落","描繪黃昏的石板路、老店門口的燈，和那些一再遇見的熟面孔。","老街个石板還有溫度","loˊ gieˊ geˋ shagˋ banˋ hanˇ iuˇ vunˊ duˋ","The old stone street still holds the day's warmth","阿婆門前講往事","aˊ poˇ munˇ cienˊ gongˋ vongˋ siiˋ","Grandma tells stories by the door","日頭落山，燈火就光","ngidˋ teuˇ logˋ sanˊ, denˊ foˋ ciuˋ gongˊ","Sunset comes, and the lamps glow","行過老街，行過舊年","hangˇ goˋ loˊ gieˊ, hangˇ goˋ kiuˋ ngienˇ","Through old streets, through years gone by","𠊎還聽得，故鄉个聲","ngaiˇ hanˇ tangˊ dedˋ, guˋ hiongˊ geˋ sangˊ","I can still hear my hometown's voice"],
    "藍染記憶": ["靛青色个日常","藍衫的顏色一層一層染進記憶，縫著長輩的手路與家的形狀。","染布浸入靛青色","ngiamˋ buˋ zimˋ ngibˋ tienˋ qiangˊ","Cloth sinks into the deep indigo","阿婆手路細又長","aˊ poˇ suˋ luˋ seˋ rhiuˋ congˇ","Grandma's hands remember every thread","一針一線縫舊衫","rhidˋ zhimˊ rhidˋ sienˋ fungˇ kiuˋ samˊ","Stitch by stitch, the old shirt comes to life","藍衫穿等，心肚就毋驚","lamˇ samˊ conˊ denˋ, simˊ duˋ ciuˋ mˇ giangˊ","In indigo, my heart finds its courage","染出故鄉，染出𠊎个名","ngiamˋ cudˋ guˋ hiongˊ, ngiamˋ cudˋ ngaiˇ geˋ miangˇ","Indigo paints my home and my name"],
    "庄頭个月光": ["月光落在庄頭个田","在安靜的夜色裡，讓月光照亮田埂，也照亮彼此心裡的牽掛。","月光照到禾埕肚","ngiedˋ gongˊ zeuˋ doˋ voˇ changˇ duˋ","Moonlight fills the courtyard","風吹禾浪慢慢搖","fungˊ coiˊ voˇ longˋ manˋ manˋ rhioˇ","Wind moves softly through waves of rice","遠遠傳來一聲歌","rhenˊ rhenˊ chonˇ loiˇ rhidˋ sangˊ goˊ","A song drifts in from far away","庄頭月光，照等𠊎个夢","zongˊ teuˇ ngiedˋ gongˊ, zeuˋ denˋ ngaiˇ geˋ mungˋ","Village moonlight watches over my dreams","有你个地方，就係屋下","rhiuˋ ngiˇ geˋ diˋ fongˊ, ciuˋ heˋ vugˋ haˊ","Where you are is where I belong"]
  };
  const $ = (s, root=document) => root?.querySelector?.(s) || null;
  const $$ = (s, root=document) => root?.querySelectorAll ? Array.from(root.querySelectorAll(s)) : [];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  let category="全部", dialect="sixian", toastTimer;
  const grid=$("#word-grid"), search=$("#search-input"), count=$("#word-count"), toast=$("#toast");

  function renderWords(){
    if(!grid) return;
    const q=(search?.value||"").trim().toLocaleLowerCase();
    const found=words.filter(w=>(category==="全部"||w.category===category)&&(!q||Object.values(w).join(" ").toLocaleLowerCase().includes(q)));
    if(count) count.textContent=String(found.length).padStart(2,"0");
    if(!found.length){grid.innerHTML='<div class="empty-state">找不到符合的詞彙，試試別的關鍵字吧。</div>';return;}
    grid.innerHTML=found.map(w=>{const p=dialect==="hailu"?w.hailu:w.sixian;const name=dialect==="hailu"?"海陸":"四縣";return `<article class="word-card"><div class="card-top"><div><div class="word-han">${esc(w.han)}</div><div class="pronunciation">${esc(p)}</div></div><span class="word-category">${esc(w.category)}</span></div><p class="word-meaning">${esc(w.meaning)}</p><div class="word-meta"><span>IPA　<b>${esc(w.ipa)}</b></span><span>華語　<b>${esc(w.zh)}</b></span><span>EN　<b>${esc(w.en)}</b></span><span>かな　<b>${esc(w.ja)}</b></span></div><button class="card-copy" type="button" data-copy="${esc(`${w.han}｜${name}腔：${p}`)}" aria-label="複製${esc(w.han)}拼音">複製拼音　↗</button></article>`}).join("");
  }
  function showToast(){if(!toast)return;toast.classList.add("is-visible");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("is-visible"),2300);}
  async function copyText(text){if(!text)return;try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(text);else{const area=document.createElement("textarea");area.value=text;area.setAttribute("readonly","");area.style.cssText="position:fixed;opacity:0";document.body.appendChild(area);area.select();const ok=document.execCommand("copy");area.remove();if(!ok)throw Error("copy unavailable");}showToast();}catch(_error){showToast();}}
  const line=(h,p,e)=>`<p class="lyric-line">${esc(h)}<small>${esc(p)}　/　${esc(e)}</small></p>`;
  function renderResult(){
    const panel=$("#result-panel"),theme=$("#theme-select"),style=$("#style-select"),mood=$("#mood-select");if(!panel||!theme||!style||!mood)return;
    const info=ideas[theme.value]||ideas[themes[0]],a=info.slice(2);const verse=[0,3,6].map(i=>line(a[i],a[i+1],a[i+2])).join("");const chorus=[9,12].map(i=>line(a[i],a[i+1],a[i+2])).join("");
    const lyrics=`[Verse 1]\n${[2,5,8].map(i=>`${a[i]}\n${a[i+1]} / ${a[i+2]}`).join("\n")}\n\n[Chorus]\n${[11,14].map(i=>`${a[i]}\n${a[i+1]} / ${a[i+2]}`).join("\n")}`;
    const dialectName=dialect==="hailu"?"Hailu":"Sixian", prompt=`${style.value}, Hakka folk influence, ${mood.value.replace(" · ",", ")}, warm acoustic guitar, bamboo flute, intimate vocal, Taiwan mountain village atmosphere, authentic storytelling, gentle dynamics`, lyricsPrompt=`Write a Hakka song titled "${info[0]}" inspired by ${theme.value}. Dialect: ${dialectName}.\n\n${lyrics}`;
    panel.innerHTML=`<div class="song-result"><h3 class="song-title">${esc(info[0])}</h3><p class="song-subtitle">${esc(info[1])}<br>✳ ${esc(theme.value)}　·　${esc(style.value)}　·　${esc(mood.value)}</p><div class="verse-block"><p class="verse-label">[ VERSE 1 ]</p>${verse}</div><div class="verse-block"><p class="verse-label">[ CHORUS ]</p>${chorus}</div><div class="prompt-box"><div class="prompt-head"><h4>AI 音樂 Style Prompt <span>/ ENGLISH TAGS</span></h4><button class="copy-prompt" type="button" data-copy="${esc(prompt)}">複製 Prompt ↗</button></div><p class="prompt-text">${esc(prompt)}</p></div><div class="prompt-box"><div class="prompt-head"><h4>AI 音樂 Lyrics Prompt <span>/ 含拼音歌詞</span></h4><button class="copy-prompt" type="button" data-copy="${esc(lyricsPrompt)}">複製歌詞 ↗</button></div><pre class="prompt-text">${esc(lyricsPrompt)}</pre></div></div>`;
  }
  $$(".filter-chip").forEach(btn=>btn.addEventListener("click",()=>{category=btn.dataset.category||"全部";$$('.filter-chip').forEach(b=>{const active=b===btn;b.classList.toggle("is-active",active);b.setAttribute("aria-pressed",String(active));});renderWords();}));
  search?.addEventListener("input",renderWords);
  $$(".dialect-btn").forEach(btn=>btn.addEventListener("click",()=>{dialect=btn.dataset.dialect==="hailu"?"hailu":"sixian";$$('.dialect-btn').forEach(b=>{const active=b===btn;b.classList.toggle("is-active",active);b.setAttribute("aria-pressed",String(active));});renderWords();}));
  $("#random-button")?.addEventListener("click",()=>{const pick=(id,list)=>{const el=$(id);if(el)el.value=list[Math.floor(Math.random()*list.length)];};pick("#theme-select",themes);pick("#style-select",styles);pick("#mood-select",moods);renderResult();});
  $("#generate-button")?.addEventListener("click",renderResult);
  document.addEventListener("click",event=>{const btn=event.target?.closest?.("[data-copy]");if(btn)copyText(btn.dataset.copy||"");});
  document.addEventListener("keydown",event=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"&&search){event.preventDefault();search.focus();}});
  renderWords();
})();
