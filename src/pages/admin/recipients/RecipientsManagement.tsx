import { useMemo, useState } from 'react'
import { FaPlus, FaSearch, FaPhone, FaTransgender } from 'react-icons/fa'
import { useAuth } from '../../../contexts/AuthContext'
import { filterRecordsForGuardian } from '../../../utils/guardianAccess'
import styles from './RecipientsManagement.module.css'

type RecipientStatus = 'Đang theo dõi' | 'Đã đủ mũi'

interface Recipient {
  id: number
  madoituong: string
  name: string
  dob: string
  gender: 'Nam' | 'Nữ' | 'Khác'
  phone: string
  address: string
  status: RecipientStatus
  caregiver?: string
  guardianAccountId?: string
  guardianPhone?: string
}

const seedRecipients: Recipient[] = [
  {
    id: 1,
    madoituong: 'DTM001',
    name: 'Nguyễn Văn An',
    dob: '2020-06-15',
    gender: 'Nam',
    phone: '0912 345 678',
    address: 'Hoàn Kiếm, Hà Nội',
    status: 'Đang theo dõi',
    caregiver: 'Trần Thị Bình',
    guardianAccountId: 'GH001',
    guardianPhone: '0987654321'
  },
  {
    id: 2,
    madoituong: 'DTM002',
    name: 'Trần Thị Linh',
    dob: '2021-03-22',
    gender: 'Nữ',
    phone: '0934 567 891',
    address: 'Ba Đình, Hà Nội',
    status: 'Đang theo dõi',
    caregiver: 'Vũ Thị Lan',
    guardianAccountId: 'GH002',
    guardianPhone: '0945123456'
  },
  {
    id: 3,
    madoituong: 'DTM003',
    name: 'Phạm Văn Mạnh',
    dob: '2019-11-08',
    gender: 'Nam',
    phone: '0923 456 789',
    address: 'Quận 1, TP.HCM',
    status: 'Đã đủ mũi',
    caregiver: 'Lý Thị Hoa',
    guardianAccountId: 'GH003',
    guardianPhone: '0903456789'
  }
]

const statusOptions: RecipientStatus[] = ['Đang theo dõi', 'Đã đủ mũi']

const emptyRecipient: Recipient = {
  id: 0,
  madoituong: '',
  name: '',
  dob: '',
  gender: 'Nam',
  phone: '',
  address: '',
  status: 'Đang theo dõi',
  caregiver: ''
}

export default function RecipientsManagement() {
  const { user } = useAuth()
  const [recipients, setRecipients] = useState<Recipient[]>(seedRecipients)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'Tất cả' | RecipientStatus>('Tất cả')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogMode, setDialogMode] = useState<'add' | 'edit'>('add')
  const [form, setForm] = useState<Recipient>(emptyRecipient)
  const [deleteTarget, setDeleteTarget] = useState<Recipient | null>(null)
  const isGuardian = user?.vaitro === 'Giamho'

  const visibleRecipients = useMemo(() => {
    return filterRecordsForGuardian(recipients, user) as Recipient[]
  }, [recipients, user])

  const filtered = useMemo(() => {
    return visibleRecipients.filter((r) => {
      const term = search.toLowerCase()
      const matchesSearch = r.name.toLowerCase().includes(term) || r.madoituong.toLowerCase().includes(term) || r.address.toLowerCase().includes(term)
      const matchesStatus = statusFilter === 'Tất cả' ? true : r.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [visibleRecipients, search, statusFilter])

  const getNextRecipientCode = (list: Recipient[]) => {
    const maxCode = list.reduce((max, r) => {
      if (!r.madoituong.startsWith('DTM')) return max
      const num = Number(r.madoituong.replace('DTM', ''))
      return Number.isNaN(num) ? max : Math.max(max, num)
    }, 0)

    return `DTM${String(maxCode + 1).padStart(3, '0')}`
  }

  const openAdd = () => {
    if (isGuardian) return

    setDialogMode('add')
    setForm({
      ...emptyRecipient,
      id: Date.now(),
      madoituong: getNextRecipientCode(recipients)
    })
    setDialogOpen(true)
  }

  const openEdit = (r: Recipient) => {
    if (isGuardian) return

    setDialogMode('edit')
    setForm({ ...r })
    setDialogOpen(true)
  }

  const closeDialog = () => setDialogOpen(false)

  const save = () => {
    if (isGuardian) return

    if (!form.name.trim()) return

    const payload = {
      ...form,
      madoituong: form.madoituong || getNextRecipientCode(recipients)
    }

    if (dialogMode === 'add') {
      setRecipients((prev) => [...prev, payload])
    } else {
      setRecipients((prev) => prev.map((r) => (r.id === form.id ? payload : r)))
    }
    setDialogOpen(false)
  }

  const confirmDelete = () => {
    if (isGuardian) return

    if (!deleteTarget) return
    setRecipients((prev) => prev.filter((r) => r.id !== deleteTarget.id))
    setDeleteTarget(null)
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <p className={styles.kicker}>Quản lý hồ sơ tiêm chủng</p>
          <h1>Người tiêm</h1>
          <p className={styles.subtitle}>Lưu thông tin người tiêm, liên hệ và tình trạng tiêm.</p>
        </div>
        {!isGuardian && (
          <div className={styles.actions}>
            <button className={styles.primaryBtn} onClick={openAdd}>
              <FaPlus /> Thêm người tiêm
            </button>
          </div>
        )}
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <FaSearch />
          <input
            placeholder="Tìm tên, mã đối tượng, địa chỉ..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as RecipientStatus | 'Tất cả')}>
          <option value="Tất cả">Tất cả trạng thái</option>
          {statusOptions.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className={styles.listWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Đối tượng</th>
              <th>Ngày sinh</th>
              <th>Giới tính</th>
              <th>Liên hệ</th>
              <th>Địa chỉ</th>
              <th>Trạng thái</th>
              <th>Hộ lý</th>
              <th style={{ width: 120 }}>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={8} className={styles.empty}>Không có dữ liệu phù hợp</td></tr>
            )}
            {filtered.map((r) => (
              <tr key={r.id}>
                <td>
                  <p className={styles.bold}>{r.name}</p>
                  <p className={styles.muted}>Mã: {r.madoituong}</p>
                </td>
                <td>{r.dob}</td>
                <td><span className={styles.chip}><FaTransgender /> {r.gender}</span></td>
                <td>
                  <div className={styles.contact}><FaPhone /> {r.phone}</div>
                </td>
                <td>{r.address}</td>
                <td>
                  <span className={
                    r.status === 'Đã đủ mũi' ? styles.badgeSuccess :
                    styles.badgeInfo
                  }>
                    {r.status}
                  </span>
                </td>
                <td>{r.caregiver || '—'}</td>
                <td>
                  {!isGuardian ? (
                    <div className={styles.rowActions}>
                      <button className={styles.iconBtn} onClick={() => openEdit(r)} title="Sửa">✏️</button>
                      <button className={styles.iconBtnDanger} onClick={() => setDeleteTarget(r)} title="Xoá">🗑️</button>
                    </div>
                  ) : (
                    <span className={styles.muted}>Chỉ xem</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {dialogOpen && !isGuardian && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h3>{dialogMode === 'add' ? 'Thêm người tiêm' : 'Cập nhật thông tin'}</h3>
              <button className={styles.closeBtn} onClick={closeDialog}>×</button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.formGrid}>
                <label>Mã đối tượng
                  <input value={form.madoituong} readOnly />
                </label>
                <label>Họ và tên
                  <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
                </label>
                <label>Ngày sinh
                  <input type="date" value={form.dob} onChange={(e) => setForm((p) => ({ ...p, dob: e.target.value }))} />
                </label>
                <label>Giới tính
                  <select value={form.gender} onChange={(e) => setForm((p) => ({ ...p, gender: e.target.value as Recipient['gender'] }))}>
                    <option value="Nam">Nam</option>
                    <option value="Nữ">Nữ</option>
                    <option value="Khác">Khác</option>
                  </select>
                </label>
                <label>Số điện thoại
                  <input value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
                </label>
                <label>Địa chỉ
                  <input value={form.address} onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))} />
                </label>
                <label>Trạng thái
                  <select value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value as RecipientStatus }))}>
                    {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </label>
                <label>Hộ lý / Người chăm sóc
                  <input value={form.caregiver} onChange={(e) => setForm((p) => ({ ...p, caregiver: e.target.value }))} placeholder="Tên người chăm sóc" />
                </label>
              </div>
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.secondaryBtn} onClick={closeDialog}>Hủy</button>
              <button className={styles.saveBtn} onClick={save} disabled={!form.name.trim()}>
                {dialogMode === 'add' ? 'Thêm mới' : 'Lưu thay đổi'}
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && !isGuardian && (
        <div className={styles.modalOverlay}>
          <div className={styles.confirmBox}>
            <h3>Xoá người tiêm?</h3>
            <p>Bạn chắc chắn muốn xoá <strong>{deleteTarget.name}</strong> khỏi danh sách?</p>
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
