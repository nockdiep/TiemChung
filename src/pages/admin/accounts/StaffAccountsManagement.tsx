import { useMemo, useState } from 'react'
import { FaPlus, FaSearch, FaPhone, FaEnvelope, FaLockOpen, FaLock } from 'react-icons/fa'
import styles from './StaffAccountsManagement.module.css'

type Role = 'Bác sĩ' | 'Điều dưỡng' | 'Quản trị'
type AccountStatus = 'Hoạt động' | 'Khoá'

interface StaffAccount {
  id: number
  username: string
  fullName: string
  role: Role
  department: string
  phone: string
  email: string
  status: AccountStatus
  lastActive: string
  createdAt: string
}

const roleOptions: Role[] = ['Bác sĩ', 'Điều dưỡng', 'Quản trị']
const statusOptions: AccountStatus[] = ['Hoạt động', 'Khoá']

const seedAccounts: StaffAccount[] = [
  {
    id: 1,
    username: 'bs.huong',
    fullName: 'BS. Nguyễn Thị Hương',
    role: 'Bác sĩ',
    department: 'Nhi khoa',
    phone: '0903 123 456',
    email: 'huong.nguyen@tiemchung.vn',
    status: 'Hoạt động',
    lastActive: '2026-03-30 09:12',
    createdAt: '2025-08-12'
  },
  {
    id: 2,
    username: 'dd.tranminh',
    fullName: 'ĐD. Trần Văn Minh',
    role: 'Điều dưỡng',
    department: 'Tiêm chủng',
    phone: '0911 888 222',
    email: 'minh.tran@tiemchung.vn',
    status: 'Hoạt động',
    lastActive: '2026-03-31 16:45',
    createdAt: '2025-11-02'
  },
  {
    id: 3,
    username: 'admin',
    fullName: 'Quản trị hệ thống',
    role: 'Quản trị',
    department: 'IT',
    phone: '0989 000 111',
    email: 'admin@tiemchung.vn',
    status: 'Hoạt động',
    lastActive: '2026-04-01 08:05',
    createdAt: '2025-01-01'
  }
]

const emptyAccount: StaffAccount = {
  id: 0,
  username: '',
  fullName: '',
  role: 'Bác sĩ',
  department: '',
  phone: '',
  email: '',
  status: 'Hoạt động',
  lastActive: '',
  createdAt: ''
}

export default function StaffAccountsManagement() {
  const [accounts, setAccounts] = useState<StaffAccount[]>(seedAccounts)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState<'Tất cả' | Role>('Tất cả')
  const [statusFilter, setStatusFilter] = useState<'Tất cả' | AccountStatus>('Tất cả')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogMode, setDialogMode] = useState<'add' | 'edit'>('add')
  const [form, setForm] = useState<StaffAccount>(emptyAccount)
  const [deleteTarget, setDeleteTarget] = useState<StaffAccount | null>(null)

  const filtered = useMemo(() => {
    const term = search.toLowerCase()
    return accounts.filter((acc) => {
      const matchesSearch =
        acc.username.toLowerCase().includes(term) ||
        acc.fullName.toLowerCase().includes(term) ||
        acc.department.toLowerCase().includes(term)
      const matchesRole = roleFilter === 'Tất cả' ? true : acc.role === roleFilter
      const matchesStatus = statusFilter === 'Tất cả' ? true : acc.status === statusFilter
      return matchesSearch && matchesRole && matchesStatus
    })
  }, [accounts, search, roleFilter, statusFilter])

  const openAdd = () => {
    setDialogMode('add')
    setForm({ ...emptyAccount, id: Date.now(), createdAt: new Date().toISOString().slice(0, 10) })
    setDialogOpen(true)
  }

  const openEdit = (acc: StaffAccount) => {
    setDialogMode('edit')
    setForm({ ...acc })
    setDialogOpen(true)
  }

  const closeDialog = () => setDialogOpen(false)

  const save = () => {
    if (!form.username.trim() || !form.fullName.trim()) return
    if (dialogMode === 'add') {
      setAccounts((prev) => [...prev, form])
    } else {
      setAccounts((prev) => prev.map((a) => (a.id === form.id ? form : a)))
    }
    setDialogOpen(false)
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    setAccounts((prev) => prev.filter((a) => a.id !== deleteTarget.id))
    setDeleteTarget(null)
  }

  const statusBadge = (status: AccountStatus) => {
    if (status === 'Hoạt động') return <span className={styles.badgeActive}><FaLockOpen /> Hoạt động</span>
    return <span className={styles.badgeLocked}><FaLock /> Khoá</span>
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <p className={styles.kicker}>Bảo mật & phân quyền</p>
          <h1>Tài khoản nhân viên</h1>
          <p className={styles.subtitle}>Quản lý tài khoản bác sĩ, điều dưỡng và quản trị.</p>
        </div>
        <button className={styles.primaryBtn} onClick={openAdd}>
          <FaPlus /> Tạo tài khoản
        </button>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <FaSearch />
          <input
            placeholder="Tìm tài khoản, tên, bộ phận..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className={styles.filters}>
          <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value as Role | 'Tất cả')}>
            <option value="Tất cả">Tất cả vai trò</option>
            {roleOptions.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as AccountStatus | 'Tất cả')}>
            <option value="Tất cả">Tất cả trạng thái</option>
            {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Tài khoản</th>
              <th>Họ tên</th>
              <th>Vai trò</th>
              <th>Bộ phận</th>
              <th>Liên hệ</th>
              <th>Trạng thái</th>
              <th>Hoạt động</th>
              <th style={{ width: 130 }}>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={8} className={styles.empty}>Không có kết quả</td></tr>
            )}

            {filtered.map((acc) => (
              <tr key={acc.id}>
                <td>
                  <p className={styles.bold}>@{acc.username}</p>
                  <p className={styles.muted}>Tạo: {acc.createdAt}</p>
                </td>
                <td>{acc.fullName}</td>
                <td>{acc.role}</td>
                <td>{acc.department}</td>
                <td>
                  <div className={styles.contact}><FaPhone /> {acc.phone}</div>
                  <div className={styles.contact}><FaEnvelope /> {acc.email}</div>
                </td>
                <td>{statusBadge(acc.status)}</td>
                <td>
                  <p className={styles.muted}>{acc.lastActive || '—'}</p>
                </td>
                <td>
                  <div className={styles.rowActions}>
                    <button className={styles.iconBtn} onClick={() => openEdit(acc)} title="Sửa">✏️</button>
                    <button className={styles.iconBtnDanger} onClick={() => setDeleteTarget(acc)} title="Xoá">🗑️</button>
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
              <h3>{dialogMode === 'add' ? 'Tạo tài khoản mới' : 'Cập nhật tài khoản'}</h3>
              <button className={styles.closeBtn} onClick={closeDialog}>×</button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.formGrid}>
                <label>Tài khoản (username)
                  <input value={form.username} onChange={(e) => setForm((p) => ({ ...p, username: e.target.value }))} />
                </label>
                <label>Họ và tên
                  <input value={form.fullName} onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))} />
                </label>
                <label>Vai trò
                  <select value={form.role} onChange={(e) => setForm((p) => ({ ...p, role: e.target.value as Role }))}>
                    {roleOptions.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                </label>
                <label>Bộ phận / Khoa
                  <input value={form.department} onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))} />
                </label>
                <label>Số điện thoại
                  <input value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
                </label>
                <label>Email
                  <input type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
                </label>
                <label>Trạng thái
                  <select value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value as AccountStatus }))}>
                    {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </label>
                <label>Hoạt động gần nhất
                  <input value={form.lastActive} onChange={(e) => setForm((p) => ({ ...p, lastActive: e.target.value }))} placeholder="YYYY-MM-DD HH:mm" />
                </label>
              </div>
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.secondaryBtn} onClick={closeDialog}>Hủy</button>
              <button className={styles.saveBtn} onClick={save} disabled={!form.username.trim() || !form.fullName.trim()}>
                {dialogMode === 'add' ? 'Tạo tài khoản' : 'Lưu thay đổi'}
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className={styles.modalOverlay}>
          <div className={styles.confirmBox}>
            <h3>Xoá tài khoản?</h3>
            <p>Bạn chắc chắn muốn xoá <strong>@{deleteTarget.username}</strong>?</p>
            <div className={styles.confirmActions}>
              <button className={styles.secondaryBtn} onClick={() => setDeleteTarget(null)}>Hủy</button>
              <button className={styles.deleteBtn} onClick={confirmDelete}>Xoá</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
