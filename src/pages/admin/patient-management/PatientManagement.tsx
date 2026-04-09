import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import styles from './PatientManagement.module.css';
import PersonalInfo from './tabs/PersonalInfo';
import VaccinationHistory from './tabs/VaccinationHistory';
import Nutrition from './tabs/Nutrition';
import Services from './tabs/Services';
import UpdateHistory from './tabs/UpdateHistory';
import { mockPatients } from './mockData';
import { filterRecordsForGuardian } from '../../../utils/guardianAccess';

export const PatientManagement = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'personal' | 'vaccination' | 'nutrition' | 'services' | 'history'>('personal');
  const [patients, setPatients] = useState<any[]>(mockPatients);
  const [selectedPatient, setSelectedPatient] = useState<any | null>(null);

  const isGuardian = user?.vaitro === 'Giamho';
  const canViewServices = user?.vaitro === 'Truongtram';
  const visiblePatients = useMemo(() => filterRecordsForGuardian(patients, user), [patients, user]);

  useEffect(() => {
    if (visiblePatients.length === 0) {
      setSelectedPatient(null);
      return;
    }

    const stillVisible = selectedPatient
      ? visiblePatients.some((patient) => patient.id === selectedPatient.id)
      : false;

    if (!stillVisible) {
      setSelectedPatient(visiblePatients[0]);
    }
  }, [visiblePatients, selectedPatient]);

  useEffect(() => {
    if (!canViewServices && activeTab === 'services') {
      setActiveTab('personal');
    }
  }, [canViewServices, activeTab]);

  const handleAddPatient = (patientData: any) => {
    if (isGuardian) {
      return;
    }

    const newPatient = {
      ...patientData,
      id: Date.now(),
      createdAt: new Date()
    };
    setPatients([...patients, newPatient]);
    setSelectedPatient(newPatient);
  };

  const handleUpdatePatient = (patientData: any) => {
    if (isGuardian) {
      return;
    }

    if (selectedPatient) {
      const updated = patients.map(p =>
        p.id === selectedPatient.id ? { ...p, ...patientData } : p
      );
      setPatients(updated);
      setSelectedPatient({ ...selectedPatient, ...patientData });
    }
  };

  const handleDeletePatient = (id: number) => {
    if (isGuardian) {
      return;
    }

    setPatients(patients.filter(p => p.id !== id));
    if (selectedPatient?.id === id) {
      setSelectedPatient(null);
    }
  };

  return (
    <div className={styles.patientManagementWrapper}>
      <div className={styles.header}>
        <h1>Quản Lý Thông Tin Người Tiêm Chủng</h1>
        {!isGuardian && (
          <div className={styles.headerActions}>
            <button className={styles.addBtn}>+ Thêm Mới</button>
            <button className={styles.exportBtn}>📥 Xuất Excel</button>
          </div>
        )}
      </div>

      <div className={styles.container}>
        {/* Patient List Sidebar */}
        <div className={styles.sidebar}>
          <div className={styles.searchBox}>
            <input
              type="text"
              placeholder="Tìm kiếm theo tên hoặc mã"
              className={styles.searchInput}
            />
          </div>

          <div className={styles.patientList}>
            {visiblePatients.length === 0 ? (
              <p className={styles.emptyMessage}>
                {isGuardian ? 'Bạn chưa có hồ sơ người tiêm thuộc phạm vi quản lý' : 'Chưa có người tiêm nào'}
              </p>
            ) : (
              visiblePatients.map((patient) => (
                <div
                  key={patient.id}
                  className={`${styles.patientItem} ${
                    selectedPatient?.id === patient.id ? styles.active : ''
                  }`}
                  onClick={() => setSelectedPatient(patient)}
                >
                  <div className={styles.patientName}>{patient.hovaten}</div>
                  <div className={styles.patientDetails}>
                    <span>ID: {patient.madoituong}</span>
                    <span>NS: {patient.ngaysinh}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className={styles.mainContent}>
          {selectedPatient ? (
            <>
              {/* Tabs */}
              <div className={styles.tabs}>
                <button
                  className={`${styles.tab} ${activeTab === 'personal' ? styles.active : ''}`}
                  onClick={() => setActiveTab('personal')}
                >
                  Thông tin cá nhân
                </button>
                <button
                  className={`${styles.tab} ${activeTab === 'vaccination' ? styles.active : ''}`}
                  onClick={() => setActiveTab('vaccination')}
                >
                  Lịch sử tiêm chủng
                </button>
                <button
                  className={`${styles.tab} ${activeTab === 'nutrition' ? styles.active : ''}`}
                  onClick={() => setActiveTab('nutrition')}
                >
                  Định dưỡng
                </button>
                {canViewServices && (
                  <button
                    className={`${styles.tab} ${activeTab === 'services' ? styles.active : ''}`}
                    onClick={() => setActiveTab('services')}
                  >
                    Dịch vụ
                  </button>
                )}
                <button
                  className={`${styles.tab} ${activeTab === 'history' ? styles.active : ''}`}
                  onClick={() => setActiveTab('history')}
                >
                  Lịch sử cập nhật
                </button>
              </div>

              {/* Tab Content */}
              <div className={styles.tabContent}>
                {activeTab === 'personal' && (
                  <PersonalInfo
                    patient={selectedPatient}
                    onUpdate={handleUpdatePatient}
                    readOnly={isGuardian}
                  />
                )}
                {activeTab === 'vaccination' && (
                  <VaccinationHistory patient={selectedPatient} />
                )}
                {activeTab === 'nutrition' && (
                  <Nutrition patient={selectedPatient} />
                )}
                {activeTab === 'services' && canViewServices && (
                  <Services patient={selectedPatient} />
                )}
                {activeTab === 'history' && (
                  <UpdateHistory patient={selectedPatient} />
                )}
              </div>

              {/* Action Buttons */}
              {!isGuardian && (
                <div className={styles.actionButtons}>
                  <button className={styles.deleteBtn}>🗑️ Xóa</button>
                  <button className={styles.printBtn}>🖨️ In mã vạch</button>
                </div>
              )}
            </>
          ) : (
            <div className={styles.emptyState}>
              <p>{isGuardian ? 'Không có thông tin người tiêm thuộc phạm vi của bạn' : 'Vui lòng chọn hoặc thêm người tiêm mới'}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientManagement;
