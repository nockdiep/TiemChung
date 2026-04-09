import { useState, useMemo } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import styles from './ScheduleManagement.module.css';

interface VaccinationSchedule {
  id: number;
  date: string;
  patientName: string;
  patientId: string;
  vaccine: string;
  dose: string;
  time: string;
  status: 'scheduled' | 'completed';
  staffName?: string;
  location?: string;
}

interface VaccinationRecord {
  id: string;
  scheduleId: number;
  patientName: string;
  recordStatus: 'vaccinated' | 'postponed';
  vaccineName: string;
  vaccineLot: string;
  vaccineExpiryDate: string;
  actualVaccinationDate: string;
  vaccinationLocation: string;
  vaccinatedBy: string;
  guardianName: string;
  reactionType: string;
  reactionSeverity: string;
  note: string;
  recordedDate: string;
}

// Mock data for vaccination schedules
const mockScheduleData: VaccinationSchedule[] = [
  {
    id: 1,
    date: '2024-04-05',
    patientName: 'Nguyễn Văn A',
    patientId: 'BN001',
    vaccine: 'Pentaxim',
    dose: 'Mũi 1',
    time: '10:00',
    status: 'completed',
    staffName: 'BS. Trần Như Anh',
    location: 'Phòng 101'
  },
  {
    id: 2,
    date: '2024-04-05',
    patientName: 'Trần Thị B',
    patientId: 'BN002',
    vaccine: 'Rotavirus',
    dose: 'Mũi 2',
    time: '14:30',
    status: 'completed',
    staffName: 'BS. Lê Minh Hùng',
    location: 'Phòng 102'
  },
  {
    id: 3,
    date: '2024-04-08',
    patientName: 'Lê Văn C',
    patientId: 'BN003',
    vaccine: 'Hexaxim',
    dose: 'Mũi 1',
    time: '09:00',
    status: 'scheduled',
    staffName: 'BS. Nguyễn Thị Hương',
    location: 'Phòng 103'
  },
  {
    id: 4,
    date: '2024-04-08',
    patientName: 'Phạm Văn D',
    patientId: 'BN004',
    vaccine: 'Pneumococcal',
    dose: 'Mũi 1',
    time: '11:00',
    status: 'scheduled',
    staffName: 'BS. Đỗ Minh Tuấn',
    location: 'Phòng 104'
  },
  {
    id: 5,
    date: '2024-04-12',
    patientName: 'Hoàng Thị E',
    patientId: 'BN005',
    vaccine: 'BCG',
    dose: 'Mũi duy nhất',
    time: '08:30',
    status: 'scheduled',
    staffName: 'BS. Trần Thị Minh',
    location: 'Phòng 105'
  },
  {
    id: 6,
    date: '2024-04-15',
    patientName: 'Vũ Văn F',
    patientId: 'BN006',
    vaccine: 'Hepatitis B',
    dose: 'Mũi 2',
    time: '13:00',
    status: 'completed',
    staffName: 'BS. Phạm Văn Nam',
    location: 'Phòng 101'
  },
  {
    id: 7,
    date: '2024-04-18',
    patientName: 'Đinh Thị G',
    patientId: 'BN007',
    vaccine: 'Varicella',
    dose: 'Mũi 1',
    time: '10:30',
    status: 'scheduled',
    staffName: '',
    location: ''
  },
  {
    id: 8,
    date: '2024-04-22',
    patientName: 'Bùi Văn H',
    patientId: 'BN008',
    vaccine: 'MMR',
    dose: 'Mũi 1',
    time: '09:15',
    status: 'scheduled',
    staffName: 'BS. Cao Thị Xuân',
    location: 'Phòng 106'
  },
  {
    id: 9,
    date: '2024-04-25',
    patientName: 'Lý Thị I',
    patientId: 'BN009',
    vaccine: 'Japanese Encephalitis',
    dose: 'Mũi 1',
    time: '14:45',
    status: 'scheduled',
    staffName: 'BS. Nguyễn Văn Khánh',
    location: 'Phòng 107'
  },
  {
    id: 10,
    date: '2024-04-28',
    patientName: 'Tô Văn J',
    patientId: 'BN010',
    vaccine: 'Pentaxim',
    dose: 'Mũi 3',
    time: '11:20',
    status: 'scheduled',
    staffName: '',
    location: ''
  }
];

export const ScheduleManagement = () => {
  const { user } = useAuth();
  const isGuardian = user?.vaitro === 'Giamho';
  const [currentDate, setCurrentDate] = useState(new Date(2024, 3, 1)); // April 2024
  const [selectedDate, setSelectedDate] = useState<string | null>('2024-04-05');
  const [filterStatus, setFilterStatus] = useState<'all' | 'scheduled' | 'completed'>('all');
  const [activeTab, setActiveTab] = useState<'schedule' | 'records'>('schedule');
  const [isAddingRecord, setIsAddingRecord] = useState(false);
  const [newRecord, setNewRecord] = useState<Partial<VaccinationRecord>>({});
  const [recordsList, setRecordsList] = useState<VaccinationRecord[]>([]);

  // Get days in current month
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  
  // Get schedules by month
  const schedulesByDate = useMemo(() => {
    const grouped: { [key: string]: VaccinationSchedule[] } = {};
    mockScheduleData.forEach(schedule => {
      if (!grouped[schedule.date]) {
        grouped[schedule.date] = [];
      }
      grouped[schedule.date].push(schedule);
    });
    return grouped;
  }, []);

  // Get selected date schedules
  const selectedDateSchedules = useMemo(() => {
    if (!selectedDate) return [];
    let filtered = schedulesByDate[selectedDate] || [];
    if (filterStatus !== 'all') {
      filtered = filtered.filter(s => s.status === filterStatus);
    }
    return filtered;
  }, [selectedDate, schedulesByDate, filterStatus]);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleSelectDate = (day: number) => {
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const date = String(day).padStart(2, '0');
    const dateStr = `${year}-${month}-${date}`;
    setSelectedDate(dateStr);
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'completed':
        return styles.statusCompleted;
      case 'scheduled':
        return styles.statusScheduled;
      default:
        return '';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed':
        return '✓ Đã tiêm';
      case 'scheduled':
        return '⏳ Chưa tiêm';
      default:
        return '';
    }
  };

  const handleSaveRecord = () => {
    if (!newRecord.scheduleId || !newRecord.actualVaccinationDate || !newRecord.recordStatus) {
      alert('Vui lòng điền đầy đủ thông tin bắt buộc');
      return;
    }

    if (newRecord.recordStatus === 'postponed' && !newRecord.note?.trim()) {
      alert('Vui lòng nhập lý do hoãn');
      return;
    }

    const selectedSchedule = mockScheduleData.find(s => s.id === newRecord.scheduleId);
    if (!selectedSchedule) {
      alert('Lịch tiêm không hợp lệ');
      return;
    }

    const record: VaccinationRecord = {
      id: `REC${Date.now()}`,
      scheduleId: newRecord.scheduleId || 0,
      patientName: selectedSchedule.patientName,
      recordStatus: newRecord.recordStatus || 'vaccinated',
      vaccineName: newRecord.vaccineName || selectedSchedule.vaccine,
      vaccineLot: newRecord.vaccineLot || '',
      vaccineExpiryDate: newRecord.vaccineExpiryDate || '',
      actualVaccinationDate: newRecord.actualVaccinationDate || '',
      vaccinationLocation: newRecord.vaccinationLocation || selectedSchedule.location || '',
      vaccinatedBy: newRecord.vaccinatedBy || '',
      guardianName: newRecord.guardianName || '',
      reactionType: newRecord.reactionType || '',
      reactionSeverity: newRecord.reactionSeverity || '',
      note: newRecord.note || '',
      recordedDate: new Date().toISOString().split('T')[0]
    };

    setRecordsList([...recordsList, record]);
    setIsAddingRecord(false);
    setNewRecord({});
  };

  const monthYear = currentDate.toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' });

  // Build calendar grid
  const calendarDays = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  return (
    <div className={styles.scheduleManagementWrapper}>
      <div className={styles.header}>
        <h1>Quản Lý Lịch Tiêm Chủng</h1>
        <div className={styles.headerActions}>
          {activeTab === 'records' && !isGuardian && (
            <button 
              className={styles.addBtn}
              onClick={() => setIsAddingRecord(!isAddingRecord)}
            >
              {isAddingRecord ? '❌ Hủy' : '+ Thêm Phiếu Tiêm'}
            </button>
          )}
          <button className={styles.exportBtn}>📥 Xuất Lịch</button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{ display: 'flex', gap: '10px', padding: '15px 20px', borderBottom: '1px solid #e5e7eb', backgroundColor: '#f9fafb' }}>
        <button
          onClick={() => setActiveTab('schedule')}
          style={{
            padding: '8px 16px',
            backgroundColor: activeTab === 'schedule' ? '#3b82f6' : '#e5e7eb',
            color: activeTab === 'schedule' ? 'white' : '#374151',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'all 0.3s'
          }}
        >
          📅 Lịch Tiêm
        </button>
        <button
          onClick={() => setActiveTab('records')}
          style={{
            padding: '8px 16px',
            backgroundColor: activeTab === 'records' ? '#3b82f6' : '#e5e7eb',
            color: activeTab === 'records' ? 'white' : '#374151',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'all 0.3s'
          }}
        >
          💉 Phiếu Tiêm
        </button>
      </div>

      <div className={styles.container}>
        {/* Calendar & Schedule Section */}
        {activeTab === 'schedule' && (
          <>
            <div className={styles.calendarSection}>
              <div className={styles.calendarWrapper}>
            {/* Month Header */}
            <div className={styles.monthHeader}>
              <button className={styles.navBtn} onClick={handlePrevMonth}>
                ❮
              </button>
              <h2 className={styles.monthYear}>{monthYear}</h2>
              <button className={styles.navBtn} onClick={handleNextMonth}>
                ❯
              </button>
            </div>

            {/* Weekday Headers */}
            <div className={styles.weekdayRow}>
              {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map(day => (
                <div key={day} className={styles.weekdayCell}>
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className={styles.calendarGrid}>
              {calendarDays.map((day, index) => {
                if (day === null) {
                  return <div key={`empty-${index}`} className={styles.emptyCell}></div>;
                }

                const year = currentDate.getFullYear();
                const month = String(currentDate.getMonth() + 1).padStart(2, '0');
                const dateStr = `${year}-${month}-${String(day).padStart(2, '0')}`;
                const daySchedules = schedulesByDate[dateStr] || [];
                const hasSchedules = daySchedules.length > 0;
                const isSelected = selectedDate === dateStr;

                return (
                  <button
                    key={day}
                    className={`${styles.dayCell} ${isSelected ? styles.selected : ''} ${hasSchedules ? styles.hasSchedules : ''}`}
                    onClick={() => handleSelectDate(day)}
                  >
                    <span className={styles.dayNumber}>{day}</span>
                    {hasSchedules && (
                      <div className={styles.scheduleIndicators}>
                        {daySchedules.slice(0, 3).map(schedule => (
                          <div
                            key={schedule.id}
                            className={`${styles.indicator} ${styles[`indicator-${schedule.status}`]}`}
                            title={`${schedule.patientName} - ${schedule.vaccine}`}
                          ></div>
                        ))}
                        {daySchedules.length > 3 && (
                          <div className={styles.moreIndicator}>+{daySchedules.length - 3}</div>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className={styles.legend}>
              <div className={styles.legendItem}>
                <span className={`${styles.dot} ${styles['dot-completed']}`}></span>
                <span>Đã Tiêm</span>
              </div>
              <div className={styles.legendItem}>
                <span className={`${styles.dot} ${styles['dot-scheduled']}`}></span>
                <span>Chưa Tiêm</span>
              </div>
            </div>
          </div>
            </div>

          {/* Schedule Cards Section */}
          <div className={styles.cardsSection}>
          <div className={styles.cardsHeader}>
            <h3>
              Lịch Tiêm - {selectedDate ? new Date(selectedDate + 'T00:00:00').toLocaleDateString('vi-VN') : 'Chọn Ngày'}
            </h3>
            <div className={styles.filterButtons}>
              <button
                className={`${styles.filterBtn} ${filterStatus === 'all' ? styles.active : ''}`}
                onClick={() => setFilterStatus('all')}
              >
                Tất Cả ({selectedDateSchedules.length})
              </button>
              <button
                className={`${styles.filterBtn} ${filterStatus === 'scheduled' ? styles.active : ''}`}
                onClick={() => setFilterStatus('scheduled')}
              >
                Chưa Tiêm
              </button>
              <button
                className={`${styles.filterBtn} ${filterStatus === 'completed' ? styles.active : ''}`}
                onClick={() => setFilterStatus('completed')}
              >
                Đã Tiêm
              </button>
            </div>
          </div>

          <div className={styles.cardsContainer}>
            {selectedDateSchedules.length === 0 ? (
              <div className={styles.emptyState}>
                <p>🗓️</p>
                <p>Không có lịch tiêm trong ngày này</p>
              </div>
            ) : (
              selectedDateSchedules.map(schedule => (
                <div key={schedule.id} className={`${styles.card} ${styles.vaccinationCard}`}>
                  <div className={styles.cardHeader}>
                    <div className={styles.cardTitle}>
                      <h4>{schedule.patientName}</h4>
                      <span className={styles.patientId}>ID: {schedule.patientId}</span>
                    </div>
                    <span className={`${styles.statusBadge} ${getStatusBadgeClass(schedule.status)}`}>
                      {getStatusLabel(schedule.status)}
                    </span>
                  </div>

                  <div className={styles.cardContent}>
                    <div className={styles.cardRow}>
                      <span className={styles.label}>💉 Vắc Xin:</span>
                      <span className={styles.value}>{schedule.vaccine}</span>
                    </div>
                    <div className={styles.cardRow}>
                      <span className={styles.label}>📍 Mũi:</span>
                      <span className={styles.value}>{schedule.dose}</span>
                    </div>
                    <div className={styles.cardRow}>
                      <span className={styles.label}>⏰ Giờ:</span>
                      <span className={styles.value}>{schedule.time}</span>
                    </div>
                    {schedule.status === 'scheduled' && (
                      <>
                        <div className={styles.cardRow}>
                          <span className={styles.label}>👨‍⚕️ Nhân Viên:</span>
                          <span className={styles.value}>{schedule.staffName || 'Chưa xác định'}</span>
                        </div>
                        <div className={styles.cardRow}>
                          <span className={styles.label}>📌 Phòng:</span>
                          <span className={styles.value}>{schedule.location || 'Chưa xác định'}</span>
                        </div>
                      </>
                    )}
                    {schedule.status === 'completed' && (
                      <>
                        <div className={styles.cardRow}>
                          <span className={styles.label}>👨‍⚕️ Nhân Viên Tiêm:</span>
                          <span className={styles.value}>{schedule.staffName}</span>
                        </div>
                        <div className={styles.cardRow}>
                          <span className={styles.label}>📌 Phòng:</span>
                          <span className={styles.value}>{schedule.location}</span>
                        </div>
                      </>
                    )}
                  </div>

                  <div className={styles.cardActions}>
                    {schedule.status === 'scheduled' && !isGuardian && (
                      <>
                        <button className={styles.actionBtn}>✓ Xác Nhận Tiêm</button>
                        <button className={styles.actionBtn}>⏸ Hoãn Lại</button>
                      </>
                    )}
                    <button className={styles.actionBtn + ' ' + styles.viewBtn}>👁️ Xem Chi Tiết</button>
                  </div>
                </div>
              ))
            )}
          </div>
          </div>

        </>
        )}

        {/* Vaccination Records Section */}
        {activeTab === 'records' && (
          <section style={{ padding: '20px' }}>
            {isAddingRecord && (
              <div style={{
                backgroundColor: 'white',
                padding: '20px',
                borderRadius: '8px',
                border: '1px solid #e5e7eb',
                marginBottom: '20px'
              }}>
                <h3 style={{ marginTop: 0, marginBottom: '15px' }}>💉 Tạo Phiếu Tiêm Mới</h3>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '15px',
                  marginBottom: '15px'
                }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>
                      Chọn Lịch Tiêm: <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <select
                      value={newRecord.scheduleId || ''}
                      onChange={(e) => {
                        const scheduleId = parseInt(e.target.value);
                        const schedule = mockScheduleData.find(s => s.id === scheduleId);
                        setNewRecord({
                          ...newRecord,
                          scheduleId: scheduleId,
                          vaccineName: schedule?.vaccine || '',
                          vaccinationLocation: schedule?.location || ''
                        });
                      }}
                      style={{
                        width: '100%',
                        padding: '8px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px'
                      }}
                    >
                      <option value="">-- Chọn lịch tiêm --</option>
                      {mockScheduleData.map(s => (
                        <option key={s.id} value={s.id}>
                          {s.patientName} - {s.vaccine} ({s.date})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>
                      Ngày Tiêm Thực Tế: <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      type="date"
                      value={newRecord.actualVaccinationDate || ''}
                      onChange={(e) => setNewRecord({...newRecord, actualVaccinationDate: e.target.value})}
                      style={{
                        width: '100%',
                        padding: '8px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>
                      Kết Quả Phiếu Tiêm: <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <select
                      value={newRecord.recordStatus || ''}
                      onChange={(e) => setNewRecord({ ...newRecord, recordStatus: e.target.value as 'vaccinated' | 'postponed' })}
                      style={{
                        width: '100%',
                        padding: '8px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px'
                      }}
                    >
                      <option value="">-- Chọn kết quả --</option>
                      <option value="vaccinated">Đã tiêm</option>
                      <option value="postponed">Hoãn</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>
                      Tên Người Giám Hộ:
                    </label>
                    <input
                      type="text"
                      value={newRecord.guardianName || ''}
                      onChange={(e) => setNewRecord({...newRecord, guardianName: e.target.value})}
                      placeholder="Tên người giám hộ"
                      style={{
                        width: '100%',
                        padding: '8px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px'
                      }}
                    />
                  </div>

                  {newRecord.recordStatus === 'vaccinated' && (
                    <>
                      <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>
                          Tên Vaccine:
                        </label>
                        <input
                          type="text"
                          value={newRecord.vaccineName || ''}
                          onChange={(e) => setNewRecord({...newRecord, vaccineName: e.target.value})}
                          placeholder="Tên vaccine"
                          style={{
                            width: '100%',
                            padding: '8px',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            fontSize: '14px'
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>
                          Lô Vaccine:
                        </label>
                        <input
                          type="text"
                          value={newRecord.vaccineLot || ''}
                          onChange={(e) => setNewRecord({...newRecord, vaccineLot: e.target.value})}
                          placeholder="Mã lô vaccine"
                          style={{
                            width: '100%',
                            padding: '8px',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            fontSize: '14px'
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>
                          Hạn Sử Dụng Lô:
                        </label>
                        <input
                          type="date"
                          value={newRecord.vaccineExpiryDate || ''}
                          onChange={(e) => setNewRecord({...newRecord, vaccineExpiryDate: e.target.value})}
                          style={{
                            width: '100%',
                            padding: '8px',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            fontSize: '14px'
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>
                          Địa Điểm Tiêm:
                        </label>
                        <input
                          type="text"
                          value={newRecord.vaccinationLocation || ''}
                          onChange={(e) => setNewRecord({...newRecord, vaccinationLocation: e.target.value})}
                          placeholder="Ví dụ: Phòng 101"
                          style={{
                            width: '100%',
                            padding: '8px',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            fontSize: '14px'
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>
                          Nhân Viên Tiêm:
                        </label>
                        <input
                          type="text"
                          value={newRecord.vaccinatedBy || ''}
                          onChange={(e) => setNewRecord({...newRecord, vaccinatedBy: e.target.value})}
                          placeholder="Ví dụ: BS. Trần Như Anh"
                          style={{
                            width: '100%',
                            padding: '8px',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            fontSize: '14px'
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>
                          Phản Ứng Sau Tiêm:
                        </label>
                        <select
                          value={newRecord.reactionType || ''}
                          onChange={(e) => setNewRecord({...newRecord, reactionType: e.target.value})}
                          style={{
                            width: '100%',
                            padding: '8px',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            fontSize: '14px'
                          }}
                        >
                          <option value="">-- Chọn phản ứng --</option>
                          <option value="Không phản ứng">Không phản ứng</option>
                          <option value="Sốt">Sốt</option>
                          <option value="Sưng đau tại chỗ">Sưng đau tại chỗ</option>
                          <option value="Phát ban">Phát ban</option>
                          <option value="Khác">Khác</option>
                        </select>
                      </div>

                      <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>
                          Mức Độ:
                        </label>
                        <select
                          value={newRecord.reactionSeverity || ''}
                          onChange={(e) => setNewRecord({...newRecord, reactionSeverity: e.target.value})}
                          style={{
                            width: '100%',
                            padding: '8px',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            fontSize: '14px'
                          }}
                        >
                          <option value="">-- Chọn mức độ --</option>
                          <option value="Nhẹ">Nhẹ</option>
                          <option value="Nặng">Nặng</option>
                        </select>
                      </div>
                    </>
                  )}

                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>
                      Ghi Chú {newRecord.recordStatus === 'postponed' ? '(Lý do hoãn)' : ''}:
                    </label>
                    <textarea
                      value={newRecord.note || ''}
                      onChange={(e) => setNewRecord({...newRecord, note: e.target.value})}
                      placeholder={newRecord.recordStatus === 'postponed' ? 'Nhập lý do hoãn tiêm' : 'Ghi chú thêm'}
                      rows={3}
                      style={{
                        width: '100%',
                        padding: '8px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        fontSize: '14px',
                        fontFamily: 'inherit'
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => {
                      setIsAddingRecord(false);
                      setNewRecord({});
                    }}
                    style={{
                      padding: '8px 16px',
                      backgroundColor: '#e5e7eb',
                      color: '#374151',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontWeight: 'bold'
                    }}
                  >
                    Hủy
                  </button>
                  <button
                    onClick={handleSaveRecord}
                    style={{
                      padding: '8px 16px',
                      backgroundColor: '#10b981',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontWeight: 'bold'
                    }}
                  >
                    💾 Lưu Phiếu Tiêm
                  </button>
                </div>
              </div>
            )}

            {/* Records List */}
            <div style={{
              backgroundColor: 'white',
              padding: '20px',
              borderRadius: '8px',
              border: '1px solid #e5e7eb'
            }}>
              <h3 style={{ marginTop: 0, marginBottom: '15px' }}>Danh Sách Phiếu Tiêm Đã Tạo ({recordsList.length})</h3>
              
              {recordsList.length === 0 ? (
                <div style={{
                  padding: '40px',
                  textAlign: 'center',
                  color: '#6b7280'
                }}>
                  <p style={{ fontSize: '24px' }}>💉</p>
                  <p>Chưa có phiếu tiêm nào</p>
                </div>
              ) : (
                <div style={{
                  overflowX: 'auto',
                  borderRadius: '6px',
                  border: '1px solid #e5e7eb'
                }}>
                  <table style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    fontSize: '14px'
                  }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f3f4f6', borderBottom: '2px solid #e5e7eb' }}>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Người Tiêm</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Kết Quả</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Vaccine</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Lô Vaccine</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Hạn Sử Dụng</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Ngày Tiêm Thực Tế</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Địa Điểm Tiêm</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Nhân Viên Tiêm</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Người Giám Hộ</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Phản Ứng</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Mức Độ</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Ghi Chú</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recordsList.map((record, index) => (
                        <tr key={record.id} style={{
                          borderBottom: '1px solid #e5e7eb',
                          backgroundColor: index % 2 === 0 ? '#ffffff' : '#f9fafb'
                        }}>
                          <td style={{ padding: '12px', color: '#1f2937', fontWeight: '500' }}>{record.patientName}</td>
                          <td style={{ padding: '12px', color: '#1f2937', fontWeight: '600' }}>
                            {record.recordStatus === 'vaccinated' ? 'Đã tiêm' : 'Hoãn'}
                          </td>
                          <td style={{ padding: '12px', color: '#1f2937' }}>
                            {record.recordStatus === 'vaccinated' ? record.vaccineName : '-'}
                          </td>
                          <td style={{ padding: '12px', color: '#1f2937' }}>
                            {record.recordStatus === 'vaccinated' ? (record.vaccineLot || '-') : '-'}
                          </td>
                          <td style={{ padding: '12px', color: '#1f2937' }}>
                            {record.recordStatus === 'vaccinated' && record.vaccineExpiryDate
                              ? new Date(record.vaccineExpiryDate).toLocaleDateString('vi-VN')
                              : '-'}
                          </td>
                          <td style={{ padding: '12px', color: '#1f2937' }}>{new Date(record.actualVaccinationDate).toLocaleDateString('vi-VN')}</td>
                          <td style={{ padding: '12px', color: '#1f2937' }}>
                            {record.recordStatus === 'vaccinated' ? (record.vaccinationLocation || '-') : '-'}
                          </td>
                          <td style={{ padding: '12px', color: '#1f2937' }}>
                            {record.recordStatus === 'vaccinated' ? (record.vaccinatedBy || '-') : '-'}
                          </td>
                          <td style={{ padding: '12px', color: '#1f2937' }}>{record.guardianName || '-'}</td>
                          <td style={{ padding: '12px', color: '#6b7280', fontSize: '13px' }}>
                            {record.recordStatus === 'vaccinated' ? (record.reactionType || '-') : '-'}
                          </td>
                          <td style={{ padding: '12px', color: '#6b7280', fontSize: '13px' }}>
                            {record.recordStatus === 'vaccinated' ? (record.reactionSeverity || '-') : '-'}
                          </td>
                          <td style={{ padding: '12px', color: '#6b7280', fontSize: '13px' }}>{record.note || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ScheduleManagement;
