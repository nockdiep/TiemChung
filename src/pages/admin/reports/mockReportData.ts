export interface ReportData {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'progress' | 'schedule' | 'consumption' | 'inventory' | 'missed' | 'safety';
  generatedDate: string;
  periodStart: string;
  periodEnd: string;
  status: 'available' | 'generating' | 'scheduled';
  fileFormat: 'pdf' | 'excel' | 'both';
  metrics?: {
    label: string;
    value: number | string;
    unit?: string;
  }[];
}

export const mockReports: ReportData[] = [
  {
    id: 'REPORT-PROGRESS-001',
    title: 'Báo Cáo Tiến độ Tiêm Chủng (Vĩ Mô)',
    description: 'Đánh giá độ phủ vắc xin và tỷ lệ hoàn thành phác đồ của toàn bộ chương trình',
    icon: '📊',
    category: 'progress',
    generatedDate: '2026-04-08',
    periodStart: '2026-04-01',
    periodEnd: '2026-04-08',
    status: 'available',
    fileFormat: 'both',
    metrics: [
      { label: 'Tổng đối tượng cần tiêm', value: 1250, unit: 'người' },
      { label: 'Tỷ lệ tiêm ≥ 1 mũi', value: 92.5, unit: '%' },
      { label: 'Tỷ lệ hoàn thành phác đồ', value: 87.8, unit: '%' },
      { label: 'Đã tiêm toàn bộ mũi', value: 1098, unit: 'người' }
    ]
  },
  {
    id: 'REPORT-SCHEDULE-001',
    title: 'Báo Cáo Đến Hạn & Quá Hạn (Vận Hành)',
    description: 'Xác định danh sách khách hàng cần chăm sóc, nhắc lịch hoặc gọi vận hành',
    icon: '📅',
    category: 'schedule',
    generatedDate: '2026-04-08',
    periodStart: '2026-04-01',
    periodEnd: '2026-04-08',
    status: 'available',
    fileFormat: 'both',
    metrics: [
      { label: 'Đến hạn hôm nay', value: 28, unit: 'ca' },
      { label: 'Sắp đến hạn (7 ngày)', value: 156, unit: 'ca' },
      { label: 'Đã quá hạn', value: 34, unit: 'ca' },
      { label: 'Tỷ lệ quá hạn', value: 3.2, unit: '%' }
    ]
  },
  {
    id: 'REPORT-CONSUMPTION-001',
    title: 'Báo Cáo Sử Dụng Vắc Xin (Tiêu Thụ)',
    description: 'Theo dõi tốc độ tiêu thụ và xu hướng sử dụng vắc xin tại các cơ sở',
    icon: '💉',
    category: 'consumption',
    generatedDate: '2026-04-08',
    periodStart: '2026-03-01',
    periodEnd: '2026-04-08',
    status: 'available',
    fileFormat: 'both',
    metrics: [
      { label: 'Tổng liều đã dùng', value: 2580, unit: 'liều' },
      { label: 'Vắc xin được ưa chuộng nhất', value: 'Pentaxim', unit: '28%' },
      { label: 'Số liều trung bình/ngày', value: 86, unit: 'liều' },
      { label: 'Tăng trưởng tiêu thụ', value: 12.5, unit: '%' }
    ]
  },
  {
    id: 'REPORT-INVENTORY-001',
    title: 'Báo Cáo Tồn Kho Vắc Xin (Vật Tư)',
    description: 'Quản lý chuỗi cung ứng, cảnh báo thiếu hụt hoặc hàng sắp hết hạn',
    icon: '📦',
    category: 'inventory',
    generatedDate: '2026-04-08',
    periodStart: '2026-03-01',
    periodEnd: '2026-04-08',
    status: 'available',
    fileFormat: 'both',
    metrics: [
      { label: 'Tổng tồn kho khả dụng', value: 8950, unit: 'liều' },
      { label: 'Vắc xin sắp hết hạn (< 6 tháng)', value: 520, unit: 'liều' },
      { label: 'Cần bổ sung ngay', value: 1200, unit: 'liều' },
      { label: 'Số lô bình thường', value: 28, unit: 'lô' }
    ]
  },
  {
    id: 'REPORT-MISSED-001',
    title: 'Báo Cáo Hoãn & Bỏ Lỡ (Phân Tích Lỗi)',
    description: 'Tìm hiểu nguyên nhân khách hàng không thực hiện tiêm chủng theo kế hoạch',
    icon: '⚠️',
    category: 'missed',
    generatedDate: '2026-04-08',
    periodStart: '2026-04-01',
    periodEnd: '2026-04-08',
    status: 'available',
    fileFormat: 'both',
    metrics: [
      { label: 'Tỷ lệ hoãn tiêm', value: 5.8, unit: '%' },
      { label: 'Tỷ lệ bỏ mũi', value: 8.3, unit: '%' },
      { label: 'Lý do phổ biến nhất', value: 'Sức khỏe không đạt', unit: '42%' },
      { label: 'Khách quên lịch hẹn', value: 3.2, unit: '%' }
    ]
  },
  {
    id: 'REPORT-SAFETY-001',
    title: 'Báo Cáo An Toàn Tiêm Chủng (Y Tế)',
    description: 'Giám sát các phản ứng sau tiêm (AEFI) để đảm bảo an toàn người bệnh',
    icon: '✅',
    category: 'safety',
    generatedDate: '2026-04-08',
    periodStart: '2026-04-01',
    periodEnd: '2026-04-08',
    status: 'available',
    fileFormat: 'both',
    metrics: [
      { label: 'Tổng số ca phản ứng ghi nhận', value: 28, unit: 'ca' },
      { label: 'Tỷ lệ phản ứng/tổng liều tiêm', value: 1.08, unit: '%' },
      { label: 'Phản ứng nặng cần can thiệp', value: 2, unit: 'ca' },
      { label: 'Tỷ lệ phục hồi hoàn toàn', value: 96.4, unit: '%' }
    ]
  }
];

export interface ReportFilter {
  category: 'all' | 'progress' | 'schedule' | 'consumption' | 'inventory' | 'missed' | 'safety';
  status: 'all' | string;
  dateRange: {
    start: string;
    end: string;
  };
}
