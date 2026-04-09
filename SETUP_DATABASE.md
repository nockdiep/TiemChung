# Hướng dẫn Kết nối Database

## Bước 1: Tạo Database trên SQL Server

### Phương pháp 1: Dùng SSMS (SQL Server Management Studio)
1. Mở SQL Server Management Studio
2. Kết nối đến SQL Server của bạn
3. Chuột phải vào **Databases** → **New Database**
4. Nhập tên: `HETHONGQUANLYTCMR`
5. Click **OK**

### Phương pháp 2: Chạy script SQL
1. Mở Query Editor trong SSMS
2. Mở file `src/HETHONGQUANLYTCMR.sql`
3. Chọn tất cả (Ctrl+A) và chạy (F5)

---

## Bước 2: Chèn Tài khoản Mẫu

Chạy script sau trong SSMS để tạo tài khoản test:

```sql
USE HETHONGQUANLYTCMR;
GO

-- Tài khoản Quản lý (Giamho)
INSERT INTO TAIKHOAN (Mataikhoan, Tendangnhap, Matkhau, Hovaten, Sodienthoai, Vaitro)
VALUES ('TK001', 'admin', 'admin123', N'Quản Lý Hệ Thống', '0901234567', 'Giamho');

-- Tài khoản Nhân viên (Nhanvien)
INSERT INTO TAIKHOAN (Mataikhoan, Tendangnhap, Matkhau, Hovaten, Sodienthoai, Vaitro)
VALUES ('TK002', 'nhanvien', 'nv123456', N'Nhân Viên Tiêm Chủng', '0902345678', 'Nhanvien');

-- Tài khoản Trưởng trạm (Truongtram)
INSERT INTO TAIKHOAN (Mataikhoan, Tendangnhap, Matkhau, Hovaten, Sodienthoai, Vaitro)
VALUES ('TK003', 'truongtram', 'tt123456', N'Trưởng Trạm Y Tế', '0903456789', 'Truongtram');

-- Kiểm tra
SELECT * FROM TAIKHOAN;
```

**Tài khoản có thể đăng nhập:**
- **admin / admin123** (Quản lý)
- **nhanvien / nv123456** (Nhân viên)
- **truongtram / tt123456** (Trưởng trạm)

---

## Bước 3: Cài đặt Backend

### 3.1 Tạo folder backend
```bash
cd d:\outs\TiemChung
mkdir backend
cd backend
npm init -y
```

### 3.2 Cài đặt các package cần thiết
```bash
npm install express cors body-parser mssql jsonwebtoken bcryptjs dotenv
npm install -D nodemon
```

### 3.3 Cấu hình package.json
Thêm script trong file `backend/package.json`:

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

---

## Bước 4: Tạo file `.env`

Tạo file `backend/.env`:

```env
# SQL Server Configuration
DB_SERVER=localhost
DB_PORT=1433
DB_USER=sa
DB_PASSWORD=YourSQLServerPassword
DB_NAME=HETHONGQUANLYTCMR

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your_secret_key_here_change_this_in_production

# CORS
CORS_ORIGIN=http://localhost:5173
```

**Lưu ý:** Thay đổi các giá trị:
- `DB_SERVER`: Địa chỉ SQL Server (localhost, 127.0.0.1, hoặc IP)
- `DB_USER`: Username SQL Server (mặc định: `sa`)
- `DB_PASSWORD`: Password SQL Server
- `JWT_SECRET`: Khóa bí mật (tạo string ngẫu nhiên)

---

## Bước 5: Tạo file Server

Tạo file `backend/server.js`:

```javascript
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
    encrypt: false,
    trustServerCertificate: true
  }
};

// Test connection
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

// LOGIN API
app.post('/api/auth/login', async (req, res) => {
  try {
    const { tendangnhap, matkhau } = req.body;

    if (!tendangnhap || !matkhau) {
      return res.status(400).json({ 
        error: 'Vui lòng nhập tên đăng nhập và mật khẩu' 
      });
    }

    const pool = await sql.connect(config);
    const result = await pool.request()
      .input('tendangnhap', sql.VarChar(50), tendangnhap)
      .query(`SELECT * FROM TAIKHOAN WHERE Tendangnhap = @tendangnhap`);
    
    pool.close();

    if (result.recordset.length === 0) {
      return res.status(401).json({ 
        error: 'Tên đăng nhập hoặc mật khẩu không chính xác' 
      });
    }

    const user = result.recordset[0];

    // Kiểm tra mật khẩu
    if (user.Matkhau !== matkhau) {
      return res.status(401).json({ 
        error: 'Tên đăng nhập hoặc mật khẩu không chính xác' 
      });
    }

    // Tạo JWT token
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

// LOGOUT API
app.post('/api/auth/logout', (req, res) => {
  res.json({ success: true, message: 'Đã đăng xuất' });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

const PORT = process.env.PORT || 5000;

// Start server
testConnection().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🚀 Server chạy tại http://localhost:${PORT}`);
    console.log(`✓ Kết nối database: ${process.env.DB_NAME} @ ${process.env.DB_SERVER}\n`);
  });
});
```

---

## Bước 6: Chạy Backend

```bash
# Chạy từ folder backend
cd backend

# Development mode (với auto-reload)
npm run dev

# Production mode
npm start
```

Bạn sẽ thấy output:
```
✓ Kết nối SQL Server thành công
🚀 Server chạy tại http://localhost:5000
```

---

## Bước 7: Cấu hình Frontend

Thêm API URL vào file `src/contexts/AuthContext.tsx`:

```typescript
const API_URL = 'http://localhost:5000/api';

export const login = async (username: string, password: string) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
      tendangnhap: username, 
      matkhau: password 
    })
  });
  
  return response.json();
};
```

---

## Bước 8: Kiểm tra Kết nối

### Test API bằng Postman hoặc curl:

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"tendangnhap":"admin","matkhau":"admin123"}'
```

**Kết quả mong đợi:**
```json
{
  "success": true,
  "user": {
    "mataikhoan": "TK001",
    "tendangnhap": "admin",
    "hovaten": "Quản Lý Hệ Thống",
    "sodienthoai": "0901234567",
    "vaitro": "Giamho"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## Troubleshooting

### Lỗi: "Không kết nối được SQL Server"
- Kiểm tra SQL Server đang chạy: `Services.msc` → tìm `SQL Server`
- Kiểm tra thông tin trong `.env` (server, port, user, password)
- Nếu dùng Windows Authentication, thay đổi config:
  ```javascript
  authentication: {
    type: 'ntlm',
    options: {
      domain: 'your_domain'
    }
  }
  ```

### Lỗi: "Login thất bại"
- Kiểm tra bảng TAIKHOAN có dữ liệu: 
  ```sql
  SELECT * FROM TAIKHOAN;
  ```
- Kiểm tra tên đăng nhập & mật khẩu chính xác

### Lỗi: "CORS Error"
- Kiểm tra `CORS_ORIGIN` trong `.env` khớp với frontend URL
- Hoặc tăng debug:
  ```javascript
  app.use(cors({ origin: '*' })); // Chỉ dùng tạm thời!
  ```

---

## Kế tiếp

Sau khi backend chạy thành công:
1. Frontend sẽ tự động kết nối khi click "Đăng nhập"
2. Bạn có thể xây thêm API endpoints khác (vaccine, lịch tiêm, etc.)
3. Áp dụng hashing mật khẩu với bcrypt (security)
