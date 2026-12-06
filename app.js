window.SHOPEE_I18N = {
  zh: {
    brandTitle: "蝦皮賣場營運手冊",
    brandSub: "嘟嘟屋課程實戰規則歸檔",
    searchPlaceholder: "搜尋規則、公式、關鍵字...",
    navOverview: "總覽與長期守則",
    navSourcing: "01｜選品與定價",
    navListing: "02｜商品頁與賣場",
    navAds: "03｜損益與廣告",
    navTools: "實戰工具",
    navSop: "04｜SOP 清單",
    navRulesTable: "05｜守則總表",
    navSpecTable: "06｜各項具體要求表",
    printBtnShort: "列印",
    topbarTitle: "站在消費者視角，所有動作回歸毛利與獲利",
    secOverviewTitle: "整體運作閉環與長期操作守則",
    flowTitle: "整體賣場操作完整邏輯鏈",
    flowSteps: [
      "盤點資金與優勢",
      "選品與需求驗證",
      "競爭區間定價與毛利測試",
      "商品頁優化與法規避坑",
      "賣場基礎設定與信任建立",
      "損益表算出可承受廣告占比",
      "全站廣告（給足 AI 學習期）",
      "每兩週損益表調整營運"
    ],
    principles: [
      { num: "01", title: "消費者視角優先", desc: "手機版標題只顯示前兩行、圖片每張只看 1–2 秒。不追求文青美感，資訊要直接塞到消費者眼前。" },
      { num: "02", title: "拒絕削價競爭", desc: "消費者不會永遠只買最便宜。只要售價落在前 1–20 名區間且有利潤就能賣；低價只會吸引高服務成本客群。" },
      { num: "03", title: "廣告只是放大器，不是解藥", desc: "選品、定價、圖文沒做好前嚴禁先開廣告。廣告跑不好先回頭查商品，不盲目調廣告參數。" },
      { num: "04", title: "只看週期，不被單日綁架", desc: "廣告只看 7 日平均 ROI，新開給足 7 天（或 7–10 天）學習期。所有決策以兩週損益表為準。" },
      { num: "05", title: "寧可缺貨，不要囤貨", desc: "避免短期爆紅智商稅品把現金流鎖死在倉庫；節慶時效品只做加分，不做主力。" },
      { num: "06", title: "合規與在地信任護城河", desc: "零醫療療效詞、零最高級用詞、不留實體地址、保健品必保產品責任險，並以台灣出貨＋實拍＋客服電話建立信任。" }
    ],
    secSourcingTitle: "選品與定價守則",
    cardCapitalHtml: `
      <h3>資金盤點與賣場結構</h3>
      <ul class="clean-list">
        <li><strong>健康庫存比例</strong>：想做到月營業額 <code>100 萬</code>，建議庫存約 <code>50 萬</code>。</li>
        <li><strong>新手放大節奏</strong>：<code>2–3 萬 → 10 萬 → 20 萬</code> 逐步放大，善用自身人力、供貨與專業優勢。</li>
        <li><strong>商品價格帶比例</strong>：維持 <code>低單價：中單價：高單價 = 7：2：1</code>。</li>
        <li><strong>新手上架數量</strong>：賣場至少上架 <code>30 個</code> 商品。</li>
        <li><strong>低單價策略</strong>：越便宜的商品開廣告越好賣、毛利率常較高；先靠低單價累積訂單與賣場綜合分數，再帶動高單價主力品。</li>
      </ul>
    `,
    cardSourcesHtml: `
      <h3>四大選品來源</h3>
      <ul class="clean-list">
        <li><strong>1. 既有商品周邊延伸</strong>：賣水晶→鼠尾草/擦拭布；賣保健品→藥盒；賣包包→擦拭布/收納袋。</li>
        <li><strong>2. 身邊周遭日用品</strong>：觀察肉眼可見的高毛利低成本小物（如麥克風套、白板筆）。</li>
        <li><strong>3. 自身興趣＋大眾需求</strong>：參考蝦皮「每日新發現 / 猜你喜歡」。</li>
        <li><strong>4. 直接跟進對標帳號新品（最快）</strong>：對標大帳號有專人開發，已上架且市場有銷量即可跟進。</li>
        <li class="note-item">抖音／小紅書爆品：蝦皮前台月銷未破 <code>1,000</code> 勿貿然投入，除非對標帳號已上架。</li>
      </ul>
    `,
    cardValidationHtml: `
      <h3>需求與價格驗證（上新硬門檻）</h3>
      <div class="metric-row">
        <div class="metric-box">
          <div class="metric-label">市場需求門檻</div>
          <div class="metric-value">&gt; 1,000</div>
          <div class="metric-desc">搜尋第 1–10 名（或前 20 名）月銷加總</div>
        </div>
        <div class="metric-box">
          <div class="metric-label">競爭價格區間</div>
          <div class="metric-value">第 1–20 名</div>
          <div class="metric-desc">售價落在此區間且有毛利即可賣</div>
        </div>
      </div>
      <ul class="clean-list">
        <li><strong>進不去價格區間</strong>：多半是採購成本過高，應<strong>更換供應商</strong>，不強行上架。</li>
        <li><strong>小賣家流量紅利</strong>：蝦皮會分配部分流量給小賣家，大賣家熱賣品一樣可進場競爭。</li>
      </ul>
    `,
    cardMarginHtml: `
      <h3>毛利率基準與公式</h3>
      <div class="formula-box">
        <div><strong>毛利額</strong> ＝ 售價 － 進貨成本(含運) － 平台手續費 (－ 廣告費)</div>
        <div><strong>毛利率</strong> ＝ 毛利額 ÷ 商品售價 × 100%</div>
        <div><strong>稅後淨利</strong> ＝ 毛利額 － 固定成本（管銷建議抓營業額 10%–15%）</div>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>貨源／商品類型</th><th>建議毛利率</th><th>條件與說明</th></tr>
          </thead>
          <tbody>
            <tr><td>大陸進貨商品</td><td><strong>45%–58%</strong>（底線 45%）</td><td>另一筆記記載 45%–50%</td></tr>
            <tr><td>台灣現貨拿貨</td><td><strong>≥ 38%</strong></td><td>需涵蓋固定管銷成本</td></tr>
            <tr><td>引流款商品</td><td><strong>20%–25%</strong></td><td>須能帶動購買其他獲利品</td></tr>
          </tbody>
        </table>
      </div>
    `,
    cardPitfallsHtml: `
      <h3>選品五大絕對地雷（務必避開）</h3>
      <div class="pill-grid">
        <span class="danger-pill">短期爆紅／智商稅商品（易囤貨滯銷）</span>
        <span class="danger-pill">強時效性節慶商品（不可當主力）</span>
        <span class="danger-pill">體積過大佔倉儲商品</span>
        <span class="danger-pill">未檢驗強檢品：家電、化妝品、兒童用品、環境用藥</span>
        <span class="danger-pill">非自家生產的食品</span>
      </div>
    `,
    secListingTitle: "商品頁與賣場優化守則",
    cardTitleRuleHtml: `
      <h3>高轉換標題公式（反關鍵字堆疊）</h3>
      <div class="template-bar">
        [前置促銷 / 優勢] ＋ [差異化賣點 (量化數字)] ＋ [主商品名稱 (核心大字)] ＋ [相關搜尋關鍵字 / 用途]
      </div>
      <div class="grid-2">
        <div>
          <h4>撰寫細節</h4>
          <ul class="clean-list">
            <li><strong>前兩行決定生死</strong>：促銷與差異賣點放最前（手機版只顯示前兩行）。</li>
            <li><strong>自創小品牌勿放標題開頭</strong>：只有大品牌可放，小品牌 Logo 放首圖右上角。</li>
            <li><strong>長品名要斷開</strong>：完整品名後空格，接消費者常搜的簡短關鍵字。</li>
            <li><strong>促銷寫法</strong>：開無包裝才寫免運（筆記分別載 999 / 99 免運，依當期活動為準）；寫「<strong>滿件 95 折</strong>」，<strong>不要寫「兩件 95 折」</strong>。</li>
            <li><strong>賣點數據化</strong>：寫「3 秒瞬吸」，不用「吸水力強」；可搭保固、SGS、產品責任險、原料斷貨緊迫感。</li>
          </ul>
        </div>
        <div class="warning-box">
          <h4>⚠️ 標題與內文絕對禁止</h4>
          <ul class="clean-list">
            <li><strong>醫療療效詞</strong>：改善、治療、舒緩疲勞等（觸法罰款 <strong>20 萬起</strong>）及前後對比照。</li>
            <li><strong>最高級用詞</strong>：最便宜、最棒、第一名、絕無僅有（違反公平交易法）。</li>
            <li><strong>錯別字</strong>：破壞專業度與搜尋精準度。</li>
          </ul>
        </div>
      </div>
    `,
    cardImagesHtml: `
      <h3>首圖（「醜的美」戰鬥型）與 8 張圖規則</h3>
      <ul class="clean-list">
        <li><strong>首圖追求高資訊量</strong>：字要夠大，縮圖狀態下仍一眼看懂核心差異化賣點，不追求文青美圖。</li>
        <li><strong>首圖版面</strong>：右上角放品牌 Logo，其餘放差異化賣點（如「比別人更大片、保護三年」）與物流優惠標籤。</li>
        <li><strong>8 張內文圖鐵律</strong>：<strong>一張圖只放 1 個重點</strong>（每張僅 1–2 秒停留，資訊過雜會完全沒被看）。</li>
      </ul>
    `,
    cardDescOrderHtml: `
      <h3>內文固定排版與賣場信任細節</h3>
      <ol class="clean-ol">
        <li><strong>開場 3 行重點亮點</strong>（「查看更多」折疊前顯示區）</li>
        <li>使用方式</li>
        <li>規格參數（<strong>台灣製必標台灣製造；大陸貨勿填產地</strong>）</li>
        <li>安全注意事項</li>
        <li>保固 / 產品責任險資訊</li>
        <li>交叉推薦賣場其他商品</li>
      </ol>
      <div class="trust-note">
        <strong>必備信任資訊</strong>：台灣出貨／現貨、專業客服、退換貨說明、<strong>客服電話</strong>。<br />
        <strong>絕對禁區</strong>：商品頁與賣場頁<strong>千萬不要留實體地址</strong>（防檢舉）。
      </div>
    `,
    cardStoreSetupHtml: `
      <h3>賣場整體經營設定</h3>
      <div class="pill-grid">
        <span class="info-pill">開啟「關注禮」累積粉絲</span>
        <span class="info-pill">賣場名稱勿過於奇怪中二（防被當詐騙）</span>
        <span class="info-pill">放真實出貨 / 工作室照片</span>
        <span class="info-pill">拍接地氣口播實拍影片提升轉換</span>
        <span class="info-pill">分類清楚方便顧客湊單加購</span>
        <span class="info-pill">開啟「無包裝」享流量紅利（被拒找 PM）</span>
        <span class="info-pill">投保產品責任險（年約 2–3 千，保健品必保）</span>
      </div>
    `,
    secAdsTitle: "損益分析與全站廣告守則",
    cardPnlHtml: `
      <h3>損益（存利）分析表｜零和遊戲</h3>
      <p class="muted">每兩週製作一次，是整套營運與調整廣告的唯一依據。</p>
      <div class="formula-box">
        <div><strong>可容許廣告占比</strong> ＝ 商品毛利率 － 可接受最低淨毛利率</div>
        <div><strong>理論保底 ROI</strong> ＝ 1 ÷ 可容許廣告占比</div>
        <div><strong>廣告占比</strong> ＝ 廣告花費 ÷ 該商品營業額</div>
      </div>
      <div class="example-box">
        <strong>課程範例：</strong><br />
        • 毛利率 55%，最低淨毛利 48% → 廣告占比上限 <code>7%</code> → 理論 ROI <code>1 ÷ 0.07 ≈ 14.28</code><br />
        • 毛利率 55%，最低淨毛利 40% → 廣告占比上限 <code>15%</code> → 理論 ROI <code>1 ÷ 0.15 ≈ 6.67</code> → 實務保守設 <code>8</code> 以上
      </div>
    `,
    cardAdRulesHtml: `
      <h3>全站廣告實戰設定紀律</h3>
      <ul class="clean-list">
        <li><strong>單品分開設定手動 ROI</strong>：不要用系統自動推薦值，也不要全站統一設定。</li>
        <li><strong>保守向上調整</strong>：實務設定高於理論 ROI（留波動緩衝，避免單日崩跌虧損）。</li>
        <li><strong>給足預算與學習期</strong>：每日預算 <code>200–300 元</code>，開啟後 <strong>連續 7 天（或 7–10 天）不改 ROI 與預算</strong>，讓 AI 完成學習。</li>
        <li><strong>只看 7 日平均 ROI</strong>：忽略單日起伏。</li>
        <li><strong>預算調整</strong>：跑不完可拉高預算或測「無上限」；每日提早耗盡且 7 日 ROI 佳可小幅加預算。</li>
        <li><strong>高單價品同樣適用</strong>：非只有低價品能投全站廣告。</li>
      </ul>
    `,
    cardDebugHtml: `
      <h3>廣告跑不動／轉換差｜四步除錯順序（禁直接改廣告）</h3>
      <div class="debug-steps">
        <div class="debug-step"><div class="step-badge">第一步</div><h4>價格檢查</h4><p>售價是否仍在第 1–20 名區間？不在 → 檢討採購成本、調價或換供應商。</p></div>
        <div class="debug-step"><div class="step-badge">第二步</div><h4>市場需求</h4><p>第 1–10 名月銷加總是否仍 &gt; 1,000？確認市場需求沒有萎縮。</p></div>
        <div class="debug-step"><div class="step-badge">第三步</div><h4>商品頁檢查</h4><p>標題前兩行賣點與違規字、首圖縮圖清晰度、8 張圖一圖一重點、內文 3 行亮點與信任資訊。</p></div>
        <div class="debug-step"><div class="step-badge">第四步</div><h4>廣告設定檢查</h4><p>是否未滿 7 天學習期（繼續等）、是否誤開自動 ROI、是否預算過低。全查完仍差才評估下架。</p></div>
      </div>
    `,
    secToolsTitle: "實戰工具｜ROI 倒推試算 ＆ 標題合規檢查",
    calcTitle: "全站廣告 ROI 倒推試算機",
    lblPrice: "商品售價（元）",
    lblCost: "進貨成本含運（元）",
    lblFee: "平台手續費（元）",
    lblMinMargin: "可接受最低淨毛利率（%）",
    resGrossProfitLabel: "毛利額",
    resGrossMarginLabel: "商品毛利率",
    resMaxAdLabel: "可容許廣告占比上限",
    resTheoryRoiLabel: "理論保底 ROI",
    resSafeRoiLabel: "建議保守手動 ROI（約 +20% 緩衝）",
    unitCurrency: "元",
    calcInvalidPrice: "請輸入大於 0 的商品售價。",
    calcInsufficient: "不足",
    calcCannotRun: "無法投放",
    calcAdjustCost: "請調降成本或調價",
    calcNoBudgetHint: "⚠️ 目前毛利率低於目標淨毛利率，沒有廣告預算空間，建議更換供應商或調整定價。",
    calcLowMarginHint: "⚠️ 毛利率低於 38%（台灣現貨基準），請確認是否為引流款且能帶動其他獲利品。",
    calcHealthyHint: "✅ 毛利結構健康，開廣告後請給足每日 200–300 元預算並觀察 7 天不動參數。",
    titleCheckerTitle: "標題模板與違禁詞即時檢查",
    titleInputLabel: "輸入擬定標題（即時檢查醫療詞／最高級用詞／促銷寫法）",
    titlePlaceholder: "範例：滿件95折｜3秒瞬吸 超細纖維擦拭布 眼鏡布 手機螢幕清潔布",
    titleStatsText: (len) => `字數：<strong>${len}</strong> 字（手機前兩行約顯示前 24–30 字，請把促銷與差異賣點放最前）`,
    titleEmptyMsg: "輸入標題後將自動檢查違禁詞、促銷寫法與前兩行重點。",
    titleMedErr: (hits) => `❌ 偵測到醫療/療效風險詞：「${hits}」—— 觸法罰款 20 萬起，請立即移除。`,
    titleSupErr: (hits) => `❌ 偵測到最高級用詞：「${hits}」—— 違反公平交易法，請改為具體量化數據。`,
    titlePromoWarn: "⚠️ 建議將「兩件 95 折」改為「滿件 95 折」，避免給消費者強迫感而猶豫。",
    titleNumWarn: "⚠️ 前 30 字內未發現量化數字（如：3秒、95折、保固3年），建議在開頭加入量化賣點。",
    titleOkMsg: "✅ 未發現課程明列之醫療詞、最高級詞或促銷禁忌寫法，請再人工確認無錯別字與長品名空格。",
    secSopTitle: "日常與長期營運 SOP 勾選清單",
    tabLaunch: "新商品上架",
    tabDaily: "每日例行 (15–30分)",
    tabBiweekly: "每兩週損益盤點",
    tabMonthly: "月度／季度檢查",
    resetBtn: "重置目前清單",
    progressFmt: (done, total, pct) => `已完成 ${done} / ${total} 項（${pct}%）`,
    secRulesTableTitle: "逐項操作守則總表（商品照／標題／文案／賣場／廣告）",
    filterAll: "全部項目",
    filterListing: "商品照／標題／文案",
    filterStore: "影片／賣場設定",
    filterOps: "選品／定價／廣告",
    thItem: "項目",
    thRules: "核心操作守則",
    thMetrics: "關鍵數值 / 順序",
    thAvoid: "⚠️ 禁忌 / 避雷",
    rulesMatrix: [
      {
        cat: "listing",
        item: "1. 商品首圖",
        rules: "「醜的美」戰鬥型高資訊量設計；直接打出核心差異化賣點（如比別人更大片、保護三年）與物流優惠標籤。",
        metrics: "字體大到縮圖秒懂；品牌 Logo 放右上角。",
        avoid: "不追求文青美感；縮圖看不清楚文字。"
      },
      {
        cat: "listing",
        item: "2. 內文 8 張圖",
        rules: "一張圖只放 1 個重點，直覺展示單一賣點。",
        metrics: "共 8 張圖；消費者每張僅停留 1–2 秒。",
        avoid: "單張塞過多資訊；嚴禁前後對比照。"
      },
      {
        cat: "listing",
        item: "3. 商品標題",
        rules: "促銷與量化賣點放最前（如 3 秒瞬吸）；長品名後空格接簡短搜尋字；可加保固、SGS、責任險、斷貨緊迫感。",
        metrics: "模板：前置促銷 → 差異賣點 → 主關鍵字 → 相關字；手機僅看前兩行。",
        avoid: "自創小品牌放標題開頭；醫療詞（罰 20 萬起）；最高級詞；「兩件 95 折」（應寫滿件 95 折）；錯別字。"
      },
      {
        cat: "listing",
        item: "4. 商品文案／內文",
        rules: "補齊台灣出貨／現貨、專業客服、退換貨說明、客服電話；台灣製必標「台灣製造」。",
        metrics: "順序：3 行開場亮點 → 使用方式 → 規格參數 → 安全注意 → 保固／保險 → 交叉推薦。",
        avoid: "千萬不要留實體地址（防檢舉）；大陸貨不填產地；禁醫療與最高級用詞。"
      },
      {
        cat: "store",
        item: "5. 商品影片",
        rules: "拍攝口播接地氣的實拍內容，貼近真實使用情境以拉高轉換率。",
        metrics: "真實實拍、口播說明為主。",
        avoid: "過度生硬商業化，與賣場接地氣風格脫節。"
      },
      {
        cat: "store",
        item: "6. 賣場整體設定",
        rules: "開啟關注禮；放真實出貨／工作室照片；分類清楚便於加購；開啟「無包裝」拿流量紅利（被拒找 PM）。",
        metrics: "產品責任險年約 2,000–3,000 元保全身家（保健品必保）。",
        avoid: "賣場名稱過於奇怪中二（防被當詐騙）；忘記檢查保險效期。"
      },
      {
        cat: "ops",
        item: "7. 選品與定價",
        rules: "四大來源：周邊延伸、周遭日用、興趣＋大眾需求、對標帳號新品；進不去價格帶就換供應商，不打削價戰。",
        metrics: "前 1–10 名月銷加總 > 1,000；第 1–20 名價格區間；結構 7:2:1（≥30 品）；大陸毛利 45–58%、台灣 ≥38%、引流 20–25%。",
        avoid: "短期爆紅品、作主力的節慶品、過大品、未檢驗強檢品（家電/化妝/兒童/環境用藥）、非自產食品；禁囤貨。"
      },
      {
        cat: "ops",
        item: "8. 損益與全站廣告",
        rules: "先做完圖文定價＋損益表再投廣告；單品設定手動 ROI，看 7 日平均；廣告差依「價→需→頁→廣」除錯。",
        metrics: "理論 ROI = 1 ÷ (毛利率 - 最低淨毛利)，再往上保守調高；日預算 200–300 元，連續 7 天不調參數；兩週做一次損益表。",
        avoid: "使用系統自動 ROI；未滿 7 天學習期就亂調；未優化商品就砸廣告。"
      }
    ],
    secSpecTableTitle: "照片／文案／賣場／選品／廣告｜具體要求明細表",
    specFilterAll: "全部明細",
    specFilterPhoto: "首圖與 8 張圖",
    specFilterTitle: "商品標題",
    specFilterCopy: "商品文案內文",
    specFilterStore: "影片與賣場",
    specFilterOps: "選品／價格／廣告",
    thSpecCat: "分類",
    thSpecPoint: "具體項目",
    thSpecReq: "明確執行要求",
    thSpecLimit: "數值 / 範例 / 禁止",
    specMatrix: [
      { cat: "photo", category: "商品首圖", point: "風格定位", req: "「醜的美」戰鬥型風格，追求資訊滿載、影響點擊率與轉換率。", limit: "不追求文青美圖" },
      { cat: "photo", category: "商品首圖", point: "字體大小", req: "字一定要夠大，確保手機縮圖狀態下仍看得懂重點賣點。", limit: "縮圖秒看懂" },
      { cat: "photo", category: "商品首圖", point: "賣點與標籤", req: "直接打出核心差異化賣點，並放上物流優惠標籤。", limit: "例：「比別人更大片」、「保護三年」" },
      { cat: "photo", category: "商品首圖", point: "Logo 位置", req: "品牌 Logo 統一擺放在首圖固定角落。", limit: "首圖右上角" },
      { cat: "photo", category: "內文 8 張圖", point: "張數與單圖原則", req: "準備 8 張商品圖，一張圖只放 1 個重點。", limit: "共 8 張；消費者每張只看 1–2 秒" },
      { cat: "photo", category: "內文 8 張圖", point: "圖片禁忌", req: "禁止放容易觸法或誤導的對比圖片。", limit: "禁放前後對比照" },
      { cat: "title", category: "商品標題", point: "固定模板順序", req: "前置促銷／優勢 → 差異化賣點 → 主商品名稱 → 其他相關關鍵字／用途。", limit: "反傳統關鍵字堆疊" },
      { cat: "title", category: "商品標題", point: "前兩行黃金區", req: "最重要的促銷與差異賣點放最前面，後方關鍵字給演算法抓取。", limit: "手機版只顯示前兩行" },
      { cat: "title", category: "商品標題", point: "品牌擺放", req: "只有知名大品牌放標題開頭；自創小品牌不要擠進標題開頭。", limit: "小品牌 Logo 放首圖右上角" },
      { cat: "title", category: "商品標題", point: "長品名斷開", req: "長的完整品名後方加空格，接上消費者實際會搜的簡短關鍵字。", limit: "利於演算法抓取" },
      { cat: "title", category: "商品標題", point: "賣點數據化", req: "用具體量化數字取代抽象形容詞，讓消費者更有感。", limit: "寫「3 秒瞬吸」，不寫「吸水力強」" },
      { cat: "title", category: "商品標題", point: "促銷字眼", req: "開無包裝才寫免運；折扣寫「滿件 95 折」，製造溫和誘因。", limit: "免運 999／99 依活動；禁止「兩件 95 折」" },
      { cat: "title", category: "商品標題", point: "信任與緊迫感", req: "可放保固年限、SGS 檢驗、產品責任險（如 2000 萬）與時事斷貨緊迫感。", limit: "例：「原料即將斷貨」" },
      { cat: "title", category: "商品標題", point: "禁用詞紅線", req: "嚴禁醫療療效詞、最高級用詞與錯別字。", limit: "醫療詞罰 20 萬起；禁「最、第一名、絕無僅有」" },
      { cat: "copy", category: "商品文案", point: "開場 3 行亮點", req: "內文最前面先寫 3 行吸睛亮點（摺疊前可見區域）。", limit: "「查看更多」之前顯示的 3 行" },
      { cat: "copy", category: "商品文案", point: "固定 6 段順序", req: "3 行開場亮點 → 使用方式 → 規格參數 → 安全注意 → 保固／保險 → 交叉推薦。", limit: "嚴格照順序排版" },
      { cat: "copy", category: "商品文案", point: "必寫信任資訊", req: "寫明台灣出貨／現貨、專業客服、退換貨說明，並放上客服電話。", limit: "消除跨境假賣家疑慮" },
      { cat: "copy", category: "商品文案", point: "產地標示", req: "台灣製造一定要清楚標示；大陸進貨商品不要寫產地。", limit: "台製標「台灣製造」；陸貨隱藏" },
      { cat: "copy", category: "商品文案", point: "文案禁區", req: "賣場頁與商品頁都不可留實體地址，亦禁醫療詞與最高級。", limit: "嚴禁留實體地址（防檢舉）" },
      { cat: "store", category: "商品影片", point: "影片風格", req: "拍攝口播接地氣的實拍內容，貼近真實使用情境。", limit: "提升轉換率" },
      { cat: "store", category: "賣場設定", point: "真實照片與名稱", req: "放真實出貨／工作室照片；賣場名稱取正常好記。", limit: "勿取奇怪中二名稱（防當詐騙）" },
      { cat: "store", category: "賣場設定", point: "基礎功能與分類", req: "務必開啟關注禮累積粉絲，賣場分類清楚方便顧客湊單加購。", limit: "配合 7:2:1 結構" },
      { cat: "store", category: "賣場設定", point: "無包裝設定", req: "有條件一定要打開拿流量紅利，標題才可寫免運。", limit: "被拒絕可找平台 PM 問原因" },
      { cat: "store", category: "賣場設定", point: "產品責任險", req: "投保產品責任險保全賣場，販售保健品務必持續投保。", limit: "年費約 2,000–3,000 元；定期查效期" },
      { cat: "ops", category: "選品與定價", point: "結構與品項數", req: "維持低：中：高單價比例，先用低單價累積訂單與綜合分數。", limit: "7：2：1；新手至少上架 30 個品" },
      { cat: "ops", category: "選品與定價", point: "庫存與資金", req: "依資金規模逐步放大，奉行「寧可缺貨，不要囤貨」。", limit: "月營收 100 萬配 50 萬庫存；新手 2–3 萬起" },
      { cat: "ops", category: "選品與定價", point: "需求與價格帶", req: "驗證月銷與價格區間；進不去區間就換供應商，不打削價戰。", limit: "前 1–10 名月銷 > 1,000；第 1–20 名價格帶" },
      { cat: "ops", category: "選品與定價", point: "毛利率基準", req: "依貨源與角色設定毛利底線，管銷抓營業額 10%–15%。", limit: "大陸 45%–58%（底線45%）；台灣 ≥38%；引流 20%–25%" },
      { cat: "ops", category: "選品與定價", point: "選品五大避雷", req: "避開短期爆紅、節慶主力、過大佔倉、未檢強檢品、非自產食品。", limit: "強檢：家電／化妝品／兒童／環境用藥" },
      { cat: "ops", category: "損益與廣告", point: "全站廣告紀律", req: "頁面與損益表完成後才開；手動 ROI 保守上調；看 7 日平均；兩週盤損益。", limit: "日預算 200–300 元；7–10 天不調參數" }
    ],
    sopData: {
      launch: [
        { group: "1. 選品與市場驗證", items: [
          "候選品來自：周遭日用品／個人興趣／對標帳號新品／蝦皮每日新發現",
          "查詢該品項第 1–10 名（或前 20 名）月銷加總 > 1,000，確認有真實需求",
          "查詢第 1–20 名售價區間，核算全部成本後落在區間內且有利潤（否則換供應商）",
          "避開地雷：短期爆紅品、作主力的節慶品、過大佔庫存品、未檢驗強檢品、非自產食品",
          "販售保健品：確認已投保產品責任險（年約 2,000–3,000 元）"
        ]},
        { group: "2. 毛利與廣告基準核算", items: [
          "計算毛利率：大陸進貨目標 45%–58%（底線 45%）；台灣現貨至少 38% 以上",
          "設定可接受最低淨毛利率，算出可容許廣告占比上限與理論 ROI 並書面記錄"
        ]},
        { group: "3. 標題與圖文製作", items: [
          "標題套用模板：前置促銷 → 差異化賣點(量化數字) → 主關鍵字(長品名空格) → 相關關鍵字",
          "確認：自創小品牌不放標題開頭、折扣寫「滿件 95 折」（不寫兩件 95 折）",
          "確認無醫療療效詞（罰款 20 萬起）、無最高級用詞（最、第一）、無錯別字",
          "首圖：字大、縮圖可看懂核心差異賣點，品牌 Logo 放右上角",
          "內文 8 張圖：一張圖只放 1 個重點",
          "內文順序：3 行開場亮點 → 使用方式 → 規格參數 → 安全注意事項 → 保固/保險 → 交叉推薦",
          "補齊信任資訊（台灣出貨、專業客服、退換貨、客服電話）；絕不放實體地址",
          "產地標示：台灣製標「台灣製造」；大陸進貨商品不填產地"
        ]},
        { group: "4. 賣場分類與全站廣告啟動（頁面全部完成後再開）", items: [
          "商品歸類至對應賣場分類；維持低：中：高單價 = 7：2：1 結構（賣場至少 30 品）",
          "開啟全站廣告：使用手動 ROI（保守上調，勿用系統自動建議）",
          "設定每日預算 200–300 元；開啟後連續 7 天不調整 ROI 與預算，給 AI 學習期"
        ]}
      ],
      daily: [
        { group: "1. 訂單與賣場信任維護（15–30 分鐘）", items: [
          "處理訂單與出貨，維持台灣出貨標示",
          "回覆顧客訊息；確認客服電話顯示正常、頁面未誤放實體地址",
          "確認「關注禮」功能維持開啟，累積賣場粉絲"
        ]},
        { group: "2. 全站廣告檢視（只看 7 日平均，不被單日波動影響）", items: [
          "7 日平均 ROI ≥ 目標 ROI → 維持原設定不動",
          "7 日平均持續遠低於目標 → 先不改廣告，依 4 步除錯流程先查商品本身",
          "預算跑不完 → 適度拉高每日預算，或測試「無上限」模式對比效果",
          "預算每日提早耗盡且 7 日 ROI 表現良好 → 小幅提高預算"
        ]},
        { group: "3. 競品觀察與風險巡檢", items: [
          "觀察對標帳號是否上新，蒐集選品靈感",
          "確認主力商品售價仍落在第 1–20 名區間（偏離先標記，留待兩週盤點處理，不當天亂改價）",
          "確認標題內文無新增醫療宣稱／最高級用詞，保健品責任險在效期內"
        ]}
      ],
      biweekly: [
        { group: "1. 損益（存利）分析表填寫與決策", items: [
          "主力商品逐筆登記：營業額、進貨成本、廣告花費、平台手續費，算出毛利、毛利率、實際廣告占比",
          "實際廣告占比 > 可容許上限 → 提高該品手動 ROI，壓抑廣告花費（不盲目砍預算）",
          "實際廣告占比遠低於上限且 7 日 ROI 佳 → 適度放寬 ROI 或加預算衝營業額"
        ]},
        { group: "2. 商品分級處置與結構盤點", items: [
          "高毛利＋廣告佳：維持現況，思考衍生周邊選品",
          "毛利合格但廣告超標：調整手動 ROI；毛利長期不合格：檢討成本／定價或規劃下架",
          "確認低：中：高單價維持 7：2：1；總上架數至少 30 個商品",
          "整理對標帳號新品清單，篩選月銷 > 1,000 候選品排定上新",
          "庫存檢查：落實「寧可缺貨，不要囤貨」，嚴控爆紅品與季節品庫存"
        ]}
      ],
      monthly: [
        { group: "月度／季度補充檢查", items: [
          "確認「無包裝」功能維持開啟（享流量紅利）；若被拒絕主動聯繫平台 PM 詢問原因",
          "複查產品責任險到期日，保健品務必維持有效投保",
          "節慶時效品只做加分不做主力，嚴格管控庫存數量",
          "模擬一般消費者搜尋自家商品，實際體驗標題前兩行、首圖縮圖與下單流程"
        ]}
      ]
    }
  },
  en: {
    brandTitle: "Shopee Store SOP Handbook",
    brandSub: "DuduWu Course Rules & Operations",
    searchPlaceholder: "Search rules, formulas, keywords...",
    navOverview: "Overview & Principles",
    navSourcing: "01 | Sourcing & Pricing",
    navListing: "02 | Listing & Store",
    navAds: "03 | P&L & Ads",
    navTools: "Tools",
    navSop: "04 | SOP Checklist",
    navRulesTable: "05 | Rules Matrix",
    navSpecTable: "06 | Detailed Specs",
    printBtnShort: "Print",
    topbarTitle: "Consumer-first mindset; every action returns to margin & profit",
    secOverviewTitle: "End-to-End Loop & Long-Term Operating Rules",
    flowTitle: "Complete Store Operation Loop",
    flowSteps: [
      "Audit Capital & Strengths",
      "Source & Validate Demand",
      "Price Band & Margin Test",
      "Optimize Listing & Compliance",
      "Store Setup & Trust Signals",
      "P&L Ad-Share & ROI Math",
      "Site-Wide Ads (AI Learning)",
      "Bi-Weekly P&L Review"
    ],
    principles: [
      { num: "01", title: "Consumer Perspective First", desc: "Mobile shows only the first 2 title lines and 1–2s per image. Skip artsy aesthetics; put key selling points upfront." },
      { num: "02", title: "Never Fight Price Wars", desc: "Shoppers do not always buy the cheapest. Pricing within Top 1–20 with healthy margin is enough to convert." },
      { num: "03", title: "Ads Amplify, Never Cure", desc: "Never launch ads before sourcing, pricing, and listing are solid. Fix the product before tweaking ad settings." },
      { num: "04", title: "Judge by Cycle, Not Daily Noise", desc: "Evaluate 7-day average ROI only. Keep new ads untouched for 7–10 days for AI learning; decide via bi-weekly P&L." },
      { num: "05", title: "Out-of-Stock > Overstock", desc: "Avoid short-lived hype items that trap cash in inventory. Seasonal items are bonuses only, never core SKUs." },
      { num: "06", title: "Compliance & Local Trust", desc: "Zero medical or superlative claims, no physical address on pages, insure health supplements, and show local phone & shipping." }
    ],
    secSourcingTitle: "Sourcing & Pricing Rules",
    cardCapitalHtml: `
      <h3>Capital &amp; Store Assortment</h3>
      <ul class="clean-list">
        <li><strong>Healthy Stock Ratio</strong>: Target <code>1M</code> monthly revenue requires ~<code>500K</code> inventory.</li>
        <li><strong>Beginner Scaling</strong>: Grow gradually from <code>20–30K → 100K → 200K</code> using your own supply/labor edge.</li>
        <li><strong>Price-Tier Mix</strong>: Maintain <code>Low : Mid : High = 7 : 2 : 1</code>.</li>
        <li><strong>Minimum SKUs</strong>: List at least <code>30</code> products for a new store.</li>
        <li><strong>Low-Ticket Flywheel</strong>: Lower-priced items convert faster with ads and build store score to lift high-ticket SKUs.</li>
      </ul>
    `,
    cardSourcesHtml: `
      <h3>Four Product Sourcing Channels</h3>
      <ul class="clean-list">
        <li><strong>1. Accessory Extensions</strong>: Expand around existing SKUs (crystals → sage/cloth; supplements → pillbox; bags → organizer).</li>
        <li><strong>2. Everyday Surroundings</strong>: High-margin daily essentials around you (mic covers, whiteboard markers).</li>
        <li><strong>3. Interest + Mass Demand</strong>: Browse Shopee "Daily Discover / You May Also Like".</li>
        <li><strong>4. Benchmark Store New Arrivals</strong>: Follow proven top-account new listings with verified market demand.</li>
        <li class="note-item">Douyin/RED viral items: Do not enter if Shopee monthly sales &lt; <code>1,000</code> unless benchmark stores already list it.</li>
      </ul>
    `,
    cardValidationHtml: `
      <h3>Demand &amp; Price Validation Gates</h3>
      <div class="metric-row">
        <div class="metric-box">
          <div class="metric-label">Demand Threshold</div>
          <div class="metric-value">&gt; 1,000</div>
          <div class="metric-desc">Sum of monthly sales for Top 1–10 (or Top 20)</div>
        </div>
        <div class="metric-box">
          <div class="metric-label">Competitive Band</div>
          <div class="metric-value">Top 1–20</div>
          <div class="metric-desc">List if price fits this range with profit</div>
        </div>
      </div>
      <ul class="clean-list">
        <li><strong>Cannot fit price band</strong>: Sourcing cost is too high—<strong>switch suppliers</strong> instead of forcing a listing.</li>
        <li><strong>Small-Seller Traffic</strong>: Shopee allocates traffic to smaller stores; do not skip categories just because big sellers exist.</li>
      </ul>
    `,
    cardMarginHtml: `
      <h3>Margin Formulas &amp; Benchmarks</h3>
      <div class="formula-box">
        <div><strong>Gross Profit</strong> = Price − Cost(incl. shipping) − Platform Fee (− Ad Spend)</div>
        <div><strong>Gross Margin</strong> = Gross Profit ÷ Price × 100%</div>
        <div><strong>Net Profit</strong> = Gross Profit − Fixed Overhead (est. 10%–15% of revenue)</div>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Source / Role</th><th>Target Margin</th><th>Notes</th></tr>
          </thead>
          <tbody>
            <tr><td>Mainland China Import</td><td><strong>45%–58%</strong> (min 45%)</td><td>Alt note cites 45%–50%</td></tr>
            <tr><td>Taiwan Local Stock</td><td><strong>≥ 38%</strong></td><td>Must cover fixed overhead</td></tr>
            <tr><td>Traffic-Driver SKU</td><td><strong>20%–25%</strong></td><td>Only valid if buyers bundle profitable SKUs</td></tr>
          </tbody>
        </table>
      </div>
    `,
    cardPitfallsHtml: `
      <h3>Five Sourcing Pitfalls to Avoid</h3>
      <div class="pill-grid">
        <span class="danger-pill">Short-lived viral gimmicks (dead stock risk)</span>
        <span class="danger-pill">Seasonal-only items as main SKUs</span>
        <span class="danger-pill">Bulky items consuming warehouse space</span>
        <span class="danger-pill">Unregulated/restricted: appliances, cosmetics, kids, pest control</span>
        <span class="danger-pill">Third-party food products</span>
      </div>
    `,
    secListingTitle: "Listing Optimization & Store Trust Rules",
    cardTitleRuleHtml: `
      <h3>High-Converting Title Formula</h3>
      <div class="template-bar">
        [Promo / Edge] + [Quantified Differentiator] + [Core Keyword] + [Related Search Terms]
      </div>
      <div class="grid-2">
        <div>
          <h4>Key Writing Rules</h4>
          <ul class="clean-list">
            <li><strong>First 2 Lines Matter Most</strong>: Put promos and differentiators upfront for mobile screens.</li>
            <li><strong>No Indie Brand at Start</strong>: Only famous brands lead the title; place your logo at top-right of main image.</li>
            <li><strong>Space Long Names</strong>: Add spaces after long product names for short search keywords.</li>
            <li><strong>Promo Phrasing</strong>: Use "Multi-item 5% off" instead of "2-item 5% off"; advertise free shipping only with Eco-Packaging enabled.</li>
            <li><strong>Quantify Claims</strong>: Write "3-sec instant dry" instead of "absorbent"; add warranty, SGS, or liability insurance.</li>
          </ul>
        </div>
        <div class="warning-box">
          <h4>⚠️ Strictly Prohibited</h4>
          <ul class="clean-list">
            <li><strong>Medical Claims</strong>: Words like cure, treat, relieve fatigue (fines start at <strong>200K TWD</strong>) and before/after photos.</li>
            <li><strong>Superlatives</strong>: Cheapest, #1, best, one-and-only (Fair Trade Act violation).</li>
            <li><strong>Typos</strong>: Hurts trust and search matching.</li>
          </ul>
        </div>
      </div>
    `,
    cardImagesHtml: `
      <h3>Main Image &amp; 8-Image Gallery Rules</h3>
      <ul class="clean-list">
        <li><strong>High-Density Main Image</strong>: Use large readable text in thumbnail view showing your differentiator; skip minimalist art.</li>
        <li><strong>Layout</strong>: Brand logo at top-right; key differentiator and shipping badge elsewhere.</li>
        <li><strong>8 Gallery Images</strong>: <strong>One key point per image</strong> (shoppers spend only 1–2s per swipe).</li>
      </ul>
    `,
    cardDescOrderHtml: `
      <h3>Description Structure &amp; Trust Signals</h3>
      <ol class="clean-ol">
        <li><strong>Top 3 Highlight Lines</strong> (visible before "See More" fold)</li>
        <li>How to Use</li>
        <li>Specifications (<strong>Always label "Made in Taiwan" if TW-made; omit origin for CN imports</strong>)</li>
        <li>Safety Precautions</li>
        <li>Warranty / Product Liability Insurance</li>
        <li>Cross-sell Other Store Products</li>
      </ol>
      <div class="trust-note">
        <strong>Required Trust Info</strong>: Taiwan stock/shipping, pro support, return policy, <strong>customer service phone</strong>.<br />
        <strong>Never Include</strong>: Physical street address on product or store pages (report risk).
      </div>
    `,
    cardStoreSetupHtml: `
      <h3>Store-Level Configuration</h3>
      <div class="pill-grid">
        <span class="info-pill">Enable Follow Prize for followers</span>
        <span class="info-pill">Use a clean, trustworthy store name</span>
        <span class="info-pill">Upload real packing/studio photos</span>
        <span class="info-pill">Record authentic spoken product videos</span>
        <span class="info-pill">Organize clear categories for bundling</span>
        <span class="info-pill">Enable Eco-Packaging for traffic boost</span>
        <span class="info-pill">Buy Product Liability Insurance (~2–3K/yr; mandatory for supplements)</span>
      </div>
    `,
    secAdsTitle: "P&L Analysis & Site-Wide Ads Rules",
    cardPnlHtml: `
      <h3>P&amp;L Analysis Sheet | Zero-Sum Game</h3>
      <p class="muted">Updated bi-weekly; the sole basis for ad adjustments and SKU decisions.</p>
      <div class="formula-box">
        <div><strong>Max Ad Share</strong> = Product Gross Margin − Min Acceptable Net Margin</div>
        <div><strong>Break-Even ROI</strong> = 1 ÷ Max Ad Share</div>
        <div><strong>Actual Ad Share</strong> = Ad Spend ÷ Product Revenue</div>
      </div>
      <div class="example-box">
        <strong>Course Examples:</strong><br />
        • 55% margin, 48% min net → Max Ad Share <code>7%</code> → Break-even ROI <code>1 ÷ 0.07 ≈ 14.28</code><br />
        • 55% margin, 40% min net → Max Ad Share <code>15%</code> → Break-even ROI <code>6.67</code> → Set conservative ROI <code>≥ 8</code>
      </div>
    `,
    cardAdRulesHtml: `
      <h3>Site-Wide Ads Execution Discipline</h3>
      <ul class="clean-list">
        <li><strong>Manual ROI per SKU</strong>: Never use system auto-recommended ROI or one global ROI.</li>
        <li><strong>Conservative Buffer</strong>: Set manual ROI higher than theoretical break-even to absorb daily swings.</li>
        <li><strong>Budget &amp; Learning Window</strong>: Set <code>200–300/day</code>; do <strong>NOT touch ROI or budget for 7–10 days</strong> so AI completes learning.</li>
        <li><strong>Read 7-Day Average Only</strong>: Ignore single-day volatility.</li>
        <li><strong>Budget Tuning</strong>: Raise budget or test Unlimited if underspending; scale slightly if capped early with strong 7-day ROI.</li>
        <li><strong>Works for High-Ticket Too</strong>: Same math applies across all price tiers.</li>
      </ul>
    `,
    cardDebugHtml: `
      <h3>4-Step Ad Troubleshooting Order (Do Not Tweak Ads First)</h3>
      <div class="debug-steps">
        <div class="debug-step"><div class="step-badge">Step 1</div><h4>Price Check</h4><p>Still in Top 1–20 price band? If not, lower sourcing cost, reprice, or switch supplier.</p></div>
        <div class="debug-step"><div class="step-badge">Step 2</div><h4>Demand Check</h4><p>Are Top 1–10 monthly sales still &gt; 1,000? Verify market demand hasn't shrunk.</p></div>
        <div class="debug-step"><div class="step-badge">Step 3</div><h4>Listing Check</h4><p>Check first 2 title lines, thumbnail clarity, 1-point-per-image gallery, and trust signals.</p></div>
        <div class="debug-step"><div class="step-badge">Step 4</div><h4>Ad Settings</h4><p>Still inside 7-day AI learning? Using auto ROI by mistake? Budget too low? Delist only if all fail.</p></div>
      </div>
    `,
    secToolsTitle: "Interactive Tools | ROI Calculator & Title Checker",
    calcTitle: "Site-Wide Ads ROI Calculator",
    lblPrice: "Selling Price",
    lblCost: "Landed Cost",
    lblFee: "Platform Fee",
    lblMinMargin: "Min Acceptable Net Margin (%)",
    resGrossProfitLabel: "Gross Profit",
    resGrossMarginLabel: "Gross Margin",
    resMaxAdLabel: "Max Ad Share",
    resTheoryRoiLabel: "Break-Even ROI",
    resSafeRoiLabel: "Recommended Conservative ROI (+20%)",
    unitCurrency: "TWD",
    calcInvalidPrice: "Please enter a selling price greater than 0.",
    calcInsufficient: "Insufficient",
    calcCannotRun: "Cannot Run",
    calcAdjustCost: "Lower cost or raise price first",
    calcNoBudgetHint: "⚠️ Gross margin is below your minimum net margin; zero ad budget room.",
    calcLowMarginHint: "⚠️ Margin below 38% (TW stock benchmark); ensure this is a traffic driver that bundles profitable SKUs.",
    calcHealthyHint: "✅ Healthy margin. Give 200–300/day budget and leave untouched for 7 days.",
    titleCheckerTitle: "Title Formula & Prohibited Word Checker",
    titleInputLabel: "Enter draft title (checks medical claims, superlatives, and promo phrasing)",
    titlePlaceholder: "Example: Multi-item 5% off | 3-sec instant dry microfiber cloth...",
    titleStatsText: (len) => `Length: <strong>${len}</strong> chars (keep promos &amp; differentiators in the first 24–30 chars for mobile)`,
    titleEmptyMsg: "Type a title above to check for prohibited terms and mobile-first structure.",
    titleMedErr: (hits) => `❌ Medical claim risk detected: "${hits}" — heavy fine risk, remove immediately.`,
    titleSupErr: (hits) => `❌ Superlative claim detected: "${hits}" — Fair Trade Act risk, replace with quantified facts.`,
    titlePromoWarn: "⚠️ Prefer 'Multi-item 5% off' (滿件95折) over '2-item 5% off' (兩件95折) to reduce buyer hesitation.",
    titleNumWarn: "⚠️ No numeric differentiator found in the first 30 chars; add quantified proof upfront.",
    titleOkMsg: "✅ No listed prohibited words detected. Double-check typos and spacing around long product names.",
    secSopTitle: "Daily & Long-Term SOP Checklist",
    tabLaunch: "New SKU Launch",
    tabDaily: "Daily (15–30m)",
    tabBiweekly: "Bi-Weekly P&L",
    tabMonthly: "Monthly / Quarterly",
    resetBtn: "Reset Tab",
    progressFmt: (done, total, pct) => `Completed ${done} / ${total} (${pct}%)`,
    secRulesTableTitle: "Item-by-Item Rules Matrix (Photos / Title / Copy / Store / Ads)",
    filterAll: "All Items",
    filterListing: "Photos / Title / Copy",
    filterStore: "Video / Store Setup",
    filterOps: "Sourcing / Pricing / Ads",
    thItem: "Item",
    thRules: "Core Rules",
    thMetrics: "Key Numbers / Order",
    thAvoid: "⚠️ Avoid / Pitfalls",
    rulesMatrix: [
      {
        cat: "listing",
        item: "1. Main Image",
        rules: "High-density info style; highlight core differentiators (e.g., larger size, 3-yr warranty) and shipping promo badges.",
        metrics: "Large text readable in thumbnail; brand logo at top-right.",
        avoid: "Artsy minimalist photos; unreadable small text in thumbnails."
      },
      {
        cat: "listing",
        item: "2. 8 Gallery Images",
        rules: "Strictly one key point per image for instant scannability.",
        metrics: "8 images total; shoppers spend only 1–2s per image.",
        avoid: "Crowding multiple points in one image; before/after comparison photos."
      },
      {
        cat: "listing",
        item: "3. Product Title",
        rules: "Put promos & quantified differentiators upfront (e.g., 3-sec dry); add space after long names; add warranty/SGS/urgency.",
        metrics: "Formula: Promo → Differentiator → Core Keyword → Related Terms; mobile shows first 2 lines.",
        avoid: "Indie brand at title start; medical claims (200K+ TWD fine); superlatives; '2-item 5% off' (use Multi-item); typos."
      },
      {
        cat: "listing",
        item: "4. Product Copy / Description",
        rules: "Include TW shipping, pro support, returns, service phone; label Made in Taiwan for TW goods.",
        metrics: "Order: 3 highlight lines → usage → specs → safety → warranty/insurance → cross-sell.",
        avoid: "NEVER include physical street address; omit origin for CN imports; no medical/superlative claims."
      },
      {
        cat: "store",
        item: "5. Product Video",
        rules: "Record authentic spoken real-use videos to build trust and boost conversion.",
        metrics: "Down-to-earth, real-life demo & voiceover.",
        avoid: "Overly stiff corporate ads disconnected from shoppers."
      },
      {
        cat: "store",
        item: "6. Store Setup & Trust",
        rules: "Enable Follow Prize; upload real packing/studio photos; clear categories; enable Eco-Packaging for traffic boost.",
        metrics: "Product Liability Insurance ~2–3K/yr (mandatory for supplements).",
        avoid: "Weird/edgy store names (scam risk); expired insurance."
      },
      {
        cat: "ops",
        item: "7. Sourcing & Pricing",
        rules: "4 sources: accessories, daily items, interest+demand, benchmark arrivals; switch supplier if cost can't fit price band.",
        metrics: "Top 1–10 sales > 1,000; Top 1–20 price band; 7:2:1 mix (≥30 SKUs); Margin: CN 45–58%, TW ≥38%, Driver 20–25%.",
        avoid: "Viral gimmicks, seasonal main SKUs, bulky items, uncertified restricted goods, 3rd-party food; overstocking."
      },
      {
        cat: "ops",
        item: "8. P&L & Site-Wide Ads",
        rules: "Launch ads only after listing & P&L math are done; manual ROI per SKU; read 7-day avg; debug Price→Demand→Listing→Ads.",
        metrics: "Break-even ROI = 1 ÷ (Margin - Min Net), then buffer higher; 200–300/day budget; 7–10 days untouched; bi-weekly P&L.",
        avoid: "System Auto ROI; tweaking during 7-day learning; burning ads on unoptimized listings."
      }
    ],
    secSpecTableTitle: "Detailed Requirements Matrix (Photos / Copy / Store / Ops)",
    specFilterAll: "All Specs",
    specFilterPhoto: "Main & 8 Images",
    specFilterTitle: "Product Title",
    specFilterCopy: "Description Copy",
    specFilterStore: "Video & Store",
    specFilterOps: "Sourcing / Price / Ads",
    thSpecCat: "Category",
    thSpecPoint: "Specific Item",
    thSpecReq: "Explicit Requirement",
    thSpecLimit: "Numbers / Examples / Avoid",
    specMatrix: [
      { cat: "photo", category: "Main Image", point: "Visual Style", req: "High-density combat layout focused on CTR & conversion, not artsy aesthetics.", limit: "No minimalist art style" },
      { cat: "photo", category: "Main Image", point: "Font Size", req: "Use large text readable even in mobile thumbnail view.", limit: "Instant readability in thumbnail" },
      { cat: "photo", category: "Main Image", point: "Callouts & Badges", req: "Put core differentiators and shipping promo badges directly on image.", limit: "e.g., Larger size / 3-yr protection" },
      { cat: "photo", category: "Main Image", point: "Logo Placement", req: "Place your brand logo consistently in one fixed corner.", limit: "Top-right corner of main image" },
      { cat: "photo", category: "8 Gallery Images", point: "Count & Focus", req: "Prepare 8 gallery images; strictly one key point per image.", limit: "8 images; shoppers spend 1–2s each" },
      { cat: "photo", category: "8 Gallery Images", point: "Image Taboo", req: "Do not use misleading or non-compliant comparison visuals.", limit: "No before/after comparison photos" },
      { cat: "title", category: "Product Title", point: "Fixed Formula", req: "Promo/Edge → Quantified Differentiator → Core Keyword → Related Terms.", limit: "No legacy keyword stuffing" },
      { cat: "title", category: "Product Title", point: "First 2 Lines", req: "Put promos & differentiators upfront; leave trailing keywords for algorithm.", limit: "Mobile shows first 2 lines only" },
      { cat: "title", category: "Product Title", point: "Brand Rule", req: "Only famous brands lead the title; keep indie brand names out of title start.", limit: "Put indie logo at main image top-right" },
      { cat: "title", category: "Product Title", point: "Spacing", req: "Add spaces after long product names followed by short search terms.", limit: "Improves search matching" },
      { cat: "title", category: "Product Title", point: "Quantified Proof", req: "Replace vague adjectives with concrete numbers.", limit: "Use '3-sec dry', not 'absorbent'" },
      { cat: "title", category: "Product Title", point: "Promo Wording", req: "Advertise free shipping only with Eco-Packaging; use Multi-item 5% off.", limit: "No '2-item 5% off' (causes hesitation)" },
      { cat: "title", category: "Product Title", point: "Trust & Urgency", req: "Include warranty, SGS, liability insurance (20M), or stock urgency.", limit: "e.g., Raw material running out" },
      { cat: "title", category: "Product Title", point: "Prohibited Words", req: "Zero medical claims, superlatives, or typos.", limit: "Medical fines 200K+ TWD; no #1/cheapest" },
      { cat: "copy", category: "Description", point: "Top 3 Lines", req: "Write 3 punchy highlight lines at the very top before the fold.", limit: "Visible before 'See More'" },
      { cat: "copy", category: "Description", point: "6-Part Sequence", req: "Top 3 lines → Usage → Specs → Safety → Warranty/Insurance → Cross-sell.", limit: "Follow fixed order strictly" },
      { cat: "copy", category: "Description", point: "Trust Signals", req: "State TW stock/shipping, pro support, return policy, and service phone.", limit: "Builds local seller trust" },
      { cat: "copy", category: "Description", point: "Origin Labeling", req: "Always label Made in Taiwan for TW goods; omit origin for CN imports.", limit: "Label TW; hide CN origin" },
      { cat: "copy", category: "Description", point: "Copy Taboo", req: "Never put a physical street address on product or store pages.", limit: "No street address (report risk)" },
      { cat: "store", category: "Video", point: "Video Style", req: "Shoot down-to-earth spoken real-use demo videos.", limit: "Lifts conversion rate" },
      { cat: "store", category: "Store Setup", point: "Photos & Name", req: "Show real packing/studio photos; pick a normal, trustworthy store name.", limit: "Avoid weird/edgy names" },
      { cat: "store", category: "Store Setup", point: "Features & Menu", req: "Enable Follow Prize and keep categories clear for bundling.", limit: "Supports 7:2:1 mix" },
      { cat: "store", category: "Store Setup", point: "Eco-Packaging", req: "Enable Eco-Packaging for traffic boost and free-shipping title tag.", limit: "Contact PM if rejected" },
      { cat: "store", category: "Store Setup", point: "Liability Insurance", req: "Buy Product Liability Insurance; mandatory for health supplements.", limit: "~2–3K/yr; track expiration" },
      { cat: "ops", category: "Sourcing & Price", point: "Mix & SKU Count", req: "Use low-ticket SKUs to build store score and lift high-ticket items.", limit: "7:2:1 mix; ≥ 30 SKUs for new stores" },
      { cat: "ops", category: "Sourcing & Price", point: "Capital & Stock", req: "Scale gradually and prioritize cash flow.", limit: "1M rev ≈ 500K stock; Out-of-Stock > Overstock" },
      { cat: "ops", category: "Sourcing & Price", point: "Demand & Band", req: "Verify Top 1–10 monthly sales and Top 1–20 price band; switch supplier if too costly.", limit: "Sales > 1,000; no price wars" },
      { cat: "ops", category: "Sourcing & Price", point: "Margin Floors", req: "Cover fixed overhead (10%–15% of revenue) with proper margin floors.", limit: "CN 45–58%; TW ≥38%; Driver 20–25%" },
      { cat: "ops", category: "Sourcing & Price", point: "5 Pitfalls", req: "Avoid viral gimmicks, seasonal main SKUs, bulky, uncertified restricted, 3rd-party food.", limit: "Restricted: appliances, cosmetics, kids, pest" },
      { cat: "ops", category: "P&L & Ads", point: "Ad Discipline", req: "Launch after listing & P&L math; manual ROI buffered higher; 7-day avg; bi-weekly P&L.", limit: "200–300/day; 7–10 days untouched" }
    ],
    sopData: {
      launch: [
        { group: "1. Sourcing & Validation", items: [
          "Candidate sourced from daily items / interest / benchmark new arrivals / Daily Discover",
          "Top 1–10 (or Top 20) monthly sales sum > 1,000 verified",
          "Price fits Top 1–20 competitive band with profit after all costs (else switch supplier)",
          "No pitfalls: viral gimmicks, seasonal-only main SKUs, bulky items, uncertified restricted goods, 3rd-party food",
          "Health supplements: Product Liability Insurance active (~2–3K/yr)"
        ]},
        { group: "2. Margin & ROI Baseline", items: [
          "Gross margin checked: CN import 45%–58% (min 45%); TW local ≥ 38%",
          "Recorded min net margin, max ad share, and break-even ROI"
        ]},
        { group: "3. Title & Visuals", items: [
          "Title follows: Promo → Quantified Differentiator → Core Keyword → Related Keywords",
          "No indie brand at start; use 'Multi-item 5% off' instead of '2-item 5% off'",
          "Zero medical claims, zero superlatives, zero typos",
          "Main image: large text readable in thumbnail; logo at top-right",
          "8 gallery images: strictly 1 key point per image",
          "Description order: 3 highlight lines → usage → specs → safety → warranty/insurance → cross-sell",
          "Trust info complete (TW shipping, support, returns, phone); NO physical address",
          "Origin: label Made in Taiwan for TW goods; omit origin for CN imports"
        ]},
        { group: "4. Store & Site-Wide Ads", items: [
          "Assigned to category; store maintains Low:Mid:High = 7:2:1 (≥ 30 SKUs)",
          "Enable Site-Wide Ads with conservative Manual ROI (never Auto)",
          "Set 200–300/day budget; keep untouched for 7 days for AI learning"
        ]}
      ],
      daily: [
        { group: "1. Orders & Trust (15–30 min)", items: [
          "Process orders & shipments; maintain Taiwan shipping label",
          "Reply to buyer messages; verify service phone visible and no street address",
          "Confirm Follow Prize remains enabled"
        ]},
        { group: "2. Ads Quick Check (7-Day Avg Only)", items: [
          "7-day avg ROI ≥ target → keep settings untouched",
          "7-day avg well below target → run 4-step product audit before touching ads",
          "Budget underspent → raise daily budget or test Unlimited",
          "Budget capped early with good 7-day ROI → increase budget slightly"
        ]},
        { group: "3. Competitors & Compliance", items: [
          "Monitor benchmark accounts for new product ideas",
          "Verify main SKUs stay in Top 1–20 price band (flag drift for bi-weekly review)",
          "Verify zero prohibited claims and active liability insurance"
        ]}
      ],
      biweekly: [
        { group: "1. P&L Analysis Sheet", items: [
          "Log revenue, landed cost, ad spend, fees; compute margin & actual ad share per SKU",
          "Actual ad share > max limit → raise manual ROI (do not blindly slash budget)",
          "Actual ad share well below limit with strong 7-day ROI → loosen ROI or raise budget"
        ]},
        { group: "2. SKU Triage & Inventory", items: [
          "High margin + strong ads → maintain & source accessory extensions",
          "Good margin + high ad share → tune manual ROI; chronically low margin → re-cost or delist",
          "Audit 7:2:1 mix and ≥ 30 active SKUs",
          "Queue qualified benchmark new arrivals (> 1,000 monthly sales)",
          "Enforce Out-of-Stock > Overstock; strictly cap seasonal/hype inventory"
        ]}
      ],
      monthly: [
        { group: "Monthly / Quarterly Audit", items: [
          "Verify Eco-Packaging remains active for traffic boost (contact PM if rejected)",
          "Check Product Liability Insurance expiration date",
          "Keep seasonal items as bonus only with tight stock control",
          "Search your own listings as a shopper to audit mobile title & thumbnail experience"
        ]}
      ]
    }
  }
};

const STORAGE_KEY = "shopee_sop_checklist_v1";
let checklistState = {};
try {
  checklistState = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
} catch {
  checklistState = {};
}

const urlParams = new URLSearchParams(window.location.search);
let currentLang = urlParams.get("lang") === "en" ? "en" : "zh";
let currentTheme = ["light", "dark", "auto"].includes(urlParams.get("theme"))
  ? urlParams.get("theme")
  : "auto";
let currentTab = "launch";

const navMenu = document.getElementById("navMenu");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelectorAll(".nav-link");
const langToggle = document.getElementById("langToggle");
const themeToggle = document.getElementById("themeToggle");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
    navMenu.classList.remove("open");
  });
});

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  const isDark =
    theme === "dark" ||
    (theme === "auto" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  themeToggle.textContent = isDark ? "☀️" : "🌙";
}

themeToggle.addEventListener("click", () => {
  const isDarkNow =
    currentTheme === "dark" ||
    (currentTheme === "auto" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  applyTheme(isDarkNow ? "light" : "dark");
});

function renderStaticAndI18n() {
  const t = window.SHOPEE_I18N[currentLang];
  document.documentElement.lang = currentLang === "en" ? "en" : "zh-Hant";
  langToggle.textContent = currentLang === "en" ? "中文" : "EN";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (t[key]) el.setAttribute("placeholder", t[key]);
  });

  document.getElementById("flowChain").innerHTML = t.flowSteps
    .map((step, i) => `<div class="flow-step"><span>${i + 1}</span><div>${step}</div></div>`)
    .join("");

  document.getElementById("principlesGrid").innerHTML = t.principles
    .map(
      (p) => `
      <div class="card rule-card">
        <div class="rule-num">${p.num}</div>
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
      </div>`
    )
    .join("");

  document.getElementById("cardCapital").innerHTML = t.cardCapitalHtml;
  document.getElementById("cardSources").innerHTML = t.cardSourcesHtml;
  document.getElementById("cardValidation").innerHTML = t.cardValidationHtml;
  document.getElementById("cardMargin").innerHTML = t.cardMarginHtml;
  document.getElementById("cardPitfalls").innerHTML = t.cardPitfallsHtml;
  document.getElementById("cardTitleRule").innerHTML = t.cardTitleRuleHtml;
  document.getElementById("cardImages").innerHTML = t.cardImagesHtml;
  document.getElementById("cardDescOrder").innerHTML = t.cardDescOrderHtml;
  document.getElementById("cardStoreSetup").innerHTML = t.cardStoreSetupHtml;
  document.getElementById("cardPnl").innerHTML = t.cardPnlHtml;
  document.getElementById("cardAdRules").innerHTML = t.cardAdRulesHtml;
  document.getElementById("cardDebug").innerHTML = t.cardDebugHtml;

  updateRoiCalculator();
  checkTitle();
  renderChecklist();
  renderRulesMatrix();
  renderSpecMatrix();
  applySearchFilter();
}

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "zh" ? "en" : "zh";
  renderStaticAndI18n();
});

const searchInput = document.getElementById("searchInput");
function applySearchFilter() {
  const q = searchInput.value.trim().toLowerCase();
  const cards = document.querySelectorAll(".content-section .card");
  cards.forEach((card) => {
    if (!q) {
      card.classList.remove("hidden-by-search");
      return;
    }
    const text = card.innerText.toLowerCase();
    card.classList.toggle("hidden-by-search", !text.includes(q));
  });
}
searchInput.addEventListener("input", applySearchFilter);

document.getElementById("printBtn").addEventListener("click", () => {
  window.print();
});

const calcInputs = ["calcPrice", "calcCost", "calcFee", "calcMinNetMargin"].map((id) =>
  document.getElementById(id)
);

function updateRoiCalculator() {
  const t = window.SHOPEE_I18N[currentLang];
  const price = parseFloat(document.getElementById("calcPrice").value) || 0;
  const cost = parseFloat(document.getElementById("calcCost").value) || 0;
  const fee = parseFloat(document.getElementById("calcFee").value) || 0;
  const minNetMargin = parseFloat(document.getElementById("calcMinNetMargin").value) || 0;

  const hint = document.getElementById("calcHint");
  if (price <= 0) {
    hint.textContent = t.calcInvalidPrice;
    return;
  }

  const grossProfit = price - cost - fee;
  const grossMarginPct = (grossProfit / price) * 100;
  const maxAdSharePct = grossMarginPct - minNetMargin;

  document.getElementById("resGrossProfit").textContent = `${grossProfit.toFixed(1)} ${t.unitCurrency}`;
  document.getElementById("resGrossMargin").textContent = `${grossMarginPct.toFixed(1)}%`;

  if (maxAdSharePct <= 0) {
    document.getElementById("resMaxAdShare").textContent = `${maxAdSharePct.toFixed(1)}% (${t.calcInsufficient})`;
    document.getElementById("resTheoryRoi").textContent = t.calcCannotRun;
    document.getElementById("resSafeRoi").textContent = t.calcAdjustCost;
    hint.textContent = t.calcNoBudgetHint;
    hint.style.color = "var(--danger)";
  } else {
    const theoryRoi = 1 / (maxAdSharePct / 100);
    const safeRoi = Math.ceil(theoryRoi * 1.2 * 10) / 10;
    document.getElementById("resMaxAdShare").textContent = `${maxAdSharePct.toFixed(1)}%`;
    document.getElementById("resTheoryRoi").textContent = theoryRoi.toFixed(2);
    document.getElementById("resSafeRoi").textContent = `${safeRoi.toFixed(1)}+`;

    if (grossMarginPct < 38) {
      hint.textContent = t.calcLowMarginHint;
      hint.style.color = "var(--warning)";
    } else {
      hint.textContent = t.calcHealthyHint;
      hint.style.color = "var(--success)";
    }
  }
}

calcInputs.forEach((input) => input.addEventListener("input", updateRoiCalculator));

const MEDICAL_WORDS = ["改善", "治療", "舒緩疲勞", "療效", "治癒", "預防疾病", "消炎", "止痛", "cure", "treat"];
const SUPERLATIVE_WORDS = ["最便宜", "最棒", "第一名", "絕無僅有", "最好", "最強", "史上最", "全網最低", "cheapest", "#1"];

const titleInput = document.getElementById("titleInput");
const titleStats = document.getElementById("titleStats");
const titleCheckOutput = document.getElementById("titleCheckOutput");

function checkTitle() {
  const t = window.SHOPEE_I18N[currentLang];
  const val = titleInput.value;
  titleStats.innerHTML = t.titleStatsText(val.length);
  titleCheckOutput.innerHTML = "";

  if (!val.trim()) {
    titleCheckOutput.innerHTML = `<div class="check-msg ok">${t.titleEmptyMsg}</div>`;
    return;
  }

  const messages = [];
  const lowerVal = val.toLowerCase();
  const hitMedical = MEDICAL_WORDS.filter((w) => lowerVal.includes(w.toLowerCase()));
  if (hitMedical.length > 0) {
    messages.push({ type: "err", text: t.titleMedErr(hitMedical.join("、")) });
  }

  const hitSuper = SUPERLATIVE_WORDS.filter((w) => lowerVal.includes(w.toLowerCase()));
  if (hitSuper.length > 0) {
    messages.push({ type: "err", text: t.titleSupErr(hitSuper.join("、")) });
  }

  if (val.includes("兩件95折") || val.includes("2件95折") || val.includes("兩件 95 折")) {
    messages.push({ type: "warn", text: t.titlePromoWarn });
  }

  if (!/\d/.test(val.slice(0, 30))) {
    messages.push({ type: "warn", text: t.titleNumWarn });
  }

  if (messages.length === 0) {
    messages.push({ type: "ok", text: t.titleOkMsg });
  }

  titleCheckOutput.innerHTML = messages
    .map((m) => `<div class="check-msg ${m.type}">${m.text}</div>`)
    .join("");
}

titleInput.addEventListener("input", checkTitle);

const sopTabs = document.querySelectorAll("#sopTabs .tab-btn");
const rulesFilterTabs = document.querySelectorAll("#rulesFilterTabs .tab-btn");
let currentRulesFilter = "all";

function renderRulesMatrix() {
  const t = window.SHOPEE_I18N[currentLang];
  const tbody = document.getElementById("rulesMatrixBody");
  if (!tbody) return;
  const rows = t.rulesMatrix.filter(
    (r) => currentRulesFilter === "all" || r.cat === currentRulesFilter
  );
  tbody.innerHTML = rows
    .map(
      (r) => `
      <tr>
        <td data-label="${t.thItem}">${r.item}</td>
        <td data-label="${t.thRules}">${r.rules}</td>
        <td data-label="${t.thMetrics}">${r.metrics}</td>
        <td data-label="${t.thAvoid}">${r.avoid}</td>
      </tr>`
    )
    .join("");
}

rulesFilterTabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    rulesFilterTabs.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentRulesFilter = btn.dataset.filter;
    renderRulesMatrix();
  });
});

const specFilterTabs = document.querySelectorAll("#specFilterTabs .tab-btn");
let currentSpecFilter = "all";

function renderSpecMatrix() {
  const t = window.SHOPEE_I18N[currentLang];
  const tbody = document.getElementById("specMatrixBody");
  if (!tbody) return;
  const rows = t.specMatrix.filter(
    (r) => currentSpecFilter === "all" || r.cat === currentSpecFilter
  );
  tbody.innerHTML = rows
    .map(
      (r) => `
      <tr>
        <td data-label="${t.thSpecCat}">${r.category}</td>
        <td data-label="${t.thSpecPoint}"><strong>${r.point}</strong></td>
        <td data-label="${t.thSpecReq}">${r.req}</td>
        <td data-label="${t.thSpecLimit}">${r.limit}</td>
      </tr>`
    )
    .join("");
}

specFilterTabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    specFilterTabs.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentSpecFilter = btn.dataset.filter;
    renderSpecMatrix();
  });
});

const checklistContainer = document.getElementById("checklistContainer");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

function renderChecklist() {
  const t = window.SHOPEE_I18N[currentLang];
  const groups = t.sopData[currentTab];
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
  progressText.textContent = t.progressFmt(checkedCount, total, pct);
  progressFill.style.width = `${pct}%`;

  checklistContainer.querySelectorAll("input[type='checkbox']").forEach((cb) => {
    cb.addEventListener("change", (e) => {
      const k = e.target.dataset.key;
      checklistState[k] = e.target.checked;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(checklistState));
      } catch {
        // ignore storage errors
      }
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
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checklistState));
  } catch {
    // ignore storage errors
  }
  renderChecklist();
});

applyTheme(currentTheme);
renderStaticAndI18n();
