import { useState, useMemo } from 'react';
import styles from './Reports.module.css';
import { mockReports, type ReportData } from './mockReportData';

type ReportActionTab = 'create' | 'schedule' | 'email' | 'config';

export const Reports = () => {
  const [reports] = useState<ReportData[]>(mockReports);
  const [selectedCategory, setSelectedCategory] = useState<'all' | string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeActionTab, setActiveActionTab] = useState<ReportActionTab>('create');
  const [showCreateVoucherDialog, setShowCreateVoucherDialog] = useState(false);
  const [createReportForm, setCreateReportForm] = useState({
    reportName: '',
    reportCategory: 'progress',
    periodStart: new Date().toISOString().split('T')[0],
    periodEnd: new Date().toISOString().split('T')[0],
    fileFormat: 'both'
  });
  const [scheduleReportForm, setScheduleReportForm] = useState({
    reportTemplate: 'progress',
    frequency: 'weekly',
    dispatchTime: '08:00',
    startDate: new Date().toISOString().split('T')[0],
    receiverGroup: 'Truongtram'
  });
  const [emailReportForm, setEmailReportForm] = useState({
    reportId: mockReports[0]?.id || '',
    toEmails: '',
    subject: '',
    message: ''
  });
  const [reportConfigForm, setReportConfigForm] = useState({
    defaultFormat: 'both',
    autoArchiveDays: 90,
    includeInsightPanel: true,
    includeRawDataTable: false
  });
  const getInitialVoucherForm = () => ({
    maPhieu: '',
    ngayCap: new Date().toISOString().split('T')[0],
    coSoNhan: '',
    nguoiDeNghi: '',
    tenVacXin: '',
    soLuong: 1,
    mucDoUuTien: 'binhThuong',
    ghiChu: ''
  });
  const [voucherForm, setVoucherForm] = useState(getInitialVoucherForm);

  // Filter reports
  const filteredReports = useMemo(() => {
    return reports.filter(report => {
      const matchesCategory = selectedCategory === 'all' || report.category === selectedCategory;
      const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           report.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [reports, selectedCategory, searchTerm]);

  const getCategoryLabel = (category: string) => {
    const labels: { [key: string]: string } = {
      progress: 'Tiến độ Tiêm Chủng',
      schedule: 'Đến hạn & Quá hạn',
      consumption: 'Sử dụng Vắc xin',
      inventory: 'Tồn kho Vắc xin',
      missed: 'Hoãn & Bỏ lỡ',
      safety: 'An toàn Tiêm chủng'
    };
    return labels[category] || category;
  };

  const getStatusLabel = (status: string) => {
    const labels: { [key: string]: string } = {
      available: 'Có Sẵn',
      generating: 'Đang Tạo',
      scheduled: 'Lên Lịch'
    };
    return labels[status] || status;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return '#10b981'; // Green
      case 'generating':
        return '#3b82f6'; // Blue
      case 'scheduled':
        return '#f59e0b'; // Orange
      default:
        return '#6b7280'; // Gray
    }
  };

  const handleDownload = (report: ReportData) => {
    console.log(`Downloading report: ${report.id}`);
    // Simulate download action
    alert(`Tải báo cáo: ${report.title}\nĐịnh dạng: ${report.fileFormat}`);
  };

  const handleViewReport = (report: ReportData) => {
    console.log(`Viewing report: ${report.id}`);
    alert(`Xem báo cáo: ${report.title}\nThời kỳ: ${report.periodStart} - ${report.periodEnd}`);
  };

  const handleOpenCreateVoucherDialog = () => {
    setVoucherForm(getInitialVoucherForm());
    setShowCreateVoucherDialog(true);
  };

  const handleCloseCreateVoucherDialog = () => {
    setShowCreateVoucherDialog(false);
  };

  const handleVoucherChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const normalizedValue = type === 'number' ? Number(value) : value;

    setVoucherForm(prev => ({
      ...prev,
      [name]: normalizedValue
    }));
  };

  const handleCreateVoucher = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    alert(
      `Đã tạo phiếu cấp vascxin:\n` +
        `Mã phiếu: ${voucherForm.maPhieu}\n` +
        `Cơ sở nhận: ${voucherForm.coSoNhan}\n` +
        `Tên vắc xin: ${voucherForm.tenVacXin}\n` +
        `Số lượng: ${voucherForm.soLuong}`
    );

    setShowCreateVoucherDialog(false);
  };

  const handleCreateReportFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCreateReportForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleScheduleReportFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setScheduleReportForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEmailReportFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEmailReportForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleReportConfigFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setReportConfigForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : type === 'number' ? Number(value) : value
    }));
  };

  const handleCreateReport = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(
      `Đã tạo báo cáo mới:\n` +
        `Tên báo cáo: ${createReportForm.reportName}\n` +
        `Danh mục: ${getCategoryLabel(createReportForm.reportCategory)}\n` +
        `Kỳ báo cáo: ${createReportForm.periodStart} - ${createReportForm.periodEnd}\n` +
        `Định dạng: ${createReportForm.fileFormat.toUpperCase()}`
    );
  };

  const handleCreatePeriodicSchedule = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(
      `Đã lên lịch báo cáo định kỳ:\n` +
        `Mẫu báo cáo: ${getCategoryLabel(scheduleReportForm.reportTemplate)}\n` +
        `Tần suất: ${scheduleReportForm.frequency}\n` +
        `Bắt đầu từ: ${scheduleReportForm.startDate}\n` +
        `Giờ gửi: ${scheduleReportForm.dispatchTime}`
    );
  };

  const handleSendReportByEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const selectedReport = reports.find(report => report.id === emailReportForm.reportId);
    alert(
      `Đã gửi báo cáo qua email:\n` +
        `Báo cáo: ${selectedReport?.title || emailReportForm.reportId}\n` +
        `Người nhận: ${emailReportForm.toEmails}\n` +
        `Tiêu đề: ${emailReportForm.subject}`
    );
  };

  const handleSaveReportConfig = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(
      `Đã lưu cấu hình báo cáo:\n` +
        `Định dạng mặc định: ${reportConfigForm.defaultFormat.toUpperCase()}\n` +
        `Lưu trữ tự động sau: ${reportConfigForm.autoArchiveDays} ngày\n` +
        `Insight panel: ${reportConfigForm.includeInsightPanel ? 'Bật' : 'Tắt'}\n` +
        `Bảng dữ liệu thô: ${reportConfigForm.includeRawDataTable ? 'Bật' : 'Tắt'}`
    );
  };

  return (
    <div className={styles.container}>
      {/* Quick Actions */}
      <div className={styles.quickActions}>
        <h3 className={styles.quickActionsTitle}>Hành Động Nhanh</h3>
        <div className={styles.actionTabs}>
          <button
            type="button"
            className={`${styles.actionTabBtn} ${activeActionTab === 'create' ? styles.actionTabBtnActive : ''}`}
            onClick={() => setActiveActionTab('create')}
          >
            Tạo báo cáo
          </button>
          <button
            type="button"
            className={`${styles.actionTabBtn} ${activeActionTab === 'schedule' ? styles.actionTabBtnActive : ''}`}
            onClick={() => setActiveActionTab('schedule')}
          >
            Lên báo cáo định kỳ
          </button>
          <button
            type="button"
            className={`${styles.actionTabBtn} ${activeActionTab === 'email' ? styles.actionTabBtnActive : ''}`}
            onClick={() => setActiveActionTab('email')}
          >
            Gửi báo cáo qua email
          </button>
          <button
            type="button"
            className={`${styles.actionTabBtn} ${activeActionTab === 'config' ? styles.actionTabBtnActive : ''}`}
            onClick={() => setActiveActionTab('config')}
          >
            Cấu hình báo cáo
          </button>
        </div>

        <div className={styles.actionPanel}>
          {activeActionTab === 'create' && (
            <>
              <div className={styles.actionPanelHeader}>
                <h4 className={styles.actionPanelTitle}>Tạo báo cáo</h4>
                <p className={styles.actionPanelDescription}>Tạo báo cáo thủ công theo danh mục và khoảng thời gian mong muốn.</p>
              </div>
              <form className={styles.actionForm} onSubmit={handleCreateReport}>
                <div className={styles.actionFormGrid}>
                  <div className={styles.actionField}>
                    <label htmlFor="reportName">Tên báo cáo *</label>
                    <input
                      id="reportName"
                      name="reportName"
                      type="text"
                      placeholder="Ví dụ: Báo cáo tiến độ tuần 15"
                      value={createReportForm.reportName}
                      onChange={handleCreateReportFormChange}
                      required
                    />
                  </div>

                  <div className={styles.actionField}>
                    <label htmlFor="reportCategory">Danh mục báo cáo *</label>
                    <select
                      id="reportCategory"
                      name="reportCategory"
                      value={createReportForm.reportCategory}
                      onChange={handleCreateReportFormChange}
                    >
                      {['progress', 'schedule', 'consumption', 'inventory', 'missed', 'safety'].map(category => (
                        <option key={category} value={category}>
                          {getCategoryLabel(category)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.actionField}>
                    <label htmlFor="periodStart">Từ ngày *</label>
                    <input
                      id="periodStart"
                      name="periodStart"
                      type="date"
                      value={createReportForm.periodStart}
                      onChange={handleCreateReportFormChange}
                      required
                    />
                  </div>

                  <div className={styles.actionField}>
                    <label htmlFor="periodEnd">Đến ngày *</label>
                    <input
                      id="periodEnd"
                      name="periodEnd"
                      type="date"
                      value={createReportForm.periodEnd}
                      onChange={handleCreateReportFormChange}
                      required
                    />
                  </div>

                  <div className={styles.actionField}>
                    <label htmlFor="fileFormat">Định dạng xuất *</label>
                    <select
                      id="fileFormat"
                      name="fileFormat"
                      value={createReportForm.fileFormat}
                      onChange={handleCreateReportFormChange}
                    >
                      <option value="both">PDF + Excel</option>
                      <option value="pdf">PDF</option>
                      <option value="excel">Excel</option>
                    </select>
                  </div>
                </div>

                <div className={styles.actionFormActions}>
                  <button type="button" className={styles.actionSecondaryBtn} onClick={handleOpenCreateVoucherDialog}>
                    Tạo phiếu cấp vascxin
                  </button>
                  <button type="submit" className={styles.actionPrimaryBtn}>
                    Tạo báo cáo
                  </button>
                </div>
              </form>
            </>
          )}

          {activeActionTab === 'schedule' && (
            <>
              <div className={styles.actionPanelHeader}>
                <h4 className={styles.actionPanelTitle}>Lên báo cáo định kỳ</h4>
                <p className={styles.actionPanelDescription}>Thiết lập tự động tạo và gửi báo cáo theo chu kỳ.</p>
              </div>
              <form className={styles.actionForm} onSubmit={handleCreatePeriodicSchedule}>
                <div className={styles.actionFormGrid}>
                  <div className={styles.actionField}>
                    <label htmlFor="reportTemplate">Mẫu báo cáo *</label>
                    <select
                      id="reportTemplate"
                      name="reportTemplate"
                      value={scheduleReportForm.reportTemplate}
                      onChange={handleScheduleReportFormChange}
                    >
                      {['progress', 'schedule', 'consumption', 'inventory', 'missed', 'safety'].map(category => (
                        <option key={category} value={category}>
                          {getCategoryLabel(category)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.actionField}>
                    <label htmlFor="frequency">Tần suất *</label>
                    <select
                      id="frequency"
                      name="frequency"
                      value={scheduleReportForm.frequency}
                      onChange={handleScheduleReportFormChange}
                    >
                      <option value="daily">Hàng ngày</option>
                      <option value="weekly">Hàng tuần</option>
                      <option value="monthly">Hàng tháng</option>
                      <option value="quarterly">Hàng quý</option>
                    </select>
                  </div>

                  <div className={styles.actionField}>
                    <label htmlFor="dispatchTime">Giờ gửi *</label>
                    <input
                      id="dispatchTime"
                      name="dispatchTime"
                      type="time"
                      value={scheduleReportForm.dispatchTime}
                      onChange={handleScheduleReportFormChange}
                      required
                    />
                  </div>

                  <div className={styles.actionField}>
                    <label htmlFor="startDate">Ngày bắt đầu *</label>
                    <input
                      id="startDate"
                      name="startDate"
                      type="date"
                      value={scheduleReportForm.startDate}
                      onChange={handleScheduleReportFormChange}
                      required
                    />
                  </div>

                  <div className={styles.actionField}>
                    <label htmlFor="receiverGroup">Nhóm nhận báo cáo</label>
                    <select
                      id="receiverGroup"
                      name="receiverGroup"
                      value={scheduleReportForm.receiverGroup}
                      onChange={handleScheduleReportFormChange}
                    >
                      <option value="Truongtram">Trưởng trạm</option>
                      <option value="Nhanvien">Nhân viên y tế</option>
                      <option value="Tatca">Tất cả</option>
                    </select>
                  </div>
                </div>

                <div className={styles.actionFormActions}>
                  <button type="submit" className={styles.actionPrimaryBtn}>
                    Lưu lịch định kỳ
                  </button>
                </div>
              </form>
            </>
          )}

          {activeActionTab === 'email' && (
            <>
              <div className={styles.actionPanelHeader}>
                <h4 className={styles.actionPanelTitle}>Gửi báo cáo qua email</h4>
                <p className={styles.actionPanelDescription}>Chọn báo cáo và gửi nhanh đến danh sách người nhận.</p>
              </div>
              <form className={styles.actionForm} onSubmit={handleSendReportByEmail}>
                <div className={styles.actionFormGrid}>
                  <div className={styles.actionField}>
                    <label htmlFor="reportId">Báo cáo *</label>
                    <select
                      id="reportId"
                      name="reportId"
                      value={emailReportForm.reportId}
                      onChange={handleEmailReportFormChange}
                    >
                      {reports.map(report => (
                        <option key={report.id} value={report.id}>
                          {report.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.actionField}>
                    <label htmlFor="toEmails">Email người nhận *</label>
                    <input
                      id="toEmails"
                      name="toEmails"
                      type="text"
                      placeholder="a@domain.com; b@domain.com"
                      value={emailReportForm.toEmails}
                      onChange={handleEmailReportFormChange}
                      required
                    />
                  </div>

                  <div className={styles.actionField}>
                    <label htmlFor="subject">Tiêu đề email *</label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="Báo cáo tiêm chủng tuần"
                      value={emailReportForm.subject}
                      onChange={handleEmailReportFormChange}
                      required
                    />
                  </div>
                </div>

                <div className={styles.actionField}>
                  <label htmlFor="message">Nội dung email</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Nhập nội dung gửi kèm"
                    value={emailReportForm.message}
                    onChange={handleEmailReportFormChange}
                  />
                </div>

                <div className={styles.actionFormActions}>
                  <button type="submit" className={styles.actionPrimaryBtn}>
                    Gửi email
                  </button>
                </div>
              </form>
            </>
          )}

          {activeActionTab === 'config' && (
            <>
              <div className={styles.actionPanelHeader}>
                <h4 className={styles.actionPanelTitle}>Cấu hình báo cáo</h4>
                <p className={styles.actionPanelDescription}>Tùy chỉnh thiết lập mặc định cho toàn bộ báo cáo.</p>
              </div>
              <form className={styles.actionForm} onSubmit={handleSaveReportConfig}>
                <div className={styles.actionFormGrid}>
                  <div className={styles.actionField}>
                    <label htmlFor="defaultFormat">Định dạng mặc định</label>
                    <select
                      id="defaultFormat"
                      name="defaultFormat"
                      value={reportConfigForm.defaultFormat}
                      onChange={handleReportConfigFormChange}
                    >
                      <option value="both">PDF + Excel</option>
                      <option value="pdf">PDF</option>
                      <option value="excel">Excel</option>
                    </select>
                  </div>

                  <div className={styles.actionField}>
                    <label htmlFor="autoArchiveDays">Tự động lưu trữ sau (ngày)</label>
                    <input
                      id="autoArchiveDays"
                      name="autoArchiveDays"
                      type="number"
                      min={7}
                      value={reportConfigForm.autoArchiveDays}
                      onChange={handleReportConfigFormChange}
                    />
                  </div>
                </div>

                <div className={styles.actionCheckboxGroup}>
                  <label className={styles.actionCheckboxItem}>
                    <input
                      type="checkbox"
                      name="includeInsightPanel"
                      checked={reportConfigForm.includeInsightPanel}
                      onChange={handleReportConfigFormChange}
                    />
                    <span>Bật Insight panel tự động</span>
                  </label>
                  <label className={styles.actionCheckboxItem}>
                    <input
                      type="checkbox"
                      name="includeRawDataTable"
                      checked={reportConfigForm.includeRawDataTable}
                      onChange={handleReportConfigFormChange}
                    />
                    <span>Đính kèm bảng dữ liệu chi tiết</span>
                  </label>
                </div>

                <div className={styles.actionFormActions}>
                  <button type="submit" className={styles.actionPrimaryBtn}>
                    Lưu cấu hình
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
      {/* Controls */}
      <div className={styles.controls}>
        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="Tìm kiếm báo cáo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.categoryFilter}>
          <button
            className={`${styles.categoryBtn} ${selectedCategory === 'all' ? styles.active : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            Tất Cả ({reports.length})
          </button>
          {['progress', 'schedule', 'consumption', 'inventory', 'missed', 'safety'].map(cat => {
            const count = reports.filter(r => r.category === cat).length;
            return (
              <button
                key={cat}
                className={`${styles.categoryBtn} ${selectedCategory === cat ? styles.active : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {getCategoryLabel(cat)} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Reports Grid */}
      <div className={styles.reportsGrid}>
        {filteredReports.length === 0 ? (
          <div className={styles.noReports}>
            <p>Không tìm thấy báo cáo nào phù hợp với tiêu chí tìm kiếm</p>
          </div>
        ) : (
          filteredReports.map(report => (
            <div key={report.id} className={styles.reportCard}>
              <div className={styles.cardHeader}>
                <div className={styles.iconAndTitle}>
                  <span className={styles.icon}>{report.icon}</span>
                  <div>
                    <h3 className={styles.reportTitle}>{report.title}</h3>
                    <p className={styles.reportDescription}>{report.description}</p>
                  </div>
                </div>
                <span
                  className={styles.statusBadge}
                  style={{ backgroundColor: getStatusColor(report.status) }}
                >
                  {getStatusLabel(report.status)}
                </span>
              </div>

              <div className={styles.cardBody}>
                <div className={styles.metricsSection}>
                  <div className={styles.metricsGrid}>
                    {report.metrics && report.metrics.map((metric, idx) => (
                      <div key={idx} className={styles.metric}>
                        <div className={styles.metricLabel}>{metric.label}</div>
                        <div className={styles.metricValue}>
                          {metric.value}
                          {metric.unit && <span className={styles.metricUnit}>{metric.unit}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.dateInfo}>
                  <span className={styles.dateLabel}>Thời kỳ:</span>
                  <span className={styles.dateValue}>
                    {new Date(report.periodStart).toLocaleDateString('vi-VN')} - {new Date(report.periodEnd).toLocaleDateString('vi-VN')}
                  </span>
                </div>
              </div>

              <div className={styles.cardFooter}>
                <div className={styles.formatInfo}>
                  <span className={styles.formatLabel}>Định dạng:</span>
                  <span className={styles.formatBadges}>
                    {report.fileFormat === 'both' ? (
                      <>
                        <span className={styles.formatBadge}>PDF</span>
                        <span className={styles.formatBadge}>Excel</span>
                      </>
                    ) : (
                      <span className={styles.formatBadge}>{report.fileFormat.toUpperCase()}</span>
                    )}
                  </span>
                </div>

                <div className={styles.actions}>
                  <button
                    className={`${styles.btn} ${styles.btnView}`}
                    onClick={() => handleViewReport(report)}
                  >
                    👁️ Xem
                  </button>
                  <button
                    className={`${styles.btn} ${styles.btnDownload}`}
                    onClick={() => handleDownload(report)}
                    disabled={report.status === 'generating'}
                  >
                    ⬇️ Tải
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {showCreateVoucherDialog && (
        <div className={styles.dialogOverlay} onClick={handleCloseCreateVoucherDialog}>
          <div className={styles.dialogContainer} onClick={(event) => event.stopPropagation()}>
            <div className={styles.dialogHeader}>
              <h3 className={styles.dialogTitle}>Tạo phiếu cấp vascxin</h3>
              <button
                type="button"
                className={styles.dialogCloseBtn}
                onClick={handleCloseCreateVoucherDialog}
                aria-label="Đóng dialog tạo phiếu cấp vascxin"
              >
                ×
              </button>
            </div>

            <form className={styles.dialogForm} onSubmit={handleCreateVoucher}>
              <div className={styles.formGrid}>
                <div className={styles.dialogField}>
                  <label htmlFor="maPhieu">Mã phiếu *</label>
                  <input
                    id="maPhieu"
                    name="maPhieu"
                    type="text"
                    placeholder="PCVX-2026-001"
                    value={voucherForm.maPhieu}
                    onChange={handleVoucherChange}
                    required
                  />
                </div>

                <div className={styles.dialogField}>
                  <label htmlFor="ngayCap">Ngày cấp *</label>
                  <input
                    id="ngayCap"
                    name="ngayCap"
                    type="date"
                    value={voucherForm.ngayCap}
                    onChange={handleVoucherChange}
                    required
                  />
                </div>

                <div className={styles.dialogField}>
                  <label htmlFor="coSoNhan">Cơ sở nhận *</label>
                  <input
                    id="coSoNhan"
                    name="coSoNhan"
                    type="text"
                    placeholder="Trạm y tế xã..."
                    value={voucherForm.coSoNhan}
                    onChange={handleVoucherChange}
                    required
                  />
                </div>

                <div className={styles.dialogField}>
                  <label htmlFor="nguoiDeNghi">Người đề nghị *</label>
                  <input
                    id="nguoiDeNghi"
                    name="nguoiDeNghi"
                    type="text"
                    placeholder="Nhập họ tên"
                    value={voucherForm.nguoiDeNghi}
                    onChange={handleVoucherChange}
                    required
                  />
                </div>

                <div className={styles.dialogField}>
                  <label htmlFor="tenVacXin">Tên vắc xin *</label>
                  <input
                    id="tenVacXin"
                    name="tenVacXin"
                    type="text"
                    placeholder="Ví dụ: Pentaxim"
                    value={voucherForm.tenVacXin}
                    onChange={handleVoucherChange}
                    required
                  />
                </div>

                <div className={styles.dialogField}>
                  <label htmlFor="soLuong">Số lượng (liều) *</label>
                  <input
                    id="soLuong"
                    name="soLuong"
                    type="number"
                    min={1}
                    value={voucherForm.soLuong}
                    onChange={handleVoucherChange}
                    required
                  />
                </div>

                <div className={styles.dialogField}>
                  <label htmlFor="mucDoUuTien">Mức độ ưu tiên</label>
                  <select
                    id="mucDoUuTien"
                    name="mucDoUuTien"
                    value={voucherForm.mucDoUuTien}
                    onChange={handleVoucherChange}
                  >
                    <option value="binhThuong">Bình thường</option>
                    <option value="khan">Khẩn</option>
                    <option value="hoaToc">Hỏa tốc</option>
                  </select>
                </div>
              </div>

              <div className={styles.dialogField}>
                <label htmlFor="ghiChu">Ghi chú</label>
                <textarea
                  id="ghiChu"
                  name="ghiChu"
                  rows={3}
                  placeholder="Nhập ghi chú bổ sung"
                  value={voucherForm.ghiChu}
                  onChange={handleVoucherChange}
                />
              </div>

              <div className={styles.dialogActions}>
                <button
                  type="button"
                  className={styles.dialogCancelBtn}
                  onClick={handleCloseCreateVoucherDialog}
                >
                  Hủy
                </button>
                <button type="submit" className={styles.dialogSubmitBtn}>
                  Tạo phiếu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
