// 公開股市看盤（給爸爸試用）：Yahoo Finance 延遲行情
import { TW_NAMES } from './_names.js';
const SYMS = [
  ['0050.TW','元大台灣50','台股大盤代理'],['^TWII','台灣加權指數','台股大盤'],
  ['2330.TW','台積電',''],['2317.TW','鴻海',''],['2454.TW','聯發科',''],['2409.TW','友達',''],
  ['SPY','標普500 ETF','美股大盤代理'],['QQQ','那斯達克100 ETF','科技股代理'],
  ['SOXX','費城半導體 ETF','半導體代理'],['NVDA','輝達',''],['AAPL','蘋果',''],['TSLA','特斯拉','']
];
const NAMES = {'友達':'2409.TW','南亞科':'2408.TW','華邦電':'2344.TW','旺宏':'2337.TW','力積電':'6770.TW','世界':'5347.TW','穩懋':'3105.TW','環球晶':'6488.TW','中美晶':'5483.TW','國巨':'2327.TW','華新科':'2492.TW','欣興':'3037.TW','南電':'8046.TW','景碩':'3189.TW','臻鼎':'4958.TW','台光電':'2383.TW','聯茂':'6213.TW','金像電':'2368.TW','健鼎':'3044.TW','華通':'2313.TW','燿華':'2367.TW','定穎':'3715.TW','台積電':'2330.TW','鴻海':'2317.TW','聯發科':'2454.TW','台達電':'2308.TW','廣達':'2382.TW','緯創':'3231.TW','技嘉':'2376.TW','華碩':'2357.TW','宏碁':'2353.TW','中華電':'2412.TW','台灣大':'3045.TW','遠傳':'4904.TW','富邦金':'2881.TW','國泰金':'2882.TW','中信金':'2891.TW','玉山金':'2884.TW','兆豐金':'2886.TW','元大金':'2885.TW','第一金':'2892.TW','合庫金':'5880.TW','華南金':'2880.TW','台塑':'1301.TW','南亞':'1303.TW','台化':'1326.TW','中鋼':'2002.TW','長榮':'2603.TW','陽明':'2609.TW','萬海':'2615.TW','長榮航':'2618.TW','華航':'2610.TW','統一':'1216.TW','統一超':'2912.TW','大立光':'3008.TW','日月光':'3711.TW','聯電':'2303.TW','群創':'3481.TW','仁寶':'2324.TW','英業達':'2356.TW','緯穎':'6669.TW','奇鋐':'3017.TW','雙鴻':'3324.TW','健策':'3653.TW','世芯':'3661.TW','創意':'3443.TW','力旺':'3529.TW','鈊象':'3293.TW','大聯大':'3702.TW','文曄':'3036.TW','致茂':'2360.TW','帆宣':'6196.TW','家登':'3680.TW','弘塑':'3131.TW','萬潤':'6187.TW','辛耘':'3583.TW','均華':'6640.TW','輝達':'NVDA','蘋果':'AAPL','特斯拉':'TSLA','微軟':'MSFT','亞馬遜':'AMZN','谷歌':'GOOGL','臉書':'META','博通':'AVGO','台積電ADR':'TSM','美光':'MU','超微':'AMD','英特爾':'INTC','網飛':'NFLX','甲骨文':'ORCL','禮來':'LLY','沃爾瑪':'WMT','摩根大通':'JPM','Visa':'V','比特幣':'BTC-USD','以太幣':'ETH-USD','黃金':'GC=F','原油':'CL=F'};
export default async function handler(req, res) {
  const q = (req.query?.q || '').toString().trim();
  let list = SYMS;
  if (q && q.includes('|')) {
    list = q.split('|').map(x => x.trim()).filter(Boolean).slice(0, 20).map(x => [NAMES[x] || TW_NAMES[x] || (/^\d{4,6}$/.test(x) ? x + '.TW' : x.toUpperCase()), x, '']);
  } else if (q) {
    if (NAMES[q] || TW_NAMES[q]) list = [[NAMES[q] || TW_NAMES[q], q, '']];
    else if (/^\d{4,6}$/.test(q)) list = [[q + '.TW', q, '']];
    else {
      try {
        const sr = await fetch(`https://query2.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(q)}&quotesCount=1&newsCount=0`, { headers: { 'User-Agent': 'Mozilla/5.0' } });
        const sj = await sr.json();
        const hit = sj?.quotes?.[0];
        list = hit ? [[hit.symbol, hit.shortname || hit.symbol, '']] : [[q.toUpperCase(), q, '']];
      } catch { list = [[q.toUpperCase(), q, '']]; }
    }
  }
  const out = [];
  await Promise.all(list.map(async ([sym, name, note]) => {
    try {
      const r = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=3mo&interval=1d`, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      const j = await r.json();
      const m = j?.chart?.result?.[0]?.meta;
      const closes = (j?.chart?.result?.[0]?.indicators?.quote?.[0]?.close || []).filter(x => x != null);
      if (!m || closes.length < 2) return;
      const price = m.regularMarketPrice ?? closes[closes.length - 1];
      const prev = closes[closes.length - 2];
      const chg = price - prev, pct = prev ? chg / prev * 100 : 0;
      const ma = n => closes.slice(-n).reduce((a, b) => a + b, 0) / Math.min(n, closes.length);
      let score = 0;
      score += price > ma(5) ? 20 : -20;
      score += price > ma(20) ? 25 : -25;
      score += ma(5) > ma(20) ? 20 : -20;
      const mom = closes.length > 6 ? (price / closes[closes.length - 6] - 1) * 100 : 0;
      score += Math.max(-35, Math.min(35, Math.round(mom * 7)));
      out.push({ sym, name, note, price: +price.toFixed(2), chg: +chg.toFixed(2), pct: +pct.toFixed(2), score, closes: closes.slice(-30).map(x => +x.toFixed(2)) });
    } catch {}
  }));
  out.sort((a, b) => list.findIndex(x => x[0] === a.sym) - list.findIndex(x => x[0] === b.sym));
  res.setHeader('Cache-Control', 's-maxage=120, stale-while-revalidate=300');
  res.status(200).json({ t: new Date().toISOString(), items: out });
}
