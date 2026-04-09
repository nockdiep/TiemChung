import { useMemo } from 'react';
import styles from './AdminDashboard.module.css';
import { mockPatients } from '../patient-management/mockData';

interface OverviewProps {
  userRole?: 'Giamho' | 'Nhanvien' | 'Truongtram';
}

export const OverviewSection = ({ userRole }: OverviewProps) => {
  const isGuardian = userRole === 'Giamho';
  const isHealthcareWorker = userRole === 'Nhanvien';
  // Tính toán thống kê từ mock data
  const stats = useMemo(() => {
    const totalPatients = mockPatients.length;
    const totalVaccinations = mockPatients.reduce((sum, patient) => 
      sum + (patient.vaccinationHistory?.length || 0), 0
    );
    
    const patientsWithVaccination = mockPatients.filter(p => 
      p.vaccinationHistory && p.vaccinationHistory.length > 0
    ).length;
    
    const completedVaccinations = mockPatients.reduce((sum, patient) => 
      sum + (patient.vaccinationHistory?.filter(v => v.ketQua === 'Thành công').length || 0), 0
    );

    const recentUpdates = mockPatients
      .flatMap(p => (p.updateHistory || []).map(u => ({ ...u, patientName: p.hovaten })))
      .sort((a, b) => new Date(b.ngayCapNhat).getTime() - new Date(a.ngayCapNhat).getTime())
      .slice(0, 5);

    // Tính tuổi trung bình
    const avgAge = Math.round(
      mockPatients.reduce((sum, p) => {
        const birthYear = new Date(p.ngaysinh).getFullYear();
        const age = new Date().getFullYear() - birthYear;
        return sum + age;
      }, 0) / mockPatients.length
    );

    // Tỷ lệ hoàn thành tiêm
    const vaccineCompletionRate = mockPatients.length > 0
      ? Math.round((completedVaccinations / totalVaccinations) * 100)
      : 0;

    return {
      totalPatients,
      totalVaccinations,
      patientsWithVaccination,
      completedVaccinations,
      avgAge,
      vaccineCompletionRate,
      recentUpdates
    };
  }, []);

  return (
    <div className={styles.section}>
      <h2>📊 Tổng Quan Hệ Thống</h2>

      {/* Main Stats Grid */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>👥</div>
          <div className={styles.statInfo}>
            <h3>{stats.totalPatients}</h3>
            <p>Người Tiêm</p>
            <span className={styles.statSubtext}>trong hệ thống</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>💉</div>
          <div className={styles.statInfo}>
            <h3>{stats.totalVaccinations}</h3>
            <p>Mũi Tiêm</p>
            <span className={styles.statSubtext}>đã thực hiện</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>✅</div>
          <div className={styles.statInfo}>
            <h3>{stats.completedVaccinations}</h3>
            <p>Tiêm Thành Công</p>
            <span className={styles.statSubtext}>{stats.vaccineCompletionRate}% hoàn thành</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>📈</div>
          <div className={styles.statInfo}>
            <h3>{stats.avgAge}</h3>
            <p>Tuổi Trung Bình</p>
            <span className={styles.statSubtext}>của người tiêm</span>
          </div>
        </div>
      </div>

      {/* Secondary Stats */}
      <div className={styles.secondaryStatsGrid}>
        <div className={styles.secondaryStatCard}>
          <div className={styles.secondaryHeader}>
            <span className={styles.statEmoji}>🎯</span>
            <h4>Người Đã Tiêm</h4>
          </div>
          <div className={styles.statValue}>{stats.patientsWithVaccination}</div>
          <div className={styles.statPercentage}>
            {Math.round((stats.patientsWithVaccination / stats.totalPatients) * 100)}% của tổng số
          </div>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill}
              style={{ width: `${(stats.patientsWithVaccination / stats.totalPatients) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className={styles.secondaryStatCard}>
          <div className={styles.secondaryHeader}>
            <span className={styles.statEmoji}>📋</span>
            <h4>Tỷ Lệ Hoàn Thành</h4>
          </div>
          <div className={styles.statValue}>{stats.vaccineCompletionRate}%</div>
          <div className={styles.statPercentage}>
            {stats.completedVaccinations} / {stats.totalVaccinations} mũi
          </div>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill}
              style={{ width: `${stats.vaccineCompletionRate}%` }}
            ></div>
          </div>
        </div>

        <div className={styles.secondaryStatCard}>
          <div className={styles.secondaryHeader}>
            <span className={styles.statEmoji}>⏳</span>
            <h4>Chưa Tiêm</h4>
          </div>
          <div className={styles.statValue}>{stats.totalPatients - stats.patientsWithVaccination}</div>
          <div className={styles.statPercentage}>
            {Math.round(((stats.totalPatients - stats.patientsWithVaccination) / stats.totalPatients) * 100)}% cần theo dõi
          </div>
          <div className={styles.progressBar} style={{ backgroundColor: '#fee2e2' }}>
            <div 
              className={styles.progressFill}
              style={{ 
                width: `${((stats.totalPatients - stats.patientsWithVaccination) / stats.totalPatients) * 100}%`,
                backgroundColor: '#ef4444'
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      {!isGuardian && (
        <div className={styles.recentActivitySection}>
          <h3>📌 Hoạt Động Gần Đây</h3>
          <div className={styles.activityList}>
            {stats.recentUpdates.length === 0 ? (
              <p className={styles.emptyActivity}>Chưa có hoạt động nào</p>
            ) : (
              stats.recentUpdates.map((activity, index) => (
                <div key={index} className={styles.activityItem}>
                  <div className={styles.activityIcon}>
                    {activity.loaiCapNhat === 'Thêm tiêm chủng' && '💉'}
                    {activity.loaiCapNhat === 'Cập nhật thông tin' && '✏️'}
                    {activity.loaiCapNhat === 'Thêm dịch vụ' && '🏥'}
                    {activity.loaiCapNhat === 'Tạo hồ sơ' && '📋'}
                    {!['Thêm tiêm chủng', 'Cập nhật thông tin', 'Thêm dịch vụ', 'Tạo hồ sơ'].includes(activity.loaiCapNhat) && '📝'}
                  </div>
                  <div className={styles.activityContent}>
                    <div className={styles.activityMain}>
                      <span className={styles.activityType}>{activity.loaiCapNhat}</span>
                      <span className={styles.activityTime}>
                        {new Date(activity.ngayCapNhat).toLocaleDateString('vi-VN')}
                      </span>
                    </div>
                    <p className={styles.activityDescription}>
                      {activity.patientName} - {activity.moTa}
                    </p>
                    <span className={styles.activityUser}>👤 {activity.nguoiCapNhat}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Quick Links */}
      <div className={styles.quickLinks}>
        <h3>🚀 Thao Tác Nhanh</h3>
        <div className={styles.quickLinkGrid}>
          <button className={styles.quickLinkBtn}>
            <span className={styles.btnIcon}>➕</span>
            <span>Thêm Người Tiêm</span>
          </button>
          {!isHealthcareWorker && (
            <button className={styles.quickLinkBtn}>
              <span className={styles.btnIcon}>📅</span>
              <span>{isGuardian ? 'Xem Lịch Tiêm' : 'Lên Lịch Tiêm'}</span>
            </button>
          )}
          {!isGuardian && !isHealthcareWorker && (
            <button className={styles.quickLinkBtn}>
              <span className={styles.btnIcon}>📊</span>
              <span>Xem Báo Cáo</span>
            </button>
          )}
          <button className={styles.quickLinkBtn}>
            <span className={styles.btnIcon}>📥</span>
            <span>Xuất Dữ Liệu</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default OverviewSection;
