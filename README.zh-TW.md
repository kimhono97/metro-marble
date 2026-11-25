# 🚇 Metro Marble（地鐵大富翁）

[English](./README.md) | [한국어](./README.ko.md) | [日本語](./README.ja.md) | [简体中文](./README.zh-CN.md) | **繁體中文**

基於 **TypeScript · React · Three.js (React Three Fiber) · Ably Realtime** 開發的 **真實城市地鐵路網 3D 站區經營策略桌遊**，支援手機、平板與桌面端安裝的 PWA 應用。

🌐 **線上試玩**: https://metro-marble.vercel.app/

---

## ✨ 核心特色

- **真實地理 3D 地鐵棋盤（首爾）**：基於首爾 2 號線環線 + 內部 12 條路線（**13 條路線 · 46 座可交易轉乘站 · 12 個色塊區域 · 32 張新聞/公文卡**）及漢江水系真實經緯度座標建構。
- **互動式 3D 地球儀地圖選擇**：基於 Natural Earth 110m 大陸資料的 3D 地球儀，支援 GPS 自動定位最近可用城市（東京、莫斯科、倫敦即將推出）。
- **豐富規則預設與自訂選項**：
  - 預設：**🏛️ 經典** / **⚡ 極速** / **🔥 狂熱**
  - 自訂：行進方向（順/逆時針）、轉乘模式（強制/自選/隨機）、行情波動（固定 0% / 標準 ±20% / 劇烈 ±40%）、初始資金、建設條件（獨佔/自由）與單回合建設上限、結算週期、**強制收購**、**1 對 1 車站交易協商**。
- **自適應 4 檔本機 AI 與 4-AI 觀戰**：提供 `入門 / 簡單 / 普通 / 困難` 四檔本機 AI 及全 AI 觀戰模式。
- **線上連線與外部 LLM 代理人對戰**：透過 Ably Realtime 產生 6 碼房間代碼邀請好友，或透過 [public/agent-help.md](./public/agent-help.md) 協定邀請外部 AI 代理人同場競技。
- **確定性 3D 重播 (`metro-marble-replay/v1`)**：基於隨機種子的完整 3D 對局重播，並支援全體對比曲線與單公司 K 線（OHLC）切換圖表。
- **5 語言完整在地化**：支援 **繁體中文 · 简体中文 · 한국어 · English · 日本語**（介面、3D 站名標籤、卡牌、城市主題營運商名稱及內建遊戲手冊）。
- **混合 Web Audio 音訊引擎**：大廳休閒 BGM 與城市傳統五聲音階 BGM（支援直接替換實錄樂器音檔），搭配零延遲程式合成音效。

---

## 🚀 本機執行

```bash
npm install
npm run dev       # 啟動本機開發伺服器 (http://localhost:5173)
```

單人模式與 4-AI 觀戰無需任何 API Key。若需在本機建立連線房間，請新增 `.env.local` 並填入 `ABLY_API_KEY`（請勿提交至 Git）。

```bash
npm test          # Vitest 單元測試與 10 局自博弈不變量檢驗
npm run build     # 嚴格 TypeScript 檢查 + Vite 正式建置
```

---

## 📄 授權條款

詳見 [LICENSE](./LICENSE)。
