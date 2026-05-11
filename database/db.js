import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'dram_prices.db');

// 创建或打开数据库
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('数据库连接失败:', err);
  } else {
    console.log('数据库已连接');
  }
});

// 初始化数据库表
export function initializeDatabase() {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // 创建 DRAM 价格表
      db.run(
        `CREATE TABLE IF NOT EXISTS dram_prices (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          product_name TEXT NOT NULL,
          date TEXT NOT NULL,
          price REAL NOT NULL,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`,
        (err) => {
          if (err) {
            console.error('创建表失败:', err);
            reject(err);
          } else {
            console.log('DRAM 价格表已初始化');
            resolve();
          }
        }
      );

      // 创建索引以提高查询性能
      db.run(
        `CREATE INDEX IF NOT EXISTS idx_date ON dram_prices(date)`,
        (err) => {
          if (err) console.error('创建日期索引失败:', err);
        }
      );

      db.run(
        `CREATE INDEX IF NOT EXISTS idx_product ON dram_prices(product_name)`,
        (err) => {
          if (err) console.error('创建产品名称索引失败:', err);
        }
      );
    });
  });
}

// 获取数据库实例
export function getDatabase() {
  return db;
}

// 关闭数据库连接
export function closeDatabase() {
  return new Promise((resolve, reject) => {
    db.close((err) => {
      if (err) {
        console.error('数据库关闭失败:', err);
        reject(err);
      } else {
        console.log('数据库已关闭');
        resolve();
      }
    });
  });
}

export default db;
