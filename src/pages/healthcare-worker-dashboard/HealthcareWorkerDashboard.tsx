import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  mockPatients,
  mockVaccinationSchedules,
  mockPatientDeclarations,
  mockScreeningResults,
  mockVaccinationProcedures,
  mockVaccinationRecords,
  type Patient,
  type VaccinationSchedule,
  type PatientDeclaration,
  type VaccinationRecord
} from './mockHealthcareData';
import styles from './HealthcareWorkerDashboard.module.css';

export const HealthcareWorkerDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'schedule' | 'patients' | 'declaration' | 'screening' | 'procedures'>('schedule');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isAddingDeclaration, setIsAddingDeclaration] = useState(false);
  const [newDeclaration, setNewDeclaration] = useState<Partial<PatientDeclaration>>({
    declarationType: 'new'
  });
  const [isAddingRecord, setIsAddingRecord] = useState(false);
  const [newRecord, setNewRecord] = useState<Partial<VaccinationRecord>>({});
  const [recordsList, setRecordsList] = useState<VaccinationRecord[]>(mockVaccinationRecords);
  const [schedulesList] = useState<VaccinationSchedule[]>(mockVaccinationSchedules);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Filter vaccination schedules
  const filteredSchedules = useMemo(() => {
    return schedulesList.filter(schedule =>
      schedule.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      schedule.vaccineName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, schedulesList]);

  // Filter patients
  const filteredPatients = useMemo(() => {
    return mockPatients.filter(patient =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.soNhan.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  // Filter declarations
  const filteredDeclarations = useMemo(() => {
    return mockPatientDeclarations.filter(decl =>
      decl.patientName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  // Filter screening results
  const filteredScreening = useMemo(() => {
    return mockScreeningResults.filter(result =>
      result.patientName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const handleSaveDeclaration = () => {
    if (!newDeclaration.declarationType) {
      alert('Vui lòng chọn loại khai báo');
      return;
    }

    if (newDeclaration.declarationType === 'new' && !newDeclaration.patientName) {
      alert('Vui lòng nhập tên người tiêm');
      return;
    }

    if ((newDeclaration.declarationType === 'update' || newDeclaration.declarationType === 'edit') && !newDeclaration.patientId) {
      alert('Vui lòng chọn người tiêm');
      return;
    }

    setIsAddingDeclaration(false);
    setNewDeclaration({ declarationType: 'new' });
  };

  const handleSaveRecord = () => {
    if (newRecord.scheduleId && newRecord.actualVaccinationDate) {
      const selectedSchedule = schedulesList.find(s => s.id === newRecord.scheduleId);
      if (!selectedSchedule) {
        alert('Vui lòng chọn lịch tiêm');
        return;
      }

      const record: VaccinationRecord = {
        id: `REC${Date.now()}`,
        scheduleId: newRecord.scheduleId || '',
        patientId: selectedSchedule.patientId,
        patientName: selectedSchedule.patientName,
        guardianName: newRecord.guardianName || '',
        vaccineName: selectedSchedule.vaccineName,
        actualVaccinationDate: newRecord.actualVaccinationDate || '',
        vaccinatedBy: newRecord.vaccinatedBy || user?.hovaten || 'Nhân viên Y Tế',
        screeningResult: newRecord.screeningResult || '',
        postVaccinationReaction: newRecord.postVaccinationReaction || '',
        recordedDate: new Date().toISOString().split('T')[0],
        status: 'completed',
        notes: newRecord.notes
      };
      setRecordsList([...recordsList, record]);
      setIsAddingRecord(false);
      setNewRecord({});
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#10b981';
      case 'scheduled': return '#3b82f6';
      case 'missed': return '#ef4444';
      case 'postponed': return '#f59e0b';
      case 'pending': return '#f59e0b';
      case 'approved': return '#10b981';
      case 'rejected': return '#ef4444';
      case 'suitable': return '#10b981';
      case 'unsuitable': return '#ef4444';
      case 'postpone': return '#f59e0b';
      case 'conditional': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const getStatusLabel = (status: string) => {
    const labels: { [key: string]: string } = {
      completed: 'Hoàn thành',
      scheduled: 'Đã lên lịch',
      missed: 'Bỏ lỡ',
      postponed: 'Tạm hoãn',
      pending: 'Chờ duyệt',
      approved: 'Phê duyệt',
      rejected: 'Từ chối',
      suitable: 'Đủ điều kiện',
      unsuitable: 'Không đủ điều kiện',
      postpone: 'Tạm hoãn',
      conditional: 'Điều kiện'
    };
    return labels[status] || status;
  };

  return (
    <div className={styles.healthcareWorkerDashboardWrapper}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.workerGreeting}>
            <h1>👩‍⚕️ Xin chào, Nhân Viên Y Tế</h1>
            <p>Hệ thống quản lý tiêm chủng dành cho nhân viên y tế</p>
          </div>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            🚪 Đăng Xuất
          </button>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className={styles.tabNavigation}>
        <button
          className={`${styles.tabBtn} ${activeTab === 'schedule' ? styles.active : ''}`}
          onClick={() => { setActiveTab('schedule'); setSearchTerm(''); }}
        >
          📅 Lịch Tiêm
        </button>
        <button
          className={`${styles.tabBtn} ${activeTab === 'patients' ? styles.active : ''}`}
          onClick={() => { setActiveTab('patients'); setSearchTerm(''); }}
        >
          👥 Xem Thông Tin Người Tiêm
        </button>
        <button
          className={`${styles.tabBtn} ${activeTab === 'declaration' ? styles.active : ''}`}
          onClick={() => { setActiveTab('declaration'); setSearchTerm(''); }}
        >
          📝 Khai Báo Thông Tin
        </button>
        <button
          className={`${styles.tabBtn} ${activeTab === 'screening' ? styles.active : ''}`}
          onClick={() => { setActiveTab('screening'); setSearchTerm(''); }}
        >
          🩺 Kết Quả Khám Sàng Lọc
        </button>
        <button
          className={`${styles.tabBtn} ${activeTab === 'procedures' ? styles.active : ''}`}
          onClick={() => { setActiveTab('procedures'); setSearchTerm(''); }}
        >
          💉 Pháp Đồ Tiêm
        </button>
      </div>

      {/* Search & Filter */}
      {activeTab !== 'procedures' && (
        <div className={styles.searchSection}>
          <input
            type="text"
            placeholder="🔍 Tìm kiếm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      )}

      {/* Main Content */}
      <main className={styles.mainContent}>

        {/* Tab: Vaccination Schedule */}
        {activeTab === 'schedule' && (
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2>📅 Lịch Tiêm & Phiếu Tiêm</h2>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  className={styles.addBtn}
                  onClick={() => setIsAddingRecord(!isAddingRecord)}
                >
                  {isAddingRecord ? '❌ Hủy' : '➕ Thêm Phiếu Tiêm'}
                </button>
                <button
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#ef4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    transition: 'background-color 0.2s'
                  }}
                  onClick={() => setActiveTab('patients')}
                  title="Đóng phần lịch tiêm"
                >
                  ✕
                </button>
              </div>
            </div>

            {isAddingRecord && (
              <div className={styles.formContainer}>
                <h3>Tạo Phiếu Tiêm Mới</h3>
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label>Chọn Lịch Tiêm:</label>
                    <select
                      value={newRecord.scheduleId || ''}
                      onChange={(e) => {
                        const schedule = schedulesList.find(s => s.id === e.target.value);
                        setNewRecord({
                          ...newRecord,
                          scheduleId: e.target.value,
                          guardianName: schedule ? mockPatients.find(p => p.id === schedule.patientId)?.guardianName : ''
                        });
                      }}
                    >
                      <option value="">-- Chọn lịch tiêm --</option>
                      {schedulesList.filter(s => s.status === 'scheduled' || s.status === 'completed').map(s => (
                        <option key={s.id} value={s.id}>
                          {s.patientName} - {s.vaccineName} ({new Date(s.scheduledDate).toLocaleDateString('vi-VN')})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className={styles.formGroup}>
                    <label>Ngày Tiêm Thực Tế:</label>
                    <input
                      type="date"
                      value={newRecord.actualVaccinationDate || ''}
                      onChange={(e) => setNewRecord({...newRecord, actualVaccinationDate: e.target.value})}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Nhân Viên Tiêm:</label>
                    <input
                      type="text"
                      value={newRecord.vaccinatedBy || ''}
                      onChange={(e) => setNewRecord({...newRecord, vaccinatedBy: e.target.value})}
                      placeholder="Ví dụ: BS. Trần Như Anh"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>Tên Người Giám Hộ:</label>
                    <input
                      type="text"
                      value={newRecord.guardianName || ''}
                      onChange={(e) => setNewRecord({...newRecord, guardianName: e.target.value})}
                      placeholder="Tên người giám hộ"
                    />
                  </div>
                  <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                    <label>Kết Quả Khám Sàng Lọc:</label>
                    <textarea
                      value={newRecord.screeningResult || ''}
                      onChange={(e) => setNewRecord({...newRecord, screeningResult: e.target.value})}
                      placeholder="Ghi chi tiết kết quả khám sàng lọc (vd: Khỏe mạnh, không sốt, phổi sạch...)"
                      rows={3}
                    />
                  </div>
                  <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                    <label>Phản Ứng Sau Tiêm:</label>
                    <textarea
                      value={newRecord.postVaccinationReaction || ''}
                      onChange={(e) => setNewRecord({...newRecord, postVaccinationReaction: e.target.value})}
                      placeholder="Ghi chi tiết phản ứng sau tiêm (vd: Không phản ứng, sốt nhẹ 37.5°C...)"
                      rows={3}
                    />
                  </div>
                  <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                    <label>Ghi Chú Thêm:</label>
                    <input
                      type="text"
                      value={newRecord.notes || ''}
                      onChange={(e) => setNewRecord({...newRecord, notes: e.target.value})}
                      placeholder="Ghi chú thêm"
                    />
                  </div>
                </div>
                <div className={styles.formActions}>
                  <button className={styles.cancelBtn} onClick={() => {
                    setIsAddingRecord(false);
                    setNewRecord({});
                  }}>Hủy</button>
                  <button className={styles.submitBtn} onClick={handleSaveRecord}>💾 Lưu Phiếu Tiêm</button>
                </div>
              </div>
            )}

            {/* Display Vaccination Records Table */}
            <div style={{ marginTop: '2rem' }}>
              <h3>Các Phiếu Tiêm Đã Tạo</h3>
              <div className={styles.tableContainer}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Người Tiêm</th>
                      <th>Vaccine</th>
                      <th>Ngày Tiêm Thực Tế</th>
                      <th>Nhân Viên Tiêm</th>
                      <th>Người Giám Hộ</th>
                      <th>Khám Sàng Lọc</th>
                      <th>Phản Ứng Sau Tiêm</th>
                      <th>Ngày Ghi Chép</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recordsList.length > 0 ? (
                      recordsList.map((record) => (
                        <tr key={record.id}>
                          <td className={styles.patientName}>{record.patientName}</td>
                          <td>{record.vaccineName}</td>
                          <td>{new Date(record.actualVaccinationDate).toLocaleDateString('vi-VN')}</td>
                          <td>{record.vaccinatedBy}</td>
                          <td>{record.guardianName}</td>
                          <td className={styles.notes}>{record.screeningResult}</td>
                          <td className={styles.notes}>{record.postVaccinationReaction}</td>
                          <td>{new Date(record.recordedDate).toLocaleDateString('vi-VN')}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={8} className={styles.emptyCell}>Chưa có phiếu tiêm nào</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Display Vaccination Schedules */}
            <div style={{ marginTop: '2rem' }}>
              <h3>Danh Sách Lịch Tiêm</h3>
              <div className={styles.tableContainer}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Người Tiêm</th>
                      <th>Vắc Xin</th>
                      <th>Mũi</th>
                      <th>Ngày Tiêm</th>
                      <th>Giờ Tiêm</th>
                      <th>Địa Điểm</th>
                      <th>Trạng Thái</th>
                      <th>Nhân Viên Phụ Trách</th>
                      <th>Ghi Chú</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSchedules.length > 0 ? (
                      filteredSchedules.map((schedule) => (
                        <tr key={schedule.id}>
                          <td className={styles.patientName}>{schedule.patientName}</td>
                          <td>{schedule.vaccineName}</td>
                          <td>{schedule.dose}</td>
                          <td>{new Date(schedule.scheduledDate).toLocaleDateString('vi-VN')}</td>
                          <td>{schedule.scheduledTime}</td>
                          <td>{schedule.location}</td>
                          <td>
                            <span
                              className={styles.statusBadge}
                              style={{ backgroundColor: getStatusColor(schedule.status) }}
                            >
                              {getStatusLabel(schedule.status)}
                            </span>
                          </td>
                          <td>{schedule.assignedStaff}</td>
                          <td className={styles.notes}>{schedule.notes}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={9} className={styles.emptyCell}>Không tìm thấy lịch tiêm nào</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* Tab: View Patient Information */}
        {activeTab === 'patients' && (
          <section className={styles.section}>
            <h2>👥 Xem Thông Tin Người Tiêm</h2>
            <div className={styles.patientsGrid}>
              {filteredPatients.length > 0 ? (
                filteredPatients.map((patient) => (
                  <div
                    key={patient.id}
                    className={`${styles.patientCard} ${selectedPatient?.id === patient.id ? styles.selected : ''}`}
                    onClick={() => setSelectedPatient(patient)}
                  >
                    <div className={styles.patientHeader}>
                      <h3>{patient.name}</h3>
                      <span className={styles.patientId}>ID: {patient.soNhan}</span>
                    </div>
                    <div className={styles.patientInfo}>
                      <p><strong>Ngày sinh:</strong> {new Date(patient.dateOfBirth).toLocaleDateString('vi-VN')}</p>
                      <p><strong>Giới tính:</strong> {patient.gender}</p>
                      <p><strong>Nhóm máu:</strong> {patient.bloodType}</p>
                      <p><strong>Điện thoại:</strong> {patient.phone}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className={styles.emptyState}>
                  <p>Không tìm thấy người tiêm nào</p>
                </div>
              )}
            </div>

            {selectedPatient && (
              <div className={styles.detailModal}>
                <div className={styles.modalContent}>
                  <button
                    className={styles.closeBtn}
                    onClick={() => setSelectedPatient(null)}
                  >
                    ✕
                  </button>
                  <h2>Chi Tiết Thông Tin Người Tiêm</h2>
                  <div className={styles.detailGrid}>
                    <div className={styles.detailGroup}>
                      <label>Họ Tên:</label>
                      <p>{selectedPatient.name}</p>
                    </div>
                    <div className={styles.detailGroup}>
                      <label>Số Nhân:</label>
                      <p>{selectedPatient.soNhan}</p>
                    </div>
                    <div className={styles.detailGroup}>
                      <label>Ngày Sinh:</label>
                      <p>{new Date(selectedPatient.dateOfBirth).toLocaleDateString('vi-VN')}</p>
                    </div>
                    <div className={styles.detailGroup}>
                      <label>Giới Tính:</label>
                      <p>{selectedPatient.gender}</p>
                    </div>
                    <div className={styles.detailGroup}>
                      <label>Nhóm Máu:</label>
                      <p>{selectedPatient.bloodType}</p>
                    </div>
                    <div className={styles.detailGroup}>
                      <label>Cân Nặng:</label>
                      <p>{selectedPatient.weight} kg</p>
                    </div>
                    <div className={styles.detailGroup}>
                      <label>Chiều Cao:</label>
                      <p>{selectedPatient.height} cm</p>
                    </div>
                    <div className={styles.detailGroup}>
                      <label>Điện Thoại:</label>
                      <p>{selectedPatient.phone}</p>
                    </div>
                    <div className={styles.detailGroup}>
                      <label>Địa Chỉ:</label>
                      <p>{selectedPatient.address}</p>
                    </div>
                    <div className={styles.detailGroup}>
                      <label>Người Giám Hộ:</label>
                      <p>{selectedPatient.guardianName}</p>
                    </div>
                    <div className={styles.detailGroup}>
                      <label>Điện Thoại Giám Hộ:</label>
                      <p>{selectedPatient.guardianPhone}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Tab: Patient Declaration */}
        {activeTab === 'declaration' && (
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2>📝 Khai Báo Thông Tin Người Tiêm</h2>
              <button
                className={styles.addBtn}
                onClick={() => setIsAddingDeclaration(!isAddingDeclaration)}
              >
                {isAddingDeclaration ? '❌ Hủy' : '➕ Khai Báo Mới'}
              </button>
            </div>

            {isAddingDeclaration && (
              <div className={styles.formContainer}>
                <h3>📋 Tạo Khai Báo Thông Tin Mới</h3>
                
                {/* Step 1: Select Declaration Type */}
                <div style={{ marginBottom: '24px', padding: '16px', backgroundColor: '#f0f4ff', borderRadius: '8px', borderLeft: '4px solid #667eea' }}>
                  <h4 style={{ marginTop: 0, marginBottom: '12px', color: '#333' }}>Bước 1: Chọn loại khai báo</h4>
                  <div className={styles.formGrid}>
                    <div className={styles.formGroup}>
                      <label>Loại Khai Báo:</label>
                      <select
                        value={newDeclaration.declarationType || 'new'}
                        onChange={(e) => {
                          setNewDeclaration({
                            ...newDeclaration,
                            declarationType: e.target.value as 'new' | 'update' | 'edit',
                            patientId: '',
                            patientName: ''
                          });
                        }}
                        style={{ fontWeight: 600 }}
                      >
                        <option value="new">✨ Khai báo mới (thêm người tiêm mới)</option>
                        <option value="update">🔄 Cập nhật (sửa thông tin người tiêm)</option>
                        <option value="edit">✏️ Chỉnh sửa (bổ sung thông tin)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Step 2: Select or Enter Patient Name */}
                <div style={{ marginBottom: '24px', padding: '16px', backgroundColor: '#fef3f0', borderRadius: '8px', borderLeft: '4px solid #f59e0b' }}>
                  <h4 style={{ marginTop: 0, marginBottom: '12px', color: '#333' }}>Bước 2: Chọn/Nhập tên người tiêm</h4>
                  <div className={styles.formGrid}>
                    {newDeclaration.declarationType === 'new' ? (
                      <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                        <label>Tên Người Tiêm (Khai báo mới):</label>
                        <input
                          type="text"
                          value={newDeclaration.patientName || ''}
                          onChange={(e) => setNewDeclaration({...newDeclaration, patientName: e.target.value})}
                          placeholder="Ví dụ: Nguyễn Văn B"
                        />
                      </div>
                    ) : (
                      <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                        <label>Chọn Người Tiêm từ Danh Sách:</label>
                        <select
                          value={newDeclaration.patientId || ''}
                          onChange={(e) => {
                            const patient = mockPatients.find(p => p.id === e.target.value);
                            setNewDeclaration({
                              ...newDeclaration,
                              patientId: e.target.value,
                              patientName: patient?.name || '',
                              dateOfBirth: patient?.dateOfBirth,
                              gender: patient?.gender
                            });
                          }}
                        >
                          <option value="">-- Chọn người tiêm --</option>
                          {mockPatients.map(p => (
                            <option key={p.id} value={p.id}>
                              {p.name} ({p.soNhan}) - {new Date(p.dateOfBirth).toLocaleDateString('vi-VN')}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                </div>

                {/* Step 3: Fill in Health Information */}
                <div style={{ marginBottom: '24px', padding: '16px', backgroundColor: '#f0fdf4', borderRadius: '8px', borderLeft: '4px solid #10b981' }}>
                  <h4 style={{ marginTop: 0, marginBottom: '12px', color: '#333' }}>Bước 3: Khai báo thông tin sức khỏe</h4>
                  
                  {/* Personal Information Row */}
                  <div style={{ marginBottom: '16px' }}>
                    <h5 style={{ margin: '0 0 12px 0', color: '#555', fontSize: '13px' }}>📌 Thông Tin Cá Nhân:</h5>
                    <div className={styles.formGrid}>
                      <div className={styles.formGroup}>
                        <label>Ngày Sinh:</label>
                        <input
                          type="date"
                          value={newDeclaration.dateOfBirth || ''}
                          onChange={(e) => setNewDeclaration({...newDeclaration, dateOfBirth: e.target.value})}
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label>Giới Tính:</label>
                        <select
                          value={newDeclaration.gender || ''}
                          onChange={(e) => setNewDeclaration({...newDeclaration, gender: e.target.value})}
                        >
                          <option value="">-- Chọn --</option>
                          <option value="Nam">Nam</option>
                          <option value="Nữ">Nữ</option>
                          <option value="Khác">Khác</option>
                        </select>
                      </div>
                      <div className={styles.formGroup}>
                        <label>Dân Tộc:</label>
                        <input
                          type="text"
                          value={newDeclaration.ethnicity || ''}
                          onChange={(e) => setNewDeclaration({...newDeclaration, ethnicity: e.target.value})}
                          placeholder="Ví dụ: Kinh, Tày, Thái..."
                        />
                      </div>
                    </div>
                  </div>

                  {/* Health Information Row */}
                  <div style={{ marginBottom: '16px' }}>
                    <h5 style={{ margin: '0 0 12px 0', color: '#555', fontSize: '13px' }}>🏥 Tiền Sử & Dị Ứng:</h5>
                    <div className={styles.formGrid}>
                      <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                        <label>Dị Ứng:</label>
                        <textarea
                          value={newDeclaration.allergies || ''}
                          onChange={(e) => setNewDeclaration({...newDeclaration, allergies: e.target.value})}
                          placeholder="Ví dụ: Không có / Dị ứng với penicillin..."
                          rows={2}
                        />
                      </div>
                      <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                        <label>Tiền Sử Bệnh:</label>
                        <textarea
                          value={newDeclaration.medicalHistory || ''}
                          onChange={(e) => setNewDeclaration({...newDeclaration, medicalHistory: e.target.value})}
                          placeholder="Ví dụ: Viêm phổi tháng 2 / Khỏe mạnh..."
                          rows={2}
                        />
                      </div>
                      <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                        <label>Vấn Đề Sức Khỏe Hiện Tại:</label>
                        <textarea
                          value={newDeclaration.healthIssues || ''}
                          onChange={(e) => setNewDeclaration({...newDeclaration, healthIssues: e.target.value})}
                          placeholder="Ví dụ: Dẫy dạ dày / Sốt nhẹ / Không có vấn đề..."
                          rows={2}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Medication & Contraindications Row */}
                  <div>
                    <h5 style={{ margin: '0 0 12px 0', color: '#555', fontSize: '13px' }}>💊 Thuốc & Chống Chỉ Định:</h5>
                    <div className={styles.formGrid}>
                      <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                        <label>Đang Dùng Thuốc:</label>
                        <input
                          type="text"
                          value={newDeclaration.medications || ''}
                          onChange={(e) => setNewDeclaration({...newDeclaration, medications: e.target.value})}
                          placeholder="Ví dụ: Không / Vitamin D / Kháng sinh..."
                        />
                      </div>
                      <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                        <label>Chống Chỉ Định (Không tiêm khi...):</label>
                        <input
                          type="text"
                          value={newDeclaration.contraindications || ''}
                          onChange={(e) => setNewDeclaration({...newDeclaration, contraindications: e.target.value})}
                          placeholder="Ví dụ: Không tiêm khi sốt / Không / Sốt cao trên 38.5°C..."
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div style={{ marginBottom: '20px' }}>
                  <div className={styles.formGroup}>
                    <label>Ghi Chú Thêm (tùy chọn):</label>
                    <textarea
                      value={newDeclaration.notes || ''}
                      onChange={(e) => setNewDeclaration({...newDeclaration, notes: e.target.value})}
                      placeholder="Ghi chú thêm..."
                      rows={2}
                    />
                  </div>
                </div>

                {/* Form Actions */}
                <div className={styles.formActions}>
                  <button className={styles.cancelBtn} onClick={() => {
                    setIsAddingDeclaration(false);
                    setNewDeclaration({ declarationType: 'new' });
                  }}>Hủy</button>
                  <button className={styles.submitBtn} onClick={handleSaveDeclaration}>✅ Lưu Khai Báo</button>
                </div>
              </div>
            )}

            {/* Display Declarations Table */}
            <div className={styles.tableContainer}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Người Tiêm</th>
                    <th>Ngày Khai Báo</th>
                    <th>Loại</th>
                    <th>Dị Ứng</th>
                    <th>Vấn Đề Sức Khỏe</th>
                    <th>Tiền Sử Bệnh</th>
                    <th>Trạng Thái</th>
                    <th>Người Khai Báo</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDeclarations.length > 0 ? (
                    filteredDeclarations.map((decl) => (
                      <tr key={decl.id}>
                        <td className={styles.patientName}>{decl.patientName}</td>
                        <td>{new Date(decl.declarationDate).toLocaleDateString('vi-VN')}</td>
                        <td>
                          {decl.declarationType === 'new' ? '✨ Khai báo mới' : 
                           decl.declarationType === 'update' ? '🔄 Cập nhật' : 
                           '✏️ Chỉnh sửa'}
                        </td>
                        <td>{decl.allergies || '-'}</td>
                        <td>{decl.healthIssues || '-'}</td>
                        <td className={styles.notes}>{decl.medicalHistory || '-'}</td>
                        <td>
                          <span
                            className={styles.statusBadge}
                            style={{ backgroundColor: getStatusColor(decl.status) }}
                          >
                            {getStatusLabel(decl.status)}
                          </span>
                        </td>
                        <td>{decl.declaredBy}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className={styles.emptyCell}>Không tìm thấy khai báo nào</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Tab: Screening Results */}
        {activeTab === 'screening' && (
          <section className={styles.section}>
            <h2>🩺 Kết Quả Khám Sàng Lọc</h2>
            <div className={styles.tableContainer}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Người Tiêm</th>
                    <th>Ngày Khám</th>
                    <th>Loại Khám</th>
                    <th>Cân Nặng</th>
                    <th>Chiều Cao</th>
                    <th>Nhiệt Độ</th>
                    <th>Sức Khỏe Chung</th>
                    <th>Kết Luận</th>
                    <th>Bác Sĩ</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredScreening.length > 0 ? (
                    filteredScreening.map((result) => (
                      <tr key={result.id}>
                        <td>{result.patientName}</td>
                        <td>{new Date(result.examinationDate).toLocaleDateString('vi-VN')}</td>
                        <td>{result.type}</td>
                        <td>{result.weight} kg</td>
                        <td>{result.height} cm</td>
                        <td>{result.temperature}°C</td>
                        <td>{result.generalHealth}</td>
                        <td>
                          <span
                            className={styles.statusBadge}
                            style={{ backgroundColor: getStatusColor(result.conclusion) }}
                          >
                            {getStatusLabel(result.conclusion)}
                          </span>
                        </td>
                        <td>{result.doctor}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={9} className={styles.emptyCell}>Không tìm thấy kết quả khám nào</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Tab: Vaccination Procedures */}
        {activeTab === 'procedures' && (
          <section className={styles.section}>
            <h2>💉 Pháp Đồ Tiêm Chủng</h2>
            <div className={styles.proceduresGrid}>
              {mockVaccinationProcedures.map((proc) => (
                <div key={proc.id} className={styles.procedureCard}>
                  <h3>{proc.procedureName}</h3>
                  <div className={styles.procedureContent}>
                    <div className={styles.procedureField}>
                      <strong>Nhóm Tuổi:</strong>
                      <p>{proc.ageGroup}</p>
                    </div>
                    <div className={styles.procedureField}>
                      <strong>Vắc Xin Bao Gồm:</strong>
                      <p>{proc.vaccinesIncluded.join(', ')}</p>
                    </div>
                    <div className={styles.procedureField}>
                      <strong>Lịch Tiêm:</strong>
                      <p>{proc.schedule}</p>
                    </div>
                    <div className={styles.procedureField}>
                      <strong>Mô Tả:</strong>
                      <p>{proc.description}</p>
                    </div>
                    <div className={styles.procedureField}>
                      <strong>Chuẩn Bị:</strong>
                      <p>{proc.preparation}</p>
                    </div>
                    <div className={styles.procedureField}>
                      <strong>Hướng Dẫn Chăm Sóc Sau Tiêm:</strong>
                      <p>{proc.afterCareInstructions}</p>
                    </div>
                    <div className={styles.procedureField}>
                      <strong>Chống Chỉ Định:</strong>
                      <p>{proc.contraindications}</p>
                    </div>
                    <div className={styles.procedureField}>
                      <strong>Tác Dụng Phụ:</strong>
                      <p>{proc.sideEffects}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      </main>
    </div>
  );
};

export default HealthcareWorkerDashboard;
