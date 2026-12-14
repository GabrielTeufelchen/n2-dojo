// Run with node tools/story-check.js from any directory.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const dir=path.join(__dirname,'../stories');
const scope={window:{}};
require('node:vm').runInNewContext(fs.readFileSync(path.join(dir,'episodes.js'),'utf8'),scope);
const clips=new Set();
function verify(name,line){
  assert.ok(line&&!/[一-龯々]/.test(line.replace(/\{[^{}|]+\|[ぁ-んー]+\}/g,'')),name+' needs a reading');
  const file=name+'.mp3';
  assert.ok(fs.statSync(path.join(dir,'voice',file)).size>1000,file);
  if(/^court-[a-z]+$/.test(name))for(const variant of ['ren21','ren12']){
    assert.ok(fs.statSync(path.join(dir,'voice',variant,file)).size>1000,variant+'/'+file);
  }
  clips.add(file);
}
for(const [id,{nodes}] of Object.entries(scope.window.dojoEpisodes)){
  const seen=new Set();
  function walk(at,ancestors=[]){
    assert.ok(nodes[at]&&!ancestors.includes(at),id+' '+at);
    if(seen.has(at))return;
    seen.add(at);
    const [speaker,line,zh,note,choices]=nodes[at];
    assert.ok(speaker&&zh&&note);
    verify(id+'-'+at,line);
    if(choices)choices.forEach(([ja,translation,to,why],j)=>{
      assert.ok(translation&&why);
      verify(id+'-'+at+'-'+j,ja);
      walk(to,ancestors.concat(at));
    });
  }
  if(id==='booth') ['desk','light','stage','reveal'].forEach(k=>walk(k));
  else walk('start');
  if(id==='court')walk('follow');
  assert.equal(seen.size,Object.keys(nodes).length,id+' has unreachable scenes');
}
assert.equal(clips.size,fs.readdirSync(path.join(dir,'voice')).filter(x=>x.endsWith('.mp3')).length);
console.log('Verified story branches, reading markup and '+clips.size+' voice clips.');
