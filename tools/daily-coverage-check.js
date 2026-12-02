// From the Codex handover onwards every Shanghai calendar date needs a pack, audio and a song.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..');
const read = name => JSON.parse(fs.readFileSync(path.join(root, name), 'utf8'));
const first = '2026-11-26';
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai',
  year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const through = process.argv[2] || today;
assert.match(through, /^\d{4}-\d{2}-\d{2}$/);
assert.equal(new Date(through).toISOString().slice(0, 10), through);
assert.ok(through >= first, 'Check through the handover date or later');
const dates = read('packs/index.json');
const songs = read('songs/index.json').filter(s => !s.supplemental);
const errors = [];
for (let day = new Date(first); day <= new Date(through); day.setUTCDate(day.getUTCDate() + 1)) {
  const date = day.toISOString().slice(0, 10);
  try {
    assert.equal(dates.filter(x => x === date).length, 1, '教材日期缺失或重复');
    const pack = read('packs/' + date + '.json');
    assert.equal(pack.id, date, '教材日期不符');
    assert.equal(songs.filter(s => s.date === date).length, 1, '缺少唯一的配套歌曲');
    const dir = 'audio/' + date + '/';
    const audio = read(dir + 'index.json');
    assert.match(audio.file, /^day-[\da-f]+\.mp4$/);
    assert.ok(fs.statSync(path.join(root, dir, audio.file)).size > 0, '缺少配音');
    const keys = [];
    pack.listening.forEach((s,i) => s.lines.forEach((_,j) => keys.push('L'+i+'-'+j)));
    pack.vocab.forEach((_,i) => keys.push('V'+i+'w', 'V'+i+'e'));
    pack.grammar.forEach((g,i) => g.examples.forEach((_,j) => keys.push('G'+i+'-E'+j)));
    pack.shadow.forEach((_,i) => keys.push('S'+i));
    pack.adult.lines.forEach((_,i) => keys.push('X'+i));
    pack.arena.forEach((a,i) => { if (a.reply) a.items.forEach((_,j) => keys.push('A'+i+'-'+j)); });
    for (const key of [...keys, 'R-p', 'R-m']) {
      const bounds = audio.clips[key];
      assert.ok(bounds?.length === 2 && bounds.every(Number.isFinite) &&
        bounds[0] >= 0 && bounds[1] > bounds[0], '缺少有效音频区间 '+key);
    }
  } catch (e) { errors.push(date+' '+e.message); }
}
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else { console.log(first+'～'+through+' 教材、歌曲、配音逐日齐全'); }
