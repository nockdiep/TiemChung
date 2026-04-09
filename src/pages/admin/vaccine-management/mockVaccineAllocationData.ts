export interface VaccineAllocationRequest {
  id: string;
  maCap: string;
  ngayCapPhat: string;
  soLuongDuKien: number;
  soLuongThucNhan: number;
  trangThai: 'pending' | 'approved' | 'received' | 'partial';
  ghiChu?: string;
}

export interface VaccineAllocationStats {
  vaccine: string;
  needYet: number; // Số lượng cần từ đầu tháng tới hiện tại
  alreadyReceived: number; // Số lượng đã nhận
  remaining: number; // Số lượng còn cần
}

export const mockAllocationRequests: VaccineAllocationRequest[] = [
  {
    id: 'REQ001',
    maCap: 'CAP-001-2026',
    ngayCapPhat: '2026-04-05',
    soLuongDuKien: 500,
    soLuongThucNhan: 500,
    trangThai: 'received',
    ghiChu: 'Cấp phát thành công'
  },
  {
    id: 'REQ002',
    maCap: 'CAP-002-2026',
    ngayCapPhat: '2026-04-01',
    soLuongDuKien: 300,
    soLuongThucNhan: 280,
    trangThai: 'partial',
    ghiChu: 'Thiếu 20 liều'
  },
  {
    id: 'REQ003',
    maCap: 'CAP-003-2026',
    ngayCapPhat: '2026-03-28',
    soLuongDuKien: 400,
    soLuongThucNhan: 400,
    trangThai: 'received',
    ghiChu: ''
  },
  {
    id: 'REQ004',
    maCap: 'CAP-004-2026',
    ngayCapPhat: '2026-04-08',
    soLuongDuKien: 250,
    soLuongThucNhan: 0,
    trangThai: 'pending',
    ghiChu: 'Chờ duyệt'
  }
];

export const mockVaccineStats: VaccineAllocationStats[] = [
  {
    vaccine: 'Vắc xin Pentax (5 trong 1)',
    needYet: 150,
    alreadyReceived: 130,
    remaining: 20
  },
  {
    vaccine: 'Vắc xin Vero Cell (COVID-19)',
    needYet: 200,
    alreadyReceived: 200,
    remaining: 0
  },
  {
    vaccine: 'Vắc xin Varicella',
    needYet: 80,
    alreadyReceived: 50,
    remaining: 30
  },
  {
    vaccine: 'Vắc xin Rotavirus',
    needYet: 120,
    alreadyReceived: 100,
    remaining: 20
  },
  {
    vaccine: 'Vắc xin BCG',
    needYet: 100,
    alreadyReceived: 100,
    remaining: 0
  }
];
