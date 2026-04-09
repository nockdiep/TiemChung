# Hướng dẫn sử dụng Chức năng Đăng nhập

## Giao diện đăng nhập

### Vị trí nút đăng nhập
- Nút **"Đăng Nhập"** nằm ở góc trên phải của Header (thanh menu)
- Trên mobile: Nhấp menu ☰ để xem nút đăng nhập

### Cách sử dụng

1. **Trang Landing Page**
   - Nhấp nút "Đăng Nhập" ở Header
   - Sẽ được chuyển đến trang login

2. **Trang Đăng nhập**
   - Giao diện: Sidebar bên trái với form, hình ảnh bên phải
   - Nhập "Tên đăng nhập"
   - Nhập "Mật khẩu"
   - Tùy chọn: Chọn "Nhớ tài khoản" (optional)
   - Nhấp nút "Đăng nhập"

3. **Sau khi đăng nhập thành công**
   - Sẽ được chuyển đến trang Admin Dashboard
   - Nút đăng nhập sẽ thay thế bằng tên người dùng + nút "Đăng xuất"

## Quy trình xác thực

### Frontend Flow
```
User clicks "Đăng Nhập" 
    ↓
Navigate to /admin/login page
    ↓
User enters credentials & submit
    ↓
POST /api/auth/login request
    ↓
Backend verifies user in TAIKHOAN table
    ↓
If valid: Return user data + JWT token
    ↓
Frontend stores user info in localStorage
    ↓
Redirect to /admin/dashboard
    ↓
ProtectedRoute checks isAuthenticated
    ↓
If authenticated: Show AdminDashboard
If not: Redirect back to login
```

### Backend Requirements
Backend cần cung cấp endpoint:
```
POST /api/auth/login
Body: { tendangnhap, matkhau }
Response: { success, user, token }
```

## Tính năng đã triển khai

### ✅ Hoàn thành
1. **Login UI**
   - Giao diện kiểu sidebar (matching provided image)
   - Form fields: Tên đăng nhập, Mật khẩu
   - Remember account checkbox
   - Responsive design (mobile, tablet, desktop)

2. **Auth Context**
   - Quản lý trạng thái đăng nhập
   - Lưu user data trong localStorage
   - Tự động khôi phục session khi tải lại trang

3. **Protected Routes**
   - AdminDashboard được bảo vệ
   - Tự động redirect về login nếu chưa xác thực
   - Loading state trong khi kiểm tra auth

4. **Header Integration**
   - Nút "Đăng Nhập" (khi chưa đăng nhập)
   - Nút + Tên người dùng (khi đã đăng nhập)
   - Nút "Đăng Xuất"
   - Responsive menu trên mobile

5. **Routing**
   - Route /admin/login → Login page
   - Route /admin/dashboard → Protected admin area
   - Route / → Landing page
   - Automatic redirect for undefined routes

## Kiểm chứng trước khi Deploy

### Test Checklist

- [ ] Khi click "Đăng Nhập" → Chuyển đến trang login
- [ ] Khi chưa điền form → Không cho submit (validation)
- [ ] Khi điền sai tên/mật khẩu → Hiển thị lỗi "không chính xác"
- [ ] Khi điền đúng (backend ready) → Chuyển đến dashboard
- [ ] Dashboard hiện tên và "Đăng Xuất" button
- [ ] Click "Đăng Xuất" → Quay lại landing page
- [ ] F5 reload → Vẫn được đăng nhập (localStorage)
- [ ] Mobile: Menu crunches → Nút login hiển thị ở mobile menu

## Tài khoản Test (cần thiết lập backend)

Mẫu tài khoản để test:
```
Tên đăng nhập: admin
Mật khẩu: 123456

Tên đăng nhập: nhanvien  
Mật khẩu: 123456
```

Insert vào database:
```sql
INSERT INTO TAIKHOAN VALUES
('TK001', 'admin', '123456', 'Quản trị viên', '0123456789', 'Truongtram'),
('TK002', 'nhanvien', '123456', 'Nhân viên Y tế', '0987654321', 'Nhanvien');
```

## Cấu hình Backend

Xem [BACKEND_SETUP.md](./BACKEND_SETUP.md) để chi tiết.

Backend cần chạy trên http://localhost:5000 (hoặc cấu hình CORS tương ứng).

## Status Hiện tại

- ✅ Frontend: Login page design, routing, context đã hoàn thành
- ⏳ Backend: Cần implement login API endpoint
- ⏳ Database: Cần restore HETHONGQUANLYTCMR.sql và thêm test accounts

## Tiếp theo

1. Thiết lập backend Node.js/Express
2. Kết nối SQL Server database
3. Implement POST /api/auth/login endpoint
4. Test login flow end-to-end
5. Customize AdminDashboard layout
