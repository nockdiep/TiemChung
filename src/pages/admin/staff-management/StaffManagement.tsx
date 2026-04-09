import { useMemo, useState } from 'react'
import { FaPlus, FaSearch, FaUserMd, FaEdit, FaTrash, FaPhone, FaEnvelope } from 'react-icons/fa'
import styles from './StaffManagement.module.css'

type StaffRole = 'Bác sĩ' | 'Điều dưỡng' | 'Dược sĩ' | 'Kỹ thuật' | 'Hành chính'
type StaffStatus = 'Đang làm' | 'Tạm nghỉ'

interface Staff {
  id: number
  name: string
  role: StaffRole
  department: string
  phone: string
  email: string
  shift: string
  status: StaffStatus
}

interface StaffManagementProps {
  canManage?: boolean
}

const roleOptions: StaffRole[] = ['Bác sĩ', 'Điều dưỡng', 'Dược sĩ', 'Kỹ thuật', 'Hành chính']
const statusOptions: StaffStatus[] = ['Đang làm', 'Tạm nghỉ']

const seedStaff: Staff[] = [
  {
    id: 1,
    name: 'BS. Nguyễn Thị Hương',
    role: 'Bác sĩ',
    department: 'Nhi khoa',
    phone: '0903 123 456',
    email: 'huong.nguyen@tiemchung.vn',
    shift: 'Sáng | Thứ 2,4,6',
    status: 'Đang làm'
  },
  {
    id: 2,
    name: 'ĐD. Trần Văn Minh',
    role: 'Điều dưỡng',
    department: 'Tiêm chủng',
    phone: '0911 888 222',
    email: 'minh.tran@tiemchung.vn',
    shift: 'Cả ngày | Thứ 3,5,7',
    status: 'Đang làm'
  },
  {
    id: 3,
    name: 'DS. Lê Thị Bích',
    role: 'Dược sĩ',
    department: 'Kho vắc xin',
    phone: '0987 333 444',
    email: 'bich.le@tiemchung.vn',
    shift: 'Sáng | Thứ 2-6',
    status: 'Tạm nghỉ'
  },
  {
    id: 4,
    name: 'KS. Phạm Quốc Huy',
    role: 'Kỹ thuật',
    department: 'Thiết bị lạnh',
    phone: '0902 555 999',
    email: 'huy.pham@tiemchung.vn',
    shift: 'Chiều | Thứ 2-6',
    status: 'Đang làm'
  }
]

const emptyStaff: Staff = {
  id: 0,
  name: '',
  role: 'Bác sĩ',
  department: '',
  phone: '',
  email: '',
  shift: '',
  status: 'Đang làm'
}

export default function StaffManagement({ canManage = true }: StaffManagementProps) {
  const [staffs, setStaffs] = useState<Staff[]>(seedStaff)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState<'Tất cả' | StaffRole>('Tất cả')
  const [statusFilter, setStatusFilter] = useState<'Tất cả' | StaffStatus>('Tất cả')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogMode, setDialogMode] = useState<'add' | 'edit'>('add')
  const [form, setForm] = useState<Staff>(emptyStaff)
  const [deleteTarget, setDeleteTarget] = useState<Staff | null>(null)

  const filteredStaffs = useMemo(() => {
    return staffs.filter((s) => {
      const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.department.toLowerCase().includes(search.toLowerCase())
      const matchesRole = roleFilter === 'Tất cả' ? true : s.role === roleFilter
      const matchesStatus = statusFilter === 'Tất cả' ? true : s.status === statusFilter
      return matchesSearch && matchesRole && matchesStatus
    })
  }, [staffs, search, roleFilter, statusFilter])

  const workingCount = staffs.filter((s) => s.status === 'Đang làm').length
  const leaveCount = staffs.length - workingCount

  const openAddDialog = () => {
    setDialogMode('add')
    setForm({ ...emptyStaff, id: Date.now() })
    setDialogOpen(true)
  }

  const openEditDialog = (staff: Staff) => {
    setDialogMode('edit')
    setForm({ ...staff })
    setDialogOpen(true)
  }

  const closeDialog = () => setDialogOpen(false)

  const handleSave = () => {
    if (!form.name.trim()) return

    if (dialogMode === 'add') {
      setStaffs((prev) => [...prev, form])
    } else {
      setStaffs((prev) => prev.map((s) => (s.id === form.id ? form : s)))
    }

    setDialogOpen(false)
  }

  const handleDelete = () => {
    if (!deleteTarget) return
    setStaffs((prev) => prev.filter((s) => s.id !== deleteTarget.id))
    setDeleteTarget(null)
  }

  const statusBadge = (status: StaffStatus) => (
    <span className={status === 'Đang làm' ? styles.badgeActive : styles.badgeIdle}>{status}</span>
  )

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <p className={styles.kicker}>Quản trị nhân sự</p>
          <h1>Nhân viên y tế</h1>
          <p className={styles.subtitle}>Theo dõi tình trạng nhân viên, lịch trực và thông tin liên hệ.</p>
        </div>
        <div className={styles.stats}> 
          <div className={styles.statCard}>
            <div className={styles.statIcon}>👥</div>
            <div>
              <p className={styles.statLabel}>Tổng nhân viên</p>
              <h3>{staffs.length}</h3>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>✅</div>
            <div>
              <p className={styles.statLabel}>Đang làm</p>
              <h3>{workingCount}</h3>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>⏳</div>
            <div>
              <p className={styles.statLabel}>Tạm nghỉ</p>
              <h3>{leaveCount}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <FaSearch />
          <input
            type="text"
            placeholder="Tìm tên, khoa/phòng..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className={styles.filters}>
          <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value as StaffRole | 'Tất cả')}>
            <option value="Tất cả">Tất cả chức vụ</option>
            {roleOptions.map((role) => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as StaffStatus | 'Tất cả')}>
            <option value="Tất cả">Tất cả trạng thái</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>

        {canManage && (
          <button className={styles.primaryBtn} onClick={openAddDialog}>
            <FaPlus /> Thêm nhân viên
          </button>
        )}
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Nhân viên</th>
              <th>Chức vụ</th>
              <th>Khoa/Phòng</th>
              <th>Lịch trực</th>
              <th>Trạng thái</th>
              <th>Liên hệ</th>
              <th style={{ width: 120 }}>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {filteredStaffs.length === 0 && (
              <tr>
                <td colSpan={7} className={styles.empty}>Không tìm thấy nhân viên phù hợp</td>
              </tr>
            )}

            {filteredStaffs.map((staff) => (
              <tr key={staff.id}>
                <td className={styles.staffName}>
                  <div className={styles.avatar}><FaUserMd /></div>
                  <div>
                    <p className={styles.name}>{staff.name}</p>
                    <p className={styles.meta}>{staff.email}</p>
                  </div>
                </td>
                <td>{staff.role}</td>
                <td>{staff.department}</td>
                <td>{staff.shift}</td>
                <td>{statusBadge(staff.status)}</td>
                <td>
                  <div className={styles.contactLine}><FaPhone /> {staff.phone}</div>
                  <div className={styles.contactLine}><FaEnvelope /> {staff.email}</div>
                </td>
                <td>
                  <div className={styles.actions}>
                    <button
                      className={styles.iconBtn}
                      title="Sửa"
                      onClick={() => openEditDialog(staff)}
                      disabled={!canManage}
                    >
                      <FaEdit />
                    </button>
                    <button
                      className={styles.iconBtnDanger}
                      title="Xoá"
                      onClick={() => setDeleteTarget(staff)}
                      disabled={!canManage}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {dialogOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h3>{dialogMode === 'add' ? 'Thêm nhân viên' : 'Cập nhật nhân viên'}</h3>
              <button className={styles.closeBtn} onClick={closeDialog}>×</button>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.formGrid}>
                <label>
                  Họ và tên
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Ví dụ: BS. Nguyễn Thị Hương"
                  />
                </label>

                <label>
                  Chức vụ
                  <select value={form.role} onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value as StaffRole }))}>
                    {roleOptions.map((role) => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Khoa/Phòng
                  <input
                    type="text"
                    value={form.department}
                    onChange={(e) => setForm((prev) => ({ ...prev, department: e.target.value }))}
                    placeholder="Nhi, Tiêm chủng, Kho vắc xin..."
                  />
                </label>

                <label>
                  Số điện thoại
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="090x xxx xxx"
                  />
                </label>

                <label>
                  Email
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="ten@tiemchung.vn"
                  />
                </label>

                <label>
                  Lịch trực
                  <input
                    type="text"
                    value={form.shift}
                    onChange={(e) => setForm((prev) => ({ ...prev, shift: e.target.value }))}
                    placeholder="Ví dụ: Sáng | Thứ 2,4,6"
                  />
                </label>

                <label>
                  Trạng thái
                  <select value={form.status} onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as StaffStatus }))}>
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <button className={styles.secondaryBtn} onClick={closeDialog}>Hủy</button>
              <button className={styles.saveBtn} onClick={handleSave} disabled={!form.name.trim()}>
                {dialogMode === 'add' ? 'Thêm mới' : 'Lưu thay đổi'}
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className={styles.modalOverlay}>
          <div className={styles.confirmBox}>
            <h3>Xoá nhân viên?</h3>
            <p>Bạn có chắc muốn xoá <strong>{deleteTarget.name}</strong> khỏi danh sách?</p>
            <div className={styles.confirmActions}>
              <button className={styles.secondaryBtn} onClick={() => setDeleteTarget(null)}>Hủy</button>
              <button className={styles.deleteBtn} onClick={handleDelete}>Xoá</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
