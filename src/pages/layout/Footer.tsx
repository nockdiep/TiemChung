import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa'
import styles from './Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.section}>
            <h4>Về Chúng Tôi</h4>
            <p>
              Tiêm Chủng  là trung tâm tiêm chủng hàng đầu tại Việt Nam với hơn 15 năm kinh
              nghiệm, chuyên cung cấp các dịch vụ tiêm chủng an toàn và chất lượng cao.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink} title="Facebook">
                <FaFacebook />
              </a>
              <a href="#" className={styles.socialLink} title="Twitter">
                <FaTwitter />
              </a>
              <a href="#" className={styles.socialLink} title="Instagram">
                <FaInstagram />
              </a>
              <a href="#" className={styles.socialLink} title="LinkedIn">
                <FaLinkedin />
              </a>
            </div>
          </div>

          <div className={styles.section}>
            <h4>Liên Kết Nhanh</h4>
            <ul>
              <li>
                <a href="#hero">Trang Chủ</a>
              </li>
              <li>
                <a href="#services">Dịch Vụ</a>
              </li>
              <li>
                <a href="#vaccines">Vắcxin</a>
              </li>
              <li>
                <a href="#schedule">Thời Gian</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
              <li>
                <a href="#contact">Liên Hệ</a>
              </li>
            </ul>
          </div>

          <div className={styles.section}>
            <h4>Dịch Vụ</h4>
            <ul>
              <li>
                <a href="#">Tiêm Chủng Sơ Sinh</a>
              </li>
              <li>
                <a href="#">Tiêm Chủng Trẻ Em</a>
              </li>
              <li>
                <a href="#">Tiêm Chủng Người Lớn</a>
              </li>
              <li>
                <a href="#">Tiêm Du Lịch</a>
              </li>
              <li>
                <a href="#">Tư Vấn Y Bác Sĩ</a>
              </li>
            </ul>
          </div>

          <div className={styles.section}>
            <h4>Chính Sách</h4>
            <ul>
              <li>
                <a href="#">Chính Sách Riêng Tư</a>
              </li>
              <li>
                <a href="#">Điều Khoản Sử Dụng</a>
              </li>
              <li>
                <a href="#">Chính Sách Hoàn Trả</a>
              </li>
              <li>
                <a href="#">Câu Hỏi Thường Gặp</a>
              </li>
              <li>
                <a href="#">Liên Hệ Hỗ Trợ</a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.bottomBar}>
          <p>© {currentYear} Tiêm Chủng . Bảo lưu mọi quyền. Thiết kế bởi Modern Tech</p>
          <div className={styles.bottomLinks}>
            <a href="#">Sitemap</a>
            <a href="#">Báo Cáo Lỗi</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
