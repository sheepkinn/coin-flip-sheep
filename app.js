const SIMPLE_INITIAL = 500000;
const COMPOUND_INITIAL = 100000;
const ANNUAL_RATE = 0.3;
const USD_CNY = 7.2;
const PLAYER_NAME = "hajimi";
const FORBES_API =
  "https://www.forbes.com/forbesapi/person/rtb/0/position/true.json?fields=rank,personName,source,countryOfCitizenship,finalWorth&limit=100";

const FALLBACK_FORBES = [
  { rank: 1, personName: "Elon Musk", source: "Tesla, SpaceX", countryOfCitizenship: "United States", finalWorth: 827680.766 },
  { rank: 2, personName: "Larry Page", source: "Google", countryOfCitizenship: "United States", finalWorth: 311484.383 },
  { rank: 3, personName: "Sergey Brin", source: "Google", countryOfCitizenship: "United States", finalWorth: 287249.491 },
  { rank: 4, personName: "Jeff Bezos", source: "Amazon", countryOfCitizenship: "United States", finalWorth: 273427.637 },
  { rank: 5, personName: "Larry Ellison", source: "Oracle", countryOfCitizenship: "United States", finalWorth: 239605.785 },
  { rank: 6, personName: "Mark Zuckerberg", source: "Facebook", countryOfCitizenship: "United States", finalWorth: 209443.611 },
  { rank: 7, personName: "Michael Dell", source: "Dell Technologies", countryOfCitizenship: "United States", finalWorth: 201389.878 },
  { rank: 8, personName: "Jensen Huang", source: "Semiconductors", countryOfCitizenship: "United States", finalWorth: 186004.242 },
  { rank: 9, personName: "Bernard Arnault & family", source: "LVMH", countryOfCitizenship: "France", finalWorth: 146897.359 },
  { rank: 10, personName: "Warren Buffett", source: "Berkshire Hathaway", countryOfCitizenship: "United States", finalWorth: 143789.67 },
  { rank: 11, personName: "Rob Walton & family", source: "Walmart", countryOfCitizenship: "United States", finalWorth: 139013.178 },
  { rank: 12, personName: "Jim Walton & family", source: "Walmart", countryOfCitizenship: "United States", finalWorth: 136302.506 },
  { rank: 13, personName: "Steve Ballmer", source: "Microsoft", countryOfCitizenship: "United States", finalWorth: 132870.557 },
  { rank: 14, personName: "Amancio Ortega", source: "Zara", countryOfCitizenship: "Spain", finalWorth: 132384.138 },
  { rank: 15, personName: "Alice Walton", source: "Walmart", countryOfCitizenship: "United States", finalWorth: 127275.512 },
  { rank: 16, personName: "Carlos Slim Helu & family", source: "Telecom", countryOfCitizenship: "Mexico", finalWorth: 123976.487 },
  { rank: 17, personName: "Changpeng Zhao", source: "Cryptocurrency exchange", countryOfCitizenship: "Canada", finalWorth: 111621.276 },
  { rank: 18, personName: "Michael Bloomberg", source: "Bloomberg LP", countryOfCitizenship: "United States", finalWorth: 109419.0 },
  { rank: 19, personName: "Bill Gates", source: "Microsoft", countryOfCitizenship: "United States", finalWorth: 102727.44 },
  { rank: 20, personName: "Thomas Peterffy", source: "Discount brokerage", countryOfCitizenship: "United States", finalWorth: 93966.575 },
  { rank: 21, personName: "Mukesh Ambani", source: "Diversified", countryOfCitizenship: "India", finalWorth: 91917.149 },
  { rank: 22, personName: "Francoise Bettencourt Meyers & family", source: "L'Oréal", countryOfCitizenship: "France", finalWorth: 90671.766 },
  { rank: 23, personName: "Giancarlo Devasini", source: "Cryptocurrency", countryOfCitizenship: "Italy", finalWorth: 89300.0 },
  { rank: 24, personName: "Gautam Adani", source: "Infrastructure, commodities", countryOfCitizenship: "India", finalWorth: 81683.896 },
  { rank: 25, personName: "Julia Koch & family", source: "Koch, Inc.", countryOfCitizenship: "United States", finalWorth: 81190.0 },
  { rank: 26, personName: "Masayoshi Son", source: "Telecom, Investments", countryOfCitizenship: "Japan", finalWorth: 80046.199 },
  { rank: 27, personName: "Charles Koch & family", source: "Koch, Inc.", countryOfCitizenship: "United States", finalWorth: 73790.0 },
  { rank: 28, personName: "Zhang Yiming", source: "TikTok", countryOfCitizenship: "China", finalWorth: 69300.0 },
  { rank: 29, personName: "Jeff Yass", source: "Trading, investments", countryOfCitizenship: "United States", finalWorth: 67435.0 },
  { rank: 30, personName: "Tadashi Yanai & family", source: "Fashion retail", countryOfCitizenship: "Japan", finalWorth: 64955.537 },
  { rank: 31, personName: "Robin Zeng", source: "Batteries", countryOfCitizenship: "Hong Kong", finalWorth: 64147.528 },
  { rank: 32, personName: "Germán Larrea Mota Velasco & family", source: "Mining", countryOfCitizenship: "Mexico", finalWorth: 62797.475 },
  { rank: 33, personName: "Zhong Shanshan", source: "Beverages, pharmaceuticals", countryOfCitizenship: "China", finalWorth: 61673.034 },
  { rank: 34, personName: "Dieter Schwarz", source: "Retail", countryOfCitizenship: "Germany", finalWorth: 59885.634 },
  { rank: 35, personName: "Ken Griffin", source: "Hedge funds", countryOfCitizenship: "United States", finalWorth: 50774.499 },
  { rank: 36, personName: "Li Ka-shing", source: "Diversified", countryOfCitizenship: "Hong Kong", finalWorth: 50212.071 },
  { rank: 37, personName: "Iris Fontbona & family", source: "Mining", countryOfCitizenship: "Chile", finalWorth: 48704.739 },
  { rank: 38, personName: "Giovanni Ferrero", source: "Nutella, chocolates", countryOfCitizenship: "Italy", finalWorth: 47892.6 },
  { rank: 39, personName: "Ma Huateng", source: "Online games", countryOfCitizenship: "China", finalWorth: 46950.958 },
  { rank: 40, personName: "Lukas Walton", source: "Walmart", countryOfCitizenship: "United States", finalWorth: 46789.912 },
  { rank: 41, personName: "Jacqueline Mars", source: "Candy, pet food", countryOfCitizenship: "United States", finalWorth: 45830.666 },
  { rank: 41, personName: "John Mars", source: "Candy, pet food", countryOfCitizenship: "United States", finalWorth: 45830.666 },
  { rank: 43, personName: "Mark Mateschitz", source: "Red Bull", countryOfCitizenship: "Austria", finalWorth: 44979.123 },
  { rank: 44, personName: "Gianluigi Aponte", source: "Shipping", countryOfCitizenship: "Switzerland", finalWorth: 44144.001 },
  { rank: 44, personName: "Rafaela Aponte-Diamant", source: "Shipping", countryOfCitizenship: "Switzerland", finalWorth: 44144.001 },
  { rank: 46, personName: "Andrea Pignataro", source: "Financial software", countryOfCitizenship: "Italy", finalWorth: 41872.535 },
  { rank: 47, personName: "Eric Schmidt", source: "Google", countryOfCitizenship: "United States", finalWorth: 41731.521 },
  { rank: 48, personName: "Abigail Johnson", source: "Fidelity", countryOfCitizenship: "United States", finalWorth: 40453.462 },
  { rank: 49, personName: "Klaus-Michael Kuehne", source: "Shipping", countryOfCitizenship: "Germany", finalWorth: 39646.904 },
  { rank: 50, personName: "Stephen Schwarzman", source: "Investments", countryOfCitizenship: "United States", finalWorth: 39544.141 },
  { rank: 51, personName: "Alain Wertheimer", source: "Chanel", countryOfCitizenship: "France", finalWorth: 39418.912 },
  { rank: 51, personName: "Gerard Wertheimer", source: "Chanel", countryOfCitizenship: "France", finalWorth: 39418.912 },
  { rank: 53, personName: "Henry Samueli", source: "Semiconductors", countryOfCitizenship: "United States", finalWorth: 38891.326 },
  { rank: 54, personName: "William Ding", source: "Online games", countryOfCitizenship: "China", finalWorth: 38354.655 },
  { rank: 55, personName: "Savitri Jindal & family", source: "Steel", countryOfCitizenship: "India", finalWorth: 38255.993 },
  { rank: 56, personName: "Jean-Louis van der Velde", source: "Cryptocurrency", countryOfCitizenship: "Netherlands", finalWorth: 38000.0 },
  { rank: 56, personName: "Paolo Ardoino", source: "Cryptocurrency", countryOfCitizenship: "Italy", finalWorth: 38000.0 },
  { rank: 58, personName: "Alexey Mordashov & family", source: "Steel, investments", countryOfCitizenship: "Russia", finalWorth: 36897.793 },
  { rank: 59, personName: "Len Blavatnik", source: "Music, chemicals", countryOfCitizenship: "United States", finalWorth: 35283.487 },
  { rank: 60, personName: "Idan Ofer", source: "Shipping", countryOfCitizenship: "Israel", finalWorth: 34857.208 },
  { rank: 61, personName: "Miriam Adelson & family", source: "Casinos", countryOfCitizenship: "United States", finalWorth: 34683.433 },
  { rank: 62, personName: "He Xiangjian & family", source: "Home appliances", countryOfCitizenship: "China", finalWorth: 34594.888 },
  { rank: 63, personName: "Eyal Ofer", source: "Real estate, shipping", countryOfCitizenship: "Israel", finalWorth: 34291.429 },
  { rank: 64, personName: "Pham Nhat Vuong", source: "Diversified", countryOfCitizenship: "Vietnam", finalWorth: 33942.86 },
  { rank: 65, personName: "Chen Tianshi", source: "Semiconductors", countryOfCitizenship: "China", finalWorth: 33894.563 },
  { rank: 66, personName: "Eduardo Saverin", source: "Facebook", countryOfCitizenship: "Brazil", finalWorth: 33865.505 },
  { rank: 67, personName: "Jay Y. Lee", source: "Samsung", countryOfCitizenship: "South Korea", finalWorth: 33767.458 },
  { rank: 68, personName: "Colin Huang", source: "E-commerce", countryOfCitizenship: "China", finalWorth: 33312.251 },
  { rank: 69, personName: "MacKenzie Scott", source: "Amazon", countryOfCitizenship: "United States", finalWorth: 33138.758 },
  { rank: 70, personName: "Lyndal Stephens Greth & family", source: "Oil & gas", countryOfCitizenship: "United States", finalWorth: 32765.378 },
  { rank: 71, personName: "Aliko Dangote", source: "Cement, sugar", countryOfCitizenship: "Nigeria", finalWorth: 32752.384 },
  { rank: 72, personName: "Marilyn Simons & family", source: "Hedge funds", countryOfCitizenship: "United States", finalWorth: 32548.96 },
  { rank: 73, personName: "Andreas von Bechtolsheim & family", source: "Google", countryOfCitizenship: "Germany", finalWorth: 31963.482 },
  { rank: 74, personName: "Thomas Frist Jr & family", source: "Hospitals", countryOfCitizenship: "United States", finalWorth: 31719.144 },
  { rank: 75, personName: "Robert Pera", source: "Wireless networking", countryOfCitizenship: "United States", finalWorth: 31674.244 },
  { rank: 76, personName: "Lakshmi Mittal", source: "Steel", countryOfCitizenship: "India", finalWorth: 31161.739 },
  { rank: 77, personName: "Elaine Marshall & family", source: "Koch Inc.", countryOfCitizenship: "United States", finalWorth: 30930.0 },
  { rank: 78, personName: "Michal Strnad", source: "Defense Contracting", countryOfCitizenship: "Czech Republic", finalWorth: 30561.713 },
  { rank: 79, personName: "Melinda French Gates", source: "Microsoft", countryOfCitizenship: "United States", finalWorth: 29830.278 },
  { rank: 80, personName: "Vladimir Potanin", source: "Metals", countryOfCitizenship: "Russia", finalWorth: 29740.299 },
  { rank: 81, personName: "Vagit Alekperov", source: "Oil", countryOfCitizenship: "Russia", finalWorth: 29475.064 },
  { rank: 82, personName: "Huang Shilin", source: "Batteries", countryOfCitizenship: "China", finalWorth: 29368.065 },
  { rank: 83, personName: "Zheng Shuliang & family", source: "Aluminum products", countryOfCitizenship: "China", finalWorth: 28564.706 },
  { rank: 84, personName: "Peter Thiel", source: "Facebook, investments", countryOfCitizenship: "United States", finalWorth: 28392.891 },
  { rank: 85, personName: "Leonid Mikhelson & family", source: "Gas, chemicals", countryOfCitizenship: "Russia", finalWorth: 28301.37 },
  { rank: 86, personName: "Jack Ma", source: "E-commerce", countryOfCitizenship: "China", finalWorth: 27869.089 },
  { rank: 87, personName: "Vinod Adani", source: "Infrastructure, commodities", countryOfCitizenship: "Cyprus", finalWorth: 27567.867 },
  { rank: 88, personName: "Reinhold Wuerth & family", source: "Fasteners", countryOfCitizenship: "Germany", finalWorth: 27251.631 },
  { rank: 89, personName: "John Tu", source: "Computer hardware", countryOfCitizenship: "United States", finalWorth: 27250.373 },
  { rank: 90, personName: "David Sun", source: "Computer hardware", countryOfCitizenship: "United States", finalWorth: 27226.583 },
  { rank: 91, personName: "Susanne Klatten", source: "BMW, pharmaceuticals", countryOfCitizenship: "Germany", finalWorth: 27067.118 },
  { rank: 92, personName: "Stefan Quandt", source: "BMW", countryOfCitizenship: "Germany", finalWorth: 26830.436 },
  { rank: 93, personName: "François Pinault & family", source: "Luxury goods", countryOfCitizenship: "France", finalWorth: 26739.893 },
  { rank: 94, personName: "Cyrus Poonawalla", source: "Vaccines", countryOfCitizenship: "India", finalWorth: 26393.768 },
  { rank: 95, personName: "Wang Weixiu & family", source: "Machinery", countryOfCitizenship: "China", finalWorth: 26086.305 },
  { rank: 96, personName: "Rick Cohen & family", source: "Warehouse automation", countryOfCitizenship: "United States", finalWorth: 26015.232 },
  { rank: 97, personName: "Dilip Shanghvi", source: "Pharmaceuticals", countryOfCitizenship: "India", finalWorth: 26005.883 },
  { rank: 98, personName: "Phil Knight & family", source: "Nike", countryOfCitizenship: "United States", finalWorth: 25781.282 },
  { rank: 99, personName: "Israel Englander", source: "Hedge funds", countryOfCitizenship: "United States", finalWorth: 25766.5 },
  { rank: 100, personName: "Vicky Safra & family", source: "Banking", countryOfCitizenship: "Greece", finalWorth: 25719.936 },
];

const MILESTONES = [
  { id: "birkin", label: "爱马仕 Birkin", amount: 600000 },
  { id: "couture", label: "高定礼服", amount: 700000 },
  { id: "rolex", label: "劳力士", amount: 800000 },
  { id: "patek", label: "百达翡丽", amount: 900000 },
  { id: "porsche", label: "保时捷", amount: 1000000 },
  { id: "jewelry", label: "私人珠宝收藏", amount: 1500000 },
  { id: "maybach", label: "迈巴赫", amount: 2500000 },
  { id: "ferrari", label: "法拉利", amount: 5000000 },
  { id: "lamborghini", label: "兰博基尼", amount: 6000000 },
  { id: "bugatti", label: "布加迪", amount: 40000000 },
  { id: "tomson", label: "汤臣一品", amount: 100000000 },
  { id: "jet", label: "私人飞机", amount: 200000000 },
  { id: "yacht", label: "豪华游艇", amount: 300000000 },
  { id: "gulfstream", label: "湾流 G650", amount: 500000000 },
  { id: "penthouse", label: "曼哈顿顶层公寓", amount: 800000000 },
  { id: "island", label: "私人岛屿", amount: 1000000000 },
  { id: "superyacht", label: "超级游艇", amount: 2000000000 },
];

const els = {
  simpleAmount: document.querySelector("#simpleAmount"),
  compoundAmount: document.querySelector("#compoundAmount"),
  highestAmount: document.querySelector("#highestAmount"),
  clickCount: document.querySelector("#clickCount"),
  yearLabel: document.querySelector("#yearLabel"),
  winnerBanner: document.querySelector("#winnerBanner"),
  coinButton: document.querySelector("#coinButton"),
  autoButton: document.querySelector("#autoButton"),
  autoStatus: document.querySelector("#autoStatus"),
  formulaButton: document.querySelector("#formulaButton"),
  resetAllButton: document.querySelector("#resetAllButton"),
  simpleFormulaLog: document.querySelector("#simpleFormulaLog"),
  compoundFormulaLog: document.querySelector("#compoundFormulaLog"),
  forbesList: document.querySelector("#forbesList"),
  forbesFullList: document.querySelector("#forbesFullList"),
  forbesStamp: document.querySelector("#forbesStamp"),
  myRankSummary: document.querySelector("#myRankSummary"),
  modalRankSummary: document.querySelector("#modalRankSummary"),
  toggleForbes: document.querySelector("#toggleForbes"),
  forbesModal: document.querySelector("#forbesModal"),
  closeForbes: document.querySelector("#closeForbes"),
  milestoneRail: document.querySelector("#milestoneRail"),
  toastStack: document.querySelector("#toastStack"),
  purchaseModal: document.querySelector("#purchaseModal"),
  purchaseItem: document.querySelector("#purchaseItem"),
  purchasePrice: document.querySelector("#purchasePrice"),
  spaceModal: document.querySelector("#spaceModal"),
  closeSpace: document.querySelector("#closeSpace"),
  gpuModal: document.querySelector("#gpuModal"),
  closeGpu: document.querySelector("#closeGpu"),
  dealModal: document.querySelector("#dealModal"),
  dealCountdown: document.querySelector("#dealCountdown"),
  allInButton: document.querySelector("#allInButton"),
  loadingModal: document.querySelector("#loadingModal"),
  warningModal: document.querySelector("#warningModal"),
  restartButton: document.querySelector("#restartButton"),
};

const state = {
  clicks: 0,
  simple: SIMPLE_INITIAL,
  compound: COMPOUND_INITIAL,
  highest: SIMPLE_INITIAL,
  forbes: FALLBACK_FORBES,
  milestoneHits: new Set(),
  rankHits: new Set(),
  autoTimer: null,
  autoRemaining: 10,
  dealShown: false,
  pendingDeal: false,
  dealTimer: null,
  dealRemaining: 180,
  purchaseQueue: [],
  formulaVisible: false,
  wiped: false,
};

function formatRmb(value) {
  if (value >= 1e12) return `¥${trimNumber(value / 1e12)}万亿`;
  if (value >= 1e8) return `¥${trimNumber(value / 1e8)}亿`;
  if (value >= 1e4) return `¥${trimNumber(value / 1e4)}万`;
  return `¥${Math.round(value).toLocaleString("zh-CN")}`;
}

function formatUsdMillion(millions) {
  if (millions >= 1000) return `$${trimNumber(millions / 1000)}B`;
  return `$${trimNumber(millions)}M`;
}

function trimNumber(value) {
  return Number(value.toFixed(value >= 100 ? 1 : 2)).toLocaleString("zh-CN");
}

function currentWealth() {
  return Math.max(state.simple, state.compound);
}

function currentUsdMillions() {
  return currentWealth() / USD_CNY / 1000000;
}

function calculateWealth() {
  if (state.wiped) {
    state.simple = 1;
    state.compound = 1;
    return;
  }

  state.simple = SIMPLE_INITIAL * (1 + ANNUAL_RATE * state.clicks);
  state.compound = COMPOUND_INITIAL * Math.pow(1 + ANNUAL_RATE, state.clicks);
  state.highest = Math.max(state.highest, currentWealth());
}

function getRankInfo() {
  const worth = currentUsdMillions();
  const list = state.forbes;
  const slot = list.find((person) => worth >= person.finalWorth);
  const last = list[list.length - 1];

  if (!slot) {
    return {
      listed: false,
      rank: null,
      worth,
      gap: Math.max(0, last.finalWorth - worth),
      thresholdName: last.personName,
    };
  }

  return {
    listed: true,
    rank: slot.rank,
    worth,
    gap: 0,
    thresholdName: slot.personName,
  };
}

function updateDisplay() {
  calculateWealth();

  els.simpleAmount.textContent = formatRmb(state.simple);
  els.compoundAmount.textContent = formatRmb(state.compound);
  els.highestAmount.textContent = formatRmb(state.highest);
  els.clickCount.textContent = state.clicks.toLocaleString("zh-CN");
  els.yearLabel.textContent = `第 ${state.clicks.toLocaleString("zh-CN")} 年`;

  if (state.simple === state.compound) {
    els.winnerBanner.textContent = "单利和复利持平";
  } else {
    const winner = state.simple > state.compound ? "单利" : "复利";
    const gap = Math.abs(state.simple - state.compound);
    els.winnerBanner.textContent = `${winner}更多 · 领先 ${formatRmb(gap)}`;
  }

  renderForbes();
  checkMilestones();
  updateRankSummary();
  renderInlineFormulaLogs();
}

function renderForbes() {
  els.forbesList.innerHTML = getForbesDisplayList(10).map(renderForbesRow).join("");
  els.forbesFullList.innerHTML = getForbesDisplayList(100).map(renderForbesRow).join("");
}

function getForbesDisplayList(limit) {
  const worth = currentUsdMillions();
  const insertionIndex = state.forbes.findIndex((person) => worth >= person.finalWorth);
  const originalRows = state.forbes.map((person) => ({ ...person, isPlayer: false }));

  if (insertionIndex === -1 || insertionIndex >= limit) {
    return originalRows.slice(0, limit).map((person, index) => ({ ...person, displayRank: index + 1 }));
  }

  const player = {
    rank: insertionIndex + 1,
    displayRank: insertionIndex + 1,
    personName: PLAYER_NAME,
    source: "金币点击器",
    countryOfCitizenship: "hajimi 宇宙",
    finalWorth: worth,
    isPlayer: true,
  };

  return [
    ...originalRows.slice(0, insertionIndex),
    player,
    ...originalRows.slice(insertionIndex, limit - 1),
  ].map((person, index) => ({ ...person, displayRank: index + 1 }));
}

function renderForbesRow(person) {
  const rowClass = person.isPlayer ? "forbes-row player-row" : "forbes-row";
  const name = person.isPlayer
    ? `${escapeHtml(person.personName)} <span class="crown-mark">👑</span>`
    : escapeHtml(person.personName);

  return `
    <li class="${rowClass}">
      <span class="forbes-rank">#${person.displayRank ?? person.rank}</span>
      <span>
        <strong class="forbes-name">${name}</strong>
        <span class="forbes-source">${escapeHtml(person.source)} · ${escapeHtml(person.countryOfCitizenship)}</span>
      </span>
      <strong class="forbes-worth">${formatUsdMillion(person.finalWorth)}</strong>
    </li>
  `;
}

function updateRankSummary() {
  const info = getRankInfo();
  const worthText = formatUsdMillion(info.worth);
  let text;

  if (info.listed) {
    text = `hajimi 当前约 ${worthText}，已进入前 100，当前约第 ${info.rank} 名。`;
  } else {
    text = `hajimi 当前约 ${worthText}，暂未进入前 100；距离第 100 名 ${info.thresholdName} 还差 ${formatUsdMillion(info.gap)}。`;
  }

  els.myRankSummary.textContent = text;
  els.modalRankSummary.textContent = `${text} 金额按 1 USD ≈ ${USD_CNY} RMB 估算。`;
  checkRankAlerts(info);
}

function checkMilestones() {
  MILESTONES.forEach((item) => {
    if (state.highest >= item.amount && !state.milestoneHits.has(item.id)) {
      state.milestoneHits.add(item.id);
      const message = `最高资产已够买${item.label}（约 ${formatRmb(item.amount)}）`;
      addMilestone(message);
      queuePurchaseAlert(item);
    }
  });
}

function checkRankAlerts(info) {
  if (!info.listed) return;

  if (info.rank <= 100 && !state.rankHits.has("top100")) {
    state.rankHits.add("top100");
    showToast("恭喜进入 Forbes 前 100！");
  }

  if (info.rank <= 10 && !state.rankHits.has("top10")) {
    state.rankHits.add("top10");
    showToast("恭喜进入 Forbes 前 10！");
    showGpuGift();
  }

  if (info.rank <= 3 && !state.rankHits.has("top3")) {
    state.rankHits.add("top3");
    showSpaceInvite();
  }

  if (info.rank === 1 && !state.rankHits.has("top1")) {
    state.rankHits.add("top1");
    showToast("恭喜成为 Forbes 第 1！");
    if (els.spaceModal.hidden) {
      showDeal();
    } else {
      state.pendingDeal = true;
    }
  }
}

function addMilestone(message) {
  const pill = document.createElement("div");
  pill.className = "milestone-pill";
  pill.textContent = message;
  els.milestoneRail.prepend(pill);
  window.setTimeout(() => pill.remove(), 3000);
}

function queuePurchaseAlert(item) {
  state.purchaseQueue.push(item);
  if (els.purchaseModal.hidden) showNextPurchaseAlert();
}

function showNextPurchaseAlert() {
  const item = state.purchaseQueue.shift();
  if (!item) return;

  els.purchaseItem.textContent = item.label;
  els.purchasePrice.textContent = `当前资产已达到 ${formatRmb(item.amount)} 门槛，点击任意地方关闭`;
  els.purchaseModal.hidden = false;
}

function closePurchaseAlert() {
  els.purchaseModal.hidden = true;
  if (state.purchaseQueue.length > 0) {
    window.setTimeout(showNextPurchaseAlert, 120);
  }
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  els.toastStack.append(toast);
  window.setTimeout(() => toast.remove(), 4200);
}

function renderInlineFormulaLogs() {
  if (!state.formulaVisible) return;

  const years = [];
  for (let year = state.clicks; year >= Math.max(0, state.clicks - 4); year -= 1) {
    years.push(year);
  }

  els.simpleFormulaLog.innerHTML = years
    .map((year) => {
      const simple = SIMPLE_INITIAL * (1 + ANNUAL_RATE * year);
      return `
        <div class="formula-record">
          <strong>第 ${year.toLocaleString("zh-CN")} 年</strong>
          <span>500,000 × (1 + 30% × ${year}) = ${formatRmb(simple)}</span>
        </div>
      `;
    })
    .join("");

  els.compoundFormulaLog.innerHTML = years
    .map((year) => {
      const compound = COMPOUND_INITIAL * Math.pow(1 + ANNUAL_RATE, year);
      return `
        <div class="formula-record">
          <strong>第 ${year.toLocaleString("zh-CN")} 年</strong>
          <span>100,000 × 1.3 ^ ${year} = ${formatRmb(compound)}</span>
        </div>
      `;
    })
    .join("");
}

function toggleFormulaDisplay() {
  state.formulaVisible = !state.formulaVisible;
  els.simpleFormulaLog.hidden = !state.formulaVisible;
  els.compoundFormulaLog.hidden = !state.formulaVisible;
  els.formulaButton.textContent = state.formulaVisible ? "隐藏公式" : "显示公式";
  renderInlineFormulaLogs();
}

function showSpaceInvite() {
  els.spaceModal.hidden = false;
}

function closeSpaceInvite() {
  els.spaceModal.hidden = true;
  if (state.pendingDeal) {
    state.pendingDeal = false;
    showDeal();
  }
}

function showGpuGift() {
  els.gpuModal.hidden = false;
}

function closeGpuGift() {
  els.gpuModal.hidden = true;
}

function clickCoin() {
  if (state.wiped) return;
  state.clicks += 1;
  els.coinButton.classList.remove("is-popping");
  void els.coinButton.offsetWidth;
  els.coinButton.classList.add("is-popping");
  updateDisplay();
}

function toggleAuto() {
  if (state.autoTimer) {
    stopAuto();
    return;
  }

  state.autoRemaining = 10;
  els.autoButton.classList.add("is-active");
  els.autoButton.textContent = "停止自动";
  updateAutoStatus();

  state.autoTimer = window.setInterval(() => {
    state.autoRemaining -= 1;
    if (state.autoRemaining <= 0) {
      clickCoin();
      state.autoRemaining = 10;
    }
    updateAutoStatus();
  }, 1000);
}

function stopAuto() {
  window.clearInterval(state.autoTimer);
  state.autoTimer = null;
  state.autoRemaining = 10;
  els.autoButton.classList.remove("is-active");
  els.autoButton.textContent = "自动点击";
  els.autoStatus.textContent = "10s / 次";
}

function updateAutoStatus() {
  els.autoStatus.textContent = `下一次 ${state.autoRemaining}s`;
}

function showDeal() {
  if (state.dealShown) return;
  state.dealShown = true;
  state.dealRemaining = 180;
  els.dealModal.hidden = false;
  updateDealCountdown();
  state.dealTimer = window.setInterval(() => {
    state.dealRemaining = Math.max(0, state.dealRemaining - 1);
    updateDealCountdown();
  }, 1000);
}

function updateDealCountdown() {
  const minutes = Math.floor(state.dealRemaining / 60).toString().padStart(2, "0");
  const seconds = (state.dealRemaining % 60).toString().padStart(2, "0");
  els.dealCountdown.textContent = `${minutes}:${seconds}`;
}

function goAllIn() {
  stopAuto();
  window.clearInterval(state.dealTimer);
  els.dealModal.hidden = true;
  els.loadingModal.hidden = false;

  window.setTimeout(() => {
    els.loadingModal.hidden = true;
    state.wiped = true;
    state.clicks = 0;
    updateDisplay();
    els.warningModal.hidden = false;
  }, 1700);
}

function restart() {
  stopAuto();
  window.clearInterval(state.dealTimer);
  state.dealTimer = null;
  state.clicks = 0;
  state.simple = SIMPLE_INITIAL;
  state.compound = COMPOUND_INITIAL;
  state.highest = SIMPLE_INITIAL;
  state.milestoneHits.clear();
  state.rankHits.clear();
  state.dealShown = false;
  state.pendingDeal = false;
  state.purchaseQueue = [];
  state.formulaVisible = false;
  state.dealRemaining = 180;
  state.wiped = false;
  els.purchaseModal.hidden = true;
  els.spaceModal.hidden = true;
  els.gpuModal.hidden = true;
  els.dealModal.hidden = true;
  els.loadingModal.hidden = true;
  els.simpleFormulaLog.hidden = true;
  els.compoundFormulaLog.hidden = true;
  els.formulaButton.textContent = "显示公式";
  els.warningModal.hidden = true;
  els.milestoneRail.innerHTML = "";
  els.toastStack.innerHTML = "";
  updateDealCountdown();
  updateDisplay();
}

async function loadForbes() {
  renderForbes();
  updateDisplay();

  try {
    const response = await fetch(FORBES_API, {
      headers: { Accept: "application/json" },
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const payload = await response.json();
    const people = payload?.personList?.personsLists;

    if (!Array.isArray(people) || people.length < 10) {
      throw new Error("Forbes payload missing list");
    }

    state.forbes = people
      .filter((person) => person.rank && person.personName && person.finalWorth)
      .slice(0, 100)
      .map((person) => ({
        rank: person.rank,
        personName: person.personName,
        source: person.source || "Unknown",
        countryOfCitizenship: person.countryOfCitizenship || "Unknown",
        finalWorth: Number(person.finalWorth),
      }));
    els.forbesStamp.textContent = `实时读取成功 · ${new Date().toLocaleString("zh-CN")}`;
  } catch (error) {
    els.forbesStamp.textContent = "使用内置后备数据 · 2026-05-25 读取";
  }

  renderForbes();
  updateDisplay();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

els.coinButton.addEventListener("click", clickCoin);
els.autoButton.addEventListener("click", toggleAuto);
els.formulaButton.addEventListener("click", toggleFormulaDisplay);
els.resetAllButton.addEventListener("click", restart);
els.purchaseModal.addEventListener("click", closePurchaseAlert);
els.closeGpu.addEventListener("click", closeGpuGift);
els.gpuModal.addEventListener("click", (event) => {
  if (event.target === els.gpuModal) closeGpuGift();
});
els.closeSpace.addEventListener("click", closeSpaceInvite);
els.spaceModal.addEventListener("click", (event) => {
  if (event.target === els.spaceModal) closeSpaceInvite();
});
els.toggleForbes.addEventListener("click", () => {
  els.forbesModal.hidden = false;
  els.toggleForbes.setAttribute("aria-expanded", "true");
});
els.closeForbes.addEventListener("click", () => {
  els.forbesModal.hidden = true;
  els.toggleForbes.setAttribute("aria-expanded", "false");
});
els.allInButton.addEventListener("click", goAllIn);
els.restartButton.addEventListener("click", restart);

loadForbes();
