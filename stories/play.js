/* Story progress stays separate from daily exam results. */
window.storyTheatre=function(host){
  const library=window.dojoEpisodes, storage='n2-theatre-v1';
  const state=lsGet(storage,{stories:{},active:''});
  let id=library[state.active]?state.active:'',player;
  const voices={84:'低沉温柔',21:'轻松明朗',12:'清亮少年感'};
  let ren=Number(lsGet('n2-ren-voice',84));
  if(!Object.hasOwn(voices,ren))ren=84;
  const names={desk:'前台 · 美咲',light:'灯光师 · 直人',stage:'演员 · 香织'};
  const records=[
    ['19:25　舞台录像','香织走上舞台。当天正式开演时间为 19:30。'],
    ['19:00 — 19:30　前台录像','美咲一直在柜台接待观众，录像连续无缺。'],
    ['19:18　走廊录像','直人推门进入音控室，右手拿着一瓶水。']
  ];
  function save(){state.active=id;lsSet(storage,state);}
  function data(){return state.stories[id]||={at:'start',log:[],ends:[],heard:[]};}
  function btn(label,click,cls='dr-btn'){return questButton(label,click,cls);}
  function art(key){return el('div',{class:'dr-pic dr-'+key,'aria-hidden':'true'});}
  function play(file,text,rate=1){
    stopAudio();if(tts.ok)speechSynthesis.cancel();
    const isRen=/^court-[a-z]+$/.test(file);
    const folder=isRen&&ren!==84?'voice/ren'+ren:'voice';
    const a=player=curAudio=new Audio('stories/'+(/^(word[0-9]+|bonus)$/.test(file)?'terms':folder)+'/'+file+'.mp3'+(isRen?'?v=2':''));
    a.playbackRate=rate;
    const reset=()=>{if(a===player)host.classList.remove('dr-playing');};
    const fallback=()=>{if(curAudio!==a)return;reset();curAudio=null;ttsSpeak(plain(text),{rate:rate*.9});};
    a.onended=reset;a.onerror=fallback;
    host.classList.add('dr-playing');a.play().catch(fallback);
  }
  function stage(s,d){
    const frame=el('div',{class:'dr-stage'}),screen=el('div',{class:'dr-screen'}),caption=el('div',{class:'dr-caption'},esc(s.intro));
    const meter=el('div',{class:'dr-meter','aria-hidden':'true'});
    for(let i=0;i<10;i++)meter.append(el('i',{style:'animation-delay:-'+(i*13%9)/10+'s'}));
    const fx=el('div',{class:'dr-fx','aria-hidden':'true'});
    for(let i=0;i<22;i++)fx.append(el('i',{style:'left:'+((37*i+4)%100)+'%;--n:'+i%5+';animation-delay:-'+(i*.83)+'s'}));
    frame.append(screen,caption);screen.append(fx,meter);
    if(id!=='court'){
      screen.classList.add('fx-'+id);screen.prepend(art(id));return frame;
    }
    const night=['follow','worry','honest','why','private','later'].includes(d.at);
    const coffee=['cafe','date'].includes(d.at)||d.at==='rematch'&&d.log.at(-1)?.[0]==='cafe';
    const opening=d.at==='start';
    const captions=[s.intro,'球场边，蓮把球拍搁在长椅上，脱下汗湿的球衣。','他拿毛巾擦了擦脖子，转过身，等你回答。','车站旁的咖啡馆。窗外的电车开过去，他忽然笑了。','夜里，蓮发来一条语音。'];
    const reaction={bold:5,group:6,rain:6,rematch:coffee?7:0,date:7,worry:8,later:8}[d.at];
    const shots=[0,1,2,...(coffee||d.chapter==='date'&&night&&!reaction?[3]:[]),...(night?[4]:[])];

    captions.push('蓮愣了一下，耳朵红了。','他低下头，揉了揉后颈。','他终于忍不住笑出了声。','电话那头，他的声音突然急了。');
    if(reaction)shots.push(reaction);
    const frames=shots.map(n=>{
      const pic=art(n?'frame'+n:'court');screen.prepend(pic);return pic;
    });
    const controls=el('div',{class:'dr-shots'}),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dots=shots.map((n,i)=>{
      const b=btn(String(i+1),()=>show(i),'dr-dot');
      b.setAttribute('aria-label','分镜 '+(i+1));controls.append(b);return b;
    });
    let timer,index;
    function show(i,run=false){
      clearTimeout(timer);index=i;
      frames.forEach((pic,j)=>{
        pic.classList.toggle('on',i===j);dots[j].setAttribute('aria-pressed',String(i===j));
      });
      screen.className='dr-screen fx-'+([4,8].includes(shots[i])?'night':[3,7].includes(shots[i])?'cafe':'court');
      caption.textContent=shots[i]===4?'约会当晚 · 23:17　'+(d.chapter==='movie'?'电影散场后':'从咖啡馆回来后')+'，蓮发来一条语音。':captions[shots[i]];
      if(run&&(i<2||i===2&&shots.length>3))timer=setTimeout(()=>{if(screen.isConnected)show(i===2?shots.length-1:i+1,true);},i===0?1400:2600);
    }
    const replay=btn('↻ 换衣分镜',()=>show(0,true),'dr-rewind');
    controls.append(replay);screen.append(controls);
    screen.addEventListener('click',e=>{if(!e.target.closest('button'))$('.ren-open',frame).click();});
    show(opening?0:shots.length-1);
    frame.insertBefore(btn('点蓮学身体词汇 · 听音找位置',()=>{
      clearTimeout(timer);stopAudio();if(tts.ok)speechSynthesis.cancel();host.classList.remove('dr-playing');
      window.playBody($('.dr-area',host),play,()=>draw());
    },'dr-btn ren-open'),caption);
    if(reaction){
      const image=new Image();image.onerror=()=>show(2);image.src='stories/faces.png';
    }
    const ready=new Image();ready.onload=()=>{if(opening&&!reduced&&index===0&&screen.isConnected)show(0,true);};
    ready.onerror=()=>{if(!reaction)show(0);};ready.src='stories/ren.png';
    return frame;
  }
  function draw(auto=false,scroll=true){
    stopAudio();if(tts.ok)speechSynthesis.cancel();
    host.replaceChildren();host.classList.remove('dr-playing');host.classList.add('dr');
    if(!id)menu();else{
      const s=library[id],d=data();
      const top=el('div',{class:'dr-top'});
      top.append(btn('‹ 剧目',()=>{id='';draw();}),el('strong',{},esc(s.title)),readingToggle());
      host.append(top);
      const area=el('div',{class:'dr-area'}),picture=stage(s,d),panel=el('div',{class:'dr-panel'});

      area.append(picture,panel);host.append(area);
      if(id==='booth')investigate(panel,s,d,auto);else chat(panel,s,d,auto);
    }
    host.append(el('div',{class:'dr-credit'},'日语合成配音 · VOICEVOX：剣崎雌雄、白上虎太郎、雀松朱司、九州そら、青山龍星、冥鳴ひまり、No.7<br>剧情和结局保存在本浏览器，独立于每日答题进度。'));
    save();if(scroll)host.scrollIntoView({block:'start'});
  }
  function menu(){
    const shelf=el('div',{class:'dr-shelf'});
    host.append(el('div',{class:'dr-top'},'<h2>日语剧场</h2><span>选一幕，听听接下来会发生什么</span>'),shelf);
    for(const [key,s] of Object.entries(library)){
      const d=state.stories[key],count=d?.ends.length||0;
      const tile=btn('',()=>{id=key;draw(true);},'dr-tile');
      tile.append(art(key),el('div',{class:'dr-copy'},'<small>'+s.tag+'</small><h3>'+s.title+'</h3><span>'+s.intro+'</span><b>'+(d?'继续':'进入')+' →　'+(count?'已收集 '+count+' 个结局':'')+'</b>'));
      shelf.append(tile);
    }
  }
  function speech(panel,key,line,label,auto,hidden=false){
    const [,ja,zh,note,choices]=line;
    const box=el('div',{class:'dr-speech'}),row=el('div',{class:'dr-row'});
    row.append(el('b',{},esc(label)),btn('▶ 听',()=>play(key,ja),'dr-btn dr-sound'),btn('慢速',()=>play(key,ja,.74)));
    if(id==='court'){
      const picker=el('select',{'aria-label':'蓮的声线',class:'dr-btn'});
      for(const v of [84,21,12])picker.append(new Option('声线 · '+voices[v],String(v)));
      picker.value=String(ren);
      picker.onchange=()=>{ren=Number(picker.value);lsSet('n2-ren-voice',ren);play(key,ja);};
      row.append(picker);
    }
    const sub=el('div',{class:'dr-ja',lang:'ja'},rb(ja));sub.hidden=hidden;
    if(hidden)row.append(btn('字幕',()=>{sub.hidden=!sub.hidden;}));
    const help=el('details',{class:'dr-help'},'<summary>中文与听辨提示</summary><p>'+esc(zh)+'</p>'+(choices||id==='booth'?'<p>'+gr(note)+'</p>':''));
    box.append(row,sub,help);panel.append(box);
    if(auto)play(key,ja);
  }
  function reset(){
    const d=data();d.at='start';d.log=[];d.answers={};d.heard=[];delete d.result;delete d.witness;delete d.accuse;delete d.proof;draw(true);
  }
  function readIntent(panel,d,options,row){
    const [question,answers,key,tip]=window.renChecks[d.at],answersSoFar=d.answers||={};
    const box=el('div',{class:'ren-test'}),label=el('b',{},question);
    box.append(el('small',{},'先听懂，再回复 · 本路线首次答对两句解锁花絮'));
    const help=$('.dr-speech .dr-help',panel);
    const mark=()=>{
      const i=answersSoFar[d.at],ok=i===key;
      box.replaceChildren(el('b',{},ok?'✓ 听懂了':'再听这个细节'),el('p',{},(ok?'':'答案 · '+answers[key]+'。')+gr(tip)));
      box.classList.toggle('miss',!ok);
      if(!ok)box.append(btn('▶ 重听这句',()=>play('court-'+d.at,library.court.nodes[d.at][1],.8)));
      row.hidden=options.hidden=help.hidden=false;
    };
    panel.insertBefore(box,row);
    if(Object.hasOwn(answersSoFar,d.at)){mark();return;}
    row.hidden=options.hidden=help.hidden=true;box.append(label);
    for(const i of seededShuffle([0,1,2],String(Math.random()))){
      box.append(btn(answers[i],()=>{answersSoFar[d.at]=i;save();mark();}));
    }
  }
  function report(panel,d){
    const seen=[...new Set(d.log.map(entry=>entry[0]))].filter(k=>Object.hasOwn(d.answers||{},k));
    if(!seen.length)return;
    const missed=seen.filter(k=>d.answers[k]!==window.renChecks[k][2]),n=seen.length-missed.length;
    const box=el('div',{class:'ren-test'},'<b>这条路线 · 首次听懂 '+n+' / '+seen.length+'</b>');
    for(const k of missed){
      const node=library.court.nodes[k];
      const summary=el('details',{class:'dr-help'},'<summary>'+esc(window.renChecks[k][0])+'</summary><div>'+rb(node[1])+'</div><p>'+gr(window.renChecks[k][3])+'</p>');
      summary.append(btn('▶ 重听',()=>play('court-'+k,node[1])));box.append(summary);
    }
    if(n>=2){
      box.append(btn('▶ 解锁花絮 · 蓮没发出的语音',()=>play('bonus','実はさ、君を誘う前に、鏡の前で三回も練習したんだ。')),el('details',{class:'dr-help'},'<summary>花絮字幕</summary>'+rb('{実|じつ}はさ、{君|きみ}を{誘|さそ}う{前|まえ}に、{鏡|かがみ}の{前|まえ}で{三回|さんかい}も{練習|れんしゅう}したんだ。')+'<p>其实，约你之前我对着镜子练了足足三遍。</p>'));
    }else box.append(el('small',{},'一条路线首次听懂两句，就能解锁未发送的语音。'));
    panel.append(box);
  }
  function chat(panel,s,d,auto){
    const line=s.nodes[d.at],choices=line[4],last=d.log.at(-1);
    const sequel=id==='court'&&['follow','worry','honest','why','private','later'].includes(d.at);
    if(last&&d.at!=='follow'){
      const reply=s.nodes[last[0]][4][last[1]];
      const mine=el('div',{class:'dr-mine'},'<small>你</small><div lang="ja">'+rb(reply[0])+'</div>');
      mine.append(btn('▶ 跟读',()=>play(id+'-'+last.join('-'),reply[0])));
      panel.append(mine);
    }
    speech(panel,id+'-'+d.at,line,s.speaker,auto,id==='train'&&!!choices);
    if(choices){
      const row=el('div',{class:'dr-row'},'<b>'+(id==='train'?'你准备怎么走？':id==='court'?'自由回复 · 不计分':'你怎么回复？')+'</b>');
      const hints=el('div',{class:'dr-options'});
      row.append(btn('查看中文',()=>hints.classList.toggle('show')));
      panel.append(row,hints);
      choices.forEach(([ja,zh,next],j)=>{
        const item=el('div',{class:'dr-choice'}),b=btn('',()=>{if(hints.hidden)return;d.log.push([d.at,j]);d.at=next;draw(true);},'dr-send');
        b.innerHTML='<span lang="ja">'+rb(ja)+'</span><small>'+esc(zh)+'</small>';
        const listen=btn('▶',()=>play(id+'-'+d.at+'-'+j,ja),'dr-listen');
        listen.setAttribute('aria-label','试听选项 '+(j+1));item.append(b,listen);hints.append(item);
      });
      if(id==='court')readIntent(panel,d,hints,row);
    }else{
      if(!d.ends.includes(d.at))d.ends.push(d.at);
      const pool=Object.keys(s.nodes).filter(k=>!s.nodes[k][4]&&s.nodes[k][3].startsWith(sequel?'后日谈':'结局'));
      panel.append(el('div',{class:'dr-final',role:'status'},'<b>'+esc(line[3])+'</b><br>已解锁 '+pool.filter(k=>d.ends.includes(k)).length+' / '+pool.length+' 个'+(sequel?'番外结局':'结局')));
      if(id==='court'&&['date','movie'].includes(d.at))panel.append(btn('▶ 继续 · 约会当晚的语音',()=>{d.chapter=d.at;d.at='follow';draw(true);},'dr-btn dr-submit'));
    }
    if(!choices&&id==='court')report(panel,d);
    if(last){
      const recap=el('details',{class:'dr-help'},'<summary>聊天回放 · 看看你的选择改变了什么</summary>');
      if(!choices)recap.open=true;
      for(const [at,j] of d.log){
        const n=s.nodes[at],r=n[4][j];
        const pair=el('div',{class:'dr-pair'},'<div lang="ja">'+rb(n[1])+'</div><small>'+esc(n[2])+'</small><div lang="ja">→ '+rb(r[0])+'</div><small>'+esc(r[1])+'</small><p>'+gr(r[3])+'</p>');
        pair.append(btn('▶ 原句',()=>play(id+'-'+at,n[1])),btn('▶ 回答',()=>play(id+'-'+at+'-'+j,r[0])));
        recap.append(pair);
      }
      panel.append(recap,btn(d.at==='follow'?'回到上集':'换个回答',()=>{d.at=d.at==='follow'?d.chapter:d.log.pop()[0];draw();}));
      if(!choices)panel.append(btn('从头开始',reset));
    }
  }
  function investigate(panel,s,d,auto){
    if(d.result){
      const [who,proof]=d.result,ok=who==='light'&&proof===2;
      const ending=ok?'真相大白':who==='light'?'证据不足':'误判';
      if(!d.ends.includes(ending))d.ends.push(ending);
      panel.append(el('div',{class:'dr-final',role:'status'},'<b>'+ending+'</b><p>你的指认 · '+names[who]+' / '+records[proof][0]+'</p>'));
      if(ok){
        panel.append(el('p',{},'直人说 19:10 离开后一次也没回来。19:18 的录像推翻了「一度も戻っていません」。录像只能证明他说了谎，信封的去向还得听他自己说。'));
        speech(panel,'booth-reveal',s.nodes.reveal,'直人 · 补充证词',auto);
      }else{
        panel.append(el('p',{},who==='stage'?'19:30 开演，提前五分钟到场是 19:25。录像支持香织的说法。':who==='desk'?'前台录像覆盖了美咲说的整个时间段。再找找谁说的话经不起一次反例。':'这条记录没拍到直人。要推翻“一次也没回去”，你需要哪一段录像？'));
        panel.append(btn('带着线索重新调查',()=>{delete d.result;delete d.accuse;delete d.proof;draw();}));
      }
      panel.append(btn('重新开案',reset));return;
    }
    panel.append(el('div',{class:'dr-row'},'<b>证词　'+d.heard.length+' / 3</b><small>点人名听证词，可重复播放</small>'));
    const tabs=el('div',{class:'dr-row'});panel.append(tabs);
    for(const [key,label] of Object.entries(names)){
      const b=btn((d.heard.includes(key)?'✓ ':'')+label,()=>{d.witness=key;draw(true,false);});
      b.setAttribute('aria-pressed',String(d.witness===key));tabs.append(b);
    }
    if(d.witness){
      const key=d.witness;
      speech(panel,'booth-'+key,s.nodes[key],names[key],auto,true);
      if(!d.heard.includes(key))panel.append(btn('记入笔记',()=>{d.heard.push(key);draw(false,false);}));
    }
    if(d.heard.length){
      const book=el('details',{class:'dr-help'},'<summary>我的笔记 · 对照已收录的证词</summary>');
      for(const key of d.heard)book.append(el('p',{},'<b>'+names[key]+'</b><br>'+rb(s.nodes[key][1])));
      panel.append(book);
    }
    panel.append(el('b',{class:'dr-label'},'调阅记录 · 证据室'));
    records.forEach(([name,txt])=>panel.append(el('details',{class:'dr-help'},'<summary>'+name+'</summary><p>'+txt+'</p>')));
    if(d.heard.length<3){panel.append(el('small',{},'把三份证词记入笔记后，再提交推理。'));return;}
    function pick(label,entries,field){
      const box=el('div',{class:'dr-row'});
      panel.append(el('b',{class:'dr-label'},label),box);
      entries.forEach(([val,text])=>{
        const b=btn(text,()=>{d[field]=val;save();[...box.children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)));sync();});
        b.setAttribute('aria-pressed',String(d[field]===val));box.append(b);
      });
    }
    const submit=btn('提交推理 →',()=>{d.result=[d.accuse,d.proof];draw(true);},'dr-btn dr-submit');
    function sync(){submit.disabled=!d.accuse||d.proof==null;}
    pick('谁在说谎？',Object.entries(names),'accuse');
    pick('哪段记录能推翻证词？',records.map(([label],i)=>[i,label]),'proof');
    sync();panel.append(submit);
  }
  draw(false,false);
};
