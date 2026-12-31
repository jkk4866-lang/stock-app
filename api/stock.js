// 公開股市看盤（給爸爸試用）：Yahoo Finance 延遲行情
import { TW_NAMES } from './_names.js';
const SYMS = [
  ['0050.TW','元大台灣50','台股大盤代理'],['^TWII','台灣加權指數','台股大盤'],
  ['2330.TW','台積電',''],['2317.TW','鴻海',''],['2454.TW','聯發科',''],['2409.TW','友達',''],
  ['SPY','標普500 ETF','美股大盤代理'],['QQQ','那斯達克100 ETF','科技股代理'],
  ['SOXX','費城半導體 ETF','半導體代理'],['NVDA','輝達',''],['AAPL','蘋果',''],['TSLA','特斯拉','']
];
const NAMES = {'友達':'2409.TW','南亞科':'2408.TW','華邦電':'2344.TW','旺宏':'2337.TW','力積電':'6770.TW','世界':'5347.TW','穩懋':'3105.TW','環球晶':'6488.TW','中美晶':'5483.TW','國巨':'2327.TW','華新科':'2492.TW','欣興':'3037.TW','南電':'8046.TW','景碩':'3189.TW','臻鼎':'4958.TW','台光電':'2383.TW','聯茂':'6213.TW','金像電':'2368.TW','健鼎':'3044.TW','華通':'2313.TW','燿華':'2367.TW','定穎':'3715.TW','台積電':'2330.TW','鴻海':'2317.TW','聯發科':'2454.TW','台達電':'2308.TW','廣達':'2382.TW','緯創':'3231.TW','技嘉':'2376.TW','華碩':'2357.TW','宏碁':'2353.TW','中華電':'2412.TW','台灣大':'3045.TW','遠傳':'4904.TW','富邦金':'2881.TW','國泰金':'2882.TW','中信金':'2891.TW','玉山金':'2884.TW','兆豐金':'2886.TW','元大金':'2885.TW','第一金':'2892.TW','合庫金':'5880.TW','華南金':'2880.TW','台塑':'1301.TW','南亞':'1303.TW','台化':'1326.TW','中鋼':'2002.TW','長榮':'2603.TW','陽明':'2609.TW','萬海':'2615.TW','長榮航':'2618.TW','華航':'2610.TW','統一':'1216.TW','統一超':'2912.TW','大立光':'3008.TW','日月光':'3711.TW','聯電':'2303.TW','群創':'3481.TW','仁寶':'2324.TW','英業達':'2356.TW','緯穎':'6669.TW','奇鋐':'3017.TW','雙鴻':'3324.TW','健策':'3653.TW','世芯':'3661.TW','創意':'3443.TW','力旺':'3529.TW','鈊象':'3293.TW','大聯大':'3702.TW','文曄':'3036.TW','致茂':'2360.TW','帆宣':'6196.TW','家登':'3680.TW','弘塑':'3131.TW','萬潤':'6187.TW','辛耘':'3583.TW','均華':'6640.TW'};
// 美股與美股 ETF 中文名（可打中文或代號查詢）
const US_NAMES = {'輝達':'NVDA','蘋果':'AAPL','特斯拉':'TSLA','微軟':'MSFT','亞馬遜':'AMZN','谷歌':'GOOGL','臉書':'META','博通':'AVGO','台積電ADR':'TSM','美光':'MU','超微':'AMD','英特爾':'INTC','網飛':'NFLX','甲骨文':'ORCL','禮來':'LLY','沃爾瑪':'WMT','摩根大通':'JPM','Visa':'V','比特幣':'BTC-USD','以太幣':'ETH-USD','黃金':'GC=F','原油':'CL=F',
'標普500 ETF':'SPY','那斯達克100 ETF':'QQQ','費城半導體 ETF':'SOXX','先鋒標普500 ETF':'VOO','全市場 ETF':'VTI','道瓊 ETF':'DIA','羅素2000 ETF':'IWM','半導體 ETF':'SMH','黃金 ETF':'GLD','美國公債 ETF':'TLT','高股息 ETF':'SCHD','月配息 ETF':'JEPI','創新科技 ETF':'ARKK','科技類股 ETF':'XLK','金融類股 ETF':'XLF','能源類股 ETF':'XLE','醫療類股 ETF':'XLV','日本 ETF':'EWJ','新興市場 ETF':'EEM','中國 ETF':'FXI','台灣 ETF':'EWT'};
const US_SYM_NAME = {'SPY':'標普500 ETF','QQQ':'那斯達克100 ETF','SOXX':'費城半導體 ETF','VOO':'先鋒標普500 ETF','VTI':'全市場 ETF','DIA':'道瓊 ETF','IWM':'羅素2000 ETF','SMH':'半導體 ETF','GLD':'黃金 ETF','TLT':'美國公債 ETF','SCHD':'高股息 ETF','JEPI':'月配息 ETF','ARKK':'創新科技 ETF','XLK':'科技類股 ETF','XLF':'金融類股 ETF','XLE':'能源類股 ETF','XLV':'醫療類股 ETF','EWJ':'日本 ETF','EEM':'新興市場 ETF','FXI':'中國 ETF','EWT':'台灣 ETF','NVDA':'輝達','AAPL':'蘋果','TSLA':'特斯拉','MSFT':'微軟','AMZN':'亞馬遜','GOOGL':'谷歌','META':'臉書','AVGO':'博通','TSM':'台積電ADR','MU':'美光','AMD':'超微','INTC':'英特爾','NFLX':'網飛','ORCL':'甲骨文','LLY':'禮來','WMT':'沃爾瑪','JPM':'摩根大通','V':'Visa','BTC-USD':'比特幣','ETH-USD':'以太幣','GC=F':'黃金','CL=F':'原油'};
const ALL_NAMES = { ...TW_NAMES, ...NAMES, ...US_NAMES };
// 代號 -> 中文名（打 0050 也要顯示「元大台灣50」，不是只顯示代號）
const CODE2NAME = {};
for (const [name, sym] of Object.entries(TW_NAMES)) CODE2NAME[sym.replace(/\.TWO?$/, '')] = name;
const SYM2NAME = { ...US_SYM_NAME };
for (const [name, sym] of Object.entries(TW_NAMES)) if (!SYM2NAME[sym]) SYM2NAME[sym] = name;

// 明日預測漲幅榜候選池：台股權值/熱門股 + 熱門 ETF
const TW_RANK = ['2330','2317','2454','2308','2382','3231','2376','2357','2353','2412','3045','4904','2881','2882','2891','2884','2886','2885','2892','5880','1301','1303','1326','2002','2603','2609','2615','2618','2610','1216','2912','3008','3711','2303','2409','3481','2324','2356','6669','3017','3661','3443','2408','2344','2337','6770','2327','3037','2383','0050','0056','00878','006208','00919','00929','00713','00881','00692','0052'];
const US_RANK = ['NVDA','AAPL','MSFT','AMZN','GOOGL','META','TSLA','AVGO','TSM','MU','AMD','INTC','NFLX','ORCL','LLY','WMT','JPM','V','SPY','QQQ','VOO','VTI','DIA','IWM','SOXX','SMH','SCHD','JEPI','ARKK','XLK','XLF','GLD','TLT','EWT'];

function calc(sym, name, note, price, closes) {
  const prev = closes[closes.length - 2];
  const chg = price - prev, pct = prev ? chg / prev * 100 : 0;
  const ma = n => closes.slice(-n).reduce((a, b) => a + b, 0) / Math.min(n, closes.length);
  let score = 0;
  score += price > ma(5) ? 20 : -20;
  score += price > ma(20) ? 25 : -25;
  score += ma(5) > ma(20) ? 20 : -20;
  const mom = closes.length > 6 ? (price / closes[closes.length - 6] - 1) * 100 : 0;
  score += Math.max(-35, Math.min(35, Math.round(mom * 7)));
  // 預估明日漲幅%：分數方向 × 近20日平均日波動，再加一點近一週動能延續；只是模型估計
  const rets = [];
  for (let i = Math.max(1, closes.length - 20); i < closes.length; i++) if (closes[i - 1]) rets.push((closes[i] / closes[i - 1] - 1) * 100);
  const mean = rets.reduce((a, b) => a + b, 0) / (rets.length || 1);
  const vol = Math.sqrt(rets.reduce((a, b) => a + (b - mean) ** 2, 0) / (rets.length || 1)) || 1;
  let est = score / 100 * vol * 1.1 + mom * 0.08;
  est = Math.max(-9.9, Math.min(9.9, est));
  const prevPct = closes.length > 2 && closes[closes.length - 3] ? (closes[closes.length - 2] / closes[closes.length - 3] - 1) * 100 : 0;
  // 白話理由說明：把模型實際用的訊號翻成看得懂的話，漲寫看漲理由、跌寫看跌理由、矛盾就老實說多空交戰
  const ma5 = ma(5), ma20 = ma(20), sig = [];
  sig.push(price > ma5 ? [1, '📈 股價站在 5 日平均線（' + ma5.toFixed(2) + '）上面，短線買盤比較強']
                       : [-1, '📉 股價跌到 5 日平均線（' + ma5.toFixed(2) + '）下面，短線賣壓比較重']);
  sig.push(price > ma20 ? [1, '📈 股價在 20 日平均線（月線 ' + ma20.toFixed(2) + '）上面，中期趨勢向上']
                        : [-1, '📉 股價在 20 日平均線（月線 ' + ma20.toFixed(2) + '）下面，中期趨勢偏弱']);
  sig.push(ma5 > ma20 ? [1, '📈 5 日均線在 20 日均線上面，均線多頭排列，趨勢偏漲']
                      : [-1, '📉 5 日均線在 20 日均線下面，均線空頭排列，趨勢偏跌']);
  if (mom >= 10) sig.push([1, '🔥 近一週大漲 ' + mom.toFixed(1) + '%，動能很強，容易續漲']);
  else if (mom >= 3) sig.push([1, '📈 近一週漲 ' + mom.toFixed(1) + '%，走勢偏強']);
  else if (mom <= -10) sig.push([-1, '🧊 近一週大跌 ' + Math.abs(mom).toFixed(1) + '%，賣壓還沒結束']);
  else if (mom <= -3) sig.push([-1, '📉 近一週跌 ' + Math.abs(mom).toFixed(1) + '%，走勢偏弱']);
  else sig.push([0, '➖ 近一週漲跌不大（' + (mom > 0 ? '+' : '') + mom.toFixed(1) + '%），方向不明確']);
  if (pct >= 9.5 && prevPct >= 9.5) sig.push([1, '🔥 已經連續漲停，氣勢很強；但隔天開高洗盤的風險也大']);
  else if (pct >= 9.5) sig.push([1, '🔥 今天漲停鎖住，買盤很強']);
  else if (pct >= 5) sig.push([1, '📈 今天大漲 ' + pct.toFixed(1) + '%，買盤積極']);
  else if (pct >= 2) sig.push([1, '📈 今天漲 ' + pct.toFixed(1) + '%，買盤占上風']);
  else if (pct <= -9.5) sig.push([-1, '🧊 今天跌停，賣壓很重']);
  else if (pct <= -5) sig.push([-1, '📉 今天大跌 ' + Math.abs(pct).toFixed(1) + '%，賣壓沉重']);
  else if (pct <= -2) sig.push([-1, '📉 今天跌 ' + Math.abs(pct).toFixed(1) + '%，賣壓占上風']);
  if (vol >= 3) sig.push([0, '⚠️ 這支股票平常一天漲跌就很大（約 ' + vol.toFixed(1) + '%），預估數字會比較大，風險也高']);
  else if (vol <= 0.8) sig.push([0, '➖ 這支股票走勢比較平穩，平常漲跌幅度不大']);
  const upN = sig.filter(x => x[0] > 0).length, dnN = sig.filter(x => x[0] < 0).length;
  const estR = +est.toFixed(2);
  let whySum;
  if (upN && dnN && Math.abs(score) < 45) whySum = '⚖️ 多空訊號都有（看漲 ' + upN + ' 個、看跌 ' + dnN + ' 個），方向比較不確定，模型估計明日 ' + (estR > 0 ? '+' : '') + estR + '%，要特別小心。';
  else if (estR >= 0.5) whySum = '綜合來看：看漲訊號比較多，模型認為明天偏漲，預估 +' + estR + '%。';
  else if (estR <= -0.5) whySum = '綜合來看：看跌訊號比較多，模型認為明天偏跌，預估 ' + estR + '%。';
  else whySum = '綜合來看：訊號不強，模型估計明天漲跌不大（' + (estR > 0 ? '+' : '') + estR + '%）。';
  return { sym, name, note: note || '', price: +price.toFixed(2), chg: +chg.toFixed(2), pct: +pct.toFixed(2), score, est: estR, mom: +mom.toFixed(2), prevPct: +prevPct.toFixed(2), why: sig.map(x => x[1]), whySum, closes: closes.slice(-30).map(x => +x.toFixed(2)) };
}

// 有量能資料時，把爆量/量縮理由補進 why（放在最前面，最重要）
function addVolWhy(it, volRatio) {
  if (!volRatio) return it;
  it.volRatio = volRatio;
  let line = null;
  if (volRatio >= 2) line = '🔥 今天成交量爆量 ' + volRatio + ' 倍（跟近 5 日平均比），買賣很熱絡';
  else if (volRatio >= 1.5) line = '📊 今天成交量放大 ' + volRatio + ' 倍，市場關注度提高';
  else if (volRatio <= 0.6) line = '➖ 今天成交量偏小（只有平常的 ' + volRatio + ' 倍），買盤不積極';
  if (line && it.why && !it.why.some(w => w.includes('成交量'))) it.why = [line, ...it.why];
  return it;
}

async function fetchChart(sym) {
  const r = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=3mo&interval=1d`, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  const j = await r.json();
  const res = j?.chart?.result?.[0];
  const closes = (res?.indicators?.quote?.[0]?.close || []).filter(x => x != null);
  if (!res?.meta || closes.length < 2) return null;
  const volumes = (res?.indicators?.quote?.[0]?.volume || []).filter(x => x != null && x > 0);
  return { price: res.meta.regularMarketPrice ?? closes[closes.length - 1], closes, volumes, volume: res.meta.regularMarketVolume || 0 };
}

async function fetchItems(list) {
  const out = [];
  await Promise.all(list.map(async ([sym, name, note]) => {
    try {
      let d = await fetchChart(sym);
      if (!d && sym.endsWith('.TW')) { // 上櫃 ETF/股票在 Yahoo 是 .TWO
        const alt = sym.replace(/\.TW$/, '.TWO');
        d = await fetchChart(alt);
        if (d) sym = alt;
      }
      if (d) {
        const it = calc(sym, name, note, d.price, d.closes);
        const avg = d.volumes.length > 6 ? d.volumes.slice(-6, -1).reduce((a, b) => a + b, 0) / 5 : 0;
        if (avg && d.volume) addVolWhy(it, +(d.volume / avg).toFixed(2));
        out.push(it);
      }
    } catch {}
  }));
  out.sort((a, b) => list.findIndex(x => x[0] === a.sym || x[0].replace(/\.TW$/, '.TWO') === a.sym) - list.findIndex(x => x[0] === b.sym || x[0].replace(/\.TW$/, '.TWO') === b.sym));
  return out;
}

// 查詢解析：完整名稱、部分名稱（如「元大」「高股息」）、代號（如 0050、00631L、SPY）都要查得到
async function resolve(q) {
  if (ALL_NAMES[q]) return [[ALL_NAMES[q], q, '']];
  if (/^etf$/i.test(q)) return [['0050.TW','元大台灣50','ETF'],['0056.TW','元大高股息','ETF'],['00878.TW','國泰永續高股息','ETF'],['006208.TW','富邦台50','ETF'],['00919.TW','群益台灣精選高息','ETF'],['SPY','標普500 ETF','美股ETF'],['QQQ','那斯達克100 ETF','美股ETF'],['VOO','先鋒標普500 ETF','美股ETF']];
  if (/^\d{4,6}[A-Za-z]?$/.test(q)) {
    const code = q.toUpperCase();
    const name = CODE2NAME[code];
    const sym = name ? TW_NAMES[name] : code + '.TW';
    return [[sym, name || code, code]];
  }
  if (/^\d{2,3}$/.test(q)) { // 代號開頭，如 008 -> 00878 等
    const hits = Object.keys(CODE2NAME).filter(c => c.startsWith(q)).sort().slice(0, 8);
    if (hits.length) return hits.map(c => [TW_NAMES[CODE2NAME[c]], CODE2NAME[c], c]);
  }
  // 部分名稱比對（中文）：開頭符合優先、名稱短優先
  const partial = Object.keys(ALL_NAMES).filter(n => n.includes(q))
    .sort((a, b) => (b.startsWith(q) - a.startsWith(q)) || (a.length - b.length)).slice(0, 8);
  if (partial.length) return partial.map(n => [ALL_NAMES[n], n, ALL_NAMES[n].replace(/\.TWO?$/, '')]);
  if (/^[A-Za-z]{1,5}([.-][A-Za-z]+)?$/.test(q)) {
    const sym = q.toUpperCase();
    return [[sym, US_SYM_NAME[sym] || sym, sym]];
  }
  try {
    const sr = await fetch(`https://query2.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(q)}&quotesCount=5&newsCount=0`, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const sj = await sr.json();
    const hits = (sj?.quotes || []).filter(h => h.symbol && ['EQUITY','ETF','INDEX','CRYPTOCURRENCY'].includes(h.quoteType));
    if (hits.length) return hits.slice(0, 5).map(h => [h.symbol, SYM2NAME[h.symbol] || h.shortname || h.symbol, h.symbol]);
  } catch {}
  return [];
}

async function sparkItems(syms, range) {
  const entries = [];
  // Yahoo spark 一次最多 20 檔；每組 12 批平行抓，避免一次開上百個請求被擋
  const chunks = [];
  for (let i = 0; i < syms.length; i += 20) chunks.push(syms.slice(i, i + 20));
  for (let i = 0; i < chunks.length; i += 12) {
    await Promise.all(chunks.slice(i, i + 12).map(async chunk => {
      try {
        const r = await fetch(`https://query1.finance.yahoo.com/v7/finance/spark?symbols=${chunk.join(',')}&range=${range}&interval=1d`, { headers: { 'User-Agent': 'Mozilla/5.0' } });
        const j = await r.json();
        for (const entry of j?.spark?.result || []) entries.push(entry);
      } catch {}
    }));
  }
  return entries;
}


// 族群熱力：代表股清單（用掃描到的今日漲跌聚合，不另外抓資料）
const SECTORS = [
  ['半導體', ['2330','2303','3711','2454','3661','3443','3034','2379','6770','5347']],
  ['記憶體', ['2408','2344','2337','8299']],
  ['PCB／載板', ['3037','8046','3189','4958','2383','6213','2368','3044','2313','2367']],
  ['光通訊', ['4979','3163','3450','3363','6442','3081']],
  ['AI 伺服器／散熱', ['2382','3231','6669','3017','3324','3653','2376','2356','2324','2357']],
  ['面板／顯示', ['2409','3481','6116','8069']],
  ['金融', ['2881','2882','2891','2884','2886','2885','2892','5880','2880','2883','2890']],
  ['航運', ['2603','2609','2615','2618','2610','2606','2637']],
  ['被動元件', ['2327','2492','3026']],
  ['生技醫療', ['4174','6541','6733','6446','6472']],
  ['塑化／傳產', ['1301','1303','1326','2002','1216','2912']],
];
function sectorStats(codeMap) {
  const out = [];
  for (const [name, codes] of SECTORS) {
    const ms = codes.map(c => codeMap[c]).filter(Boolean);
    if (ms.length < 2) continue;
    const avg = ms.reduce((a, x) => a + x.pct, 0) / ms.length;
    const up = ms.filter(x => x.pct > 0).length;
    const leader = [...ms].sort((a, b) => b.pct - a.pct)[0];
    const laggard = [...ms].sort((a, b) => a.pct - b.pct)[0];
    let line;
    if (avg >= 2) line = '今天資金明顯往這個族群跑，平均漲 ' + avg.toFixed(1) + '%，' + ms.length + ' 支代表股有 ' + up + ' 支上漲，領漲的是' + leader.name + '（' + (leader.pct > 0 ? '+' : '') + leader.pct.toFixed(1) + '%）。';
    else if (avg >= 0.5) line = '今天小漲，平均 +' + avg.toFixed(1) + '%，' + ms.length + ' 支有 ' + up + ' 支上漲，領漲的是' + leader.name + '（+' + leader.pct.toFixed(1) + '%）。';
    else if (avg <= -2) line = '今天賣壓重，平均跌 ' + Math.abs(avg).toFixed(1) + '%，只有 ' + up + '/' + ms.length + ' 支上漲，跌最兇的是' + laggard.name + '（' + laggard.pct.toFixed(1) + '%），先避開比較安全。';
    else if (avg <= -0.5) line = '今天小跌，平均 ' + avg.toFixed(1) + '%，' + up + '/' + ms.length + ' 支上漲，資金暫時不在這裡。';
    else line = '今天漲跌不大，平均 ' + (avg > 0 ? '+' : '') + avg.toFixed(1) + '%，方向還不明確。';
    out.push({ name, avg: +avg.toFixed(2), up, total: ms.length, leader: leader.name, leaderPct: +leader.pct.toFixed(2), line });
  }
  out.sort((a, b) => b.avg - a.avg);
  return out;
}
function marketSummary(breadth, lu, ld, sectors) {
  if (!breadth || !breadth.total) return '';
  const temp = Math.round(breadth.up / Math.max(1, breadth.up + breadth.down) * 100);
  const mood = temp >= 70 ? '多頭氣氛很強' : temp >= 55 ? '氣氛偏多' : temp >= 45 ? '多空拉鋸' : temp >= 30 ? '氣氛偏空' : '空頭氣氛濃、賣壓重';
  const top = sectors[0], bot = sectors[sectors.length - 1];
  return '今天全市場 ' + breadth.up + ' 支漲、' + breadth.down + ' 支跌，漲停 ' + lu + ' 支、跌停 ' + ld + ' 支，市場溫度 ' + temp + ' 度，' + mood + '。'
    + (top ? '最強族群是' + top.name + '（平均 ' + (top.avg > 0 ? '+' : '') + top.avg + '%）' : '')
    + (bot && bot !== top ? '，最弱是' + bot.name + '（平均 ' + bot.avg + '%）。' : '。')
    + '行情為延遲報價，盤中數字會變。';
}

async function rank(market) {
  if (market === 'us') {
    const items = [];
    for (const entry of await sparkItems(US_RANK, '3mo')) {
      const res = entry?.response?.[0];
      const closes = (res?.indicators?.quote?.[0]?.close || []).filter(x => x != null);
      if (!res?.meta || closes.length < 10) continue;
      const sym = entry.symbol;
      items.push(calc(sym, SYM2NAME[sym] || sym, sym, res.meta.regularMarketPrice ?? closes[closes.length - 1], closes));
    }
    items.sort((a, b) => b.est - a.est || b.score - a.score);
    return { items: items.slice(0, 20), scanned: US_RANK.length, pool: items.length };
  }
  // 台股榜：掃全市場（上市+上櫃約 2000 檔普通股 + 熱門 ETF），不再只看 59 檔熱門股
  const symSet = new Set(Object.values(TW_NAMES).filter(s => /^\d{4}\.TWO?$/.test(s)));
  for (const c of TW_RANK) if (![...symSet].some(s => s.startsWith(c + '.'))) symSet.add(c + '.TW');
  const syms = [...symSet];
  const hot = new Set(TW_RANK);
  const items = [];
  let scanned = 0;
  const breadth = { up: 0, down: 0, flat: 0, total: 0 };
  const limitUpToday = [], limitDownToday = [], codeMap = {};
  for (const entry of await sparkItems(syms, '2mo')) {
    scanned++;
    const res = entry?.response?.[0];
    const closes = (res?.indicators?.quote?.[0]?.close || []).filter(x => x != null);
    if (!res?.meta || closes.length < 2) continue;
    const sym = entry.symbol;
    const code = sym.replace(/\.TWO?$/, '');
    const price = res.meta.regularMarketPrice ?? closes[closes.length - 1];
    // 全市場統計（不受流動性過濾影響）：漲跌家數、今日漲停/跌停、族群聚合
    const prevC = closes[closes.length - 2];
    const pctToday = prevC ? (price - prevC) / prevC * 100 : 0;
    breadth.total++;
    if (pctToday > 0.05) breadth.up++; else if (pctToday < -0.05) breadth.down++; else breadth.flat++;
    codeMap[code] = { name: SYM2NAME[sym] || CODE2NAME[code] || code, pct: pctToday, price };
    if (closes.length < 15) continue;
    // 流動性過濾：股價 10 元以下、今日成交金額不到 800 萬的冷門股不進榜（熱門股例外），避免沒量小股灌榜
    const tradeValue = price * (res.meta.regularMarketVolume || 0);
    const name = SYM2NAME[sym] || CODE2NAME[code] || sym;
    const it = calc(sym, name, code, price, closes);
    const vols = (res?.indicators?.quote?.[0]?.volume || []).filter(x => x != null && x > 0);
    const avgVol = vols.length > 6 ? vols.slice(-6, -1).reduce((a, b) => a + b, 0) / 5 : 0;
    if (avgVol && res.meta.regularMarketVolume) addVolWhy(it, +(res.meta.regularMarketVolume / avgVol).toFixed(2));
    it.tradeValue = Math.round(tradeValue);
    if (it.pct >= 9.5) limitUpToday.push(it);
    else if (it.pct <= -9.5) limitDownToday.push(it);
    if (price < 10 || (tradeValue < 8000000 && !hot.has(code))) continue;
    items.push(it);
  }
  items.sort((a, b) => b.est - a.est || b.score - a.score);
  const byValue = (a, b) => (b.tradeValue || 0) - (a.tradeValue || 0);
  limitUpToday.sort(byValue); limitDownToday.sort(byValue);
  const sectors = sectorStats(codeMap);
  const extras = {
    down: [...items].sort((a, b) => a.est - b.est || a.score - b.score).slice(0, 20),
    vol: items.length >= 20 ? await enrichVol(items) : [],
    breadth, sectors,
    limitUpToday: limitUpToday.slice(0, 30), limitDownToday: limitDownToday.slice(0, 30),
    limitUpCount: limitUpToday.length, limitDownCount: limitDownToday.length,
    summary: marketSummary(breadth, limitUpToday.length, limitDownToday.length, sectors),
  };
  if (items.length < 20) { // 全市場抓取失敗時退回舊熱門股池，不讓榜空白
    const fb = [];
    for (const entry of await sparkItems(TW_RANK.map(c => c + '.TW'), '3mo')) {
      const res = entry?.response?.[0];
      const closes = (res?.indicators?.quote?.[0]?.close || []).filter(x => x != null);
      if (!res?.meta || closes.length < 10) continue;
      const sym = entry.symbol;
      fb.push(calc(sym, SYM2NAME[sym] || sym, sym.replace(/\.TWO?$/, ''), res.meta.regularMarketPrice ?? closes[closes.length - 1], closes));
    }
    fb.sort((a, b) => b.est - a.est || b.score - a.score);
    return { items: fb.slice(0, 20), limitup: await enrichLimitUp(limitUpList(fb)), scanned, pool: fb.length, fallback: true };
  }
  return { items: items.slice(0, 20), limitup: await enrichLimitUp(limitUpList(items)), scanned, pool: items.length, ...extras };
}

// 明天預計漲停：預估漲幅接近漲停 + 今日強勢 + 量能放大，算機率分數取前 10（模型估計，不是保證）
function limitUpList(items) {
  const scored = items.map(x => {
    const reasons = [];
    let ls = x.est * 6 + Math.max(0, x.pct) * 2 + Math.max(0, x.score) * 0.3;
    if (x.pct >= 9.5 && x.prevPct >= 9.5) { reasons.push('連續漲停'); ls += 12; }
    else if (x.pct >= 9.5) { reasons.push('今日漲停'); ls += 8; }
    else if (x.pct >= 5) { reasons.push('今日大漲 ' + x.pct + '%'); ls += 5; }
    else if (x.pct >= 3) reasons.push('今日強勢 +' + x.pct + '%');
    if (x.volRatio >= 2) { reasons.push('爆量 ' + x.volRatio + ' 倍'); ls += 10; }
    else if (x.volRatio >= 1.5) { reasons.push('量能放大 ' + x.volRatio + ' 倍'); ls += 6; }
    if (x.score >= 80) reasons.push('均線多頭排列');
    if (x.mom >= 15) reasons.push('近一週漲 ' + x.mom + '%');
    if (x.est >= 9) reasons.push('預估接近漲停');
    return { ...x, limitScore: Math.round(ls), reasons: reasons.slice(0, 3) };
  });
  let cand = scored.filter(x => x.est >= 7 && x.pct >= 3);
  if (cand.length < 10) cand = cand.concat(scored.filter(x => x.est >= 5 && x.pct >= 2.5 && !cand.includes(x)));
  cand.sort((a, b) => b.limitScore - a.limitScore || b.est - a.est);
  return cand.slice(0, 20);
}


// 爆量榜：spark 沒有歷史成交量，先挑成交金額最大的 36 檔，再逐檔抓量能算爆量倍數
async function enrichVol(items) {
  const cand = [...items].sort((a, b) => (b.tradeValue || 0) - (a.tradeValue || 0)).slice(0, 36);
  await Promise.all(cand.map(async x => {
    try {
      const d = await fetchChart(x.sym);
      const vols = d?.volumes || [];
      const avg = vols.length > 6 ? vols.slice(-6, -1).reduce((a, b) => a + b, 0) / 5 : 0;
      if (avg && d.volume) addVolWhy(x, +(d.volume / avg).toFixed(2));
    } catch {}
  }));
  return cand.filter(x => x.volRatio >= 1.5).sort((a, b) => b.volRatio - a.volRatio).slice(0, 15);
}

async function enrichLimitUp(list) {
  await Promise.all(list.map(async x => {
    try {
      const d = await fetchChart(x.sym);
      const vols = d?.volumes || [];
      const avg = vols.length > 6 ? vols.slice(-6, -1).reduce((a, b) => a + b, 0) / 5 : 0;
      if (avg && d.volume) {
        addVolWhy(x, +(d.volume / avg).toFixed(2));
        if (x.volRatio >= 2) { x.reasons = ['爆量 ' + x.volRatio + ' 倍', ...x.reasons].slice(0, 3); x.limitScore += 10; }
        else if (x.volRatio >= 1.5) { x.reasons = ['量能放大 ' + x.volRatio + ' 倍', ...x.reasons].slice(0, 3); x.limitScore += 6; }
      }
    } catch {}
  }));
  list.sort((a, b) => b.limitScore - a.limitScore || b.est - a.est);
  return list.slice(0, 10);
}

export default async function handler(req, res) {
  const q = (req.query?.q || '').toString().trim();
  if (req.query?.dash) {
    const idx = await fetchItems([
      ['^TWII', '台灣加權指數', '台股整體'], ['006201.TW', '櫃買（富櫃50 ETF）', '中小型股代理'],
      ['^DJI', '道瓊工業指數', '美股傳統產業'], ['^IXIC', '那斯達克指數', '美股科技股'],
      ['^SOX', '費城半導體指數', '半導體族群'], ['^VIX', '恐慌指數 VIX', '越高市場越怕'],
      ['TWD=X', '美元兌台幣', '匯率'],
    ]);
    res.setHeader('Cache-Control', 's-maxage=120, stale-while-revalidate=300');
    return res.status(200).json({ t: new Date().toISOString(), items: idx });
  }
  if (req.query?.rank) {
    const market = req.query.rank === 'us' ? 'us' : 'tw';
    const r = await rank(market);
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=900');
    return res.status(200).json({ t: new Date().toISOString(), market, items: r.items, limitup: r.limitup || [], scanned: r.scanned, pool: r.pool, fallback: !!r.fallback, down: r.down || [], vol: r.vol || [], breadth: r.breadth || null, sectors: r.sectors || [], limitUpToday: r.limitUpToday || [], limitDownToday: r.limitDownToday || [], limitUpCount: r.limitUpCount || 0, limitDownCount: r.limitDownCount || 0, summary: r.summary || '' });
  }
  let list = SYMS;
  if (q && q.includes('|')) {
    list = [];
    for (const x of q.split('|').map(s => s.trim()).filter(Boolean).slice(0, 20)) {
      const hit = await resolve(x);
      if (hit.length) list.push(hit[0]);
    }
  } else if (q) {
    list = await resolve(q);
  }
  const out = list.length ? await fetchItems(list) : [];
  res.setHeader('Cache-Control', 's-maxage=120, stale-while-revalidate=300');
  res.status(200).json({ t: new Date().toISOString(), items: out });
}
