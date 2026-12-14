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
 ['おへそ','おへそ','肚脐','おへその上 · 肚脐上方',50,35.2],
 ['腰','こし','腰','腰に手を当てる · 叉腰',41,38,59],
 ['手首','てくび','手腕','手首を回す · 转动手腕',24,43,75],
 ['手のひら','てのひら','手掌','手のひらを上に向ける · 掌心朝上',21.5,46.5,77],
 ['指','ゆび','手指','指をさす · 用手指指',19,51,80],
 ['太もも','ふともも','大腿','太ももの前側 · 大腿前侧',42,61,58],
 ['膝','ひざ','膝盖','膝を曲げる · 屈膝',40,65.5,60],
 ['すね','すね','小腿前侧','すねをぶつける · 磕到小腿前侧',38,75,62],
 ['足首','あしくび','脚踝','足首を回す · 转动脚踝',37,84,62],
 ['足','あし','脚','足に合う靴 · 合脚的鞋',34,92,65],
 ['髪','かみ','头发','髪を切る · 剪头发',46,4],
 ['額','ひたい','额头','額の汗 · 额头上的汗',50,6.2],
 ['眉毛','まゆげ','眉毛','眉毛を整える · 修眉',46.3,7.55,51.6],
 ['目','め','眼睛','目を閉じる · 闭上眼睛',46.7,8.3,51.8],
 ['耳','みみ','耳朵','耳を傾ける · 侧耳倾听',44.2,10.1,55.4],
 ['鼻','はな','鼻子','鼻をかむ · 擤鼻涕',49.1,10.1],
 ['頬','ほお','脸颊','頬が赤くなる · 脸颊泛红',46.8,10.3,52.6],
 ['口','くち','嘴巴','口を開ける · 张嘴',49.5,11.4],
 ['顎','あご','下巴','顎を引く · 收下巴',49.7,13.1]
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
window.playBody=function(mount,play,close){
  const words=window.renWords;
  let face=false,queue=[],step=0,miss=false,points=0,mode=false;
  let briefs=lsGet('ren-costume','briefs')==='briefs';
  const learned=new Set(lsGet('ren-discovery',[]));
  const button=(t,f)=>questButton(t,f,'dr-btn');
  const panel=el('section',{class:'ren-body'}),bar=el('div',{class:'dr-row'}),board=el('div',{class:'ren-board'}),info=el('div',{class:'ren-word',role:'status'}),tools=el('div',{class:'dr-row'});
  const top=el('div',{class:'dr-top'},'<strong>身体词汇 · 蓮</strong>');
  top.append(button('‹ 返回剧情',close));panel.append(top,bar,board,info,tools);mount.replaceChildren(panel);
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
    if(!mode)return;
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
    for(const b of board.querySelectorAll('.thigh'))b.style.top=briefs?'54%':'56%';
  }
  function header(){
    bar.replaceChildren();
    if(mode)bar.append(el('b',{},'听音找位置 · '+(step+1)+' / 5'),button('自由探索',()=>explore(face)));
    else bar.append(button(briefs?'换运动短裤':'换三角内裤',()=>{
      briefs=!briefs;lsSet('ren-costume',briefs?'briefs':'shorts');outfit();header();
      info.textContent=briefs?'ブリーフ · 三角内裤':'ハーフパンツ · 运动短裤';
    }),button(face?'看全身':'放大五官',()=>explore(!face)),button('听音挑战',start),el('small',{},'已发现 '+learned.size+' / '+words.length));
  }
  board.onclick=e=>{
    if(e.target!==board)return;
    let nearest,dist=26;
    for(const b of board.children){
      const r=b.getBoundingClientRect();
      const d=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);
      if(d<dist){nearest=b;dist=d;}
    }
    nearest?.click();
  };
  function map(){
    board.replaceChildren();board.classList.toggle('face',face);
    words.forEach(([w,k,zh,ex,x,y,x2],i)=>{
      if((i>=19)!==face)return;
      for(const a of x2?[x,x2]:[x]){
        const b=button('',()=>hit(i,b));
        b.className='ren-marker'+(i===14?' thigh':'');b.style.left=(face?50+(a-50)*4.8:a)+'%';b.style.top=(face?(y-1.5)*7.2:y)+'%';
        b.setAttribute('aria-label',mode?'位置 '+(i+1):zh);
        board.append(b);
      }
    });
    outfit();
  }
  function explore(zoom){
    face=zoom;mode=false;header();map();tools.replaceChildren();info.textContent='点图上的光点，听读音、看意思和常用搭配。';
  }
  function ask(){
    miss=false;header();map();say(target());info.textContent='听到哪个词？在图上点出它。';
    tools.replaceChildren(button('重听',()=>say(target())),button('看假名',()=>{miss=true;info.textContent=words[target()][1];}),
      button('给个提示',()=>{miss=true;const t=target();board.querySelectorAll('button').forEach(b=>{if(b.getAttribute('aria-label')==='位置 '+(t+1))b.classList.add('picked');});info.innerHTML=reveal(t);}));
  }
  function start(){
    queue=seededShuffle(words.map((_,i)=>i).filter(i=>(i>=19)===face),String(Math.random())).slice(0,5);
    step=points=0;mode=true;ask();
  }
  explore(false);panel.scrollIntoView({block:'start'});
};
