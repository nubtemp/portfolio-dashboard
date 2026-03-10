import { useState, useEffect, useRef } from "react";
import { XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from "recharts";

const ALL_STOCKS = {
  AAPL: { name: "Apple Inc.", sector: "Technology", base: 178, volatility: 0.015 },
  MSFT: { name: "Microsoft Corp.", sector: "Technology", base: 415, volatility: 0.013 },
  GOOGL: { name: "Alphabet Inc.", sector: "Technology", base: 175, volatility: 0.016 },
  AMZN: { name: "Amazon.com Inc.", sector: "Cons. Discretionary", base: 198, volatility: 0.018 },
  NVDA: { name: "NVIDIA Corp.", sector: "Technology", base: 875, volatility: 0.028 },
  META: { name: "Meta Platforms", sector: "Technology", base: 510, volatility: 0.022 },
  TSLA: { name: "Tesla Inc.", sector: "Cons. Discretionary", base: 175, volatility: 0.035 },
  BRK_B: { name: "Berkshire Hathaway B", sector: "Financials", base: 402, volatility: 0.009 },
  LLY: { name: "Eli Lilly & Co.", sector: "Health Care", base: 740, volatility: 0.018 },
  JPM: { name: "JPMorgan Chase", sector: "Financials", base: 198, volatility: 0.012 },
  V: { name: "Visa Inc.", sector: "Financials", base: 278, volatility: 0.011 },
  UNH: { name: "UnitedHealth Group", sector: "Health Care", base: 530, volatility: 0.014 },
  XOM: { name: "Exxon Mobil", sector: "Energy", base: 112, volatility: 0.016 },
  MA: { name: "Mastercard Inc.", sector: "Financials", base: 468, volatility: 0.012 },
  JNJ: { name: "Johnson & Johnson", sector: "Health Care", base: 152, volatility: 0.010 },
  PG: { name: "Procter & Gamble", sector: "Cons. Staples", base: 163, volatility: 0.009 },
  AVGO: { name: "Broadcom Inc.", sector: "Technology", base: 1320, volatility: 0.022 },
  HD: { name: "Home Depot", sector: "Cons. Discretionary", base: 362, volatility: 0.013 },
  CVX: { name: "Chevron Corp.", sector: "Energy", base: 155, volatility: 0.015 },
  MRK: { name: "Merck & Co.", sector: "Health Care", base: 128, volatility: 0.012 },
  ABBV: { name: "AbbVie Inc.", sector: "Health Care", base: 175, volatility: 0.013 },
  COST: { name: "Costco Wholesale", sector: "Cons. Staples", base: 780, volatility: 0.012 },
  PEP: { name: "PepsiCo Inc.", sector: "Cons. Staples", base: 168, volatility: 0.009 },
  KO: { name: "Coca-Cola Co.", sector: "Cons. Staples", base: 61, volatility: 0.008 },
  BAC: { name: "Bank of America", sector: "Financials", base: 38, volatility: 0.016 },
  WMT: { name: "Walmart Inc.", sector: "Cons. Staples", base: 68, volatility: 0.010 },
  MCD: { name: "McDonald's Corp.", sector: "Cons. Discretionary", base: 295, volatility: 0.010 },
  CRM: { name: "Salesforce Inc.", sector: "Technology", base: 295, volatility: 0.020 },
  NFLX: { name: "Netflix Inc.", sector: "Comm. Services", base: 615, volatility: 0.025 },
  AMD: { name: "Advanced Micro Devices", sector: "Technology", base: 165, volatility: 0.030 },
  TMO: { name: "Thermo Fisher Scientific", sector: "Health Care", base: 548, volatility: 0.014 },
  ACN: { name: "Accenture PLC", sector: "Technology", base: 365, volatility: 0.013 },
  ABT: { name: "Abbott Laboratories", sector: "Health Care", base: 115, volatility: 0.012 },
  NKE: { name: "Nike Inc.", sector: "Cons. Discretionary", base: 90, volatility: 0.016 },
  ORCL: { name: "Oracle Corp.", sector: "Technology", base: 125, volatility: 0.016 },
  TXN: { name: "Texas Instruments", sector: "Technology", base: 185, volatility: 0.016 },
  WFC: { name: "Wells Fargo", sector: "Financials", base: 52, volatility: 0.016 },
  MS: { name: "Morgan Stanley", sector: "Financials", base: 98, volatility: 0.015 },
  GS: { name: "Goldman Sachs", sector: "Financials", base: 495, volatility: 0.014 },
  RTX: { name: "RTX Corp.", sector: "Industrials", base: 102, volatility: 0.012 },
  CAT: { name: "Caterpillar Inc.", sector: "Industrials", base: 320, volatility: 0.016 },
  HON: { name: "Honeywell Intl.", sector: "Industrials", base: 198, volatility: 0.012 },
  BLK: { name: "BlackRock Inc.", sector: "Financials", base: 812, volatility: 0.014 },
  ISRG: { name: "Intuitive Surgical", sector: "Health Care", base: 395, volatility: 0.018 },
  AMGN: { name: "Amgen Inc.", sector: "Health Care", base: 278, volatility: 0.013 },
  BKNG: { name: "Booking Holdings", sector: "Cons. Discretionary", base: 3800, volatility: 0.018 },
  GE: { name: "GE Aerospace", sector: "Industrials", base: 165, volatility: 0.018 },
  ADI: { name: "Analog Devices", sector: "Technology", base: 225, volatility: 0.016 },
  REGN: { name: "Regeneron Pharma.", sector: "Health Care", base: 1020, volatility: 0.018 },
  VRTX: { name: "Vertex Pharma.", sector: "Health Care", base: 465, volatility: 0.018 },
  SYK: { name: "Stryker Corp.", sector: "Health Care", base: 335, volatility: 0.013 },
  PLD: { name: "Prologis Inc.", sector: "Real Estate", base: 120, volatility: 0.014 },
  DE: { name: "Deere & Company", sector: "Industrials", base: 398, volatility: 0.015 },
  PANW: { name: "Palo Alto Networks", sector: "Technology", base: 375, volatility: 0.025 },
  KLAC: { name: "KLA Corp.", sector: "Technology", base: 698, volatility: 0.020 },
  LRCX: { name: "Lam Research", sector: "Technology", base: 925, volatility: 0.022 },
  NEE: { name: "NextEra Energy", sector: "Utilities", base: 62, volatility: 0.012 },
  SO: { name: "Southern Company", sector: "Utilities", base: 72, volatility: 0.008 },
  DUK: { name: "Duke Energy", sector: "Utilities", base: 98, volatility: 0.008 },
  AXP: { name: "American Express", sector: "Financials", base: 228, volatility: 0.014 },
  SCHW: { name: "Charles Schwab", sector: "Financials", base: 72, volatility: 0.018 },
  CI: { name: "Cigna Group", sector: "Health Care", base: 332, volatility: 0.013 },
  CB: { name: "Chubb Limited", sector: "Financials", base: 252, volatility: 0.011 },
  INTC: { name: "Intel Corp.", sector: "Technology", base: 32, volatility: 0.022 },
  QCOM: { name: "Qualcomm Inc.", sector: "Technology", base: 158, volatility: 0.020 },
  IBM: { name: "IBM Corp.", sector: "Technology", base: 188, volatility: 0.012 },
  NOW: { name: "ServiceNow Inc.", sector: "Technology", base: 798, volatility: 0.020 },
  INTU: { name: "Intuit Inc.", sector: "Technology", base: 628, volatility: 0.018 },
  ADBE: { name: "Adobe Inc.", sector: "Technology", base: 485, volatility: 0.020 },
  AMAT: { name: "Applied Materials", sector: "Technology", base: 212, volatility: 0.022 },
  MU: { name: "Micron Technology", sector: "Technology", base: 118, volatility: 0.028 },
  ADP: { name: "Automatic Data Proc.", sector: "Technology", base: 248, volatility: 0.011 },
  PYPL: { name: "PayPal Holdings", sector: "Financials", base: 62, volatility: 0.022 },
  SHOP: { name: "Shopify Inc.", sector: "Technology", base: 78, volatility: 0.030 },
  UBER: { name: "Uber Technologies", sector: "Industrials", base: 78, volatility: 0.025 },
  ABNB: { name: "Airbnb Inc.", sector: "Cons. Discretionary", base: 145, volatility: 0.025 },
  DDOG: { name: "Datadog Inc.", sector: "Technology", base: 132, volatility: 0.028 },
  SNOW: { name: "Snowflake Inc.", sector: "Technology", base: 168, volatility: 0.030 },
  PLTR: { name: "Palantir Technologies", sector: "Technology", base: 22, volatility: 0.040 },
  NET: { name: "Cloudflare Inc.", sector: "Technology", base: 88, volatility: 0.030 },
  SPOT: { name: "Spotify Technology", sector: "Comm. Services", base: 265, volatility: 0.028 },
  COIN: { name: "Coinbase Global", sector: "Financials", base: 195, volatility: 0.050 },
  DIS: { name: "Walt Disney Co.", sector: "Comm. Services", base: 95, volatility: 0.015 },
  CMCSA: { name: "Comcast Corp.", sector: "Comm. Services", base: 42, volatility: 0.012 },
  T: { name: "AT&T Inc.", sector: "Comm. Services", base: 18, volatility: 0.010 },
  VZ: { name: "Verizon Comm.", sector: "Comm. Services", base: 40, volatility: 0.010 },
  TMUS: { name: "T-Mobile US", sector: "Comm. Services", base: 165, volatility: 0.013 },
  F: { name: "Ford Motor Co.", sector: "Cons. Discretionary", base: 12, volatility: 0.022 },
  GM: { name: "General Motors", sector: "Cons. Discretionary", base: 42, volatility: 0.020 },
  RIVN: { name: "Rivian Automotive", sector: "Cons. Discretionary", base: 16, volatility: 0.050 },
  BA: { name: "Boeing Co.", sector: "Industrials", base: 205, volatility: 0.022 },
  LMT: { name: "Lockheed Martin", sector: "Industrials", base: 458, volatility: 0.012 },
  NOC: { name: "Northrop Grumman", sector: "Industrials", base: 452, volatility: 0.012 },
  GD: { name: "General Dynamics", sector: "Industrials", base: 278, volatility: 0.012 },
  FDX: { name: "FedEx Corp.", sector: "Industrials", base: 248, volatility: 0.015 },
  DAL: { name: "Delta Air Lines", sector: "Industrials", base: 42, volatility: 0.022 },
  UAL: { name: "United Airlines", sector: "Industrials", base: 48, volatility: 0.025 },
  CCL: { name: "Carnival Corp.", sector: "Cons. Discretionary", base: 18, volatility: 0.025 },
  MAR: { name: "Marriott Intl.", sector: "Cons. Discretionary", base: 238, volatility: 0.015 },
  SBUX: { name: "Starbucks Corp.", sector: "Cons. Discretionary", base: 98, volatility: 0.014 },
  CMG: { name: "Chipotle Mexican Grill", sector: "Cons. Discretionary", base: 2850, volatility: 0.018 },
  TGT: { name: "Target Corp.", sector: "Cons. Discretionary", base: 148, volatility: 0.016 },
  LOW: { name: "Lowe's Companies", sector: "Cons. Discretionary", base: 228, volatility: 0.013 },
  EBAY: { name: "eBay Inc.", sector: "Cons. Discretionary", base: 52, volatility: 0.016 },
  CL: { name: "Colgate-Palmolive", sector: "Cons. Staples", base: 88, volatility: 0.009 },
  PM: { name: "Philip Morris Intl.", sector: "Cons. Staples", base: 98, volatility: 0.010 },
  STZ: { name: "Constellation Brands", sector: "Cons. Staples", base: 245, volatility: 0.013 },
  SLB: { name: "SLB (Schlumberger)", sector: "Energy", base: 52, volatility: 0.020 },
  OXY: { name: "Occidental Petroleum", sector: "Energy", base: 62, volatility: 0.022 },
  COP: { name: "ConocoPhillips", sector: "Energy", base: 118, volatility: 0.018 },
  EOG: { name: "EOG Resources", sector: "Energy", base: 128, volatility: 0.018 },
  AMT: { name: "American Tower", sector: "Real Estate", base: 198, volatility: 0.013 },
  EQIX: { name: "Equinix Inc.", sector: "Real Estate", base: 798, volatility: 0.014 },
  SPG: { name: "Simon Property Group", sector: "Real Estate", base: 152, volatility: 0.015 },
  O: { name: "Realty Income Corp.", sector: "Real Estate", base: 55, volatility: 0.010 },
  FCX: { name: "Freeport-McMoRan", sector: "Materials", base: 42, volatility: 0.025 },
  LIN: { name: "Linde PLC", sector: "Materials", base: 445, volatility: 0.012 },
  APD: { name: "Air Products", sector: "Materials", base: 238, volatility: 0.013 },
  CME: { name: "CME Group", sector: "Financials", base: 222, volatility: 0.012 },
  ICE: { name: "Intercontinental Exchange", sector: "Financials", base: 148, volatility: 0.012 },
  COF: { name: "Capital One Financial", sector: "Financials", base: 148, volatility: 0.016 },
  PNC: { name: "PNC Financial", sector: "Financials", base: 158, volatility: 0.014 },
  MET: { name: "MetLife Inc.", sector: "Financials", base: 72, volatility: 0.013 },
  PRU: { name: "Prudential Financial", sector: "Financials", base: 112, volatility: 0.013 },
  MSCI: { name: "MSCI Inc.", sector: "Financials", base: 558, volatility: 0.014 },
  SPGI: { name: "S&P Global Inc.", sector: "Financials", base: 448, volatility: 0.013 },
  MMC: { name: "Marsh & McLennan", sector: "Financials", base: 212, volatility: 0.011 },
  PFE: { name: "Pfizer Inc.", sector: "Health Care", base: 28, volatility: 0.014 },
  BMY: { name: "Bristol-Myers Squibb", sector: "Health Care", base: 52, volatility: 0.014 },
  GILD: { name: "Gilead Sciences", sector: "Health Care", base: 82, volatility: 0.013 },
  DHR: { name: "Danaher Corp.", sector: "Health Care", base: 242, volatility: 0.013 },
  SNPS: { name: "Synopsys Inc.", sector: "Technology", base: 548, volatility: 0.018 },
  CDNS: { name: "Cadence Design", sector: "Technology", base: 278, volatility: 0.018 },
  MELI: { name: "MercadoLibre", sector: "Cons. Discretionary", base: 1850, volatility: 0.025 },
  ZM: { name: "Zoom Video", sector: "Technology", base: 65, volatility: 0.025 },
  RBLX: { name: "Roblox Corp.", sector: "Comm. Services", base: 38, volatility: 0.035 },
  HOOD: { name: "Robinhood Markets", sector: "Financials", base: 18, volatility: 0.040 },
  NEM: { name: "Newmont Corp.", sector: "Materials", base: 42, volatility: 0.020 },
  DD: { name: "DuPont de Nemours", sector: "Materials", base: 78, volatility: 0.015 },
  MMM: { name: "3M Company", sector: "Industrials", base: 95, volatility: 0.013 },
  UPS: { name: "United Parcel Service", sector: "Industrials", base: 145, volatility: 0.013 },
  ITW: { name: "Illinois Tool Works", sector: "Industrials", base: 258, volatility: 0.012 },
  EMR: { name: "Emerson Electric", sector: "Industrials", base: 108, volatility: 0.013 },
};

function generatePriceHistory(ticker, days = 90) {
  const info = ALL_STOCKS[ticker];
  if (!info) return [];
  const prices = [];
  let price = info.base * (0.88 + Math.random() * 0.08);
  const seed = ticker.split("").reduce((a, c, i) => a + c.charCodeAt(0) * (i + 1) * 17, 0);
  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const noise = (Math.sin(seed + i * 0.31) * 0.45 + (Math.random() - 0.475)) * info.volatility;
    price = Math.max(price * (1 + 0.00025 + noise), 0.01);
    prices.push({ date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }), price: parseFloat(price.toFixed(2)) });
  }
  return prices;
}

const SECTOR_COLORS = {
  "Technology": "#00ff88", "Financials": "#00ccff", "Health Care": "#ff9500",
  "Cons. Discretionary": "#ff4466", "Cons. Staples": "#aa88ff", "Energy": "#ffdd00",
  "Industrials": "#44ffdd", "Comm. Services": "#ff88cc", "Real Estate": "#88aaff",
  "Materials": "#ffaa44", "Utilities": "#aaffaa",
};
const COLOR_ARR = Object.values(SECTOR_COLORS);

function StatCard({ label, value, sub, positive }) {
  const c = positive === undefined ? "#fff" : positive ? "#00ff88" : "#ff4466";
  return (
    <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "12px", padding: "16px 20px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: positive === undefined ? "rgba(255,255,255,0.1)" : positive ? "#00ff88" : "#ff4466" }} />
      <div style={{ fontSize: "9px", color: "#444", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "7px" }}>{label}</div>
      <div style={{ fontSize: "22px", fontWeight: "700", color: c, fontFamily: "'Syne', sans-serif", letterSpacing: "-0.5px" }}>{value}</div>
      {sub && <div style={{ fontSize: "10px", color: "#3a3a3a", marginTop: "3px" }}>{sub}</div>}
    </div>
  );
}

const CTip = ({ active, payload, label }) => active && payload?.length ? (
  <div style={{ background: "#0c0c0f", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "9px 13px" }}>
    <div style={{ color: "#444", fontSize: "10px", marginBottom: "3px" }}>{label}</div>
    {payload.map((p, i) => <div key={i} style={{ color: p.color || "#00ff88", fontSize: "13px", fontWeight: "600" }}>${Number(p.value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>)}
  </div>
) : null;

export default function App() {
  const [holdings, setHoldings] = useState([
    { ticker: "AAPL", shares: 10 },
    { ticker: "MSFT", shares: 5 },
    { ticker: "NVDA", shares: 3 },
    { ticker: "JPM", shares: 8 },
  ]);
  const [priceData, setPriceData] = useState({});
  const [selectedTicker, setSelectedTicker] = useState("AAPL");
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQ, setSearchQ] = useState("");
  const [searchRes, setSearchRes] = useState([]);
  const [pickedStock, setPickedStock] = useState(null);
  const [newShares, setNewShares] = useState("");
  const [addErr, setAddErr] = useState("");
  const [editingTicker, setEditingTicker] = useState(null);
  const [editShares, setEditShares] = useState("");
  const dropRef = useRef(null);

  useEffect(() => {
    const d = {};
    Object.keys(ALL_STOCKS).forEach(t => { d[t] = generatePriceHistory(t); });
    setPriceData(d);
  }, []);

  useEffect(() => {
    if (!searchQ.trim() || pickedStock) { setSearchRes([]); return; }
    const q = searchQ.toUpperCase();
    setSearchRes(Object.entries(ALL_STOCKS).filter(([t, i]) => t.includes(q) || i.name.toUpperCase().includes(q) || i.sector.toUpperCase().includes(q)).slice(0, 8).map(([t, i]) => ({ ticker: t, ...i })));
  }, [searchQ, pickedStock]);

  useEffect(() => {
    const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setSearchRes([]); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const price = (t) => { const h = priceData[t]; return h?.length ? h[h.length - 1].price : ALL_STOCKS[t]?.base || 0; };
  const ret30 = (t) => { const h = priceData[t]; if (!h || h.length < 30) return 0; return ((h[h.length-1].price - h[h.length-30].price) / h[h.length-30].price) * 100; };

  const totalVal = holdings.reduce((s, h) => s + price(h.ticker) * h.shares, 0);
  const totalCost = holdings.reduce((s, h) => { const h2 = priceData[h.ticker]; return s + (h2?.length ? h2[0].price : ALL_STOCKS[h.ticker]?.base || 0) * h.shares; }, 0);
  const totRet = totalCost > 0 ? ((totalVal - totalCost) / totalCost) * 100 : 0;
  const totPnL = totalVal - totalCost;

  const portHistory = (() => {
    if (!Object.keys(priceData).length || !holdings.length) return [];
    return Array.from({ length: 91 }, (_, i) => {
      let v = 0;
      holdings.forEach(h => { const hh = priceData[h.ticker]; if (hh?.[i]) v += hh[i].price * h.shares; });
      return { date: priceData[holdings[0].ticker]?.[i]?.date || "", value: parseFloat(v.toFixed(2)) };
    });
  })();

  const sharpe = (() => {
    if (portHistory.length < 2) return "—";
    const r = portHistory.slice(1).map((d, i) => (d.value - portHistory[i].value) / portHistory[i].value);
    const avg = r.reduce((a, b) => a + b, 0) / r.length;
    const std = Math.sqrt(r.reduce((a, b) => a + (b - avg) ** 2, 0) / r.length);
    return std > 0 ? (((avg * 252) - 0.053) / (std * Math.sqrt(252))).toFixed(2) : "—";
  })();

  const maxDD = (() => {
    let peak = -Infinity, dd = 0;
    portHistory.forEach(d => { if (d.value > peak) peak = d.value; const x = (peak - d.value) / peak; if (x > dd) dd = x; });
    return (dd * 100).toFixed(2);
  })();

  const sectors = (() => {
    const s = {};
    holdings.forEach(h => { const sec = ALL_STOCKS[h.ticker]?.sector || "Other"; s[sec] = (s[sec] || 0) + price(h.ticker) * h.shares; });
    return Object.entries(s).map(([name, v]) => ({ name, value: parseFloat(((v / totalVal) * 100).toFixed(1)) }));
  })();

  const addHolding = () => {
    if (!pickedStock) { setAddErr("Select a stock from results."); return; }
    if (!newShares || isNaN(+newShares) || +newShares <= 0) { setAddErr("Enter a valid share count."); return; }
    if (holdings.find(h => h.ticker === pickedStock.ticker)) { setAddErr(`${pickedStock.ticker} already in portfolio — use EDIT to change shares.`); return; }
    setHoldings([...holdings, { ticker: pickedStock.ticker, shares: parseFloat(newShares) }]);
    setSearchQ(""); setNewShares(""); setPickedStock(null); setSearchRes([]); setAddErr("");
  };

  const removeH = (t) => { setHoldings(holdings.filter(h => h.ticker !== t)); if (selectedTicker === t) setSelectedTicker(holdings.find(h => h.ticker !== t)?.ticker || null); };
  const startEdit = (t, s) => { setEditingTicker(t); setEditShares(String(s)); };
  const saveEdit = (t) => { if (!editShares || isNaN(+editShares) || +editShares <= 0) return; setHoldings(holdings.map(h => h.ticker === t ? { ...h, shares: parseFloat(editShares) } : h)); setEditingTicker(null); setEditShares(""); };

  return (
    <div style={{ minHeight: "100vh", background: "#050507", color: "#e0e0e0", fontFamily: "'DM Mono', monospace" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Mono:wght@300;400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:#1a1a1a}
        .rh:hover{background:rgba(255,255,255,0.035)!important;cursor:pointer}
        .tb{background:none;border:none;cursor:pointer;padding:7px 16px;border-radius:6px;font-family:'DM Mono',monospace;font-size:11px;letter-spacing:2px;text-transform:uppercase;transition:all .2s}
        .tb.on{background:rgba(0,255,136,0.09);color:#00ff88}.tb:not(.on){color:#333}.tb:not(.on):hover{color:#666}
        .inp{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:8px;color:#e0e0e0;padding:9px 13px;font-family:'DM Mono',monospace;font-size:13px;outline:none;transition:border .2s}
        .inp:focus{border-color:rgba(0,255,136,0.3)}.inp::placeholder{color:#2a2a2a}
        .abtn{background:rgba(0,255,136,0.09);border:1px solid rgba(0,255,136,0.22);color:#00ff88;border-radius:8px;padding:9px 20px;cursor:pointer;font-family:'DM Mono',monospace;font-size:11px;letter-spacing:1.5px;transition:all .2s;white-space:nowrap}
        .abtn:hover{background:rgba(0,255,136,0.18)}.abtn:disabled{opacity:.25;cursor:not-allowed}
        .ebtn{background:none;border:1px solid rgba(255,255,255,0.07);color:#3a3a3a;cursor:pointer;font-size:10px;padding:3px 8px;border-radius:4px;transition:all .2s;font-family:'DM Mono',monospace;letter-spacing:1px}
        .ebtn:hover{border-color:rgba(0,255,136,0.25);color:#00ff88}
        .sbtn{background:rgba(0,255,136,0.09);border:1px solid rgba(0,255,136,0.25);color:#00ff88;cursor:pointer;font-size:10px;padding:3px 10px;border-radius:4px;font-family:'DM Mono',monospace}
        .rbtn{background:none;border:none;color:#222;cursor:pointer;font-size:18px;padding:2px 8px;border-radius:4px;transition:all .2s;line-height:1}
        .rbtn:hover{color:#ff4466;background:rgba(255,68,102,0.08)}
        .chip{padding:5px 12px;border-radius:6px;font-size:11px;cursor:pointer;border:1px solid transparent;transition:all .15s;letter-spacing:.5px}
        .chip.on{border-color:rgba(0,255,136,0.35);background:rgba(0,255,136,0.07);color:#00ff88}
        .chip:not(.on){border-color:rgba(255,255,255,0.05);color:#3a3a3a}.chip:not(.on):hover{color:#777;border-color:rgba(255,255,255,0.12)}
        .drop{position:absolute;top:calc(100% + 6px);left:0;right:0;background:#0c0c10;border:1px solid rgba(255,255,255,0.09);border-radius:10px;z-index:200;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.7)}
        .ditem{padding:9px 14px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.04);transition:background .1s}
        .ditem:hover{background:rgba(255,255,255,0.05)}.ditem:last-child{border-bottom:none}
        @keyframes fu{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}.fu{animation:fu .3s ease forwards}
        @keyframes pk{0%,100%{opacity:1}50%{opacity:.25}}.ld{display:inline-block;width:5px;height:5px;border-radius:50%;background:#00ff88;animation:pk 2.2s infinite;margin-right:6px}
      `}</style>

      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "16px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <span style={{ fontSize: "18px", fontWeight: "800", fontFamily: "'Syne', sans-serif" }}>PORT<span style={{ color: "#00ff88" }}>FOLIO</span></span>
          <span style={{ fontSize: "9px", color: "#222", letterSpacing: "3px", textTransform: "uppercase" }}>Analytics Dashboard</span>
        </div>
        <div style={{ fontSize: "10px", color: "#222", display: "flex", alignItems: "center" }}>
          <span className="ld" />SIMULATED · {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
        </div>
      </div>

      <div style={{ padding: "24px 32px", maxWidth: "1400px", margin: "0 auto" }}>
        {/* Tabs */}
        <div style={{ display: "flex", gap: "2px", marginBottom: "24px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "8px", padding: "3px", width: "fit-content" }}>
          {["overview", "holdings", "analysis"].map(t => <button key={t} className={`tb ${activeTab === t ? "on" : ""}`} onClick={() => setActiveTab(t)}>{t}</button>)}
        </div>

        {/* ── OVERVIEW ── */}
        {activeTab === "overview" && (
          <div className="fu">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "12px", marginBottom: "20px" }}>
              <StatCard label="Portfolio Value" value={`$${totalVal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} sub={`${holdings.length} positions`} />
              <StatCard label="Total Return" value={`${totRet >= 0 ? "+" : ""}${totRet.toFixed(2)}%`} sub={`$${totPnL >= 0 ? "+" : ""}${totPnL.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} positive={totRet >= 0} />
              <StatCard label="Sharpe Ratio" value={sharpe} sub="risk-adjusted return" positive={parseFloat(sharpe) > 1} />
              <StatCard label="Max Drawdown" value={`-${maxDD}%`} sub="90-day window" positive={false} />
            </div>

            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "12px", padding: "22px", marginBottom: "18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
                <div>
                  <div style={{ fontSize: "9px", color: "#333", letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "5px" }}>Portfolio · 90-Day Window</div>
                  <div style={{ fontSize: "28px", fontFamily: "'Syne', sans-serif", fontWeight: "700", letterSpacing: "-1px" }}>${totalVal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "18px", fontFamily: "'Syne', sans-serif", fontWeight: "700", color: totRet >= 0 ? "#00ff88" : "#ff4466" }}>{totRet >= 0 ? "▲" : "▼"} {Math.abs(totRet).toFixed(2)}%</div>
                  <div style={{ fontSize: "10px", color: "#2a2a2a", marginTop: "3px" }}>vs. start of window</div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={190}>
                <AreaChart data={portHistory}>
                  <defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#00ff88" stopOpacity={0.15} /><stop offset="100%" stopColor="#00ff88" stopOpacity={0} /></linearGradient></defs>
                  <XAxis dataKey="date" tick={{ fill: "#252525", fontSize: 10, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} interval={14} />
                  <YAxis tick={{ fill: "#252525", fontSize: 10, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip content={<CTip />} />
                  <Area type="monotone" dataKey="value" stroke="#00ff88" strokeWidth={2} fill="url(#pg)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "12px", padding: "20px" }}>
                <div style={{ fontSize: "9px", color: "#333", letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "16px" }}>Sector Allocation</div>
                <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                  <PieChart width={120} height={120}><Pie data={sectors} cx={55} cy={55} innerRadius={36} outerRadius={55} dataKey="value" strokeWidth={0}>{sectors.map((e, i) => <Cell key={i} fill={SECTOR_COLORS[e.name] || COLOR_ARR[i % COLOR_ARR.length]} opacity={0.9} />)}</Pie></PieChart>
                  <div style={{ flex: 1 }}>
                    {sectors.map((s, i) => (
                      <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", alignItems: "center" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <div style={{ width: "6px", height: "6px", borderRadius: "2px", background: SECTOR_COLORS[s.name] || COLOR_ARR[i % COLOR_ARR.length] }} />
                          <span style={{ fontSize: "11px", color: "#666" }}>{s.name}</span>
                        </div>
                        <span style={{ fontSize: "11px", color: "#aaa" }}>{s.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "12px", padding: "20px" }}>
                <div style={{ fontSize: "9px", color: "#333", letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "16px" }}>Position Weights</div>
                {holdings.slice(0, 9).map((h, i) => {
                  const pct = totalVal > 0 ? (price(h.ticker) * h.shares / totalVal) * 100 : 0;
                  return (
                    <div key={h.ticker} style={{ marginBottom: "11px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                        <span style={{ fontSize: "11px", color: "#666" }}>{h.ticker}</span>
                        <span style={{ fontSize: "11px", color: "#999" }}>{pct.toFixed(1)}%</span>
                      </div>
                      <div style={{ height: "3px", background: "rgba(255,255,255,0.04)", borderRadius: "2px" }}>
                        <div style={{ height: "100%", width: `${pct}%`, background: COLOR_ARR[i % COLOR_ARR.length], borderRadius: "2px", transition: "width .5s" }} />
                      </div>
                    </div>
                  );
                })}
                {holdings.length > 9 && <div style={{ fontSize: "10px", color: "#2a2a2a" }}>+{holdings.length - 9} more</div>}
              </div>
            </div>
          </div>
        )}

        {/* ── HOLDINGS ── */}
        {activeTab === "holdings" && (
          <div className="fu">
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "12px", padding: "20px", marginBottom: "16px" }}>
              <div style={{ fontSize: "9px", color: "#333", letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "14px" }}>Add Position · {Object.keys(ALL_STOCKS).length} stocks available</div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "flex-start" }}>
                <div style={{ position: "relative", flex: "1", minWidth: "240px" }} ref={dropRef}>
                  <input className="inp" style={{ width: "100%" }}
                    placeholder="Search by ticker or company name..."
                    value={pickedStock ? `${pickedStock.ticker} — ${pickedStock.name}` : searchQ}
                    onChange={e => { setPickedStock(null); setSearchQ(e.target.value); }}
                    onFocus={() => { if (pickedStock) { setPickedStock(null); setSearchQ(""); } }}
                  />
                  {searchRes.length > 0 && !pickedStock && (
                    <div className="drop">
                      {searchRes.map(r => (
                        <div key={r.ticker} className="ditem" onClick={() => { setPickedStock(r); setSearchRes([]); setSearchQ(""); }}>
                          <div><span style={{ color: "#00ff88", fontWeight: "600", fontSize: "13px" }}>{r.ticker}</span><span style={{ color: "#444", fontSize: "12px", marginLeft: "10px" }}>{r.name}</span></div>
                          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                            <span style={{ fontSize: "9px", color: "#2a2a2a", background: "rgba(255,255,255,0.04)", padding: "2px 6px", borderRadius: "4px" }}>{r.sector}</span>
                            <span style={{ fontSize: "12px", color: "#555" }}>${r.base.toLocaleString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <input className="inp" style={{ width: "130px" }} placeholder="# Shares" value={newShares} onChange={e => setNewShares(e.target.value)} type="number" min="0.01" step="0.01" onKeyDown={e => e.key === "Enter" && addHolding()} />
                <button className="abtn" onClick={addHolding} disabled={!pickedStock || !newShares}>+ ADD POSITION</button>
              </div>
              {addErr && <div style={{ color: "#ff4466", fontSize: "11px", marginTop: "9px" }}>{addErr}</div>}
              {pickedStock && <div style={{ marginTop: "9px", fontSize: "11px", color: "#00ff88", background: "rgba(0,255,136,0.05)", border: "1px solid rgba(0,255,136,0.12)", borderRadius: "6px", padding: "7px 12px", display: "inline-block" }}>✓ {pickedStock.ticker} · {pickedStock.name} · ~${pickedStock.base.toLocaleString()}/share</div>}
            </div>

            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "12px", overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "80px 1.4fr 1fr 1fr 1fr 1fr 140px 52px", padding: "11px 18px", borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: "9px", color: "#252525", letterSpacing: "2px", textTransform: "uppercase" }}>
                <span>Ticker</span><span>Company</span><span>Shares</span><span>Price</span><span>Value</span><span>30D Ret.</span><span>Edit Shares</span><span></span>
              </div>
              {holdings.length === 0 && <div style={{ padding: "44px", textAlign: "center", color: "#222", fontSize: "12px" }}>No positions yet. Add one above.</div>}
              {holdings.map(h => {
                const p = price(h.ticker), v = p * h.shares, r = ret30(h.ticker), info = ALL_STOCKS[h.ticker], isEd = editingTicker === h.ticker;
                return (
                  <div key={h.ticker} className="rh" onClick={() => { if (!isEd) { setSelectedTicker(h.ticker); setActiveTab("analysis"); } }}
                    style={{ display: "grid", gridTemplateColumns: "80px 1.4fr 1fr 1fr 1fr 1fr 140px 52px", padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,0.03)", alignItems: "center" }}>
                    <div><div style={{ fontWeight: "600", color: "#ddd", fontSize: "13px" }}>{h.ticker}</div><div style={{ fontSize: "9px", color: "#2a2a2a", marginTop: "2px" }}>{info?.sector}</div></div>
                    <div style={{ fontSize: "12px", color: "#555", paddingRight: "6px" }}>{info?.name}</div>
                    <div style={{ fontSize: "13px", color: "#aaa" }}>{h.shares.toLocaleString()}</div>
                    <div style={{ fontSize: "13px", color: "#aaa" }}>${p.toFixed(2)}</div>
                    <div style={{ fontSize: "13px", color: "#ddd", fontWeight: "500" }}>${v.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                    <div style={{ fontSize: "13px", color: r >= 0 ? "#00ff88" : "#ff4466", fontWeight: "500" }}>{r >= 0 ? "+" : ""}{r.toFixed(2)}%</div>
                    <div onClick={e => e.stopPropagation()} style={{ display: "flex", gap: "5px", alignItems: "center" }}>
                      {isEd ? (
                        <>
                          <input className="inp" value={editShares} onChange={e => setEditShares(e.target.value)} style={{ width: "68px", padding: "3px 8px", fontSize: "12px" }} type="number" min="0.01" autoFocus onKeyDown={e => { if (e.key === "Enter") saveEdit(h.ticker); if (e.key === "Escape") setEditingTicker(null); }} />
                          <button className="sbtn" onClick={() => saveEdit(h.ticker)}>SAVE</button>
                        </>
                      ) : (
                        <button className="ebtn" onClick={() => startEdit(h.ticker, h.shares)}>EDIT</button>
                      )}
                    </div>
                    <div onClick={e => e.stopPropagation()}><button className="rbtn" onClick={() => removeH(h.ticker)}>×</button></div>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: "8px", fontSize: "10px", color: "#1e1e1e" }}>Click any row → view analysis · EDIT to change shares · × to remove</div>
          </div>
        )}

        {/* ── ANALYSIS ── */}
        {activeTab === "analysis" && (
          <div className="fu">
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "22px" }}>
              {holdings.map(h => <button key={h.ticker} className={`chip ${selectedTicker === h.ticker ? "on" : ""}`} onClick={() => setSelectedTicker(h.ticker)}>{h.ticker}</button>)}
            </div>
            {selectedTicker && priceData[selectedTicker] && (() => {
              const hist = priceData[selectedTicker], p = price(selectedTicker);
              const prev = hist.length > 1 ? hist[hist.length - 2].price : p;
              const chg = p - prev, chgPct = (chg / prev) * 100;
              const info = ALL_STOCKS[selectedTicker], holding = holdings.find(h => h.ticker === selectedTicker);
              const rets = hist.slice(1).map((d, i) => (d.price - hist[i].price) / hist[i].price * 100);
              const avgR = rets.reduce((a, b) => a + b, 0) / rets.length;
              const stdR = Math.sqrt(rets.reduce((a, b) => a + (b - avgR) ** 2, 0) / rets.length);
              const hi = Math.max(...hist.map(d => d.price)), lo = Math.min(...hist.map(d => d.price));
              return (
                <>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "20px", flexWrap: "wrap", gap: "12px" }}>
                    <div>
                      <div style={{ fontSize: "34px", fontFamily: "'Syne', sans-serif", fontWeight: "800", letterSpacing: "-1.5px" }}>{selectedTicker}</div>
                      <div style={{ fontSize: "12px", color: "#3a3a3a", marginTop: "2px" }}>{info?.name} · {info?.sector}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "28px", fontFamily: "'Syne', sans-serif", fontWeight: "700" }}>${p.toFixed(2)}</div>
                      <div style={{ color: chg >= 0 ? "#00ff88" : "#ff4466", fontSize: "12px" }}>{chg >= 0 ? "▲" : "▼"} ${Math.abs(chg).toFixed(2)} ({chgPct >= 0 ? "+" : ""}{chgPct.toFixed(2)}%)</div>
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "10px", marginBottom: "18px" }}>
                    <StatCard label="90D High" value={`$${hi.toFixed(2)}`} />
                    <StatCard label="90D Low" value={`$${lo.toFixed(2)}`} />
                    <StatCard label="Daily Volatility" value={`${stdR.toFixed(3)}%`} sub="std dev of returns" />
                    <StatCard label="Position Value" value={`$${(p * (holding?.shares || 0)).toLocaleString(undefined, { maximumFractionDigits: 0 })}`} sub={`${holding?.shares} shares`} />
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "12px", padding: "22px", marginBottom: "16px" }}>
                    <div style={{ fontSize: "9px", color: "#333", letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "16px" }}>90-Day Price Chart — {selectedTicker}</div>
                    <ResponsiveContainer width="100%" height={190}>
                      <AreaChart data={hist}>
                        <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#00ccff" stopOpacity={0.15} /><stop offset="100%" stopColor="#00ccff" stopOpacity={0} /></linearGradient></defs>
                        <XAxis dataKey="date" tick={{ fill: "#252525", fontSize: 10, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} interval={14} />
                        <YAxis tick={{ fill: "#252525", fontSize: 10, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} domain={["auto", "auto"]} />
                        <Tooltip content={<CTip />} />
                        <Area type="monotone" dataKey="price" stroke="#00ccff" strokeWidth={2} fill="url(#sg)" dot={false} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "12px", padding: "20px" }}>
                    <div style={{ fontSize: "9px", color: "#333", letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "14px" }}>Daily Returns Distribution</div>
                    <ResponsiveContainer width="100%" height={110}>
                      <AreaChart data={rets.map((r, i) => ({ day: i, return: parseFloat(r.toFixed(3)) }))}>
                        <XAxis hide /><YAxis tick={{ fill: "#252525", fontSize: 10, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                        <Tooltip content={<CTip />} />
                        <Area type="monotone" dataKey="return" stroke="#ff9500" strokeWidth={1.5} fill="rgba(255,149,0,0.06)" dot={false} />
                      </AreaChart>
                    </ResponsiveContainer>
                    <div style={{ display: "flex", gap: "24px", marginTop: "12px", paddingTop: "12px", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
                      {[["Mean Daily Return", `${avgR >= 0 ? "+" : ""}${avgR.toFixed(4)}%`, avgR >= 0], ["Std Deviation", `${stdR.toFixed(4)}%`, undefined], ["Annualized Vol", `${(stdR * Math.sqrt(252)).toFixed(2)}%`, undefined]].map(([l, v, pos]) => (
                        <div key={l}><div style={{ fontSize: "9px", color: "#2a2a2a", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "4px" }}>{l}</div><div style={{ color: pos === undefined ? "#999" : pos ? "#00ff88" : "#ff4466", fontWeight: "600", fontSize: "13px" }}>{v}</div></div>
                      ))}
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
}
