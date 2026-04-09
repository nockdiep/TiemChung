# Hướng dẫn thiết lập Backend - Hệ thống Tiêm Chủng

## Tổng quan

Frontend đã được tích hợp chức năng đăng nhập und quản lý admin. Backend cần cung cấp API để xác thực người dùng dựa trên bảng `TAIKHOAN` trong database.

## API Endpoints cần thiết

### 1. POST /api/auth/login
**Mô tả**: Xác thực người dùng

**Request Body**:
```json
{
  "tendangnhap": "string",
  "matkhau": "string"
}
```

**Success Response (200)**:
```json
{
  "success": true,
  "user": {
    "mataikhoan": "string",
    "tendangnhap": "string",
    "hovaten": "string",
    "sodienthoai": "string",
    "vaitro": "Giamho|Nhanvien|Truongtram"
  },
  "token": "jwt_token_here"
}
```

**Error Response (401)**:
```json
{
  "success": false,
  "message": "Tên đăng nhập hoặc mật khẩu không chính xác"
}
```

### 2. POST /api/auth/logout
**Mô tả**: Đăng xuất

**Response**:
```json
{
  "success": true,
  "message": "Đã đăng xuất thành công"
}
```

### 3. GET /api/user/profile
**Mô tả**: Lấy thông tin người dùng hiện tại

**Headers**:
```
Authorization: Bearer {token}
```

**Response**:
```json
{
  "success": true,
  "user": {
    "mataikhoan": "string",
    "tendangnhap": "string",
    "hovaten": "string",
    "sodienthoai": "string",
    "vaitro": "string"
  }
}
```

## Cài đặt Database

Database file: `src/HETHONGQUANLYTCMR.sql`

Để restore database trong SQL Server:
```sql
-- Restore từ script SQL
USE master;
GO
RESTORE DATABASE HETHONGQUANLYTCMR FROM DISK = 'đường_dẫn_file.bak'
-- Hoặc chạy file .sql trực tiếp
```

### Bảng TAIKHOAN
```sql
CREATE TABLE TAIKHOAN (
  Mataikhoan VARCHAR(20) PRIMARY KEY,
  Tendangnhap VARCHAR(50) UNIQUE NOT NULL,
  Matkhau VARCHAR(50) NOT NULL,
  Hovaten NVARCHAR(50) NOT NULL,
  Sodienthoai CHAR(15) NOT NULL,
  Vaitro VARCHAR(20) NOT NULL CHECK (Vaitro IN ('Giamho','Nhanvien','Truongtram'))
);
```

**Các role có sẵn**:
- `Giamho` - Giám hộ/Phụ huynh
- `Nhanvien` - Nhân viên y tế
- `Truongtram` - Trưởng trạm tiêm chủng

## Backend Implementation Examples

### Node.js/Express + SQL Server

```javascript
const express = require('express');
const sql = require('mssql');
const jwt = require('jsonwebtoken');
const app = express();

app.use(express.json());

// Database config
const sqlConfig = {
  authentication: {
    type: 'default',
    options: {
      userName: 'sa',
      password: 'your_password'
    }
  },
  server: 'localhost',
  database: 'HETHONGQUANLYTCMR',
  options: {
    encrypt: true,
    trustServerCertificate: true
  }
};

// Login endpoint
app.post('/api/auth/login', async (req, res) => {
  try {
    const { tendangnhap, matkhau } = req.body;
    
    const pool = await sql.connect(sqlConfig);
    const result = await pool.request()
      .input('tendangnhap', sql.VarChar, tendangngnhap)
      .input('matkhau', sql.VarChar, matkhau)
      .query('SELECT * FROM TAIKHOAN WHERE Tendangnhap = @tendangnhap AND Matkhau = @matkhau');
    
    if (result.recordset.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Tên đăng nhập hoặc mật khẩu không chính xác'
      });
    }

    const user = result.recordset[0];
    
    // Create JWT token
    const token = jwt.sign(
      { mataikhoan: user.Mataikhoan, vaitro: user.Vaitro },
      'your_secret_key',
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
    console.error(err);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

app.listen(5000, () => console.log('Server running on port 5000'));
```

## Frontend Integration

Frontend tự động gửi request đến `/api/auth/login` khi người dùng submit form.

**Lưu ý**: 
- Frontend sử dụng `localStorage` để lưu user data và token
- Token được gửi trong header `Authorization: Bearer {token}` cho các request được bảo vệ

## Cors Configuration

Nếu backend chạy trên port khác, cần enable CORS:

```javascript
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:3001',
  credentials: true
}));
```

## Tài khoản test (mẫu)

```sql
-- Thêm tài khoản test
INSERT INTO TAIKHOAN VALUES
  ('TK001', 'admin', '123456', 'Quản trị viên', '0123456789', 'Truongtram'),
  ('TK002', 'nhanvien', '123456', 'Nhân viên Y tế', '0987654321', 'Nhanvien');
```

## Security Best Practices

1. **Mã hóa mật khẩu**: Sử dụng bcrypt thay vì lưu text
2. **HTTPS**: Sử dụng HTTPS trong production
3. **JWT Secret**: Sử dụng secret key mạnh
4. **Validation**: Validate input trước khi query
5. **Rate Limiting**: Implement rate limiting cho login endpoint
6. **CORS**: Cấu hình CORS chỉ cho domain được phép

## Troubleshooting

### Lỗi "Cannot POST /api/auth/login"
- Kiểm tra backend đã chạy trên port 5000
- Kiểm tra CORS configuration
- Kiểm tra Content-Type header là "application/json"

### Lỗi "Cannot connect to database"
- Kiểm tra SQL Server đang chạy
- Kiểm tra connection string
- Kiểm tra firewall rules

### Token expired
- Frontend sẽ tự redirect về login page
- Implement refresh token endpoint nếu cần

## Next Steps

1. Thiết lập backend API
2. Kết nối với database
3. Test login functionality
4. Implement Booking API
5. Implement Patient Management API
