import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { PatientManagement } from '../patient-management';
import { StaffManagement } from '../staff-management';
import { RecipientsManagement } from '../recipients';
import { GuardianPatientRecords } from '../guardian-patient-records';
import { StaffAccountsManagement } from '../accounts';
import { ScheduleManagement } from '../schedule-management';
import { VaccineManagement } from '../vaccine-management';
import { Reports } from '../reports';
import { OverviewSection } from './OverviewSection';
import styles from './AdminDashboard.module.css';

export const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const defaultMenu = user?.vaitro === 'Giamho' ? 'patientRecords' : 'patients';
  const [activeMenu, setActiveMenu] = useState(defaultMenu);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  // Role-based access control
  const canAccessVaccineManagement = ['Nhanvien', 'Truongtram'].includes(user?.vaitro || '');
  const canAccessReports = ['Truongtram'].includes(user?.vaitro || '');
  const isGuardian = user?.vaitro === 'Giamho';
  const isHealthcareWorker = user?.vaitro === 'Nhanvien';

  const menuItems = [
    {
      id: 'overview',
      label: 'Tổng Quan',
      icon: '📊',
      accessLevel: ['Giamho', 'Nhanvien', 'Truongtram']
    },
    {
      id: 'schedule',
      label: 'Lịch Tiêm',
      icon: '📅',
      accessLevel: ['Giamho', 'Nhanvien', 'Truongtram']
    },
    {
      id: 'patientRecords',
      label: 'Hồ Sơ Người Tiêm',
      icon: '📋',
      accessLevel: ['Giamho']
    },
    {
      id: 'patients',
      label: 'Quản Lý Người Tiêm',
      icon: '👥',
      accessLevel: ['Nhanvien', 'Truongtram']
    },
    {
      id: 'recipients',
      label: 'Hồ Sơ Tiêm',
      icon: '🧒',
      accessLevel: ['Nhanvien', 'Truongtram']
    },
    {
      id: 'staff',
      label: 'Nhân Viên Y Tế',
      icon: '🩺',
      accessLevel: ['Nhanvien', 'Truongtram']
    },
    {
      id: 'accounts',
      label: 'Tài Khoản Nhân Viên',
      icon: '🔑',
      accessLevel: ['Truongtram']
    },
    {
      id: 'vaccines',
      label: 'Quản Lý Vắc Xin & Cấp Phát',
      icon: '💉',
      accessLevel: ['Nhanvien', 'Truongtram']
    },
    {
      id: 'reports',
      label: 'Báo Cáo',
      icon: '📈',
      accessLevel: ['Truongtram']
    },
    {
      id: 'profile',
      label: 'Hồ Sơ',
      icon: '👤',
      accessLevel: ['Giamho', 'Nhanvien', 'Truongtram']
    }
  ];

  const filteredMenuItems = menuItems.filter(item =>
    item.accessLevel.includes(user?.vaitro || '')
  );

  return (
    <div className={styles.dashboardContainer}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h2>Quản Lý TC</h2>
        </div>

        <nav className={styles.menu}>
          {filteredMenuItems.map(item => (
            <button
              key={item.id}
              className={`${styles.menuItem} ${activeMenu === item.id ? styles.active : ''}`}
              onClick={() => setActiveMenu(item.id)}
            >
              <span className={styles.icon}>{item.icon}</span>
              <span className={styles.label}>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            🚪 Đăng Xuất
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={styles.mainContent}>
        {/* Header */}
        <header className={styles.header}>
          <h1>Hệ Thống Quản Lý Tiêm Chủng Mở Rộng</h1>
          <div className={styles.userInfo}>
            <span className={styles.userName}>{user?.hovaten}</span>
            <span className={styles.userPhone}>{user?.sodienthoai}</span>
          </div>
        </header>

        {/* Content Area */}
        <section className={styles.content}>
          {activeMenu === 'overview' && (
            <OverviewSection userRole={user?.vaitro} />
          )}

          {activeMenu === 'patientRecords' && (
            <GuardianPatientRecords />
          )}

          {activeMenu === 'patients' && (
            <PatientManagement />
          )}

          {activeMenu === 'recipients' && (
            <RecipientsManagement />
          )}

          {activeMenu === 'staff' && (
            <StaffManagement canManage={!isHealthcareWorker} />
          )}

          {activeMenu === 'accounts' && (
            <StaffAccountsManagement />
          )}

          {activeMenu === 'vaccines' && canAccessVaccineManagement && (
            <VaccineManagement />
          )}


          {activeMenu === 'schedule' && (
            <ScheduleManagement />
          )}

          {activeMenu === 'reports' && canAccessReports && (
            <Reports />
          )}

          {activeMenu === 'profile' && (
            <div className={styles.section}>
              <h2>Hồ Sơ Người Dùng</h2>
              <div className={styles.profileCard}>
                <div className={styles.profileField}>
                  <label>Mã Người Dùng:</label>
                  <p>{user?.tendangnhap}</p>
                </div>
                <div className={styles.profileField}>
                  <label>Họ Và Tên:</label>
                  <p>{user?.hovaten}</p>
                </div>
                <div className={styles.profileField}>
                  <label>Số Điện Thoại:</label>
                  <p>{user?.sodienthoai}</p>
                </div>
                <div className={styles.profileField}>
                  <label>Vai Trò:</label>
                  <p>
                    {user?.vaitro === 'Giamho' && 'Giám Hộ'}
                    {user?.vaitro === 'Nhanvien' && 'Nhân Viên Y Tế'}
                    {user?.vaitro === 'Truongtram' && 'Trưởng Trạm'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
