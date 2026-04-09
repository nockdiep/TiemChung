/**
 * Hệ Thống Quản Lý Tiêm Chủng - Backend Server
 * 
 * Cài đặt:
 * 1. npm init -y
 * 2. npm install express cors body-parser mssql jsonwebtoken bcryptjs dotenv
 * 3. Tạo file .env với thông tin database
 * 4. node server.js
 * 
 * Requirements:
 * - Node.js v14+
 * - SQL Server với database HETHONGQUANLYTCMR
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sql = require('mssql');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// SQL Server Connection Config
const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  port: parseInt(process.env.DB_PORT) || 1433,
  authentication: {
    type: 'default',
    options: {
      userName: process.env.DB_USER,
      password: process.env.DB_PASSWORD
    }
  },
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

// Test database connection
async function testConnection() {
  try {
    const pool = await sql.connect(config);
    console.log('✓ Kết nối SQL Server thành công');
    pool.close();
  } catch (err) {
    console.error('✗ Lỗi kết nối SQL Server:', err.message);
    process.exit(1);
  }
}

// Routes

/**
 * Login Endpoint
 * POST /api/auth/login
 * Body: { tendangnhap: string, matkhau: string }
 */
app.post('/api/auth/login', async (req, res) => {
  try {
    const { tendangnhap, matkhau } = req.body;

    // Validate input
    if (!tendangnhap || !matkhau) {
      return res.status(400).json({ error: 'Vui lòng nhập tên đăng nhập và mật khẩu' });
    }

    // Connect to database
    const pool = await sql.connect(config);

    // Query user from database
    const result = await pool.request()
      .input('tendangnhap', sql.VarChar(50), tendangnhap)
      .query(`SELECT * FROM TAIKHOAN WHERE Tendangnhap = @tendangnhap`);

    pool.close();

    if (result.recordset.length === 0) {
      return res.status(401).json({ error: 'Tên đăng nhập hoặc mật khẩu không chính xác' });
    }

    const user = result.recordset[0];

    // TODO: Implement password hashing with bcrypt
    // For now, direct comparison (IMPLEMENT BCRYPT IN PRODUCTION)
    if (user.Matkhau !== matkhau) {
      return res.status(401).json({ error: 'Tên đăng nhập hoặc mật khẩu không chính xác' });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        mataikhoan: user.Mataikhoan,
        tendangnhap: user.Tendangnhap,
        vaitro: user.Vaitro
      },
      process.env.JWT_SECRET || 'default_secret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );

    // Return user data (without password)
    res.json({
      user: {
        mataikhoan: user.Mataikhoan,
        tendangnhap: user.Tendangnhap,
        hovaten: user.Hovaten,
        sodienthoai: user.Sodienthoai,
        vaitro: user.Vaitro
      },
      token
    });

  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

/**
 * Middleware: Verify JWT Token
 */
function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Không có token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'default_secret');
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Token không hợp lệ' });
  }
}

/**
 * Get User Profile
 * GET /api/auth/profile
 */
app.get('/api/auth/profile', verifyToken, async (req, res) => {
  try {
    const pool = await sql.connect(config);
    const result = await pool.request()
      .input('mataikhoan', sql.VarChar(20), req.user.mataikhoan)
      .query(`SELECT * FROM TAIKHOAN WHERE Mataikhoan = @mataikhoan`);

    pool.close();

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Người dùng không tồn tại' });
    }

    const user = result.recordset[0];
    res.json({
      mataikhoan: user.Mataikhoan,
      tendangnhap: user.Tendangnhap,
      hovaten: user.Hovaten,
      sodienthoai: user.Sodienthoai,
      vaitro: user.Vaitro
    });
  } catch (err) {
    console.error('Profile error:', err);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

/**
 * Get Vaccines
 * GET /api/vaccines
 */
app.get('/api/vaccines', verifyToken, async (req, res) => {
  try {
    const pool = await sql.connect(config);
    const result = await pool.request()
      .query(`SELECT * FROM VACCINE`);

    pool.close();

    res.json(result.recordset);
  } catch (err) {
    console.error('Vaccines error:', err);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

/**
 * Get Schedule
 * GET /api/schedule
 */
app.get('/api/schedule', verifyToken, async (req, res) => {
  try {
    const pool = await sql.connect(config);
    const result = await pool.request()
      .query(`SELECT * FROM LICHTIEM`);

    pool.close();

    res.json(result.recordset);
  } catch (err) {
    console.error('Schedule error:', err);
    res.status(500).json({ error: 'Lỗi server' });
  }
});

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Lỗi server nội bộ' });
});

// Start server
const PORT = process.env.PORT || 3001;

testConnection().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server chạy trên http://localhost:${PORT}`);
    console.log(`📍 Database: ${process.env.DB_NAME}`);
    console.log(`⏰ Thời gian: ${new Date().toLocaleString('vi-VN')}`);
  });
});
