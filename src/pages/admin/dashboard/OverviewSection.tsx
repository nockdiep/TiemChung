import { useMemo } from 'react';
import styles from './AdminDashboard.module.css';
import { mockPatients } from '../patient-management/mockData';
import { useAuth } from '../../../contexts/AuthContext';
import { filterRecordsForGuardian } from '../../../utils/guardianAccess';

interface OverviewProps {
  userRole?: 'Giamho' | 'Nhanvien' | 'Truongtram';
}

export const OverviewSection = ({ userRole }: OverviewProps) => {
  const { user } = useAuth();
  const isGuardian = (userRole || user?.vaitro) === 'Giamho';
  const isHealthcareWorker = (userRole || user?.vaitro) === 'Nhanvien';
  const visiblePatients = useMemo(() => {
    return filterRecordsForGuardian(mockPatients, user);
  }, [user]);

  // Tính toán thống kê từ mock data
  const stats = useMemo(() => {
    const totalPatients = visiblePatients.length;
    const totalVaccinations = visiblePatients.reduce((sum: number, patient: any) => 
      sum + (patient.vaccinationHistory?.length || 0), 0
    );
    
    const patientsWithVaccination = visiblePatients.filter((p: any) => 
      p.vaccinationHistory && p.vaccinationHistory.length > 0
    ).length;
    
    const completedVaccinations = visiblePatients.reduce((sum: number, patient: any) => 
      sum + (patient.vaccinationHistory?.filter((v: any) => v.ketQua === 'Thành công').length || 0), 0
    );

    const recentUpdates = visiblePatients
      .flatMap((p: any) => (p.updateHistory || []).map((u: any) => ({ ...u, patientName: p.hovaten })))
      .sort((a: any, b: any) => new Date(b.ngayCapNhat).getTime() - new Date(a.ngayCapNhat).getTime())
      .slice(0, 5);

    // Tính tuổi trung bình
    const avgAge = totalPatients > 0
      ? Math.round(
      visiblePatients.reduce((sum: number, p: any) => {
        const birthYear = new Date(p.ngaysinh).getFullYear();
        const age = new Date().getFullYear() - birthYear;
        return sum + age;
      }, 0) / totalPatients
    )
      : 0;

    // Tỷ lệ hoàn thành tiêm
    const vaccineCompletionRate = totalVaccinations > 0
      ? Math.round((completedVaccinations / totalVaccinations) * 100)
      : 0;

    const patientsCoverageRate = totalPatients > 0
      ? Math.round((patientsWithVaccination / totalPatients) * 100)
      : 0;

    const pendingPatients = totalPatients - patientsWithVaccination;
    const pendingPatientsRate = totalPatients > 0
      ? Math.round((pendingPatients / totalPatients) * 100)
      : 0;

    return {
      totalPatients,
      totalVaccinations,
      patientsWithVaccination,
      completedVaccinations,
      avgAge,
      vaccineCompletionRate,
      patientsCoverageRate,
      pendingPatients,
      pendingPatientsRate,
      recentUpdates
    };
  }, [visiblePatients]);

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
            {stats.patientsCoverageRate}% của tổng số
          </div>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill}
              style={{ width: `${stats.patientsCoverageRate}%` }}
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
          <div className={styles.statValue}>{stats.pendingPatients}</div>
          <div className={styles.statPercentage}>
            {stats.pendingPatientsRate}% cần theo dõi
          </div>
          <div className={styles.progressBar} style={{ backgroundColor: '#fee2e2' }}>
            <div 
              className={styles.progressFill}
              style={{ 
                width: `${stats.pendingPatientsRate}%`,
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
