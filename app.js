// SOP 清單資料（對應課程完整流程）
const SOP_DATA = {
  launch: [
    {
      group: "1. 選品與市場驗證",
      items: [
        "候選品來自：周遭日用品／個人興趣／對標帳號新品／蝦皮每日新發現",
        "查詢該品項第 1–10 名（或前 20 名）月銷加總 > 1,000，確認有真實需求",
        "查詢第 1–20 名售價區間，核算全部成本後落在區間內且有利潤（否則換供應商）",
        "避開地雷：短期爆紅品、作主力的節慶品、過大佔庫存品、未檢驗強檢品、非自產食品",
        "販售保健品：確認已投保產品責任險（年約 2,000–3,000 元）"
      ]
    },
    {
      group: "2. 毛利與廣告基準核算",
      items: [
        "計算毛利率：大陸進貨目標 45%–58%（底線 45%）；台灣現貨至少 38% 以上",
        "設定可接受最低淨毛利率，算出可容許廣告占比上限與理論 ROI 並書面記錄"
      ]
    },
    {
      group: "3. 標題與圖文製作",
      items: [
        "標題套用模板：前置促銷 → 差異化賣點(量化數字) → 主關鍵字(長品名空格) → 相關關鍵字",
        "確認：自創小品牌不放標題開頭、折扣寫「滿件 95 折」（不寫兩件 95 折）",
        "確認無醫療療效詞（罰款 20 萬起）、無最高級用詞（最、第一）、無錯別字",
        "首圖：字大、縮圖可看懂核心差異賣點，品牌 Logo 放右上角",
        "內文 8 張圖：一張圖只放 1 個重點",
        "內文順序：3 行開場亮點 → 使用方式 → 規格參數 → 安全注意事項 → 保固/保險 → 交叉推薦",
        "補齊信任資訊（台灣出貨、專業客服、退換貨、客服電話）；絕不放實體地址",
        "產地標示：台灣製標「台灣製造」；大陸進貨商品不填產地"
      ]
    },
    {
      group: "4. 賣場分類與全站廣告啟動（頁面全部完成後再開）",
      items: [
        "商品歸類至對應賣場分類；維持低：中：高單價 = 7：2：1 結構（賣場至少 30 品）",
        "開啟全站廣告：使用手動 ROI（保守上調，勿用系統自動建議）",
        "設定每日預算 200–300 元；開啟後連續 7 天不調整 ROI 與預算，給 AI 學習期"
      ]
    }
  ],
  daily: [
    {
      group: "1. 訂單與賣場信任維護（15–30 分鐘）",
      items: [
        "處理訂單與出貨，維持台灣出貨標示",
        "回覆顧客訊息；確認客服電話顯示正常、頁面未誤放實體地址",
        "確認「關注禮」功能維持開啟，累積賣場粉絲"
      ]
    },
    {
      group: "2. 全站廣告檢視（只看 7 日平均，不被單日波動影響）",
      items: [
        "7 日平均 ROI ≥ 目標 ROI → 維持原設定不動",
        "7 日平均持續遠低於目標 → 先不改廣告，依 4 步除錯流程先查商品本身",
        "預算跑不完 → 適度拉高每日預算，或測試「無上限」模式對比效果",
        "預算每日提早耗盡且 7 日 ROI 表現良好 → 小幅提高預算"
      ]
    },
    {
      group: "3. 競品觀察與風險巡檢",
      items: [
        "觀察對標帳號是否上新，蒐集選品靈感",
        "確認主力商品售價仍落在第 1–20 名區間（偏離先標記，留待兩週盤點處理，不當天亂改價）",
        "確認標題內文無新增醫療宣稱／最高級用詞，保健品責任險在效期內"
      ]
    }
  ],
  biweekly: [
    {
      group: "1. 損益（存利）分析表填寫與決策",
      items: [
        "主力商品逐筆登記：營業額、進貨成本、廣告花費、平台手續費，算出毛利、毛利率、實際廣告占比",
        "實際廣告占比 > 可容許上限 → 提高該品手動 ROI，壓抑廣告花費（不盲目砍預算）",
        "實際廣告占比遠低於上限且 7 日 ROI 佳 → 適度放寬 ROI 或加預算衝營業額"
      ]
    },
    {
      group: "2. 商品分級處置與結構盤點",
      items: [
        "高毛利＋廣告佳：維持現況，思考衍生周邊選品",
        "毛利合格但廣告超標：調整手動 ROI；毛利長期不合格：檢討成本／定價或規劃下架",
        "確認低：中：高單價維持 7：2：1；總上架數至少 30 個商品",
        "整理對標帳號新品清單，篩選月銷 > 1,000 候選品排定上新",
        "庫存檢查：落實「寧可缺貨，不要囤貨」，嚴控爆紅品與季節品庫存"
      ]
    }
  ],
  monthly: [
    {
      group: "月度／季度補充檢查",
      items: [
        "確認「無包裝」功能維持開啟（享流量紅利）；若被拒絕主動聯繫平台 PM 詢問原因",
        "複查產品責任險到期日，保健品務必維持有效投保",
        "節慶時效品只做加分不做主力，嚴格管控庫存數量",
        "模擬一般消費者搜尋自家商品，實際體驗標題前兩行、首圖縮圖與下單流程"
      ]
    }
  ]
};

const STORAGE_KEY = "shopee_sop_checklist_v1";
let currentTab = "launch";
let checklistState = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

// 1. 手機版側邊欄開關與導覽高亮
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
    sidebar.classList.remove("open");
  });
});

// 2. 關鍵字即時搜尋過濾
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".content-section .card");

searchInput.addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  cards.forEach((card) => {
    if (!q) {
      card.classList.remove("hidden-by-search");
      return;
    }
    const text = card.innerText.toLowerCase();
    card.classList.toggle("hidden-by-search", !text.includes(q));
  });
});

// 3. 列印按鈕
document.getElementById("printBtn").addEventListener("click", () => {
  window.print();
});

// 4. ROI 倒推試算機
const calcInputs = ["calcPrice", "calcCost", "calcFee", "calcMinNetMargin"].map((id) =>
  document.getElementById(id)
);

function updateRoiCalculator() {
  const price = parseFloat(document.getElementById("calcPrice").value) || 0;
  const cost = parseFloat(document.getElementById("calcCost").value) || 0;
  const fee = parseFloat(document.getElementById("calcFee").value) || 0;
  const minNetMargin = parseFloat(document.getElementById("calcMinNetMargin").value) || 0;

  const hint = document.getElementById("calcHint");
  if (price <= 0) {
    hint.textContent = "請輸入大於 0 的商品售價。";
    return;
  }

  const grossProfit = price - cost - fee;
  const grossMarginPct = (grossProfit / price) * 100;
  const maxAdSharePct = grossMarginPct - minNetMargin;

  document.getElementById("resGrossProfit").textContent = `${grossProfit.toFixed(1)} 元`;
  document.getElementById("resGrossMargin").textContent = `${grossMarginPct.toFixed(1)}%`;

  if (maxAdSharePct <= 0) {
    document.getElementById("resMaxAdShare").textContent = `${maxAdSharePct.toFixed(1)}%（不足）`;
    document.getElementById("resTheoryRoi").textContent = "無法投放";
    document.getElementById("resSafeRoi").textContent = "請先調降成本或提高售價";
    hint.textContent = "⚠️ 目前商品毛利率低於目標淨毛利率，沒有廣告預算空間，建議更換供應商或調整定價。";
    hint.style.color = "var(--danger)";
  } else {
    const theoryRoi = 1 / (maxAdSharePct / 100);
    const safeRoi = Math.ceil(theoryRoi * 1.2 * 10) / 10;
    document.getElementById("resMaxAdShare").textContent = `${maxAdSharePct.toFixed(1)}%`;
    document.getElementById("resTheoryRoi").textContent = theoryRoi.toFixed(2);
    document.getElementById("resSafeRoi").textContent = `${safeRoi.toFixed(1)} 以上`;

    if (grossMarginPct < 38) {
      hint.textContent = "⚠️ 毛利率低於 38%（台灣現貨基準），請確認是否為引流款且能帶動其他獲利品。";
      hint.style.color = "var(--warning)";
    } else {
      hint.textContent = "✅ 毛利結構健康，開廣告後請給足每日 200–300 元預算並觀察 7 天不動參數。";
      hint.style.color = "var(--success)";
    }
  }
}

calcInputs.forEach((input) => input.addEventListener("input", updateRoiCalculator));
updateRoiCalculator();

// 5. 標題合規與格式即時檢查
const MEDICAL_WORDS = ["改善", "治療", "舒緩疲勞", "療效", "治癒", "預防疾病", "消炎", "止痛"];
const SUPERLATIVE_WORDS = ["最便宜", "最棒", "第一名", "絕無僅有", "最好", "最強", "史上最", "全網最低"];

const titleInput = document.getElementById("titleInput");
const titleLen = document.getElementById("titleLen");
const titleCheckOutput = document.getElementById("titleCheckOutput");

function checkTitle() {
  const val = titleInput.value;
  titleLen.textContent = val.length;
  titleCheckOutput.innerHTML = "";

  if (!val.trim()) {
    titleCheckOutput.innerHTML = `<div class="check-msg ok">輸入標題後將自動檢查違禁詞、促銷寫法與前兩行重點。</div>`;
    return;
  }

  const messages = [];
  const hitMedical = MEDICAL_WORDS.filter((w) => val.includes(w));
  if (hitMedical.length > 0) {
    messages.push({
      type: "err",
      text: `❌ 偵測到醫療/療效風險詞：「${hitMedical.join("、")}」—— 觸法罰款 20 萬起，請立即移除。`
    });
  }

  const hitSuper = SUPERLATIVE_WORDS.filter((w) => val.includes(w));
  if (hitSuper.length > 0) {
    messages.push({
      type: "err",
      text: `❌ 偵測到最高級用詞：「${hitSuper.join("、")}」—— 違反公平交易法，請改為具體量化數據。`
    });
  }

  if (val.includes("兩件95折") || val.includes("2件95折") || val.includes("兩件 95 折")) {
    messages.push({
      type: "warn",
      text: `⚠️ 建議將「兩件 95 折」改為「滿件 95 折」，避免給消費者強迫感而猶豫。`
    });
  }

  if (!/\d/.test(val.slice(0, 30))) {
    messages.push({
      type: "warn",
      text: `⚠️ 前 30 字內未發現量化數字（如：3秒、95折、保固3年），建議在開頭加入量化賣點。`
    });
  }

  if (messages.length === 0) {
    messages.push({
      type: "ok",
      text: "✅ 未發現課程明列之醫療詞、最高級詞或促銷禁忌寫法，請再人工確認無錯別字與長品名空格。"
    });
  }

  titleCheckOutput.innerHTML = messages
    .map((m) => `<div class="check-msg ${m.type}">${m.text}</div>`)
    .join("");
}

titleInput.addEventListener("input", checkTitle);
checkTitle();

// 6. SOP 勾選清單渲染與持久化
const sopTabs = document.querySelectorAll(".tab-btn");
const checklistContainer = document.getElementById("checklistContainer");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

function renderChecklist() {
  const groups = SOP_DATA[currentTab];
  let total = 0;
  let checkedCount = 0;

  checklistContainer.innerHTML = groups
    .map((group, gIdx) => {
      const itemsHtml = group.items
        .map((item, iIdx) => {
          const key = `${currentTab}_${gIdx}_${iIdx}`;
          const isChecked = !!checklistState[key];
          total += 1;
          if (isChecked) checkedCount += 1;
          return `
            <label class="check-item ${isChecked ? "done" : ""}">
              <input type="checkbox" data-key="${key}" ${isChecked ? "checked" : ""} />
              <span>${item}</span>
            </label>
          `;
        })
        .join("");

      return `
        <div class="checklist-group">
          <div class="checklist-group-title">${group.group}</div>
          ${itemsHtml}
        </div>
      `;
    })
    .join("");

  const pct = total > 0 ? Math.round((checkedCount / total) * 100) : 0;
  progressText.textContent = `已完成 ${checkedCount} / ${total} 項（${pct}%）`;
  progressFill.style.width = `${pct}%`;

  checklistContainer.querySelectorAll("input[type='checkbox']").forEach((cb) => {
    cb.addEventListener("change", (e) => {
      const k = e.target.dataset.key;
      checklistState[k] = e.target.checked;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checklistState));
      renderChecklist();
    });
  });
}

sopTabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    sopTabs.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentTab = btn.dataset.tab;
    renderChecklist();
  });
});

document.getElementById("resetChecklistBtn").addEventListener("click", () => {
  Object.keys(checklistState).forEach((k) => {
    if (k.startsWith(`${currentTab}_`)) {
      delete checklistState[k];
    }
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(checklistState));
  renderChecklist();
});

renderChecklist();
