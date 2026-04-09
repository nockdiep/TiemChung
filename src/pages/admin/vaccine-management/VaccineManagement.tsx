import { useState, useMemo, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import styles from './VaccineManagement.module.css';
import { mockVaccines, Vaccine } from './mockVaccineData';
import {
  mockAllocationRequests,
  mockVaccineStats,
  type VaccineAllocationRequest as VaccineAllocationRequestType
} from './mockVaccineAllocationData';

export const VaccineManagement = () => {
  const { user } = useAuth();
  const canAccessAllocation = user?.vaitro === 'Truongtram';
  const [activeTab, setActiveTab] = useState<'inventory' | 'allocation'>('inventory');
  
  // Vaccine Management State
  const [vaccines, setVaccines] = useState<Vaccine[]>(mockVaccines);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'conHan' | 'saptHet' | 'hetHan'>('all');
  const [selectedVaccine, setSelectedVaccine] = useState<Vaccine | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Allocation Management State
  const [requests] = useState<VaccineAllocationRequestType[]>(mockAllocationRequests);
  const [allocationSearchTerm, setAllocationSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'received' | 'partial'>('all');

  useEffect(() => {
    if (!canAccessAllocation && activeTab === 'allocation') {
      setActiveTab('inventory');
    }
  }, [activeTab, canAccessAllocation]);

  // Filter vaccines
  const filteredVaccines = useMemo(() => {
    return vaccines.filter(vaccine => {
      const matchesSearch = vaccine.tenVacxin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           vaccine.soLo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           vaccine.nhaSanXuat.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = filterStatus === 'all' || vaccine.trangThai === filterStatus;
      
      return matchesSearch && matchesStatus;
    });
  }, [vaccines, searchTerm, filterStatus]);

  // Filter allocation requests
  const filteredRequests = useMemo(() => {
    return requests.filter(req => {
      const matchesSearch = req.maCap.toLowerCase().includes(allocationSearchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || req.trangThai === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [requests, allocationSearchTerm, statusFilter]);

  // Calculate statistics for inventory
  const stats = useMemo(() => {
    const totalVaccines = vaccines.length;
    const totalStock = vaccines.reduce((sum, v) => sum + v.soLuongTonKho, 0);
    const expiredCount = vaccines.filter(v => v.trangThai === 'hetHan').length;
    const totalValue = vaccines.reduce((sum, v) => sum + (v.soLuongTonKho * v.giaBan), 0);

    return { totalVaccines, totalStock, expiredCount, totalValue };
  }, [vaccines]);

  // Calculate summary stats for allocation
  const summaryStats = useMemo(() => {
    const totalRequested = filteredRequests.reduce((sum, r) => sum + r.soLuongDuKien, 0);
    const totalReceived = filteredRequests.reduce((sum, r) => sum + r.soLuongThucNhan, 0);
    const pendingCount = filteredRequests.filter(r => r.trangThai === 'pending').length;

    return { totalRequested, totalReceived, pendingCount };
  }, [filteredRequests]);

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'conHan':
        return 'Còn Hạn';
      case 'saptHet':
        return 'Sắp Hết Hạn';
      case 'hetHan':
        return 'Hết Hạn';
      case 'dung':
        return 'Dừng Sử Dụng';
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

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'conHan':
        return styles.statusValid;
      case 'saptHet':
        return styles.statusWarning;
      case 'hetHan':
        return styles.statusExpired;
      case 'dung':
        return styles.statusStopped;
      default:
        return '';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return '#f59e0b';
      case 'approved':
        return '#3b82f6';
      case 'received':
        return '#10b981';
      case 'partial':
        return '#f59e0b';
      default:
        return '#6b7280';
    }
  };

  const handleAddVaccine = () => {
    setSelectedVaccine(null);
    setIsEditing(false);
    setShowModal(true);
  };

  const handleEditVaccine = (vaccine: Vaccine) => {
    setSelectedVaccine(vaccine);
    setIsEditing(true);
    setShowModal(true);
  };

  const handleDeleteVaccine = (id: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa vắc xin này?')) {
      setVaccines(vaccines.filter(v => v.id !== id));
    }
  };

  const handleSaveVaccine = (vaccineData: any) => {
    if (isEditing && selectedVaccine) {
      setVaccines(vaccines.map(v => v.id === selectedVaccine.id ? { ...v, ...vaccineData } : v));
    } else {
      const newVaccine: Vaccine = {
        id: Date.now(),
        ...vaccineData
      };
      setVaccines([...vaccines, newVaccine]);
    }
    setShowModal(false);
  };

  return (
    <div className={styles.vaccineManagementWrapper}>
      {/* Header */}
      <div className={styles.header}>
        <h1>💉 Quản Lý Vắc Xin</h1>
        <div className={styles.headerActions}>
          <button className={styles.exportBtn}>📥 Xuất Báo Cáo</button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{
        display: 'flex',
        gap: '10px',
        borderBottom: '2px solid #eee',
        padding: '0 20px 10px',
        marginBottom: '20px'
      }}>
        <button
          onClick={() => setActiveTab('inventory')}
          style={{
            padding: '12px 20px',
            background: activeTab === 'inventory' ? '#667eea' : '#f5f5f5',
            color: activeTab === 'inventory' ? 'white' : '#666',
            border: 'none',
            borderRadius: '6px 6px 0 0',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '600',
            transition: 'all 0.3s'
          }}
        >
          📦 Kho Vắc Xin
        </button>
        {canAccessAllocation && (
          <button
            onClick={() => setActiveTab('allocation')}
            style={{
              padding: '12px 20px',
              background: activeTab === 'allocation' ? '#667eea' : '#f5f5f5',
              color: activeTab === 'allocation' ? 'white' : '#666',
              border: 'none',
              borderRadius: '6px 6px 0 0',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              transition: 'all 0.3s'
            }}
          >
            📋 Xin Cấp Phát Vắc Xin
          </button>
        )}
      </div>

      {/* Tab 1: Inventory Management */}
      {activeTab === 'inventory' && (
      <>

      {/* Statistics Cards */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>💉</div>
          <div className={styles.statInfo}>
            <h3>{stats.totalVaccines}</h3>
            <p>Loại Vắc Xin</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>📦</div>
          <div className={styles.statInfo}>
            <h3>{stats.totalStock.toLocaleString()}</h3>
            <p>Tổng Số Lượng Tồn</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>⚠️</div>
          <div className={styles.statInfo}>
            <h3>{stats.expiredCount}</h3>
            <p>Hết Hạn</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>💰</div>
          <div className={styles.statInfo}>
            <h3>{(stats.totalValue / 1000000).toFixed(1)}M</h3>
            <p>Giá Trị Tồn Kho</p>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className={styles.searchFilterSection}>
        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="🔍 Tìm kiếm theo tên, số lô, nhà sản xuất..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.filterButtons}>
          <button
            className={`${styles.filterBtn} ${filterStatus === 'all' ? styles.active : ''}`}
            onClick={() => setFilterStatus('all')}
          >
            Tất Cả ({vaccines.length})
          </button>
          <button
            className={`${styles.filterBtn} ${filterStatus === 'conHan' ? styles.active : ''}`}
            onClick={() => setFilterStatus('conHan')}
          >
            ✓ Còn Hạn
          </button>
          <button
            className={`${styles.filterBtn} ${filterStatus === 'saptHet' ? styles.active : ''}`}
            onClick={() => setFilterStatus('saptHet')}
          >
            ⚠️ Sắp Hết
          </button>
          <button
            className={`${styles.filterBtn} ${filterStatus === 'hetHan' ? styles.active : ''}`}
            onClick={() => setFilterStatus('hetHan')}
          >
            ✕ Hết Hạn
          </button>
        </div>
      </div>

      {/* Vaccines Table */}
      <div className={styles.tableSection}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Tên Vắc Xin</th>
              <th>Số Lô</th>
              <th>Hạn Sử Dụng</th>
              <th>Tồn Kho</th>
              <th>Đã Sử Dụng</th>
              <th>Nhà Sản Xuất</th>
              <th>Nơi Bảo Quản</th>
              <th>Giá Bán</th>
              <th>Trạng Thái</th>
              <th>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredVaccines.length === 0 ? (
              <tr className={styles.emptyRow}>
                <td colSpan={10}>Không tìm thấy vắc xin nào</td>
              </tr>
            ) : (
              filteredVaccines.map(vaccine => (
                <tr key={vaccine.id} className={vaccine.trangThai === 'hetHan' ? styles.expiredRow : ''}>
                  <td className={styles.vaccineName}>
                    <strong>{vaccine.tenVacxin}</strong>
                    <span className={styles.tinhChat}>{vaccine.tinhChatVacxin}</span>
                  </td>
                  <td>{vaccine.soLo}</td>
                  <td className={styles.expiryDate}>
                    {new Date(vaccine.hanSuDung).toLocaleDateString('vi-VN')}
                    {vaccine.trangThai === 'hetHan' && <span className={styles.expiredBadge}>HẾT HẠN</span>}
                  </td>
                  <td className={styles.stock}>
                    <strong>{vaccine.soLuongTonKho}</strong>
                  </td>
                  <td>{vaccine.soLuongDaSuDung}</td>
                  <td>{vaccine.nhaSanXuat}</td>
                  <td className={styles.storage}>{vaccine.noiBaoQuan}</td>
                  <td className={styles.price}>
                    {(vaccine.giaBan / 1000).toFixed(0)}K
                  </td>
                  <td>
                    <span className={`${styles.statusBadge} ${getStatusClass(vaccine.trangThai)}`}>
                      {getStatusLabel(vaccine.trangThai)}
                    </span>
                  </td>
                  <td className={styles.actions}>
                    <button 
                      className={styles.viewBtn}
                      onClick={() => handleEditVaccine(vaccine)}
                      title="Xem chi tiết"
                    >
                      👁️
                    </button>
                    <button 
                      className={styles.editBtn}
                      onClick={() => handleEditVaccine(vaccine)}
                      title="Chỉnh sửa"
                    >
                      ✏️
                    </button>
                    <button 
                      className={styles.deleteBtn}
                      onClick={() => handleDeleteVaccine(vaccine.id)}
                      title="Xóa"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      </>
      )}

      {/* Tab 2: Allocation Management */}
      {activeTab === 'allocation' && canAccessAllocation && (
      <>
        {/* Summary Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginBottom: '24px'
        }}>
          <div style={{
            background: 'white',
            padding: '16px',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>Tổng Dự Kiến</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#667eea', marginBottom: '4px' }}>
              {summaryStats.totalRequested}
            </div>
            <div style={{ fontSize: '12px', color: '#999' }}>liều</div>
          </div>
          <div style={{
            background: 'white',
            padding: '16px',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>Đã Nhận Được</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981', marginBottom: '4px' }}>
              {summaryStats.totalReceived}
            </div>
            <div style={{ fontSize: '12px', color: '#999' }}>liều</div>
          </div>
          <div style={{
            background: 'white',
            padding: '16px',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>Chờ Duyệt</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b', marginBottom: '4px' }}>
              {summaryStats.pendingCount}
            </div>
            <div style={{ fontSize: '12px', color: '#999' }}>đơn</div>
          </div>
          <div style={{
            background: 'white',
            padding: '16px',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>Thiếu Hụt</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ef4444', marginBottom: '4px' }}>
              {summaryStats.totalRequested - summaryStats.totalReceived}
            </div>
            <div style={{ fontSize: '12px', color: '#999' }}>liều</div>
          </div>
        </div>

        {/* Requests Section */}
        <div style={{
          background: 'white',
          borderRadius: '8px',
          padding: '20px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '600' }}>Danh Sách Đơn Xin Cấp Phát</h3>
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
          <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
            <input
              type="text"
              placeholder="Tìm kiếm mã cấp phát..."
              value={allocationSearchTerm}
              onChange={(e) => setAllocationSearchTerm(e.target.value)}
              style={{
                flex: 1,
                padding: '10px 12px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '14px'
              }}
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              style={{
                padding: '10px 12px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '14px',
                minWidth: '150px'
              }}
            >
              <option value="all">Tất Cả Trạng Thái</option>
              <option value="pending">Chờ Duyệt</option>
              <option value="approved">Đã Duyệt</option>
              <option value="received">Đã Nhận</option>
              <option value="partial">Nhận Kỳ Vọng</option>
            </select>
          </div>

          {/* Requests Table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse'
            }}>
              <thead>
                <tr style={{ backgroundColor: '#f5f5f5', borderBottom: '2px solid #ddd' }}>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', fontSize: '13px' }}>Mã Cấp Phát</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', fontSize: '13px' }}>Ngày Cấp Phát</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', fontSize: '13px' }}>Dự Kiến (liều)</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', fontSize: '13px' }}>Thực Nhận (liều)</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', fontSize: '13px' }}>Thiếu Hụt (liều)</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', fontSize: '13px' }}>Trạng Thái</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', fontSize: '13px' }}>Ghi Chú</th>
                </tr>
              </thead>
              <tbody>
                {filteredRequests.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
                      Không tìm thấy đơn xin cấp phát nào
                    </td>
                  </tr>
                ) : (
                  filteredRequests.map(req => (
                    <tr key={req.id} style={{ borderBottom: '1px solid #eee' }}>
                      <td style={{ padding: '12px', fontWeight: '600', fontSize: '13px' }}>{req.maCap}</td>
                      <td style={{ padding: '12px', fontSize: '13px' }}>
                        {new Date(req.ngayCapPhat).toLocaleDateString('vi-VN')}
                      </td>
                      <td style={{ padding: '12px', fontSize: '13px', textAlign: 'right' }}>
                        {req.soLuongDuKien}
                      </td>
                      <td style={{ padding: '12px', fontSize: '13px', textAlign: 'right' }}>
                        {req.soLuongThucNhan}
                      </td>
                      <td style={{
                        padding: '12px',
                        fontSize: '13px',
                        textAlign: 'right',
                        color: req.soLuongDuKien - req.soLuongThucNhan > 0 ? '#ef4444' : '#10b981',
                        fontWeight: '600'
                      }}>
                        {req.soLuongDuKien - req.soLuongThucNhan}
                      </td>
                      <td style={{ padding: '12px' }}>
                        <span
                          style={{
                            display: 'inline-block',
                            padding: '4px 12px',
                            borderRadius: '20px',
                            backgroundColor: getStatusColor(req.trangThai),
                            color: 'white',
                            fontSize: '12px',
                            fontWeight: '600'
                          }}
                        >
                          {getStatusLabel(req.trangThai)}
                        </span>
                      </td>
                      <td style={{ padding: '12px', fontSize: '13px', color: '#666' }}>
                        {req.ghiChu || '—'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2>{isEditing ? '✏️ Chỉnh Sửa Vắc Xin' : '➕ Thêm Vắc Xin Mới'}</h2>
              <button className={styles.closeBtn} onClick={() => setShowModal(false)}>✕</button>
            </div>

            <div className={styles.modalBody}>
              <VaccineForm 
                vaccine={selectedVaccine}
                onSave={handleSaveVaccine}
                onCancel={() => setShowModal(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Form Component
interface VaccineFormProps {
  vaccine: Vaccine | null;
  onSave: (data: any) => void;
  onCancel: () => void;
}

const VaccineForm = ({ vaccine, onSave, onCancel }: VaccineFormProps) => {
  const [formData, setFormData] = useState(vaccine || {
    tenVacxin: '',
    soLo: '',
    hanSuDung: '',
    soLuongTonKho: 0,
    soLuongDaSuDung: 0,
    nhaSanXuat: '',
    xuatXu: '',
    noiBaoQuan: '',
    maNDK: '',
    giaBan: 0,
    giaNhap: 0,
    trangThai: 'conHan',
    tinhChatVacxin: '',
    duongDung: '',
    lieuDung: '',
    tuoiTiemToiThieu: 0,
    tuoiTiemKhongnguoi: 18,
    ghiChu: '',
    ngayNhap: new Date().toISOString().split('T')[0],
    nguoiNhap: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('soLuong') || name.includes('tuoi') || name.includes('gia') ? Number(value) : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label>Tên Vắc Xin *</label>
          <input 
            type="text" 
            name="tenVacxin" 
            value={formData.tenVacxin}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Số Lô *</label>
          <input 
            type="text" 
            name="soLo" 
            value={formData.soLo}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Hạn Sử Dụng *</label>
          <input 
            type="date" 
            name="hanSuDung" 
            value={formData.hanSuDung}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Số Lượng Tồn Kho *</label>
          <input 
            type="number" 
            name="soLuongTonKho" 
            value={formData.soLuongTonKho}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Số Lượng Đã Sử Dụng</label>
          <input 
            type="number" 
            name="soLuongDaSuDung" 
            value={formData.soLuongDaSuDung}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Nhà Sản Xuất *</label>
          <input 
            type="text" 
            name="nhaSanXuat" 
            value={formData.nhaSanXuat}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Xuất Xứ</label>
          <input 
            type="text" 
            name="xuatXu" 
            value={formData.xuatXu}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Nơi Bảo Quản *</label>
          <input 
            type="text" 
            name="noiBaoQuan" 
            value={formData.noiBaoQuan}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Mã NDK</label>
          <input 
            type="text" 
            name="maNDK" 
            value={formData.maNDK}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Giá Nhập *</label>
          <input 
            type="number" 
            name="giaNhap" 
            value={formData.giaNhap}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Giá Bán *</label>
          <input 
            type="number" 
            name="giaBan" 
            value={formData.giaBan}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Trạng Thái</label>
          <select name="trangThai" value={formData.trangThai} onChange={handleChange}>
            <option value="conHan">Còn Hạn</option>
            <option value="saptHet">Sắp Hết Hạn</option>
            <option value="hetHan">Hết Hạn</option>
            <option value="dung">Dừng Sử Dụng</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label>Tính Chất Vắc Xin</label>
          <input 
            type="text" 
            name="tinhChatVacxin" 
            value={formData.tinhChatVacxin}
            onChange={handleChange}
            placeholder="VD: Vacxin sống giảm độc lực"
          />
        </div>

        <div className={styles.formGroup}>
          <label>Đường Dùng</label>
          <input 
            type="text" 
            name="duongDung" 
            value={formData.duongDung}
            onChange={handleChange}
            placeholder="VD: Tiêm dưới da, Tiêm bắp, Uống"
          />
        </div>

        <div className={styles.formGroup}>
          <label>Liều Dùng</label>
          <input 
            type="text" 
            name="lieuDung" 
            value={formData.lieuDung}
            onChange={handleChange}
            placeholder="VD: 0.5 mL"
          />
        </div>

        <div className={styles.formGroup}>
          <label>Tuổi Tiêm Tối Thiểu</label>
          <input 
            type="number" 
            name="tuoiTiemToiThieu" 
            value={formData.tuoiTiemToiThieu}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Tuổi Tiêm Không Nên Vượt Quá</label>
          <input 
            type="number" 
            name="tuoiTiemKhongnguoi" 
            value={formData.tuoiTiemKhongnguoi}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Người Nhập</label>
          <input 
            type="text" 
            name="nguoiNhap" 
            value={formData.nguoiNhap}
            onChange={handleChange}
          />
        </div>

        <div className={styles.fullWidthGroup}>
          <label>Ghi Chú</label>
          <textarea 
            name="ghiChu" 
            value={formData.ghiChu}
            onChange={handleChange}
            rows={3}
          />
        </div>
      </div>

      <div className={styles.formActions}>
        <button type="button" className={styles.cancelBtn} onClick={onCancel}>
          Hủy
        </button>
        <button type="submit" className={styles.submitBtn}>
          {vaccine ? 'Cập Nhật' : 'Thêm Mới'}
        </button>
      </div>
    </form>
  );
};

export default VaccineManagement;
