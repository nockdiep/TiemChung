import { useState } from 'react'
import { FaTimes } from 'react-icons/fa'
import styles from './Booking.module.css'

interface BookingProps {
  onClose: () => void
}

export default function Booking({ onClose }: BookingProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    location: '',
    vaccineType: '',
    notes: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Booking data:', formData)
    alert('Đặt lịch thành công! Chúng tôi sẽ liên hệ lại với bạn trong 24 giờ.')
    onClose()
  }

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>Đặt Lịch Tiêm Chủng</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            <FaTimes size={24} />
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.grid}>
            <div className={styles.formGroup}>
              <label htmlFor="name">Họ Tên *</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Nhập họ tên của bạn"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="phone">Số Điện Thoại *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="0123456789"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="email@example.com"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="location">Chi Nhánh *</label>
              <select
                id="location"
                name="location"
                required
                value={formData.location}
                onChange={handleChange}
              >
                <option value="">Chọn chi nhánh</option>
                <option value="hanoi">Hà Nội</option>
                <option value="hcm">TP HCM</option>
                <option value="danang">Đà Nẵng</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="date">Ngày Tiêm *</label>
              <input
                type="date"
                id="date"
                name="date"
                required
                value={formData.date}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="time">Giờ Tiêm *</label>
              <select
                id="time"
                name="time"
                required
                value={formData.time}
                onChange={handleChange}
              >
                <option value="">Chọn giờ</option>
                <option value="08:00">08:00</option>
                <option value="09:00">09:00</option>
                <option value="10:00">10:00</option>
                <option value="14:00">14:00</option>
                <option value="15:00">15:00</option>
                <option value="16:00">16:00</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="vaccineType">Loại Vắcxin *</label>
              <select
                id="vaccineType"
                name="vaccineType"
                required
                value={formData.vaccineType}
                onChange={handleChange}
              >
                <option value="">Chọn loại vắcxin</option>
                <option value="sơ sinh">Sơ sinh</option>
                <option value="trẻ nhỏ">Trẻ nhỏ</option>
                <option value="trẻ em">Trẻ em</option>
                <option value="người lớn">Người lớn</option>
                <option value="cao tuổi">Cao tuổi</option>
              </select>
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label htmlFor="notes">Ghi Chú</label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Thêm thông tin hoặc câu hỏi khác (tùy chọn)"
                rows={4}
              />
            </div>
          </div>

          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Hủy
            </button>
            <button type="submit" className={styles.submitBtn}>
              Đặt Lịch Ngay
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
