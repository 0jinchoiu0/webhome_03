# DRAM 記憶體價格追蹤系統 - GitHub 上傳指南

本文檔提供將項目上傳到 GitHub 的完整步驟。

## 前置條件

1. 已安裝 Git (https://git-scm.com/)
2. 有 GitHub 賬戶 (https://github.com)

## 步驟 1: 初始化本地 Git 倉庫

在項目目錄執行：

```bash
cd d:\我的\課業\程式\webhome_03\dram-price-tracker
git init
git add .
git commit -m "Initial commit: DRAM Price Tracker System"
```

## 步驟 2: 在 GitHub 創建新倉庫

1. 訪問 https://github.com/new
2. 填入倉庫名稱: `dram-price-tracker`
3. 描述: `DRAM Memory Price Tracking System built with Express.js and SQLite`
4. 選擇 Public 或 Private
5. 不要初始化 README、.gitignore 或 LICENSE (已有本地文件)
6. 點擊 "Create repository"

## 步驟 3: 添加遠程倉庫並推送

將 `YOUR_USERNAME` 替換為你的 GitHub 用戶名：

```bash
git remote add origin https://github.com/YOUR_USERNAME/dram-price-tracker.git
git branch -M main
git push -u origin main
```

或使用 SSH (需要先配置 SSH 密鑰)：

```bash
git remote add origin git@github.com:YOUR_USERNAME/dram-price-tracker.git
git branch -M main
git push -u origin main
```

## 步驟 4: 驗證上傳成功

訪問 https://github.com/YOUR_USERNAME/dram-price-tracker 驗證所有文件已上傳。

## 常用 Git 命令

```bash
# 查詢狀態
git status

# 查詢提交日誌
git log

# 查詢遠程倉庫
git remote -v

# 拉取最新更改
git pull origin main

# 推送本地更改
git push origin main

# 創建新分支
git checkout -b new-feature

# 合併分支
git merge new-feature
```

## 文件說明

你的倉庫將包含以下文件：

| 文件/文件夾 | 說明 |
|----------|------|
| `app.js` | Express 主應用 |
| `package.json` | 依賴配置 |
| `bin/www` | 啟動腳本 |
| `routes/prices.js` | API 路由 |
| `database/db.js` | 數據庫配置 |
| `public/index.html` | 前端頁面 |
| `docs/OPENSPEC.md` | 詳細文檔 |
| `README.md` | 項目說明 |
| `.gitignore` | Git 忽略文件 |

## 注意事項

1. **密鑰和敏感信息**: 不要將 API 密鑰、密碼等提交到公開倉庫
2. **`.gitignore`**: 確保數據庫文件 (*.db) 不被提交
3. **LICENSE**: 考慮為項目添加 LICENSE 文件
4. **分支保護**: 公開項目建議配置 main 分支保護規則

## 持續維護

每次更新後執行：

```bash
git add .
git commit -m "描述你的更改"
git push origin main
```

## 問題排除

### 提示 "fatal: not a git repository"
執行 `git init` 初始化倉庫

### 提示 "Permission denied" (SSH)
檢查 SSH 密鑰配置：
```bash
ssh -T git@github.com
```

### 無法推送
確保遠程 URL 正確：
```bash
git remote -v
```

## 更多資源

- [GitHub 官方文檔](https://docs.github.com)
- [Git 學習資源](https://git-scm.com/book)
- [GitHub 快速開始](https://docs.github.com/en/get-started)

---

**建立日期**: 2026-05-11
