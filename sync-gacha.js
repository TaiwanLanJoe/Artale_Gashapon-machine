/**
 * Artale 楓之谷轉蛋機 - 官方機率一鍵同步腳本 (sync-gacha.js)
 * 功能：自動從 https://artale.live/tw/probability/item-probability 抓取最新轉蛋池、
 * 更新 pools.js 並同步調整 index.html UI（預設機台、快取版本、氣泡提示、機台總數）。
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PROB_URL = 'https://artale.live/tw/probability/item-probability';
const POOLS_FILE = path.join(__dirname, 'pools.js');
const INDEX_FILE = path.join(__dirname, 'index.html');

function pickEmoji(name) {
  if (name.includes('聖誕') || name.includes('雪') || name.includes('冬') || name.includes('麋鹿')) return '🎄';
  if (name.includes('新年') || name.includes('春') || name.includes('紅包') || name.includes('福')) return '🧧';
  if (name.includes('寵物') || name.includes('迷你') || name.includes('貓') || name.includes('狗')) return '🐾';
  if (name.includes('魔女')) return '🧙‍♀️';
  if (name.includes('萬聖') || name.includes('搗蛋') || name.includes('南瓜')) return '🎃';
  if (name.includes('突襲')) return '⚔️';
  if (name.includes('月光')) return '🌕';
  if (name.includes('夏') || name.includes('海') || name.includes('泳')) return '🏖️';
  if (name.includes('黃金') || name.includes('鑽石')) return '💎';
  return '🎰';
}

function makeShortName(name) {
  const emoji = pickEmoji(name);
  let clean = name
    .replace(/精選轉蛋券/g, '')
    .replace(/轉蛋券/g, '')
    .replace(/轉蛋/g, '')
    .replace(/[「」【】\[\]()（）]/g, '')
    .trim();
  if (clean.length > 6) {
    clean = clean.slice(0, 6);
  }
  return `${emoji} ${clean || '新轉蛋'}`;
}

function makeDeterministicId(name) {
  const hash = crypto.createHash('md5').update(name, 'utf8').digest('hex').slice(0, 8);
  return `gacha_${hash}`;
}

function stripTags(str) {
  return str
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function parseGachaPoolsFromHtml(html) {
  const results = [];
  // 支援新版 Collapsible__container 與舊版 gacha-disclosure-section
  const detailsRegex = /<details[^>]*class="[^"]*(?:Collapsible__container|gacha-disclosure-section)[^"]*"[^>]*>([\s\S]*?)<\/details>/g;
  let match;

  while ((match = detailsRegex.exec(html)) !== null) {
    const block = match[1];
    const summaryMatch = block.match(/<summary[^>]*>([\s\S]*?)<\/summary>/);
    if (!summaryMatch) continue;

    const title = stripTags(summaryMatch[1]);
    if (!title.includes('轉蛋')) continue;

    const descMatch = block.match(/<p[^>]*>([\s\S]*?)<\/p>/);
    const description = descMatch ? stripTags(descMatch[1]) : '';

    const rowRegex = /<tr[^>]*>\s*<td[^>]*>([\s\S]*?)<\/td>\s*<td[^>]*>([\s\S]*?)<\/td>\s*<\/tr>/g;
    let rowMatch;
    const items = [];

    while ((rowMatch = rowRegex.exec(block)) !== null) {
      const itemName = stripTags(rowMatch[1]);
      const rateStr = stripTags(rowMatch[2]).replace('%', '').trim();
      if (!itemName || itemName === '總計' || itemName === '道具名稱') continue;
      const rate = parseFloat(rateStr);
      if (Number.isNaN(rate)) continue;

      items.push({
        name: itemName,
        weight: rate / 100,
        rate,
        isLucky: rate <= 0.0909091
      });
    }

    if (items.length > 0) {
      results.push({
        name: title,
        description,
        items
      });
    }
  }

  return results;
}

function buildPoolsJsContent(allPools) {
  const listComments = allPools
    .map((p, idx) => ` * ${idx + 1}. ${p.name}${p.isNew ? ' (最新)' : ''}`)
    .join('\n');

  return `/**
 * Artale 楓之谷轉蛋機 - 官方機率資料庫與道具圖標映射
 * 包含官方轉蛋池：
${listComments}
 * 資料來源：Artale 官方機率公開網頁 (https://artale.live/tw/probability/item-probability)
 */

// 道具圖標映射函數 (對應 images/ 目錄中的高畫質楓之谷原版素材)
function getItemIcon(name) {
  // 1. 藥水系列
  if (name.includes('超級藥水') || name.includes('特殊藥水')) return './images/power-elixir.webp';
  if (name.includes('黃昏之露')) return './images/sunset-dew.webp';
  if (name.includes('清晨之露')) return './images/sunrise-dew.webp';
  if (name.includes('馴鹿奶')) return './images/reindeer-milk.webp';

  // 2. 騎寵 / 坐騎系列
  if (name.includes('騎寵') || name.includes('坐騎')) return './images/mount.webp';

  // 3. 箱子系列 (優先於卷軸，避免「戒指卷軸箱」、「純白卷軸箱」、「隨機箱」被誤判)
  if (name.includes('箱') && !name.includes('椅')) return './images/box.webp';

  // 4. 卷軸系列
  if (name.includes('每週突襲重置卷軸')) return './images/reset-scroll.webp';
  if (name.includes('10%')) return './images/scroll-10.webp';
  if (name.includes('30%')) return './images/scroll-30.webp';
  if (name.includes('60%')) return './images/scroll-60.webp';
  if (name.includes('70%')) return './images/scroll-70.webp';
  if (name.includes('100%')) return './images/scroll-100.webp';
  if (name.includes('卷軸')) return './images/scroll-60.webp';

  // 5. 特殊道具 (寵物擴充券、歐洛拉戒指、結晶、技能書等)
  if (name.includes('寵物') || name.includes('歐洛拉') || name.includes('結晶') || name.includes('保護券')) return './images/special.webp';

  // 6. 其餘全部（包含各類椅子、字型、裝飾戒指等）統一使用經典休閒椅
  return './images/chair.webp';
}

// 轉蛋機率表資料庫
const GACHA_POOLS = ${JSON.stringify(allPools, null, 2)}.map(pool => ({
  ...pool,
  items: pool.items.map(item => ({
    ...item,
    icon: getItemIcon(item.name)
  }))
}));

// 提供全域與模組導出相容
if (typeof window !== 'undefined') {
  window.GACHA_POOLS = GACHA_POOLS;
  window.getItemIcon = getItemIcon;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GACHA_POOLS, getItemIcon };
}
`;
}

function updateIndexHtml(allPools) {
  let html = fs.readFileSync(INDEX_FILE, 'utf8');
  const newest = allPools[0];
  const now = new Date();
  const ver = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}_${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;

  // 1. 更新快取參數 ?v=...
  html = html.replace(/(href="style\.css)(\?v=[^"]*)?(")/, `$1?v=${ver}$3`);
  html = html.replace(/(src="pools\.js)(\?v=[^"]*)?(")/, `$1?v=${ver}$3`);
  html = html.replace(/(src="bgm-data\.js)(\?v=[^"]*)?(")/, `$1?v=${ver}$3`);
  html = html.replace(/(src="scroll-data\.js)(\?v=[^"]*)?(")/, `$1?v=${ver}$3`);

  // 2. 更新頂部機台數量說明
  html = html.replace(/官方完整機率庫 · [^·]+專屬轉蛋機台 · 原版 Maple UI/, `官方完整機率庫 · ${allPools.length} 大專屬轉蛋機台 · 原版 Maple UI`);

  // 3. 更新自由市場轉蛋機氣泡提示
  const cleanShort = newest.shortName.replace(/^[^\s]+\s*/, '');
  html = html.replace(
    /<span>🎰 最新【[^】]+】[^<]*<\/span>/,
    `<span>🎰 最新【${cleanShort}】轉蛋已上架！點擊進入</span>`
  );

  // 4. 更新預設 selectedPoolId
  html = html.replace(
    /const selectedPoolId = ref\('[^']+'\);[^\n]*/,
    `const selectedPoolId = ref('${newest.id}'); // 預設當前最新「${newest.name}」`
  );

  // 5. 將 localStorage 自動切換改為動態偵測 allPools[0].id，未來不用再改邏輯
  html = html.replace(
    /hasSeen[A-Za-z0-9_]*Pool:\s*true/g,
    `lastSeenTopPoolId: (allPools.value[0] && allPools.value[0].id) || '${newest.id}'`
  );
  html = html.replace(
    /if \(!data\.hasSeen[A-Za-z0-9_]*Pool\) \{[\s\S]*?selectedPoolId\.value = '[^']+';\s*\}/,
    `const topPoolId = (allPools.value[0] && allPools.value[0].id) || '${newest.id}';\n          if (data.lastSeenTopPoolId !== topPoolId) {\n            // 偵測到官方上架新轉蛋，自動切換至最新機台\n            selectedPoolId.value = topPoolId;\n          }`
  );
  html = html.replace(
    /\} else \{\s*selectedPoolId\.value = '[^']+';\s*\}/,
    `} else {\n            selectedPoolId.value = topPoolId;\n          }`
  );

  fs.writeFileSync(INDEX_FILE, html, 'utf8');
}

async function main() {
  console.log('=====================================================');
  console.log('  Artale 楓之谷轉蛋機 - 官方機率一鍵同步工具');
  console.log('=====================================================');
  console.log(`正在連線抓取官方最新機率資料...\n來源: ${PROB_URL}`);

  const res = await fetch(PROB_URL, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
  });
  if (!res.ok) {
    throw new Error(`HTTP 錯誤: ${res.status} ${res.statusText}`);
  }
  const html = await res.text();
  const fetchedPools = parseGachaPoolsFromHtml(html);

  if (fetchedPools.length === 0) {
    throw new Error('未能在官方網頁中解析出任何轉蛋資料，可能網頁結構已改版！');
  }

  console.log(`\n成功解析出 ${fetchedPools.length} 個官方當期轉蛋機台：`);
  fetchedPools.forEach((p, i) => console.log(`  ${i + 1}. ${p.name} (${p.items.length} 項道具)`));

  // 讀取現有 pools.js
  delete require.cache[require.resolve(POOLS_FILE)];
  const existingPools = require(POOLS_FILE).GACHA_POOLS.map(p => ({
    id: p.id,
    name: p.name,
    shortName: p.shortName,
    ticketName: p.ticketName,
    description: p.description,
    items: p.items.map(it => ({
      name: it.name,
      weight: it.weight,
      rate: it.rate,
      isLucky: it.isLucky
    }))
  }));

  const existingByName = new Map();
  existingPools.forEach(p => {
    existingByName.set(p.name, p);
    if (p.ticketName) existingByName.set(p.ticketName, p);
  });

  const newAdded = [];
  const updatedExisting = [];
  const topPools = [];

  for (const fp of fetchedPools) {
    const old = existingByName.get(fp.name);
    if (old) {
      // 已存在的機台：更新道具與描述，保留原 id 與 shortName
      const prevJson = JSON.stringify(old.items);
      const nextJson = JSON.stringify(fp.items);
      if (prevJson !== nextJson || old.description !== fp.description) {
        updatedExisting.push(fp.name);
      }
      topPools.push({
        id: old.id,
        name: fp.name,
        shortName: old.shortName,
        ticketName: fp.name,
        description: fp.description,
        items: fp.items
      });
    } else {
      // 全新轉蛋機台！
      newAdded.push(fp.name);
      topPools.push({
        id: makeDeterministicId(fp.name),
        name: fp.name,
        shortName: makeShortName(fp.name),
        ticketName: fp.name,
        isNew: true,
        description: fp.description,
        items: fp.items
      });
    }
  }

  // 若沒有新機台，保留原本排第一的 isNew 標記
  if (newAdded.length === 0 && topPools.length > 0) {
    topPools[0].isNew = true;
  }

  // 將未出現在本次抓取結果中的往期舊機台保留在後方
  const topNames = new Set(topPools.map(p => p.name));
  const historicalPools = existingPools.filter(p => !topNames.has(p.name) && !topNames.has(p.ticketName));

  const finalPools = [...topPools, ...historicalPools];

  fs.writeFileSync(POOLS_FILE, buildPoolsJsContent(finalPools), 'utf8');
  updateIndexHtml(finalPools);

  console.log('\n-----------------------------------------------------');
  if (newAdded.length > 0) {
    console.log(`🎉 發現並新增 ${newAdded.length} 個全新轉蛋機台：`);
    newAdded.forEach(n => console.log(`   + ${n}`));
  } else {
    console.log('ℹ️ 本次無全新機台名稱，已同步更新現有機台資料與 UI。');
  }
  if (updatedExisting.length > 0) {
    console.log(`🔄 更新了 ${updatedExisting.length} 個既有機台的內容/機率。`);
  }
  console.log(`✅ pools.js 與 index.html 已更新完成！（目前共收錄 ${finalPools.length} 個機台）`);
  console.log('-----------------------------------------------------');
}

main().catch(err => {
  console.error('❌ 更新失敗:', err.message || err);
  process.exit(1);
});
