// Dữ liệu mẫu cho người tiêm chủng
export const mockPatients = [
  {
    id: 1,
    // Thông tin cá nhân cơ bản
    madoituong: 'DTM001',
    cccd: '030122200001',
    hovaten: 'Nguyễn Văn An',
    ngaysinh: '2020-06-15',
    gioitinh: 'Nam',
    dantoc: 'Kinh',
    
    // Thông tin liên lạc
    sodienthoai: '0912345678',
    
    // Địa chỉ hộ khẩu thường trú
    tinh_hokhau: 'Hà Nội',
    huyen_hokhau: 'Hoàn Kiếm',
    xa_hokhau: 'Phường Hàng Bạc',
    thon_hokhau: 'Thôn 1',
    
    // Nơi ở hiện tại
    tinh_hientai: 'Hà Nội',
    huyen_hientai: 'Hoàn Kiếm',
    xa_hientai: 'Phường Hàng Bạc',
    thon_hientai: 'Thôn 1',
    
    // Checkbox
    dara_soatthongtin: true,
    baove_dulieu: true,
    
    // Thông tin mẹ
    honame_me: 'Trần Thị Bình',
    namsinh_me: 1995,
    sodienthoai_me: '0987654321',
    cccd_me: '030122200002',
    
    // Thông tin bố
    honame_bo: 'Nguyễn Văn Kiêm',
    namsinh_bo: 1993,
    sodienthoai_bo: '0912987654',
    cccd_bo: '030122200003',
    
    // Thông tin bảo vệ UV
    somui_uv_me: 0,
    baove_uvss: 'Có',
    ngay_baove_uvss: '2020-06-15',
    nguoi_chamso: 'Trần Thị Bình',
    
    // Lịch sử tiêm chủng
    vaccinationHistory: [
      {
        id: 1,
        ngayTiem: '2021-01-15',
        vaccine: 'BCG',
        mui: 1,
        diaDiem: 'Trạm Y Tế Phường Hàng Bạc',
        nhanVien: 'Bác Sĩ Hoàng Văn Hùng',
        ketQua: 'Thành công',
        ghiChu: 'Phản ứng nhẹ sau 1 ngày'
      },
      {
        id: 2,
        ngayTiem: '2021-06-15',
        vaccine: 'Vacxin Sởi',
        mui: 1,
        diaDiem: 'Trạm Y Tế Phường Hàng Bạc',
        nhanVien: 'Bác Sĩ Hoàng Văn Hùng',
        ketQua: 'Thành công',
        ghiChu: 'Phản ứng nhẹ sau 1 ngày'
      },
      {
        id: 3,
        ngayTiem: '2021-09-20',
        vaccine: 'Vacxin Bạch Hầu - Uốn Ván - Ho Gà',
        mui: 2,
        diaDiem: 'Trạm Y Tế Phường Hàng Bạc',
        nhanVien: 'Điều dưỡng Đặng Minh Hương',
        ketQua: 'Thành công',
        ghiChu: ''
      },
      {
        id: 4,
        ngayTiem: '2021-12-18',
        vaccine: 'Vacxin Bại Liệt',
        mui: 3,
        diaDiem: 'Trạm Y Tế Phường Hàng Bạc',
        nhanVien: 'Bác Sĩ Hoàng Văn Hùng',
        ketQua: 'Thành công',
        ghiChu: ''
      },
      {
        id: 5,
        ngayTiem: '2022-03-10',
        vaccine: 'Vacxin Viêm Gan B',
        mui: 1,
        diaDiem: 'Bệnh Viện Nhi Đông',
        nhanVien: 'Bác Sĩ Trần Duy Anh',
        ketQua: 'Thành công',
        ghiChu: ''
      }
    ],
    
    // Thông tin dinh dưỡng / Phát triển
    nutritionHistory: [
      {
        id: 1,
        ngayKham: '2020-06-15',
        chieuCao: 50,
        canNang: 3.2,
        vongDau: 35,
        tinhTrang: 'Bình thường'
      },
      {
        id: 2,
        ngayKham: '2020-12-15',
        chieuCao: 60,
        canNang: 5.5,
        vongDau: 41,
        tinhTrang: 'Bình thường'
      },
      {
        id: 3,
        ngayKham: '2021-06-15',
        chieuCao: 65,
        canNang: 6.2,
        vongDau: 42,
        tinhTrang: 'Bình thường'
      },
      {
        id: 4,
        ngayKham: '2021-12-15',
        chieuCao: 72,
        canNang: 8.2,
        vongDau: 44,
        tinhTrang: 'Bình thường'
      },
      {
        id: 5,
        ngayKham: '2022-06-15',
        chieuCao: 80,
        canNang: 10.5,
        vongDau: 46,
        tinhTrang: 'Bình thường'
      }
    ],
    
    // Dịch vụ y tế
    services: [
      {
        id: 1,
        tenDichVu: 'Khám sức khỏe định kỳ',
        ngayKham: '2021-06-15',
        ketQua: 'Bình thường',
        giaTien: 150000
      },
      {
        id: 2,
        tenDichVu: 'Xét nghiệm máu',
        ngayKham: '2021-12-15',
        ketQua: 'Bình thường',
        giaTien: 200000
      },
      {
        id: 3,
        tenDichVu: 'Siêu âm tim',
        ngayKham: '2022-06-10',
        ketQua: 'Bình thường',
        giaTien: 300000
      }
    ],
    
    // Lịch sử cập nhật
    updateHistory: [
      {
        id: 1,
        ngayCapNhat: '2024-01-15T10:30:00',
        nguoiCapNhat: 'Bác sĩ Hoàng Văn Hùng',
        loaiCapNhat: 'Thêm tiêm chủng',
        moTa: 'Thêm lịch sử tiêm vacxin Viêm gan B'
      },
      {
        id: 2,
        ngayCapNhat: '2024-01-10T14:20:00',
        nguoiCapNhat: 'Điều dưỡng Đặng Minh Hương',
        loaiCapNhat: 'Cập nhật thông tin',
        moTa: 'Cập nhật thông tin dinh dưỡng - Cân nặng 10.5 kg'
      },
      {
        id: 3,
        ngayCapNhat: '2024-01-05T09:15:00',
        nguoiCapNhat: 'Bác sĩ Trần Duy Anh',
        loaiCapNhat: 'Thêm dịch vụ',
        moTa: 'Thêm dịch vụ siêu âm tim - Kết quả bình thường'
      },
      {
        id: 4,
        ngayCapNhat: '2023-12-28T11:45:00',
        nguoiCapNhat: 'Admin System',
        loaiCapNhat: 'Tạo hồ sơ',
        moTa: 'Tạo hồ sơ mới cho Nguyễn Văn An'
      }
    ],
    
    createdAt: new Date('2023-12-28'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: 2,
    // Thông tin cá nhân cơ bản
    madoituong: 'DTM002',
    cccd: '030122200004',
    hovaten: 'Trần Thị Linh',
    ngaysinh: '2021-03-22',
    gioitinh: 'Nữ',
    dantoc: 'Kinh',
    
    // Thông tin liên lạc
    sodienthoai: '0934567891',
    
    // Địa chỉ hộ khẩu thường trú
    tinh_hokhau: 'Hà Nội',
    huyen_hokhau: 'Ba Đình',
    xa_hokhau: 'Phường Liễu Giai',
    thon_hokhau: 'Thôn 2',
    
    // Nơi ở hiện tại
    tinh_hientai: 'Hà Nội',
    huyen_hientai: 'Ba Đình',
    xa_hientai: 'Phường Liễu Giai',
    thon_hientai: 'Thôn 2',
    
    // Checkbox
    dara_soatthongtin: true,
    baove_dulieu: true,
    
    // Thông tin mẹ
    honame_me: 'Vũ Thị Lan',
    namsinh_me: 1996,
    sodienthoai_me: '0945123456',
    cccd_me: '030122200005',
    
    // Thông tin bố
    honame_bo: 'Trần Đình Hải',
    namsinh_bo: 1994,
    sodienthoai_bo: '0945678901',
    cccd_bo: '030122200006',
    
    // Thông tin bảo vệ UV
    somui_uv_me: 1,
    baove_uvss: 'Có',
    ngay_baove_uvss: '2021-03-22',
    nguoi_chamso: 'Vũ Thị Lan',
    
    // Lịch sử tiêm chủng
    vaccinationHistory: [
      {
        id: 1,
        ngayTiem: '2021-04-10',
        vaccine: 'BCG',
        mui: 1,
        diaDiem: 'Trạm Y Tế Phường Liễu Giai',
        nhanVien: 'Bác Sĩ Nguyễn Thị Hương',
        ketQua: 'Thành công',
        ghiChu: ''
      },
      {
        id: 2,
        ngayTiem: '2021-07-22',
        vaccine: 'Vacxin Sởi',
        mui: 1,
        diaDiem: 'Trạm Y Tế Phường Liễu Giai',
        nhanVien: 'Bác Sĩ Nguyễn Thị Hương',
        ketQua: 'Thành công',
        ghiChu: 'Không có phản ứng'
      },
      {
        id: 3,
        ngayTiem: '2021-10-20',
        vaccine: 'Vacxin Bạch Hầu - Uốn Ván - Ho Gà',
        mui: 1,
        diaDiem: 'Bệnh Viện Nhi Đông',
        nhanVien: 'Điều dưỡng Lê Thị Mỹ',
        ketQua: 'Thành công',
        ghiChu: ''
      },
      {
        id: 4,
        ngayTiem: '2022-01-15',
        vaccine: 'Vacxin Bại Liệt',
        mui: 1,
        diaDiem: 'Trạm Y Tế Phường Liễu Giai',
        nhanVien: 'Bác Sĩ Nguyễn Thị Hương',
        ketQua: 'Thành công',
        ghiChu: ''
      }
    ],
    
    // Thông tin dinh dưỡng / Phát triển
    nutritionHistory: [
      {
        id: 1,
        ngayKham: '2021-03-22',
        chieuCao: 49,
        canNang: 3.1,
        vongDau: 34,
        tinhTrang: 'Bình thường'
      },
      {
        id: 2,
        ngayKham: '2021-09-22',
        chieuCao: 58,
        canNang: 5.0,
        vongDau: 40,
        tinhTrang: 'Bình thường'
      },
      {
        id: 3,
        ngayKham: '2022-03-22',
        chieuCao: 68,
        canNang: 7.5,
        vongDau: 43,
        tinhTrang: 'Bình thường'
      }
    ],
    
    // Dịch vụ y tế
    services: [
      {
        id: 1,
        tenDichVu: 'Khám sức khỏe định kỳ',
        ngayKham: '2021-07-22',
        ketQua: 'Bình thường',
        giaTien: 150000
      },
      {
        id: 2,
        tenDichVu: 'Xét nghiệm máu',
        ngayKham: '2022-01-15',
        ketQua: 'Bình thường',
        giaTien: 200000
      }
    ],
    
    // Lịch sử cập nhật
    updateHistory: [
      {
        id: 1,
        ngayCapNhat: '2024-02-10T08:45:00',
        nguoiCapNhat: 'Bác sĩ Nguyễn Thị Hương',
        loaiCapNhat: 'Tạo hồ sơ',
        moTa: 'Tạo hồ sơ mới cho Trần Thị Linh'
      }
    ],
    
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10')
  },
  {
    id: 3,
    // Thông tin cá nhân cơ bản
    madoituong: 'DTM003',
    cccd: '030122200007',
    hovaten: 'Phạm Văn Mạnh',
    ngaysinh: '2019-11-08',
    gioitinh: 'Nam',
    dantoc: 'Kinh',
    
    // Thông tin liên lạc
    sodienthoai: '0923456789',
    
    // Địa chỉ hộ khẩu thường trú
    tinh_hokhau: 'TP. Hồ Chí Minh',
    huyen_hokhau: 'Quận 1',
    xa_hokhau: 'Phường Bến Nghé',
    thon_hokhau: 'Thôn 3',
    
    // Nơi ở hiện tại
    tinh_hientai: 'TP. Hồ Chí Minh',
    huyen_hientai: 'Quận 1',
    xa_hientai: 'Phường Bến Nghé',
    thon_hientai: 'Thôn 3',
    
    // Checkbox
    dara_soatthongtin: true,
    baove_dulieu: true,
    
    // Thông tin mẹ
    honame_me: 'Lý Thị Hoa',
    namsinh_me: 1997,
    sodienthoai_me: '0956789012',
    cccd_me: '030122200008',
    
    // Thông tin bố
    honame_bo: 'Phạm Quốc Hùng',
    namsinh_bo: 1995,
    sodienthoai_bo: '0967890123',
    cccd_bo: '030122200009',
    
    // Thông tin bảo vệ UV
    somui_uv_me: 0,
    baove_uvss: 'Có',
    ngay_baove_uvss: '2019-11-08',
    nguoi_chamso: 'Lý Thị Hoa',
    
    // Lịch sử tiêm chủng
    vaccinationHistory: [
      {
        id: 1,
        ngayTiem: '2019-12-01',
        vaccine: 'BCG',
        mui: 1,
        diaDiem: 'Trạm Y Tế Quận 1',
        nhanVien: 'Bác Sĩ Phạm Văn Tuấn',
        ketQua: 'Thành công',
        ghiChu: ''
      },
      {
        id: 2,
        ngayTiem: '2020-05-08',
        vaccine: 'Vacxin Sởi',
        mui: 1,
        diaDiem: 'Bệnh Viện Nhi Trung Ương',
        nhanVien: 'Bác Sĩ Trần Thu Trang',
        ketQua: 'Thành công',
        ghiChu: 'Sốt nhẹ sau 2 ngày'
      },
      {
        id: 3,
        ngayTiem: '2020-08-20',
        vaccine: 'Vacxin Bạch Hầu - Uốn Ván - Ho Gà',
        mui: 1,
        diaDiem: 'Trạm Y Tế Quận 1',
        nhanVien: 'Bác Sĩ Phạm Văn Tuấn',
        ketQua: 'Thành công',
        ghiChu: ''
      },
      {
        id: 4,
        ngayTiem: '2020-11-15',
        vaccine: 'Vacxin Bại Liệt',
        mui: 1,
        diaDiem: 'Trạm Y Tế Quận 1',
        nhanVien: 'Điều dưỡng Ngô Thị Linh',
        ketQua: 'Thành công',
        ghiChu: ''
      },
      {
        id: 5,
        ngayTiem: '2021-02-18',
        vaccine: 'Vacxin Viêm Gan B',
        mui: 2,
        diaDiem: 'Bệnh Viện Nhi Trung Ương',
        nhanVien: 'Bác Sĩ Trần Thu Trang',
        ketQua: 'Thành công',
        ghiChu: ''
      }
    ],
    
    // Thông tin dinh dưỡng / Phát triển
    nutritionHistory: [
      {
        id: 1,
        ngayKham: '2019-11-08',
        chieuCao: 51,
        canNang: 3.5,
        vongDau: 36,
        tinhTrang: 'Bình thường'
      },
      {
        id: 2,
        ngayKham: '2020-05-08',
        chieuCao: 60,
        canNang: 5.2,
        vongDau: 41,
        tinhTrang: 'Bình thường'
      },
      {
        id: 3,
        ngayKham: '2020-11-08',
        chieuCao: 69,
        canNang: 7.8,
        vongDau: 44,
        tinhTrang: 'Bình thường'
      },
      {
        id: 4,
        ngayKham: '2021-05-08',
        chieuCao: 76,
        canNang: 10.0,
        vongDau: 46,
        tinhTrang: 'Bình thường'
      }
    ],
    
    // Dịch vụ y tế
    services: [
      {
        id: 1,
        tenDichVu: 'Khám sức khỏe định kỳ',
        ngayKham: '2020-05-08',
        ketQua: 'Bình thường',
        giaTien: 150000
      },
      {
        id: 2,
        tenDichVu: 'Xét nghiệm máu',
        ngayKham: '2020-11-08',
        ketQua: 'Bình thường',
        giaTien: 200000
      },
      {
        id: 3,
        tenDichVu: 'Siêu âm bụng',
        ngayKham: '2021-02-18',
        ketQua: 'Bình thường',
        giaTien: 250000
      }
    ],
    
    // Lịch sử cập nhật
    updateHistory: [
      {
        id: 1,
        ngayCapNhat: '2024-02-15T10:20:00',
        nguoiCapNhat: 'Bác sĩ Phạm Văn Tuấn',
        loaiCapNhat: 'Tạo hồ sơ',
        moTa: 'Tạo hồ sơ mới cho Phạm Văn Mạnh'
      }
    ],
    
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-02-15')
  },
  {
    id: 4,
    // Thông tin cá nhân cơ bản
    madoituong: 'DTM004',
    cccd: '030122200010',
    hovaten: 'Hoàng Thị Minh Châu',
    ngaysinh: '2020-09-14',
    gioitinh: 'Nữ',
    dantoc: 'Kinh',
    
    // Thông tin liên lạc
    sodienthoai: '0912345679',
    
    // Địa chỉ hộ khẩu thường trú
    tinh_hokhau: 'Hà Nội',
    huyen_hokhau: 'Cầu Giấy',
    xa_hokhau: 'Phường Dịch Vọng',
    thon_hokhau: 'Thôn 4',
    
    // Nơi ở hiện tại
    tinh_hientai: 'Hà Nội',
    huyen_hientai: 'Cầu Giấy',
    xa_hientai: 'Phường Dịch Vọng',
    thon_hientai: 'Thôn 4',
    
    // Checkbox
    dara_soatthongtin: true,
    baove_dulieu: true,
    
    // Thông tin mẹ
    honame_me: 'Đặng Hồng Hạnh',
    namsinh_me: 1998,
    sodienthoai_me: '0978901234',
    cccd_me: '030122200011',
    
    // Thông tin bố
    honame_bo: 'Hoàng Viết Sơn',
    namsinh_bo: 1996,
    sodienthoai_bo: '0989012345',
    cccd_bo: '030122200012',
    
    // Thông tin bảo vệ UV
    somui_uv_me: 2,
    baove_uvss: 'Có',
    ngay_baove_uvss: '2020-09-14',
    nguoi_chamso: 'Đặng Hồng Hạnh',
    
    // Lịch sử tiêm chủng
    vaccinationHistory: [
      {
        id: 1,
        ngayTiem: '2020-10-15',
        vaccine: 'BCG',
        mui: 1,
        diaDiem: 'Trạm Y Tế Phường Dịch Vọng',
        nhanVien: 'Bác Sĩ Vũ Tuấn Anh',
        ketQua: 'Thành công',
        ghiChu: ''
      },
      {
        id: 2,
        ngayTiem: '2021-02-14',
        vaccine: 'Vacxin Sởi',
        mui: 1,
        diaDiem: 'Trạm Y Tế Phường Dịch Vọng',
        nhanVien: 'Bác Sĩ Vũ Tuấn Anh',
        ketQua: 'Thành công',
        ghiChu: ''
      },
      {
        id: 3,
        ngayTiem: '2021-05-20',
        vaccine: 'Vacxin Bạch Hầu - Uốn Ván - Ho Gà',
        mui: 2,
        diaDiem: 'Bệnh Viện Nhi Đông',
        nhanVien: 'Bác Sĩ Lê Thị Thu Hiền',
        ketQua: 'Thành công',
        ghiChu: ''
      },
      {
        id: 4,
        ngayTiem: '2021-08-10',
        vaccine: 'Vacxin Bại Liệt',
        mui: 2,
        diaDiem: 'Trạm Y Tế Phường Dịch Vọng',
        nhanVien: 'Bác Sĩ Vũ Tuấn Anh',
        ketQua: 'Thành công',
        ghiChu: 'Sưng nhẹ tại vị trí tiêm'
      }
    ],
    
    // Thông tin dinh dưỡng / Phát triển
    nutritionHistory: [
      {
        id: 1,
        ngayKham: '2020-09-14',
        chieuCao: 50,
        canNang: 3.3,
        vongDau: 35,
        tinhTrang: 'Bình thường'
      },
      {
        id: 2,
        ngayKham: '2021-02-14',
        chieuCao: 59,
        canNang: 5.1,
        vongDau: 40,
        tinhTrang: 'Bình thường'
      },
      {
        id: 3,
        ngayKham: '2021-08-14',
        chieuCao: 67,
        canNang: 7.2,
        vongDau: 42,
        tinhTrang: 'Bình thường'
      },
      {
        id: 4,
        ngayKham: '2022-02-14',
        chieuCao: 75,
        canNang: 9.8,
        vongDau: 45,
        tinhTrang: 'Bình thường'
      }
    ],
    
    // Dịch vụ y tế
    services: [
      {
        id: 1,
        tenDichVu: 'Khám sức khỏe định kỳ',
        ngayKham: '2021-02-14',
        ketQua: 'Bình thường',
        giaTien: 150000
      },
      {
        id: 2,
        tenDichVu: 'Xét nghiệm máu',
        ngayKham: '2021-08-14',
        ketQua: 'Bình thường',
        giaTien: 200000
      }
    ],
    
    // Lịch sử cập nhật
    updateHistory: [
      {
        id: 1,
        ngayCapNhat: '2024-02-20T09:30:00',
        nguoiCapNhat: 'Bác sĩ Vũ Tuấn Anh',
        loaiCapNhat: 'Tạo hồ sơ',
        moTa: 'Tạo hồ sơ mới cho Hoàng Thị Minh Châu'
      }
    ],
    
    createdAt: new Date('2024-02-20'),
    updatedAt: new Date('2024-02-20')
  }
];

export const mockPatientList = mockPatients.map(p => ({
  id: p.id,
  madoituong: p.madoituong,
  hovaten: p.hovaten,
  ngaysinh: p.ngaysinh,
  gioitinh: p.gioitinh,
  sodienthoai: p.sodienthoai,
  cccd: p.cccd
}));
