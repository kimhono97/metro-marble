# 🚇 Metro Marble（地铁大富翁）

[English](./README.md) | [한국어](./README.ko.md) | [日本語](./README.ja.md) | **简体中文** | [繁體中文](./README.zh-TW.md)

基于 **TypeScript · React · Three.js (React Three Fiber) · Ably Realtime** 开发的 **真实城市地铁网络 3D 站区经营策略桌游**，支持手机、平板与桌面端安装的 PWA 应用。

🌐 **在线试玩**: https://metro-marble.vercel.app/

---

## ✨ 核心特色

- **真实地理 3D 地铁棋盘（首尔）**：基于首尔 2 号线环线 + 内部 12 条线路（**13 条线路 · 46 座可交易换乘站 · 12 个色块区域 · 32 张新闻/公文卡**）及汉江水系真实经纬度坐标构建。
- **交互式 3D 地球仪地图选择**：基于 Natural Earth 110m 大陆数据的 3D 地球仪，支持 GPS 自动定位最近可用城市（东京、莫斯科、伦敦即将推出）。
- **丰富规则预设与自定义选项**：
  - 预设：**🏛️ 经典** / **⚡ 极速** / **🔥 狂热**
  - 自定义：运行方向（顺/逆时针）、换乘模式（强制/自选/随机）、行情波动（固定 0% / 标准 ±20% / 剧烈 ±40%）、初始资金、建设条件（垄断/自由）与单回合建设上限、结算周期、**强制收购**、**1 对 1 车站交易协商**。
- **自适应 4 档本地 AI 与 4-AI 观战**：提供 `入门 / 简单 / 普通 / 困难` 四档本地 AI 及全 AI 观战模式。
- **在线联机与外部 LLM 智能体对战**：通过 Ably Realtime 生成 6 位房间码邀请好友，或通过 [public/agent-help.md](./public/agent-help.md) 协议邀请外部 AI 智能体同台竞技。
- **确定性 3D 回放 (`metro-marble-replay/v1`)**：基于随机种子的完整 3D 对局回放，并支持全体对比曲线与单公司 K 线（OHLC）切换图表。
- **5 语言完整本地化**：支持 **简体中文 · 繁體中文 · 한국어 · English · 日本語**（界面、3D 站名标签、卡牌、城市主题运营商名称及内置游戏手册）。
- **混合 Web Audio 音频引擎**：大厅休闲 BGM 与城市传统五声音阶 BGM（支持直接替换实录乐器音频），搭配零延迟程序合成音效。

---

## 🚀 本地运行

```bash
npm install
npm run dev       # 启动本地开发服务器 (http://localhost:5173)
```

单人模式与 4-AI 观战无需任何 API Key。若需在本地创建联机房间，请新建 `.env.local` 并填入 `ABLY_API_KEY`（请勿提交到 Git）。

```bash
npm test          # Vitest 单元测试与 10 局自博弈不变量校验
npm run build     # 严格 TypeScript 检查 + Vite 生产构建
```

---

## 📄 开源协议

详见 [LICENSE](./LICENSE)。
