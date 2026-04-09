# 🏥 Tiêm Chủng - Landing Page

Một landing page hiện đại và chuyên nghiệp cho trung tâm tiêm chủng, xây dựng bằng React + TypeScript với thiết kế responsiv.

## ✨ Tính Năng

- ✅ **Hero Section** - Phần chính với call-to-action rõ ràng
- ✅ **Thông Tin Dịch Vụ** - Giới thiệu các dịch vụ chính
- ✅ **Danh Sách Vắcxin** - Các gói vaccine theo độ tuổi
- ✅ **Giờ & Địa Điểm** - Thông tin chi nhánh và lịch làm việc
- ✅ **Booking Modal** - Modal đặt lịch tiêm chủng
- ✅ **Testimonials** - Đánh giá từ khách hàng
- ✅ **FAQ** - Câu hỏi thường gặp (accordion)
- ✅ **Contact Form** - Biểu mẫu liên hệ
- ✅ **Responsive Design** - Tối ưu cho mobile, tablet, desktop
- ✅ **CSS Modules** - Styling được tổ chức và bảo mật

## 🛠 Công Nghệ

- **React 18** - JavaScript library
- **TypeScript** - Type safety
- **Vite** - Build tool hiện đại
- **CSS Modules** - Scoped CSS
- **React Icons** - Icon library
- **React Scroll** - Smooth scrolling

## 📋 Yêu Cầu

- Node.js 16+ 
- npm hoặc yarn

## 🚀 Hướng Dẫn Cài Đặt

### 1. Cài đặt dependencies

```bash
npm install
```

hoặc

```bash
yarn install
```

### 2. Chạy development server

```bash
npm run dev
```

hoặc

```bash
yarn dev
```

Ứng dụng sẽ mở tự động tại `http://localhost:3000`

### 3. Build cho production

```bash
npm run build
```

hoặc

```bash
yarn build
```

Các file build sẽ được tạo trong thư mục `dist/`

### 4. Preview build

```bash
npm run preview
```

## 📁 Cấu Trúc Thư Mục

```
src/
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Hero.tsx            # Hero section
│   ├── Services.tsx        # Services overview
│   ├── Vaccines.tsx        # Vaccine packages
│   ├── Schedule.tsx        # Location & hours
│   ├── Booking.tsx         # Booking modal
│   ├── Testimonials.tsx    # Customer reviews
│   ├── FAQ.tsx             # FAQ accordion
│   ├── Contact.tsx         # Contact form
│   ├── Footer.tsx          # Footer
│   └── [Component].module.css
├── App.tsx                 # Main app component
├── App.module.css          # App styles
├── index.css               # Global styles
└── main.tsx                # Entry point
```

## 🎨 Tùy Chỉnh

### Màu Sắc

Các màu chính được định nghĩa trong `src/index.css`:

```css
:root {
  --primary: #0066cc;           /* Màu chính */
  --secondary: #00c9a7;         /* Màu phụ */
  --text-dark: #1a1a2e;         /* Màu chữ chính */
  --text-light: #666666;        /* Màu chữ phụ */
  /* ... */
}
```

### Nội Dung

Chỉnh sửa nội dung trong các component `.tsx`:

- **Header**: Thay đổi logo, menu items
- **Hero**: Cập nhật tiêu đề, mô tả, thống kê
- **Services**: Thêm/xóa dịch vụ
- **Vaccines**: Cập nhật danh sách vắcxin
- **Schedule**: Thay đổi địa chỉ, giờ làm việc
- **FAQ**: Thêm câu hỏi và câu trả lời
- **Contact**: Cập nhật thông tin liên hệ

## 📞 Thông Tin Liên Hệ

### Trong Code

CẬP NHẬT thông tin liên hệ sau trong các file component:

1. **Schedule.tsx** - Cập nhật địa chỉ chi nhánh, giờ làm việc, số điện thoại
2. **Contact.tsx** - Cập nhật email, số điện thoại, địa chỉ
3. **Hero.tsx** - Cập nhật thống kê (số khách, năm kinh nghiệm, etc)

## 🌐 Deployment

### Deploy lên Vercel (Khuyến Nghị)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy lên Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

## 📱 Features Responsiv

- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1199px)
- ✅ Mobile (< 768px)

## 🔄 Smooth Scrolling

Tất cả các navigation links sử dụng smooth scrolling. Bạn có thể sử dụng `react-scroll` hoặc API native browser.

## 📝 Cấu Trúc CSS Modules

Mỗi component có file `.module.css` riêng:

```typescript
import styles from './Component.module.css'

// Usage
<div className={styles.className}>
```

## 🐛 Troubleshooting

### Port 3000 đã được sử dụng

```bash
# Chỉ định port khác
npm run dev -- --port 3001
```

### Module không tìm thấy

```bash
# Cài đặt lại dependencies
rm -rf node_modules
npm install
```

## 📄 License

Dự án này có giấy phép riêng. Vui lòng liên hệ với chủ sở hữu.

## 👨‍💻 Tác Giả

Tiêm Chủng Development Team

---

**Ghi chú**: Đây là template base. Bạn cần:
- Thay đổi nội dung theo thông tin thực tế của công ty
- Cập nhật logo, hình ảnh, màu sắc
- Kết nối backend API cho booking & contact form
- Thiết lập email notification
- Thêm analytics (Google Analytics, etc)
