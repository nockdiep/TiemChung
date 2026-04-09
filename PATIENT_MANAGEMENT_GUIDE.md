# Hệ Thống Quản Lý Thông Tin Người Tiêm Chủng

## 📋 Tổng Quan

Hệ thống quản lý thông tin người tiêm chủng là một ứng dụng liên quan đến việc quản lý dữ liệu của những người được tiêm chủng, bao gồm thông tin cá nhân, lịch sử tiêm chủng, định dưỡng, dịch vụ, và lịch sử cập nhật.

---

## 🏗️ Cấu Trúc Thông Tin

### 1️⃣ Thông Tin Cá Nhân (Personal Information)

Quản lý dữ liệu cơ bản của người tiêm chủng:

#### Mã Định Danh:
- **Mã Đối Tượng** (Patient ID): Mã định danh duy nhất - Ví dụ: `403234520200002`
- **CCCD/Mã Định Danh**: Chứng chỉ công dân hoặc mã định danh

#### Thông Tin Cơ Bản:
- **Họ và Tên**: Tên đầy đủ của người tiêm
- **Ngày Sinh**: Ngày tháng năm sinh (định dạng: DD/MM/YYYY)
- **Giới Tính**: Nam, Nữ, Khác

#### Địa Chỉ Hộ Khẩu Thường Trú:
- Tỉnh/Thành Phố
- Quận/Huyện
- Xã/Phường
- Thôn/Ấp
- CCCD/Mã định danh

#### Địa Chỉ Nơi Ở Hiện Tại (Nếu Khác):
- Cho phép ghi nhận nơi ở hiện tại nếu khác với hộ khẩu thường trú
- Các trường tương tự như phần hộ khẩu thường trú

#### Dân Tộc & Liên Hệ:
- **Dân Tộc**: Kinh, Mường, Tày, v.v.
- **Điện Thoại**: Số điện thoại liên hệ
- **CCCD/Mã Định Danh**: Mã định danh

#### Cờ & Trạng Thái:
- **Đã Rà Soát Thông Tin**: Checkbox xác nhận thông tin đã được kiểm tra
- **Bảo Vệ Dữ Liệu**: Checkbox xác nhận bảo vệ dữ liệu cá nhân

#### Thông Tin Cha, Mẹ, Người Giám Hộ:

**Thông Tin Mẹ:**
- Họ tên mẹ
- Năm sinh
- Số điện thoại
- CCCD/Mã định danh

**Thông Tin Bố:**
- Họ tên bố
- Năm sinh
- Số điện thoại
- CCCD/Mã định danh

**Người Giám Hộ** (nếu khác cha/mẹ):
- Họ tên người giám hộ
- Năm sinh
- Số điện thoại
- CCCD/Mã định danh

---

### 2️⃣ Lịch Sử Tiêm Chủng (Vaccination History)

Theo dõi lịch sử tiêm chủng của người tiêm:

#### Thông Tin Bảo Vệ UV:
- **Số Mũi UV Mẹ Tiêm**: Số lượng mũi vaccine UV mẹ đã tiêm
- **Được Bảo Vệ UVSS**: Trạng thái bảo vệ UVSS (Có/Không)
- **Ngày Bảo Vệ UVSS**: Ngày bảo vệ UVSS
- **Người Chăm Sóc**: Người chịu trách nhiệm chăm sóc

#### Lịch Sử Chi Tiết:
Bảng ghi nhận chi tiết từng lần tiêm:

| Trường | Mô Tả |
|--------|-------|
| Ngày Tiêm | Ngày thực hiện tiêm |
| Vaccine | Loại vaccine tiêm (BCG, Polio, DPT, v.v.) |
| Mũi | Số mũi tiêm |
| Địa Điểm | Nơi tiêm chủng |
| Nhân Viên | Nhân viên y tế thực hiện |
| Kết Quả | Đủ điều kiện / Hoãn |
| Ghi Chú | Thông tin bổ sung |

#### Thêm Lịch Tiêm Mới:
- Chọn vaccine
- Ngày tiêm
- Địa điểm
- Kết quả

---

### 3️⃣ Định Dưỡng (Nutrition)

Quản lý thông tin sức khỏe và định dưỡng:

#### Đánh Giá Sức Khỏe:
- **Chiều Cao** (cm): Chiều cao của trẻ
- **Cân Nặng** (kg): Cân nặng của trẻ
- **Vòng Đầu** (cm): Chu vi đầu
- **Tình Trạng**: Bình thường / Suy dinh dưỡng / Thừa cân

#### Lịch Sử Theo Dõi:
Bảng ghi nhận định kỳ:

| Trường | Mô Tả |
|--------|-------|
| Ngày | Ngày đo |
| Tuổi | Tuổi của trẻ |
| Chiều Cao | Chiều cao lúc đó |
| Cân Nặng | Cân nặng lúc đó |
| Vòng Đầu | Chu vi đầu lúc đó |
| Tình Trạng | Kết luận sức khỏe |
| Ghi Chú | Thông tin bổ sung |

#### Thông Tin Cho Ăn:
- Được nuôi bằng sữa mẹ
- Được nuôi bằng sữa công thức
- Được nuôi bằng sữa bò
- Bắt đầu ăn dặm: Ngày bắt đầu ăn dặm
- Ghi chú cho ăn: Thông tin về chế độ dinh dưỡng

---

### 4️⃣ Dịch Vụ (Services)

Quản lý các dịch vụ y tế đã sử dụng:

#### Các Dịch Vụ Sử Dụng:

| Trường | Mô Tả |
|--------|-------|
| Tên Dịch Vụ | Loại dịch vụ (Sàng Lọc, Tư Vấn, v.v.) |
| Ngày Sử Dụng | Ngày sử dụng dịch vụ |
| Kết Quả | Kết quả của dịch vụ |
| Chi Phí | Chi phí (VNĐ) |
| Ghi Chú | Thông tin bổ sung |

#### Dịch Vụ Có Sẵn:
- **Sàng Lọc Sức Khỏe**: Kiểm tra sức khỏe toàn diện
- **Tư Vấn Dinh Dưỡng**: Tư vấn về chế độ ăn
- **Khám Phát Triển**: Kiểm tra phát triển bình thường

#### Thống Kê Dịch Vụ:
- Tổng số dịch vụ sử dụng
- Tổng chi phí

---

### 5️⃣ Lịch Sử Cập Nhật (Update History)

Ghi nhận tất cả các thay đổi trong hệ thống:

| Trường | Mô Tả |
|--------|-------|
| Ngày Cập Nhật | Thời điểm cập nhật (DD/MM/YYYY HH:MM) |
| Người Cập Nhật | Nhân viên thực hiện cập nhật |
| Loại Thay Đổi | Loại dữ liệu bị thay đổi |
| Giá Trị Cũ | Giá trị trước khi cập nhật |
| Giá Trị Mới | Giá trị sau khi cập nhật |
| Ghi Chú | Lý do cập nhật |

---

## 🎨 Giao Diện & Chức Năng

### Layout:
```
┌─────────────────────────────────────────────────────┐
│                      Header                          │
│  Quản Lý Thông Tin Người Tiêm Chủng  [+ Thêm] [📥]│
└─────────────────────────────────────────────────────┘

┌──────────────────┬──────────────────────────────────┐
│                  │                                  │
│  Danh Sách       │  Chi Tiết Người Tiêm             │
│  Người Tiêm      │  ┌────────────────────────────┐ │
│                  │  │ [Tabs Navigation]          │ │
│  ┌────────────┐  │  ├────────────────────────────┤ │
│  │ [Tìm kiếm] │  │  │  Nội Dung Tab Hiệu Động  │ │
│  └────────────┘  │  │                            │ │
│                  │  └────────────────────────────┘ │
│  ┌────────────┐  │  ┌────────────────────────────┐ │
│  │ Nguyễn A   │  │  │ [Xóa] [In Mã Vạch]      │ │
│  │ ID: 403... │  │  └────────────────────────────┘ │
│  └────────────┘  │                                  │
│                  │                                  │
│  ┌────────────┐  │                                  │
│  │ Trần B     │  │                                  │
│  │ ID: 404... │  │                                  │
│  └────────────┘  │                                  │
│                  │                                  │
└──────────────────┴──────────────────────────────────┘
```

### Chức Năng Chính:

1. **Thêm Người Tiêm Mới** - Tạo hồ sơ mới
2. **Tìm Kiếm** - Tìm theo tên hoặc mã định danh
3. **Chỉnh Sửa** - Cập nhật thông tin cá nhân
4. **Theo Dõi Tiêm Chủng** - Xem và thêm lịch sử tiêm
5. **Quản Lý Định Dưỡng** - Ghi nhận thày đổi chiều cao, cân nặng
6. **Quản Lý Dịch Vụ** - Theo dõi các dịch vụ y tế
7. **Xem Lịch Sử** - Xem tất cả các cập nhật
8. **In Mã Vạch** - Xuất mã vạch để quản lý
9. **Xóa** - Xóa hồ sơ (nếu cần)

---

## 🔄 Quy Trình Thao Tác

### Thêm Người Tiêm Mới:
1. Click nút **"+ Thêm"**
2. Nhập đầy đủ thông tin cá nhân
3. Click **"Lưu"**
4. Người tiêm xuất hiện trong danh sách

### Chỉnh Sửa Thông Tin:
1. Chọn người tiêm từ danh sách
2. Click **"✏️ Sửa"** ở tab Thông Tin Cá Nhân
3. Cập nhật các trường cần thay đổi
4. Click **"💾 Lưu"**

### Thêm Lịch Tiêm:
1. Chọn người tiêm
2. Vào tab **"Lịch Sử Tiêm Chủng"**
3. Kéo xuống section **"Thêm Lịch Tiêm Mới"**
4. Nhập: Vaccine, Ngày tiêm, Địa điểm, Kết quả
5. Click **"+ Thêm Lịch Tiêm"**

---

## 📊 Dữ Liệu Mẫu

### Ví Dụ Một Hồ Sơ Hoàn Chỉnh:

```
Thông Tin Cá Nhân:
- Mã Đối Tượng: 403234520200002
- Họ và Tên: Hoàng Ngọc Trâm
- Ngày Sinh: 09/08/2012
- Giới Tính: Nữ
- Hộ Khẩu: Xã Lý Thắnh, Nghệ An
- Điện Thoại: 0397011013
- CCCD: 186327144

Lịch Sử Tiêm Chủng:
1. 22/12/2020 - BCG - Mũi 1 - Trạm Y Tế - Thành công
2. 25/12/2020 - Polio - Mũi 1 - Trạm Y Tế - Thành công

Định Dưỡng:
- Ngày 22/12/2020: Chiều cao 50cm, Cân nặng 3.5kg, Bình thường
- Ngày 25/12/2020: Chiều cao 51cm, Cân nặng 3.8kg, Bình thường

Dịch Vụ:
- 23/12/2020: Sàng Lọc Sức Khỏe - Bình thường - 0 VNĐ

Thông Tin Cha Mẹ:
- Mẹ: HOÀNG THỊ HOÀN (1983)
- Bố: VŨ VĂN TUẤN
- Giám Hộ: -
```

---

## 🔐 Bảo Mật & Quyền Hạn

- **Quản lý** (Giamho): Truy cập toàn bộ, xóa hồ sơ
- **Nhân viên** (Nhanvien): Xem, thêm, chỉnh sửa dữ liệu
- **Trưởng trạm** (Truongtram): Duyệt và quản lý hồ sơ của trạm

---

## 📱 Tính Năng Mở Rộng

- **Xuất Excel**: Export danh sách người tiêm
- **In Mã Vạch**: In mã vạch cho quản lý nhanh
- **Thống Kê**: Báo cáo tiêm chủng, tỷ lệ bảo vệ
- **SMS Nhắc Nhở**: Gửi SMS nhắc nhở lịch tiêm
- **QR Code**: Scan QR để truy cập hồ sơ

---

## 🛠️ Công Nghệ Sử Dụng

- **Frontend**: React, TypeScript, CSS Modules
- **Backend**: Node.js, Express, SQL Server
- **Database**: HETHONGQUANLYTCMR (SQL Server)

---

Hệ thống được thiết kế để quản lý toàn diện thông tin người tiêm chủng từ thông tin cá nhân đến lịch sử tiêm và tình trạng sức khỏe.
