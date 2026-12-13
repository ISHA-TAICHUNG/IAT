// 舊站首頁進站須知的「網站搬遷公告」：結構、六語系文案、不洩漏新網址、版本號一致
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const KEYS = ['title', 'intro', 'l1', 'l2', 'l3'].map((k) => 'notice.move.' + k);
const LANG_CODES = ['zh-TW', 'vi', 'id', 'th', 'en', 'fil'];

test('#notice-modal 內五個搬遷公告 key 出現在 notice.p1 之前', () => {
  const html = read('index.html');
  const start = html.indexOf('id="notice-modal"');
  assert.ok(start >= 0, '找不到 #notice-modal');
  const block = html.slice(start);
  const p1 = block.indexOf('data-i18n="notice.p1"');
  assert.ok(p1 > 0, '找不到 notice.p1');
  KEYS.forEach((key) => {
    const pos = block.indexOf('data-i18n="' + key + '"');
    assert.ok(pos >= 0, '缺少 ' + key);
    assert.ok(pos < p1, key + ' 應在 notice.p1 之前');
  });
});

test('i18n.js 五個 key 六種語言都有非空字串', () => {
  const src = read('js/i18n.js');
  // 只取 I18N 字面量執行，避免 i18n.js 其餘程式依賴 document
  const m = src.match(/const I18N = (\{[\s\S]*?\n\});/);
  assert.ok(m, '找不到 I18N 表');
  const tr = vm.runInNewContext('(' + m[1] + ')');
  assert.ok(tr, '找不到翻譯表');
  KEYS.forEach((key) => {
    LANG_CODES.forEach((lang) => {
      const v = tr[key] && tr[key][lang];
      assert.ok(typeof v === 'string' && v.trim().length > 0, key + ' / ' + lang + ' 為空');
    });
  });
});

test('index.html、i18n.js、style.css 不含 workers.dev', () => {
  ['index.html', 'js/i18n.js', 'css/style.css'].forEach((f) => {
    assert.ok(!read(f).includes('workers.dev'), f + ' 含 workers.dev');
  });
});

test('所有 html 的 ?v= 只有一種值，且與 sw.js CACHE_NAME 尾碼相同', () => {
  const versions = new Set();
  fs.readdirSync(root).filter((f) => f.endsWith('.html')).forEach((f) => {
    for (const m of read(f).matchAll(/\?v=([\w.-]+)/g)) versions.add(m[1]);
  });
  assert.equal(versions.size, 1, '版本號不一致：' + [...versions].join(', '));
  const cache = read('sw.js').match(/CACHE_NAME\s*=\s*["']exam-v([\w.-]+)["']/);
  assert.ok(cache, '找不到 CACHE_NAME');
  assert.equal(cache[1], [...versions][0]);
});
