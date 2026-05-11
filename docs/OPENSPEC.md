# DRAM 記憶體價格追蹤系統 - OpenSpec 實現文檔

## 1. 項目概述

**項目名稱**: DRAM 記憶體價格追蹤系統  
**版本**: 1.0.0  
**開發日期**: 2026年5月11日  
**數據來源**: [TrendForce DRAM 即期現貨](https://www.trendforce.com.tw/price/dram/dram_spot)

### 1.1 項目背景

該系統用於追蹤和監控 DRAM (動態隨機存取記憶體) 的價格波動。用戶可以：
- 記錄不同型號 DRAM 的價格和日期
- 查詢歷史價格記錄
- 按商品名稱搜尋
- 按日期範圍查詢價格趨勢

### 1.2 關鍵指標

| 指標 | 說明 |
|------|------|
| 商品來源 | TrendForce 官方數據 |
| 主要類型 | DDR4、DDR5 記憶體 |
| 價格單位 | USD (美元) |
| 更新頻率 | 用戶手動更新 |

---

## 2. 系統架構

### 2.1 技術棧

```
┌─────────────────────────────────────────────┐
│           前端層 (Frontend)                  │
│  HTML5 / CSS3 / Vanilla JavaScript          │
└──────────────┬──────────────────────────────┘
               │
┌──────────────┴──────────────────────────────┐
│           應用層 (Application)              │
│  Express.js 4.x - REST API                  │
│  Body-Parser 中間件                         │
└──────────────┬──────────────────────────────┘
               │
┌──────────────┴──────────────────────────────┐
│           數據層 (Data)                      │
│  SQLite 3 - 輕量級數據庫                     │
│  sqlite3 Node.js 驅動程序                   │
└─────────────────────────────────────────────┘
```

### 2.2 項目目錄結構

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
│   └── OPENSPEC.md          # 本文檔
└── .gitignore               # Git 忽略文件
```

---

## 3. 數據庫設計

### 3.1 數據表: dram_prices

**用途**: 存儲 DRAM 價格記錄

**表結構**:

```sql
CREATE TABLE dram_prices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,         -- 唯一標識符
  product_name TEXT NOT NULL,                   -- 商品名稱 (例: DDR4 32GB)
  date TEXT NOT NULL,                           -- 記錄日期 (YYYY-MM-DD)
  price REAL NOT NULL,                          -- 價格 (USD)
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP, -- 創建時間
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP  -- 更新時間
)
```

### 3.2 索引設計

為提高查詢性能，創建以下索引：

- **idx_date**: 在 `date` 字段上建立索引，加快日期範圍查詢
- **idx_product**: 在 `product_name` 字段上建立索引，加快商品搜尋

```sql
CREATE INDEX idx_date ON dram_prices(date);
CREATE INDEX idx_product ON dram_prices(product_name);
```

### 3.3 數據示例

```json
[
  {
    "id": 1,
    "product_name": "DDR4 32GB",
    "date": "2024-01-15",
    "price": 125.50,
    "created_at": "2024-01-15 10:30:00",
    "updated_at": "2024-01-15 10:30:00"
  },
  {
    "id": 2,
    "product_name": "DDR5 32GB",
    "date": "2024-01-15",
    "price": 189.99,
    "created_at": "2024-01-15 10:35:00",
    "updated_at": "2024-01-15 10:35:00"
  }
]
```

---

## 4. API 設計規範

### 4.1 API 基礎 URL

```
http://localhost:3000/api/prices
```

### 4.2 API 端點

#### 4.2.1 新增價格記錄

**請求**:
```http
POST /api/prices
Content-Type: application/json

{
  "product_name": "DDR4 32GB",
  "date": "2024-01-15",
  "price": 125.50
}
```

**響應** (201 Created):
```json
{
  "id": 1,
  "product_name": "DDR4 32GB",
  "date": "2024-01-15",
  "price": 125.50
}
```

**錯誤響應** (400 Bad Request):
```json
{
  "error": "缺少必要的字段: product_name, date, price"
}
```

---

#### 4.2.2 獲取所有價格記錄

**請求**:
```http
GET /api/prices
```

**響應** (200 OK):
```json
[
  {
    "id": 1,
    "product_name": "DDR4 32GB",
    "date": "2024-01-15",
    "price": 125.50,
    "created_at": "2024-01-15 10:30:00",
    "updated_at": "2024-01-15 10:30:00"
  }
]
```

---

#### 4.2.3 按商品名稱搜尋

**請求**:
```http
GET /api/prices/search/DDR4
```

**響應** (200 OK):
```json
[
  {
    "id": 1,
    "product_name": "DDR4 32GB",
    "date": "2024-01-15",
    "price": 125.50,
    "created_at": "2024-01-15 10:30:00",
    "updated_at": "2024-01-15 10:30:00"
  }
]
```

---

#### 4.2.4 按日期範圍查詢

**請求**:
```http
GET /api/prices/range?startDate=2024-01-01&endDate=2024-01-31&productName=DDR4
```

**參數**:
- `startDate` (必需): 開始日期 (YYYY-MM-DD)
- `endDate` (必需): 結束日期 (YYYY-MM-DD)
- `productName` (可選): 商品名稱過濾

**響應** (200 OK):
```json
[
  {
    "id": 1,
    "product_name": "DDR4 32GB",
    "date": "2024-01-15",
    "price": 125.50,
    "created_at": "2024-01-15 10:30:00",
    "updated_at": "2024-01-15 10:30:00"
  }
]
```

---

#### 4.2.5 獲取最新價格

**請求**:
```http
GET /api/prices/latest
```

**響應** (200 OK):
```json
[
  {
    "product_name": "DDR4 32GB",
    "latest_date": "2024-01-15"
  }
]
```

---

#### 4.2.6 更新價格記錄

**請求**:
```http
PUT /api/prices/1
Content-Type: application/json

{
  "product_name": "DDR4 32GB",
  "date": "2024-01-16",
  "price": 124.50
}
```

**響應** (200 OK):
```json
{
  "id": 1,
  "changes": 1
}
```

---

#### 4.2.7 刪除價格記錄

**請求**:
```http
DELETE /api/prices/1
```

**響應** (200 OK):
```json
{
  "id": 1,
  "removed": 1
}
```

---

## 5. 前端功能設計

### 5.1 主要功能模塊

#### 5.1.1 新增記錄界面
- 輸入框：商品名稱、日期、價格
- 驗證：確保所有字段已填
- 確認按鈕：提交至後端

#### 5.1.2 查詢功能
- **商品搜尋**：支持模糊搜尋商品名稱
- **日期範圍查詢**：同時支持商品名稱過濾
- **全部顯示**：查看所有記錄

#### 5.1.3 數據展示
- 表格格式顯示所有記錄
- 列出：ID、商品名稱、日期、價格、記錄時間
- 每行支持刪除操作

#### 5.1.4 用戶交互
- 成功/錯誤消息提示
- 響應式設計，適配移動設備
- 直觀的 UI/UX 設計

### 5.2 頁面布局

```
┌─────────────────────────────────────────────┐
│              網站標題和介紹                  │
├─────────────────────────────────────────────┤
│  ➕ 新增價格記錄                             │
│  [商品名稱] [日期] [價格] [新增按鈕]        │
├─────────────────────────────────────────────┤
│  🔍 查詢價格                                 │
│  [搜尋框] [搜尋] [顯示全部]                  │
│                                             │
│  📅 日期範圍查詢                             │
│  [開始日期] [結束日期] [商品名稱] [查詢]   │
├─────────────────────────────────────────────┤
│  📊 價格歷史記錄                             │
│  ┌                                        ┐ │
│  │ ID | 商品名稱 | 日期 | 價格 | 操作     │ │
│  │────────────────────────────────────── │ │
│  │ 1  | DDR4 32G | 2024-01-15 | $125.50 │ │
│  └                                        ┘ │
└─────────────────────────────────────────────┘
```

---

## 6. 實現細節

### 6.1 依賴包

| 包名 | 版本 | 用途 |
|------|------|------|
| express | ^4.18.2 | Web 框架 |
| sqlite3 | ^5.1.6 | SQLite 數據庫驅動 |
| body-parser | ^1.20.2 | 請求體解析中間件 |

### 6.2 核心文件說明

#### app.js
- 配置 Express 應用
- 設置中間件和路由
- 靜態文件服務
- 錯誤處理

#### bin/www
- 應用啟動入口
- 初始化數據庫
- HTTP 服務器配置
- 端口監聽 (默認: 3000)

#### database/db.js
- SQLite 連接管理
- 數據庫表創建
- 索引創建
- 連接池管理

#### routes/prices.js
- RESTful API 實現
- 7 個 API 端點
- 參數驗證和錯誤處理
- 數據庫查詢邏輯

#### public/index.html
- 完整前端應用
- 嵌入式 CSS 和 JavaScript
- 響應式設計
- 實時數據交互

---

## 7. 使用流程

### 7.1 安裝和運行

```bash
# 1. 進入項目目錄
cd dram-price-tracker

# 2. 安裝依賴
npm install

# 3. 啟動應用
npm start

# 4. 訪問應用
# 打開瀏覽器訪問: http://localhost:3000
```

### 7.2 用戶操作流程

```
用戶打開網站
     │
     ↓
查看現有記錄（自動加載）
     │
     ├─→ 選擇 [新增記錄]
     │   ├─ 輸入商品信息
     │   └─ 點擊新增
     │
     ├─→ 選擇 [搜尋功能]
     │   ├─ 輸入搜尋條件
     │   └─ 查看結果
     │
     └─→ 選擇 [刪除記錄]
         └─ 確認刪除
```

---

## 8. 技術考量

### 8.1 安全考慮

- **SQL 注入防護**: 使用參數化查詢 (parameterized queries)
- **輸入驗證**: 前後端雙重驗證
- **HTML 轉義**: 防止 XSS 攻擊
- **CORS**: 可根據需要配置跨域資源共享

### 8.2 性能優化

- **數據庫索引**: 在 date 和 product_name 上建立索引
- **查詢優化**: 使用 WHERE 子句精確查詢
- **靜態資源**: 前端資源通過 express.static 服務

### 8.3 可擴展性

考慮未來的功能擴展：
- 用戶認證和授權
- 數據導出功能 (CSV/Excel)
- 圖表展示價格趨勢
- 定時爬蟲自動更新數據
- 多種 DRAM 類型支持

### 8.4 維護性

- 模塊化架構便於維護
- 清晰的代碼註釋
- 標準的 RESTful API 設計
- 統一的錯誤處理機制

---

## 9. 測試場景

### 9.1 功能測試

| 場景 | 操作 | 預期結果 |
|------|------|---------|
| 新增記錄 | 填完表單並提交 | 記錄成功添加，表格更新 |
| 查詢全部 | 點擊"顯示全部" | 顯示所有記錄 |
| 按名稱搜尋 | 輸入"DDR4"並搜尋 | 只顯示相關記錄 |
| 日期範圍查詢 | 選擇日期範圍 | 顯示符合條件的記錄 |
| 刪除記錄 | 點擊刪除並確認 | 記錄被移除 |

### 9.2 邊界測試

- 空值檢驗
- 無效日期格式
- 極限價格值
- 特殊字符處理

---

## 10. GitHub 倉庫結構

```
dram-price-tracker/
├── .git/
├── .gitignore
├── README.md                # 項目說明
├── package.json
├── app.js
├── bin/
│   └── www
├── routes/
│   └── prices.js
├── database/
│   └── db.js
├── public/
│   └── index.html
└── docs/
    └── OPENSPEC.md
```

### 10.1 .gitignore 內容

```
node_modules/
*.db
*.log
.DS_Store
.env
dist/
build/
```

---

## 11. 版本歷史

| 版本 | 日期 | 說明 |
|------|------|------|
| 1.0.0 | 2026-05-11 | 初始版本 - 完成基本功能 |

---

## 12. 相關資源

- [Express.js 官方文檔](https://expressjs.com/)
- [SQLite3 官方網站](https://www.sqlite.org/)
- [TrendForce DRAM 價格](https://www.trendforce.com.tw/price/dram/dram_spot)
- [RESTful API 設計最佳實踐](https://restfulapi.net/)

---

## 附錄 A: 示例 cURL 請求

```bash
# 新增記錄
curl -X POST http://localhost:3000/api/prices \
  -H "Content-Type: application/json" \
  -d '{"product_name": "DDR4 32GB", "date": "2024-01-15", "price": 125.50}'

# 獲取所有記錄
curl http://localhost:3000/api/prices

# 搜尋商品
curl "http://localhost:3000/api/prices/search/DDR4"

# 日期範圍查詢
curl "http://localhost:3000/api/prices/range?startDate=2024-01-01&endDate=2024-01-31"

# 刪除記錄
curl -X DELETE http://localhost:3000/api/prices/1
```

---

**文檔版本**: 1.0  
**最後更新**: 2026-05-11  
**作者**: DRAM 價格追蹤團隊
