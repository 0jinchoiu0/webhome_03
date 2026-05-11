import express from 'express';
import { getDatabase } from '../database/db.js';

const router = express.Router();
const db = getDatabase();

// 添加新的价格记录
router.post('/', (req, res) => {
  const { product_name, date, price } = req.body;

  if (!product_name || !date || price === undefined) {
    return res.status(400).json({ error: '缺少必要的字段: product_name, date, price' });
  }

  const sql = `INSERT INTO dram_prices (product_name, date, price) VALUES (?, ?, ?)`;
  db.run(sql, [product_name, date, price], function (err) {
    if (err) {
      console.error('插入失败:', err);
      return res.status(500).json({ error: '插入失败' });
    }
    res.status(201).json({ id: this.lastID, product_name, date, price });
  });
});

// 获取所有价格记录
router.get('/', (req, res) => {
  const sql = `SELECT * FROM dram_prices ORDER BY date DESC`;
  db.all(sql, [], (err, rows) => {
    if (err) {
      console.error('查询失败:', err);
      return res.status(500).json({ error: '查询失败' });
    }
    res.json(rows);
  });
});

// 根据商品名称查询价格历史
router.get('/search/:product_name', (req, res) => {
  const { product_name } = req.params;
  const sql = `SELECT * FROM dram_prices WHERE product_name LIKE ? ORDER BY date DESC`;
  db.all(sql, [`%${product_name}%`], (err, rows) => {
    if (err) {
      console.error('查询失败:', err);
      return res.status(500).json({ error: '查询失败' });
    }
    res.json(rows);
  });
});

// 根据日期范围查询价格
router.get('/range', (req, res) => {
  const { startDate, endDate, productName } = req.query;

  if (!startDate || !endDate) {
    return res.status(400).json({ error: '缺少日期范围参数' });
  }

  let sql = `SELECT * FROM dram_prices WHERE date BETWEEN ? AND ?`;
  const params = [startDate, endDate];

  if (productName) {
    sql += ` AND product_name LIKE ?`;
    params.push(`%${productName}%`);
  }

  sql += ` ORDER BY date DESC`;

  db.all(sql, params, (err, rows) => {
    if (err) {
      console.error('查询失败:', err);
      return res.status(500).json({ error: '查询失败' });
    }
    res.json(rows);
  });
});

// 获取最新价格
router.get('/latest', (req, res) => {
  const sql = `SELECT product_name, MAX(date) as latest_date FROM dram_prices GROUP BY product_name`;
  db.all(sql, [], (err, rows) => {
    if (err) {
      console.error('查询失败:', err);
      return res.status(500).json({ error: '查询失败' });
    }
    res.json(rows);
  });
});

// 更新价格记录
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { product_name, date, price } = req.body;

  const sql = `UPDATE dram_prices SET product_name = ?, date = ?, price = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
  db.run(sql, [product_name, date, price, id], function (err) {
    if (err) {
      console.error('更新失败:', err);
      return res.status(500).json({ error: '更新失败' });
    }
    res.json({ id, changes: this.changes });
  });
});

// 删除价格记录
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const sql = `DELETE FROM dram_prices WHERE id = ?`;
  db.run(sql, [id], function (err) {
    if (err) {
      console.error('删除失败:', err);
      return res.status(500).json({ error: '删除失败' });
    }
    res.json({ id, removed: this.changes });
  });
});

export default router;
