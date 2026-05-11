# DRAM 記憶體價格追蹤系統

一個基於 Express.js 和 SQLite 的 DRAM 記憶體價格追蹤應用。

## 📸 功能概覽

- ✅ 新增 DRAM 價格記錄（商品名稱、日期、價格）
- 🔍 按商品名稱搜尋價格歷史
- 📅 按日期範圍查詢價格資料
- 📊 表格展示所有價格記錄
- ❌ 刪除不需要的記錄

## 🛠️ 技術棧

- **前端**: HTML5、CSS3、Vanilla JavaScript
- **後端**: Node.js 和 Express.js
- **數據庫**: SQLite3
- **API 風格**: RESTful

## 📁 項目結構

```
dram-price-tracker/
├── app.js                    # Express 主應用
├── package.json              # 項目依賴配置
├── bin/
│   └── www                   # 啟動腳本
├── routes/
│   └── prices.js            # 價格 API 路由
├── database/
│   └── db.js                # 數據庫連接和初始化
├── public/
│   └── index.html           # 前端頁面
├── docs/
│   └── OPENSPEC.md          # 詳細實現文檔
└── README.md                # 本文件
```

## 🚀 快速開始

### 前置條件

- Node.js 14+ 
- npm 或 yarn

### 安裝

1. 克隆倉庫
```bash
git clone https://github.com/yourusername/dram-price-tracker.git
cd dram-price-tracker
```

2. 安裝依賴
```bash
npm install
```

### 運行

```bash
# 開發模式
npm run dev

# 生產模式
npm start
```

應用將在 `http://localhost:3000` 啟動

## 📝 API 文檔

### 基礎 URL
```
http://localhost:3000/api/prices
```

### 主要端點

#### 新增記錄
```http
POST /api/prices
Content-Type: application/json

{
  "product_name": "DDR4 32GB",
  "date": "2024-01-15",
  "price": 125.50
}
```

#### 獲取所有記錄
```http
GET /api/prices
```

#### 按商品搜尋
```http
GET /api/prices/search/{product_name}
```

#### 日期範圍查詢
```http
GET /api/prices/range?startDate=2024-01-01&endDate=2024-01-31&productName=DDR4
```

#### 刪除記錄
```http
DELETE /api/prices/{id}
```

詳見 [OPENSPEC.md](./docs/OPENSPEC.md) 了解完整 API 文檔。

## 🗄️ 數據庫

### 表結構

```sql
CREATE TABLE dram_prices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_name TEXT NOT NULL,
  date TEXT NOT NULL,
  price REAL NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 💡 使用示例

### 1. 新增記錄
- 填入商品名稱（如："DDR4 32GB"）
- 選擇日期
- 輸入價格（USD）
- 點擊"新增記錄"

### 2. 查詢記錄
- 在搜尋框輸入商品名稱，點擊"搜尋"
- 或在日期範圍查詢中選擇日期區間
- 點擊"顯示全部"查看所有記錄

### 3. 刪除記錄
- 在表格中點擊該記錄的"刪除"按鈕
- 確認刪除

## 📊 數據來源

商品數據參考自：[TrendForce DRAM 即期現貨](https://www.trendforce.com.tw/price/dram/dram_spot)

## 🔒 安全特性

- 參數化查詢防止 SQL 注入
- HTML 轉義防止 XSS 攻擊
- 前後端輸入驗證

## 📖 詳細文檔

完整的實現細節、API 設計規範和技術考量，請查看 [OPENSPEC.md](./docs/OPENSPEC.md)

## 🚧 未來計劃

- [ ] 用戶認證系統
- [ ] 數據可視化圖表
- [ ] CSV/Excel 數據導出
- [ ] 自動爬蟲更新數據
- [ ] 多語言支持

## 📝 許可證

ISC

## 👨‍💻 貢獻

歡迎提交 Issue 和 Pull Request！

## 📧 聯繫方式

有任何疑問？請提交 Issue 或聯繫開發團隊。

---

**最後更新**: 2026-05-11
