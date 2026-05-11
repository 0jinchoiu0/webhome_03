# DRAM 記憶體價格追蹤系統 - 快速啟動指南

## 🚀 三步快速開始

### 1️⃣ 安裝依賴

進入項目目錄，執行：

```bash
npm install
```

這將安裝以下依賴：
- **Express.js** - Web 框架
- **SQLite3** - 數據庫
- **Body-Parser** - 請求解析中間件

### 2️⃣ 啟動應用

```bash
npm start
```

或開發模式 (支持自動重載)：

```bash
npm run dev
```

你應該看到：
```
數據庫已連接
DRAM 價格追蹤系統運行在 http://localhost:3000
```

### 3️⃣ 訪問應用

打開瀏覽器，訪問：
```
http://localhost:3000
```

## 📋 功能檢查清單

進入應用後，測試以下功能：

- [ ] 頁面正常加載（紫色漸變背景）
- [ ] 新增記錄表單可見
- [ ] 查詢功能區域可見
- [ ] 表格區域正常顯示

## ⚙️ 環境變量 (可選)

默認配置：
- **端口**: 3000
- **主機**: localhost
- **數據庫**: SQLite (dram_prices.db)

可通過環境變量自定義端口：

```bash
# Windows (PowerShell)
$env:PORT=8080
npm start

# Linux/Mac
PORT=8080 npm start
```

## 🔧 常見問題

### 1. 端口已被佔用

**錯誤**: `Error: listen EADDRINUSE: address already in use :::3000`

**解決**:
```bash
# 查找佔用端口的進程
netstat -ano | findstr :3000

# 殺死進程 (替換 PID)
taskkill /PID <PID> /F

# 或使用不同端口
PORT=3001 npm start
```

### 2. 數據庫文件未找到

**解決**: 數據庫會在首次運行時自動創建。檢查 `database/` 文件夾是否可寫。

### 3. SQL 語法錯誤

重新啟動應用即可修復。

## 📊 測試 API

使用 cURL 或 Postman 測試 API：

### 新增記錄
```bash
curl -X POST http://localhost:3000/api/prices \
  -H "Content-Type: application/json" \
  -d '{
    "product_name": "DDR4 32GB",
    "date": "2024-01-15",
    "price": 125.50
  }'
```

### 查詢全部
```bash
curl http://localhost:3000/api/prices
```

### 搜尋商品
```bash
curl "http://localhost:3000/api/prices/search/DDR4"
```

## 📂 文件結構回顧

```
dram-price-tracker/
├── app.js                          # Express 主應用
├── package.json                    # 依賴配置
├── bin/
│   └── www                         # 啟動腳本
├── routes/
│   └── prices.js                  # API 路由
├── database/
│   ├── db.js                      # 數據庫配置
│   └── dram_prices.db             # SQLite 數據庫 (運行時生成)
├── public/
│   └── index.html                 # 前端頁面
├── docs/
│   └── OPENSPEC.md                # 技術文檔
├── README.md                       # 項目說明
├── QUICK_START.md                 # 本文件
├── GITHUB_UPLOAD_GUIDE.md         # GitHub 上傳指南
└── .gitignore                     # Git 忽略規則
```

## 🐛 開發者模式

開發時使用 `npm run dev` 可自動重載：

```bash
npm run dev
```

修改任何 JavaScript 文件後，應用將自動重啟。

## 🔍 查看數據庫

若要直接檢查 SQLite 數據庫，可使用 SQLite 客戶端：

### 命令行工具
```bash
# 安裝 (如需要)
npm install -g sqlite3

# 打開數據庫
sqlite3 database/dram_prices.db

# SQLite 命令
.tables                    # 查看表
SELECT * FROM dram_prices; # 查詢數據
.exit                      # 退出
```

### GUI 工具
推薦使用 [DB Browser for SQLite](https://sqlitebrowser.org/)

## 📈 下一步

1. ✅ 基本應用已出發
2. 🔜 新增更多商品類型
3. 🔜 實施用戶認證
4. 🔜 添加數據可視化圖表
5. 🔜 配置自動爬蟲

## 📞 需要幫助？

- 查看 [README.md](./README.md) 了解功能概述
- 查看 [docs/OPENSPEC.md](./docs/OPENSPEC.md) 了解技術細節
- 查看 [GITHUB_UPLOAD_GUIDE.md](./GITHUB_UPLOAD_GUIDE.md) 上傳到 GitHub

---

**祝你使用愉快！** 🎉

**最後更新**: 2026-05-11
