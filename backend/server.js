const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sql = require('mssql');
const jwt = require('jsonwebtoken');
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
    encrypt: String(process.env.DB_ENCRYPT).toLowerCase() === 'true',
    trustServerCertificate: String(process.env.DB_TRUST_SERVER_CERTIFICATE).toLowerCase() === 'true'
  }
};

// Test connection on startup
async function testConnection() {
  try {
    const pool = await sql.connect(config);
    console.log('✓ Kết nối SQL Server thành công');
    pool.close();
  } catch (err) {
    console.error('✗ Lỗi kết nối:', err.message);
    process.exit(1);
  }
}

// ==================== AUTH ROUTES ====================

/**
 * POST /api/auth/login
 * Đăng nhập người dùng
 */
app.post('/api/auth/login', async (req, res) => {
  try {
    const { tendangnhap, matkhau } = req.body;

    // Validate input
    if (!tendangnhap || !matkhau) {
      return res.status(400).json({ 
        error: 'Vui lòng nhập tên đăng nhập và mật khẩu' 
      });
    }

    // Query user from database
    const pool = await sql.connect(config);
    const result = await pool.request()
      .input('tendangnhap', sql.VarChar(50), tendangnhap)
      .query(`SELECT * FROM TAIKHOAN WHERE Tendangnhap = @tendangnhap`);
    pool.close();

    // User not found
    if (result.recordset.length === 0) {
      return res.status(401).json({ 
        error: 'Tên đăng nhập hoặc mật khẩu không chính xác' 
      });
    }

    const user = result.recordset[0];

    // Check password (TODO: Use bcrypt for hashing)
    if (user.Matkhau !== matkhau) {
      return res.status(401).json({ 
        error: 'Tên đăng nhập hoặc mật khẩu không chính xác' 
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        mataikhoan: user.Mataikhoan,
        tendangnhap: user.Tendangnhap,
        vaitro: user.Vaitro
      },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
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
    res.status(500).json({ error: 'Lỗi server: ' + err.message });
  }
});

/**
 * POST /api/auth/logout
 * Đăng xuất
 */
app.post('/api/auth/logout', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Đã đăng xuất thành công' 
  });
});

// ==================== HEALTH CHECK ====================

/**
 * GET /api/health
 * Kiểm tra trạng thái server
 */
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date(),
    database: 'Connected'
  });
});

// ==================== PATIENTS ====================

// Lấy danh sách người tiêm (tối giản cho sidebar)
app.get('/api/patients', async (req, res) => {
  try {
    const pool = await sql.connect(config);
    const result = await pool.request()
      .query(`SELECT TOP 100 
                  Madoituong, 
                  HovaTen AS Hovaten, 
                  NgaySinh AS Ngaysinh,
                  Gioitinh,
                  Diachi,
                  Dantoc
              FROM HOSONGUOITIEM 
              ORDER BY Madoituong`);
    pool.close();
    res.json(result.recordset);
  } catch (err) {
    console.error('List patients error:', err);
    res.status(500).json({ error: 'Lỗi server: ' + err.message });
  }
});

// Lấy chi tiết thông tin cá nhân
app.get('/api/patients/:id', async (req, res) => {
  try {
    const pool = await sql.connect(config);
    const result = await pool.request()
      .input('id', sql.VarChar(20), req.params.id)
      .query(`SELECT TOP 1 
                  Madoituong, 
                  Madinhdanh, 
                  HovaTen AS Hovaten, 
                  NgaySinh AS Ngaysinh,
                  Gioitinh,
                  Diachi,
                  Dantoc,
                  Quanhevoitre,
                  Tinhtrangsuckhoecuartre,
                  SomuiUVmetiem,
                  DuocbaoveUVSS
              FROM HOSONGUOITIEM 
              WHERE Madoituong = @id`);
    pool.close();
    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Không tìm thấy người tiêm' });
    }
    res.json(result.recordset[0]);
  } catch (err) {
    console.error('Get patient error:', err);
    res.status(500).json({ error: 'Lỗi server: ' + err.message });
  }
});

// Cập nhật thông tin cá nhân
app.put('/api/patients/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    const pool = await sql.connect(config);
    const request = pool.request()
      .input('id', sql.VarChar(20), id)
      .input('Hovaten', sql.NVarChar(100), data.hovaten || null)
      .input('Ngaysinh', sql.Date, data.ngaysinh || null)
      .input('Gioitinh', sql.NVarChar(20), data.gioitinh || null)
      .input('Diachi', sql.NVarChar(255), data.diachi || null)
      .input('Dantoc', sql.NVarChar(50), data.dantoc || null)
      .input('Quanhevoitre', sql.NVarChar(50), data.quanhevoitre || null)
      .input('Tinhtrangsuckhoecuartre', sql.NVarChar(50), data.tinhtrangsuckhoecuartre || null)
      .input('SomuiUVmetiem', sql.Int, data.somuiuvmetiem ?? null)
      .input('DuocbaoveUVSS', sql.Bit, data.duocbaoveuvss ?? null);

    const updateQuery = `
      UPDATE HOSONGUOITIEM
      SET Hovaten = @Hovaten,
          Ngaysinh = @Ngaysinh,
          Gioitinh = @Gioitinh,
          Diachi = @Diachi,
          Dantoc = @Dantoc,
          Quanhevoitre = @Quanhevoitre,
          Tinhtrangsuckhoecuartre = @Tinhtrangsuckhoecuartre,
          SomuiUVmetiem = @SomuiUVmetiem,
          DuocbaoveUVSS = @DuocbaoveUVSS
      WHERE Madoituong = @id`;

    const result = await request.query(updateQuery);

    if (result.rowsAffected[0] === 0) {
      pool.close();
      return res.status(404).json({ error: 'Không tìm thấy người tiêm' });
    }

    // trả lại bản ghi mới
    const refreshed = await pool.request()
      .input('id', sql.VarChar(20), id)
      .query(`SELECT TOP 1 * FROM HOSONGUOITIEM WHERE Madoituong = @id`);

    pool.close();
    res.json({ success: true, patient: refreshed.recordset[0] });
  } catch (err) {
    console.error('Update patient error:', err);
    res.status(500).json({ error: 'Lỗi server: ' + err.message });
  }
});

// ==================== ERROR HANDLING ====================

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Lỗi server nội bộ',
    message: err.message 
  });
});

app.use((req, res) => {
  res.status(404).json({ 
    error: 'Route không tồn tại',
    path: req.path 
  });
});

// ==================== START SERVER ====================

const PORT = process.env.PORT || 5000;

testConnection().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🚀 Server chạy tại http://localhost:${PORT}`);
    console.log(`✓ Database: ${process.env.DB_NAME} @ ${process.env.DB_SERVER}`);
    console.log(`✓ Environment: ${process.env.NODE_ENV}`);
    console.log(`✓ CORS Origin: ${process.env.CORS_ORIGIN}\n`);
  });
});

module.exports = app;
