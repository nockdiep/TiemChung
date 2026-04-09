import { useState } from 'react'
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import styles from './Contact.module.css'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Contact form data:', formData)
    alert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ trả lời trong vòng 24 giờ.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.info}>
            <div className={styles.sectionTitle}>
              <h2>Liên Hệ Với Chúng Tôi</h2>
              <p>Nếu bạn có bất kỳ câu hỏi nào, hãy liên hệ với chúng tôi qua các kênh dưới đây</p>
            </div>

            <div className={styles.contactInfo}>
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <FaPhone />
                </div>
                <div>
                  <h4>Điện Thoại</h4>
                  <p>Hà Nội: 02X-XXXX-XXXX</p>
                  <p>TP HCM: 02X-XXXX-XXXX</p>
                  <p>Đà Nẵng: 02X-XXXX-XXXX</p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <FaEnvelope />
                </div>
                <div>
                  <h4>Email</h4>
                  <p>
                    <a href="mailto:info@tiemchungpro.vn">info@tiemchungpro.vn</a>
                  </p>
                  <p>
                    <a href="mailto:support@tiemchungpro.vn">support@tiemchungpro.vn</a>
                  </p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4>Địa Chỉ</h4>
                  <p>123 Phố Huế, Hai Bà Trưng, Hà Nội</p>
                  <p>456 Đ. Nguyễn Hữu Cảnh, Bình Thạnh, TP HCM</p>
                </div>
              </div>
            </div>

            <div className={styles.hours}>
              <h4>Giờ Làm Việc</h4>
              <ul>
                <li>Thứ 2 - Thứ 6: 8:00 - 18:00</li>
                <li>Thứ 7: 8:00 - 17:00</li>
                <li>Chủ Nhật: 9:00 - 16:00</li>
              </ul>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <h3>Gửi Tin Nhắn Cho Chúng Tôi</h3>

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
              <label htmlFor="subject">Tiêu Đề *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Tiêu đề của tin nhắn"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message">Tin Nhắn *</label>
              <textarea
                id="message"
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Viết tin nhắn của bạn tại đây"
                rows={5}
              />
            </div>

            <button type="submit" className={styles.submitBtn}>
              Gửi Tin Nhắn
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
