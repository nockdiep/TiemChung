import { useState, useMemo } from 'react';
import styles from './VaccineAllocationRequest.module.css';
import {
  mockAllocationRequests,
  mockVaccineStats,
  type VaccineAllocationRequest as VaccineAllocationRequestType
} from './mockVaccineAllocationData';

export const VaccineAllocationRequest = () => {
  const [requests] = useState<VaccineAllocationRequestType[]>(mockAllocationRequests);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'received' | 'partial'>('all');

  // Filter requests
  const filteredRequests = useMemo(() => {
    return requests.filter(req => {
      const matchesSearch = req.maCap.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || req.trangThai === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [requests, searchTerm, statusFilter]);

  // Calculate summary stats
  const summaryStats = useMemo(() => {
    const totalRequested = filteredRequests.reduce((sum, r) => sum + r.soLuongDuKien, 0);
    const totalReceived = filteredRequests.reduce((sum, r) => sum + r.soLuongThucNhan, 0);
    const pendingCount = filteredRequests.filter(r => r.trangThai === 'pending').length;

    return { totalRequested, totalReceived, pendingCount };
  }, [filteredRequests]);

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Chờ Duyệt';
      case 'approved':
        return 'Đã Duyệt';
      case 'received':
        return 'Đã Nhận';
      case 'partial':
        return 'Nhận Kỳ Vọng';
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return '#f59e0b'; // Orange
      case 'approved':
        return '#3b82f6'; // Blue
      case 'received':
        return '#10b981'; // Green
      case 'partial':
        return '#f59e0b'; // Orange
      default:
        return '#6b7280'; // Gray
    }
  };

  return (
    <div className={styles.container}>
      {/* Title */}
      <h2 className={styles.title}>Xin Cấp Phát Vaccine</h2>

      {/* Summary Cards */}
      <div className={styles.summaryCards}>
        <div className={styles.card}>
          <div className={styles.cardLabel}>Tổng Dự Kiến</div>
          <div className={styles.cardValue}>{summaryStats.totalRequested}</div>
          <div className={styles.cardUnit}>liều</div>
        </div>
        <div className={styles.card}>
          <div className={styles.cardLabel}>Đã Nhận Được</div>
          <div className={styles.cardValue}>{summaryStats.totalReceived}</div>
          <div className={styles.cardUnit}>liều</div>
        </div>
        <div className={styles.card}>
          <div className={styles.cardLabel}>Chờ Duyệt</div>
          <div className={styles.cardValue}>{summaryStats.pendingCount}</div>
          <div className={styles.cardUnit}>đơn</div>
        </div>
        <div className={styles.card}>
          <div className={styles.cardLabel}>Thiếu Hụt</div>
          <div className={styles.cardValue}>{summaryStats.totalRequested - summaryStats.totalReceived}</div>
          <div className={styles.cardUnit}>liều</div>
        </div>
      </div>

      {/* Requests Section */}
      <div className={styles.section}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 className={styles.sectionTitle}>Danh Sách Đơn Xin Cấp Phát</h3>
          <button
            style={{
              padding: '10px 20px',
              backgroundColor: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              transition: 'background-color 0.3s'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#5568d3')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#667eea')}
            onClick={() => alert('Chức năng tạo phiếu cấp vác xin sắp có')}
          >
            ➕ Tạo Phiếu Cấp Vắc Xin
          </button>
        </div>

        {/* Filters */}
        <div className={styles.filters}>
          <input
            type="text"
            placeholder="Tìm kiếm mã cấp phát..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className={styles.filterSelect}
          >
            <option value="all">Tất Cả Trạng Thái</option>
            <option value="pending">Chờ Duyệt</option>
            <option value="approved">Đã Duyệt</option>
            <option value="received">Đã Nhận</option>
            <option value="partial">Nhận Kỳ Vọng</option>
          </select>
        </div>

        {/* Requests Table */}
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Mã Cấp Phát</th>
                <th>Ngày Cấp Phát</th>
                <th>Dự Kiến (liều)</th>
                <th>Thực Nhận (liều)</th>
                <th>Thiếu Hụt (liều)</th>
                <th>Trạng Thái</th>
                <th>Ghi Chú</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan={7} className={styles.noData}>
                    Không tìm thấy đơn xin cấp phát nào
                  </td>
                </tr>
              ) : (
                filteredRequests.map(req => (
                  <tr key={req.id}>
                    <td className={styles.code}>{req.maCap}</td>
                    <td>{new Date(req.ngayCapPhat).toLocaleDateString('vi-VN')}</td>
                    <td className={styles.quantity}>{req.soLuongDuKien}</td>
                    <td className={styles.quantity}>{req.soLuongThucNhan}</td>
                    <td className={styles.quantityMissing}>
                      {req.soLuongDuKien - req.soLuongThucNhan}
                    </td>
                    <td>
                      <span
                        className={styles.statusBadge}
                        style={{ backgroundColor: getStatusColor(req.trangThai) }}
                      >
                        {getStatusLabel(req.trangThai)}
                      </span>
                    </td>
                    <td>{req.ghiChu || '—'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Vaccine Stats Section */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Thống Kê Nhu Cầu Vaccine Tháng Này</h3>
        
        <div className={styles.statsGrid}>
          {mockVaccineStats.map((stat, index) => (
            <div key={index} className={styles.statCard}>
              <h4 className={styles.vaccineName}>{stat.vaccine}</h4>
              <div className={styles.statRow}>
                <span className={styles.statLabel}>Cần từ đầu tháng:</span>
                <span className={styles.statNumber}>{stat.needYet}</span>
              </div>
              <div className={styles.statRow}>
                <span className={styles.statLabel}>Đã nhận được:</span>
                <span className={styles.statNumber}>{stat.alreadyReceived}</span>
              </div>
              <div className={styles.statRow}>
                <span className={styles.statLabel}>Còn cần:</span>
                <span className={styles.statNumber} style={{ color: stat.remaining > 0 ? '#ef4444' : '#10b981' }}>
                  {stat.remaining}
                </span>
              </div>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{
                    width: `${(stat.alreadyReceived / stat.needYet) * 100}%`,
                    backgroundColor: (stat.alreadyReceived / stat.needYet) >= 0.8 ? '#10b981' : '#3b82f6'
                  }}
                />
              </div>
              <div className={styles.percentageText}>
                {Math.round((stat.alreadyReceived / stat.needYet) * 100)}% hoàn thành
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
