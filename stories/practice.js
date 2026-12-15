// Coordinates are percentages of the original 2:3 portrait. Paired joints accept both sides.
window.renWords=[
 ['頭','あたま','头','頭を下げる · 低头',50,5],
 ['顔','かお','脸','顔を洗う · 洗脸',50,10],
 ['首','くび','脖子','首を回す · 转动脖子',50,15],
 ['肩','かた','肩膀','肩がこる · 肩膀酸紧',35,20,65],
 ['胸','むね','胸部','胸を張る · 挺胸',50,23],
 ['腕','うで','手臂','腕を伸ばす · 伸展手臂',34,27,66],
 ['肘','ひじ','手肘','肘を曲げる · 弯曲手肘',31,32,69],
 ['前腕','ぜんわん','前臂','前腕の筋肉 · 前臂肌肉',28,38,72],
 ['お腹','おなか','腹部','お腹がすいた · 肚子饿了',50,31],
 ['おへそ','おへそ','肚脐','おへその上 · 肚脐上方',51.5,36.6],
 ['腰','こし','腰','腰に手を当てる · 叉腰',41,38,59],
 ['手首','てくび','手腕','手首を回す · 转动手腕',24,43,75],
 ['手のひら','てのひら','手掌','手のひらを上に向ける · 掌心朝上',21.5,46.5,77],
 ['指','ゆび','手指','指をさす · 用手指指',19,51,80],
 ['太もも','ふともも','大腿','太ももの前側 · 大腿前侧',42,61,58],
 ['膝','ひざ','膝盖','膝を曲げる · 屈膝',41,67,61],
 ['すね','すね','小腿前侧','すねをぶつける · 磕到小腿前侧',38,75,62],
 ['足首','あしくび','脚踝','足首を回す · 转动脚踝',38,87,63],
 ['足','あし','脚','足に合う靴 · 合脚的鞋',63,90.8,39],
 ['髪','かみ','头发','髪を切る · 剪头发',46,4],
 ['額','ひたい','额头','額の汗 · 额头上的汗',50,6.2],
 ['眉毛','まゆげ','眉毛','眉毛を整える · 修眉',47.5,7.7,53],
 ['目','め','眼睛','目を閉じる · 闭上眼睛',47.6,9,53.2],
 ['耳','みみ','耳朵','耳を傾ける · 侧耳倾听',44.2,10.1,55.4],
 ['鼻','はな','鼻子','鼻をかむ · 擤鼻涕',50.5,10.9],
 ['頬','ほお','脸颊','頬が赤くなる · 脸颊泛红',47.4,11,53.2],
 ['口','くち','嘴巴','口を開ける · 张嘴',50.7,12.3],
 ['顎','あご','下巴','顎を引く · 收下巴',50.5,14.1],
 ['鼠径部','そけいぶ','腹股沟','脚の付け根 · 大腿根与下腹交界处',42,46,60],
 ['足の指','あしのゆび','脚趾','足の指を動かす · 动动脚趾',67,95.5,34],
 ['足の甲','あしのこう','脚背','足の甲に当たる · 碰到脚背',36.6,92.5,65],
 ['後頭部','こうとうぶ','后脑','後頭部を守る · 保护后脑',51,8],
 ['うなじ','うなじ','后颈','うなじの汗 · 后颈的汗',51,15],
 ['肩甲骨','けんこうこつ','肩胛骨','肩甲骨を寄せる · 肩胛骨向中间收',43,24,59],
 ['背中','せなか','背部','背中を丸める · 弓背',45,31],
 ['背骨','せぼね','脊柱','背骨を伸ばす · 挺直脊背',51,34],
 ['手の甲','てのこう','手背','手の甲を洗う · 洗手背',22,47,80],
 ['お尻','おしり','臀部','お尻の筋肉 · 臀肌',45,49,57],
 ['膝の裏','ひざのうら','膝窝','膝の裏を伸ばす · 伸展膝后侧',41,68,61],
 ['ふくらはぎ','ふくらはぎ','小腿肚','ふくらはぎがつる · 小腿抽筋',40,76,63],
 ['かかと','かかと','脚跟','かかとを上げる · 抬起脚跟',39,94,64],
 ['陰茎','いんけい','阴茎','男性外生殖器的一部分。'],
 ['陰嚢','いんのう','阴囊','容纳睾丸的皮囊。'],
 ['精巣','せいそう','睾丸','位于阴囊内，也叫睾丸（こうがん）。'],
 ['会陰','えいん','会阴','男性阴囊与肛门之间的区域。'],
 ['肛門','こうもん','肛门','消化道末端的开口。']
];
window.renChecks={
 start:['他现在想确认什么？',['你待会儿有没有安排','下次球赛安排在哪天','你今天几点到的'],0,'このあと 指今天接下来的时间。予定が入ってる 是已经有安排。'],
 invite:['他最希望谁一起去？',['其他球友也来','就你们两个人','他自己先去'],1,'できれば 表示希望。二人で 才是他悄悄补上的条件。'],
 bold:['他为什么紧张？',['怕打球输给你','他不想打球','他想跟你约会'],2,'バレた 是被看穿了。だけなら 表示如果仅仅为了打球，他就不会紧张。'],
 rain:['他说「そのまま」是在担心什么？',['今天赶不上车','说了改天却再没下文','你不肯回家'],1,'今度また 是模糊的下次。下一句暗示他想定个时间。'],
 group:['他已经说清楚的是哪一点？',['他讨厌所有球友','他已经叫了大家','他并不讨厌集体活动'],2,'嫌なわけじゃない 否定的是讨厌。けど 后的愿望还没明说。'],
 cafe:['为什么输了反而高兴？',['有了再见你的借口','不用付咖啡钱','他想结束练球'],0,'口実 是借口。負けてよかった 是对已经输球这件事感到庆幸。'],
 plan:['他希望什么时候见面？',['周六下午','周日上午','周日下午'],2,'日曜なら午後がいい 把日期和偏好的时段都说出来了。'],
 follow:['这句话能确定什么？',['他今天玩得很不开心','他否认不开心，但有顾虑','他完全没有顾虑'],1,'楽しくなかった是“不开心”。わけじゃない 又否定了这层意思。'],
 worry:['他在纠正哪个误解？',['他从没说不想再见','他刚才拒绝了你','他要求明天见面'],0,'一言も言ってない 是一个字都没说。注意它否定的是前面整段引语。'],
 honest:['他想暂时怎么做？',['以后都不再见','当着大家先说是朋友','马上告诉所有人'],1,'みんなの前では 限制了场合，まだ 暗示暂时。'],
 why:['他最顾虑什么？',['输掉比赛','你会嘲笑他','队友知道后会起哄'],2,'からかわれる 是被人打趣。隠したいわけじゃない 是在否认想隐瞒你。']
};
window.playBody=function(mount,play,close,costume){
  let rear=false;
  const words=window.renWords;
  let face=false,queue=[],step=0,miss=false,points=0,mode=false;
  let briefs=(costume||lsGet('ren-costume','briefs'))==='briefs';
  if(costume)lsSet('ren-costume',costume);
  const learned=new Set(lsGet('ren-discovery',[]));
  const button=(t,f)=>questButton(t,f,'dr-btn');
  const panel=el('section',{class:'ren-body'}),bar=el('div',{class:'dr-row'}),board=el('div',{class:'ren-board'}),info=el('div',{class:'ren-word',role:'status'}),tools=el('div',{class:'dr-row'});
  const top=el('div',{class:'dr-top'},'<strong>身体词汇 · 蓮</strong>');
  top.append(button('‹ 返回剧情',close));panel.append(top,bar,board,info,tools);mount.replaceChildren(panel);
  const glossary=el('details',{},'<summary>医学词汇 · 衣物遮挡处</summary>');
  for(let i=41;i<words.length;i++){
    const [w,k,z,ex]=words[i];
    const b=button('▶ '+w+'（'+k+'） · '+z,()=>{say(i);learned.add(i);lsSet('ren-discovery',[...learned]);header();});
    b.append(el('div',{},esc(ex)));glossary.append(b);
  }
  panel.append(glossary);
  const visible=i=>face?i>=19&&i<28:rear?i>=31&&i<41:i<19||i>=28&&i<=30;
  const target=()=>queue[step];
  const say=i=>play('word'+i,words[i][1]);
  function reveal(i){
    const [w,k,zh,ex]=words[i];
    return '<strong lang="ja">'+esc(w)+'</strong>　'+esc(k)+' · '+esc(zh)+'<br><small>'+esc(ex)+'</small>';
  }
  function hit(i,b){
    board.querySelectorAll('.picked').forEach(p=>p.classList.remove('picked'));b.classList.add('picked');
    say(i);learned.add(i);lsSet('ren-discovery',[...learned]);header();
    info.innerHTML=reveal(i);
    if(!mode){if(i===28)glossary.open=true;return;}
    if(i!==target()){
      miss=true;info.insertAdjacentHTML('beforeend','<br>刚才点到这里。点「重听」再找找。');
      return;
    }
    if(!miss)points++;
    info.insertAdjacentHTML('afterbegin','✓ 找到了　');
    for(const p of board.children)p.disabled=true;
    tools.replaceChildren(button('再听一遍',()=>say(i)),button(step===4?'看成绩':'下一处 →',()=>{
      if(++step===5){
        mode=false;header();map();
        info.innerHTML='<b>首选命中 '+points+' / 5</b><br>点下方单词重听。';
        tools.replaceChildren(...queue.map(n=>button(words[n][0],()=>{say(n);info.innerHTML=reveal(n);})),button('再来一局',start));
      }else ask();
    }));
  }
  function outfit(){
    board.classList.toggle('briefs',briefs);
    for(const b of board.querySelectorAll('.thigh'))b.style.top=briefs?'54%':'59%';
  }
  function header(){
    bar.replaceChildren();
    glossary.hidden=mode;
    if(mode)bar.append(el('b',{},'听音找位置 · '+(step+1)+' / 5'),button('自由探索',()=>explore(face)));
    else bar.append(button(rear?'看正面':'看背面',()=>{rear=!rear;explore(false);}),button(briefs?'换运动短裤':'换三角内裤',()=>{
      briefs=!briefs;lsSet('ren-costume',briefs?'briefs':'shorts');outfit();header();
      info.textContent=briefs?'ブリーフ · 三角内裤':'ハーフパンツ · 运动短裤';
    }),button(face?'看全身':'放大五官',()=>{rear=false;explore(!face);}),button('听音挑战',start),el('small',{},'已发现 '+learned.size+' / '+words.length));
  }
  board.onclick=e=>{
    if(e.target!==board)return;
    const rect=board.getBoundingClientRect();
    let nearest,dist=26;
    for(const b of board.children){
      const r=b.getBoundingClientRect();
      const dy=e.clientY-r.top-r.height/2;
      const d=Math.min(Math.hypot(e.clientX-r.left-r.width/2,dy),b.dataset.mirror?Math.hypot(e.clientX-rect.left-rect.width*Number(b.dataset.mirror)/100,dy):Infinity);
      if(d<dist){nearest=b;dist=d;}
    }
    nearest?.click();
  };
  function map(){
    board.replaceChildren();board.classList.toggle('rear',rear);board.classList.toggle('face',face);
    words.forEach(([w,k,zh,ex,x,y,x2],i)=>{
      if(!visible(i))return;
      const b=button('',()=>hit(i,b));
      if(x2)b.dataset.mirror=face?50+(x2-51.4)*4.8:x2;
      b.className='ren-marker'+(i===14?' thigh':'');b.style.left=(face?50+(x-51.4)*4.8:x)+'%';b.style.top=(face?(y-1.74)*7.2:y)+'%';
      if([17,18,29,30].includes(i))b.classList.add('foot-point');
      b.setAttribute('aria-label',mode?'位置 '+(i+1):zh);
      board.append(b);
    });
    outfit();
  }
  function explore(zoom){
    face=zoom;mode=false;header();map();tools.replaceChildren();info.textContent='左右都能点，同一个词只标一边。';
  }
  function ask(){
    miss=false;header();map();say(target());info.textContent='听到哪个词？在图上点出它。';
    tools.replaceChildren(button('重听',()=>say(target())),button('看假名',()=>{miss=true;info.textContent=words[target()][1];}),
      button('给个提示',()=>{miss=true;const t=target();board.querySelectorAll('button').forEach(b=>{if(b.getAttribute('aria-label')==='位置 '+(t+1))b.classList.add('picked');});info.innerHTML=reveal(t);}));
  }
  function start(){
    queue=seededShuffle(words.map((_,i)=>i).filter(visible),String(Math.random())).slice(0,5);
    step=points=0;mode=true;ask();
  }
  explore(false);panel.scrollIntoView({block:'start'});
};
