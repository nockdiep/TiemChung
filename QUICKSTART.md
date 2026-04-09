# Hướng Dẫn Nhanh - Kết Nối Database

## ⚡ 5 Bước Nhanh

### Bước 1: Tạo Database (SSMS)
```sql
-- Chạy file này trong SSMS:
-- src/HETHONGQUANLYTCMR.sql
```

### Bước 2: Chèn Tài Khoản Mẫu
```sql
-- Chạy file này trong SSMS:
-- backend/INSERT_ACCOUNTS.sql
```

Tài khoản test:
- **admin** / admin123
- **nhanvien** / nv123456  
- **truongtram** / tt123456

### Bước 3: Cấu Hình Backend

Sửa file `backend/.env`:
```env
DB_SERVER=localhost          # Thay đổi nếu cần
DB_USER=sa                   # Username SQL Server
DB_PASSWORD=YourPassword     # Password SQL Server
DB_NAME=HETHONGQUANLYTCMR
JWT_SECRET=your_secret_key
PORT=5000
CORS_ORIGIN=http://localhost:5173
```

### Bước 4: Cài đặt Backend

```bash
cd backend
npm install
npm run dev
```

Expected output:
```
✓ Kết nối SQL Server thành công
🚀 Server chạy tại http://localhost:5000
```

### Bước 5: Chạy Frontend

```bash
cd ..
npm run dev
```

Frontend sẽ chạy tại: http://localhost:5173

---

## 🔗 Kiểm Tra Kết Nối

### Test API (Terminal/PowerShell):
```bash
curl -X POST http://localhost:5000/api/auth/login `
  -H "Content-Type: application/json" `
  -d '{"tendangnhap":"admin","matkhau":"admin123"}'
```

### Hoặc dùng Postman:
1. **Method**: POST
2. **URL**: http://localhost:5000/api/auth/login
3. **Body** (JSON):
```json
{
  "tendangnhap": "admin",
  "matkhau": "admin123"
}
```

**Kết quả thành công** sẽ trả về:
```json
{
  "success": true,
  "user": {
    "mataikhoan": "TK001",
    "tendangnhap": "admin",
    "hovaten": "Quản Lý Hệ Thống",
    "vaitro": "Giamho"
  },
  "token": "eyJhbGciOiJIUzI1NiI..."
}
```

---

## 🚀 Sử Dụng Hệ Thống

1. Vào http://localhost:5173
2. Click **"Đăng Nhập"** ở header
3. Nhập: `admin` / `admin123`
4. Vào **Admin Dashboard**

---

## ⚠️ Troubleshooting

| Lỗi | Cách Sửa |
|---|---|
| Cannot connect to SQL Server | Kiểm tra DB_SERVER, DB_USER, DB_PASSWORD trong .env |
| Login failed | Kiểm tra tài khoản có trong database: `SELECT * FROM TAIKHOAN` |
| CORS error | Kiểm tra CORS_ORIGIN trong .env phù hợp Frontend URL |
| Backend port 5000 đang dùng | Thay PORT trong .env |

---

## 📁 Cấu Trúc Project

```
TiemChung/
├── src/                    # Frontend (React)
│   ├── pages/
│   ├── contexts/           # AuthContext (mới)
│   └── App.tsx
├── backend/                # Backend (Node.js)
│   ├── server.js           # API Server
│   ├── .env                # Config
│   └── package.json
└── SETUP_DATABASE.md       # Chi tiết đầy đủ
```

---

## 🔑 Các API Endpoints

| Method | URL | Mô Tả |
|---|---|---|
| POST | /api/auth/login | Đăng nhập |
| POST | /api/auth/logout | Đăng xuất |
| GET | /api/health | Kiểm tra server |

---

Có sẵn: [Hướng dẫn chi tiết](./SETUP_DATABASE.md)
