import { FaArrowRight } from 'react-icons/fa'
import styles from './Hero.module.css'
import heroImage from '../../img/hero.png'

interface HeroProps {
  onBookingClick: () => void
}

export default function Hero({ onBookingClick }: HeroProps) {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.background}>
        <div className={styles.blob1}></div>
        <div className={styles.blob2}></div>
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Bảo Vệ Sức Khỏe Của <span>Bạn & Gia Đình</span>
          </h1>
          <p className={styles.subtitle}>
            Tiêm chủng an toàn và hiệu quả tại Trung tâm Tiêm Chủng  với đội ngũ y bác sĩ
            chuyên nghiệp, trang thiết bị hiện đại
          </p>

          <div className={styles.cta}>
            <button className={styles.primaryBtn} onClick={onBookingClick}>
              Đặt Lịch Ngay <FaArrowRight />
            </button>
            <button className={styles.secondaryBtn}>
              Tìm Hiểu Thêm
            </button>
          </div>

          <div className={styles.stats}>
            <div>
              <h3>50k+</h3>
              <p>Khách hàng hài lòng</p>
            </div>
            <div>
              <h3>15+</h3>
              <p>Năm kinh nghiệm</p>
            </div>
            <div>
              <h3>100%</h3>
              <p>An toàn & Vô trùng</p>
            </div>
          </div>
        </div>

        <div className={styles.illustration}>
          <div className={styles.imageWrapper}>
            <img 
              src={heroImage} 
              alt="Hero - Tiêm chủng an toàn" 
              className={styles.heroImage}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
