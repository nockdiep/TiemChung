export interface Vaccine {
  id: number;
  tenVacxin: string;
  soLo: string;
  hanSuDung: string;
  soLuongTonKho: number;
  soLuongDaSuDung: number;
  nhaSanXuat: string;
  xuatXu: string;
  noiBaoQuan: string;
  maNDK: string;
  giaBan: number;
  giaNhap: number;
  trangThai: 'conHan' | 'saptHet' | 'hetHan' | 'dung';
  tinhChatVacxin: string;
  duongDung: string;
  lieuDung: string;
  tuoiTiemToiThieu: number;
  tuoiTiemKhongnguoi: number;
  ghiChu?: string;
  ngayNhap: string;
  nguoiNhap: string;
}

export const mockVaccines: Vaccine[] = [
  {
    id: 1,
    tenVacxin: 'BCG',
    soLo: 'BCG20240101',
    hanSuDung: '2026-12-31',
    soLuongTonKho: 450,
    soLuongDaSuDung: 150,
    nhaSanXuat: 'Công Ty TNHH Vacxin Việt',
    xuatXu: 'Việt Nam',
    noiBaoQuan: 'Kho Lạnh 2-8°C, Phòng D',
    maNDK: 'VN-001',
    giaBan: 45000,
    giaNhap: 35000,
    trangThai: 'conHan',
    tinhChatVacxin: 'Vacxin sống giảm độc lực',
    duongDung: 'Tiêm dưới da',
    lieuDung: '0.1 mL',
    tuoiTiemToiThieu: 0,
    tuoiTiemKhongnguoi: 18,
    ghiChu: 'Tiêm ngay sau sinh',
    ngayNhap: '2024-01-15',
    nguoiNhap: 'Bác Sĩ Hoàng Văn Hùng'
  },
  {
    id: 2,
    tenVacxin: 'Pentaxim (5in1)',
    soLo: 'PENTAX20240115',
    hanSuDung: '2026-06-30',
    soLuongTonKho: 280,
    soLuongDaSuDung: 320,
    nhaSanXuat: 'Sanofi Pasteur',
    xuatXu: 'Pháp',
    noiBaoQuan: 'Kho Lạnh 2-8°C, Phòng D',
    maNDK: 'VN-002',
    giaBan: 850000,
    giaNhap: 700000,
    trangThai: 'conHan',
    tinhChatVacxin: 'Vacxin không sống kết hợp',
    duongDung: 'Tiêm bắp',
    lieuDung: '0.5 mL',
    tuoiTiemToiThieu: 2,
    tuoiTiemKhongnguoi: 18,
    ghiChu: 'Tiêm mũi 1 lúc 2 tháng tuổi',
    ngayNhap: '2024-01-20',
    nguoiNhap: 'Điều dưỡng Đặng Minh Hương'
  },
  {
    id: 3,
    tenVacxin: 'Rotavirus (Rotavir)',
    soLo: 'ROTAV20240110',
    hanSuDung: '2025-11-30',
    soLuongTonKho: 120,
    soLuongDaSuDung: 230,
    nhaSanXuat: 'GSK',
    xuatXu: 'Bỉ',
    noiBaoQuan: 'Kho Lạnh 2-8°C, Phòng D',
    maNDK: 'VN-003',
    giaBan: 350000,
    giaNhap: 280000,
    trangThai: 'saptHet',
    tinhChatVacxin: 'Vacxin sống gen',
    duongDung: 'Uống',
    lieuDung: '1.5 mL',
    tuoiTiemToiThieu: 6,
    tuoiTiemKhongnguoi: 60,
    ghiChu: 'Bảo vệ trước bệnh tiêu chảy do Rotavirus',
    ngayNhap: '2024-02-01',
    nguoiNhap: 'Bác Sĩ Trần Duy Anh'
  },
  {
    id: 4,
    tenVacxin: 'Measles - Rubella (Sởi - Rubella)',
    soLo: 'MR20231215',
    hanSuDung: '2025-09-30',
    soLuongTonKho: 380,
    soLuongDaSuDung: 120,
    nhaSanXuat: 'Công Ty TNHH Vacxin Việt',
    xuatXu: 'Việt Nam',
    noiBaoQuan: 'Tủ đông -20°C, Phòng E',
    maNDK: 'VN-004',
    giaBan: 65000,
    giaNhap: 50000,
    trangThai: 'conHan',
    tinhChatVacxin: 'Vacxin sống giảm độc lực kết hợp',
    duongDung: 'Tiêm dưới da',
    lieuDung: '0.5 mL',
    tuoiTiemToiThieu: 9,
    tuoiTiemKhongnguoi: 18,
    ghiChu: 'Tiêm mũi 1 lúc 9 tháng, mũi 2 lúc 18 tháng',
    ngayNhap: '2023-12-20',
    nguoiNhap: 'Bác Sĩ Hoàng Văn Hùng'
  },
  {
    id: 5,
    tenVacxin: 'Hepatitis B',
    soLo: 'HBV20240220',
    hanSuDung: '2026-08-15',
    soLuongTonKho: 520,
    soLuongDaSuDung: 280,
    nhaSanXuat: 'Novartis',
    xuatXu: 'Thụy Sĩ',
    noiBaoQuan: 'Kho Lạnh 2-8°C, Phòng D',
    maNDK: 'VN-005',
    giaBan: 120000,
    giaNhap: 95000,
    trangThai: 'conHan',
    tinhChatVacxin: 'Vacxin không sống',
    duongDung: 'Tiêm bắp',
    lieuDung: '0.5 mL',
    tuoiTiemToiThieu: 0,
    tuoiTiemKhongnguoi: 18,
    ghiChu: 'Tiêm mũi 1 ngay sau sinh, mũi 2 sau 1 tháng, mũi 3 sau 6 tháng',
    ngayNhap: '2024-02-25',
    nguoiNhap: 'Điều dưỡng Đặng Minh Hương'
  },
  {
    id: 6,
    tenVacxin: 'Varicella (Thủy đậu)',
    soLo: 'VAR20240105',
    hanSuDung: '2025-01-31',
    soLuongTonKho: 85,
    soLuongDaSuDung: 65,
    nhaSanXuat: 'Merck',
    xuatXu: 'Mỹ',
    noiBaoQuan: 'Tủ đông -20°C, Phòng E',
    maNDK: 'VN-006',
    giaBan: 450000,
    giaNhap: 380000,
    trangThai: 'hetHan',
    tinhChatVacxin: 'Vacxin sống giảm độc lực',
    duongDung: 'Tiêm dưới da',
    lieuDung: '0.5 mL',
    tuoiTiemToiThieu: 12,
    tuoiTiemKhongnguoi: 18,
    ghiChu: 'Hết hạn sử dụng - cần thế mới',
    ngayNhap: '2023-01-10',
    nguoiNhap: 'Bác Sĩ Trần Duy Anh'
  },
  {
    id: 7,
    tenVacxin: 'Japanese Encephalitis (Viêm màng não Nhật Bản)',
    soLo: 'JEN20240301',
    hanSuDung: '2026-12-31',
    soLuongTonKho: 200,
    soLuongDaSuDung: 50,
    nhaSanXuat: 'Takeda',
    xuatXu: 'Nhật Bản',
    noiBaoQuan: 'Kho Lạnh 2-8°C, Phòng D',
    maNDK: 'VN-007',
    giaBan: 650000,
    giaNhap: 550000,
    trangThai: 'conHan',
    tinhChatVacxin: 'Vacxin sống giảm độc lực',
    duongDung: 'Tiêm dưới da',
    lieuDung: '0.5 mL',
    tuoiTiemToiThieu: 12,
    tuoiTiemKhongnguoi: 18,
    ghiChu: 'Tiêm 2 mũi cách nhau 1-3 tháng',
    ngayNhap: '2024-03-05',
    nguoiNhap: 'Bác Sĩ Hoàng Văn Hùng'
  },
  {
    id: 8,
    tenVacxin: 'Pneumococcal (Phế Cầu Khuẩn)',
    soLo: 'PNEU20240210',
    hanSuDung: '2026-10-30',
    soLuongTonKho: 310,
    soLuongDaSuDung: 190,
    nhaSanXuat: 'Pfizer',
    xuatXu: 'Mỹ',
    noiBaoQuan: 'Kho Lạnh 2-8°C, Phòng D',
    maNDK: 'VN-008',
    giaBan: 550000,
    giaNhap: 470000,
    trangThai: 'conHan',
    tinhChatVacxin: 'Vacxin không sống liên hợp',
    duongDung: 'Tiêm bắp',
    lieuDung: '0.5 mL',
    tuoiTiemToiThieu: 2,
    tuoiTiemKhongnguoi: 18,
    ghiChu: 'Bảo vệ trefore 13 chủng Pneumococcal',
    ngayNhap: '2024-02-15',
    nguoiNhap: 'Điều dưỡng Đặng Minh Hương'
  }
];
