import { FaCheck } from 'react-icons/fa'
import styles from './Vaccines.module.css'

interface Vaccine {
  name: string
  age: string
  description: string
  price: string
}

export default function Vaccines() {
  const vaccines: Vaccine[] = [
    {
      name: 'Sơ sinh',
      age: '0-6 tháng',
      description: 'Vaccine phòng các bệnh nguy hiểm cho trẻ sơ sinh',
      price: 'Miễn Phí'
    },
    {
      name: 'Trẻ nhỏ',
      age: '6 tháng - 3 tuổi',
      description: 'Lịch tiêm chủng đầy đủ cho giai đoạn phát triển quan trọng',
      price: 'Miễn Phí'
    },
    {
      name: 'Trẻ em',
      age: '4-15 tuổi',
      description: 'Vaccine phòng bệnh cho trẻ em trong độ tuổi học tập',
      price: 'Miễn Phí'
    },
    {
      name: 'Người lớn',
      age: '16-60 tuổi',
      description: 'Vaccine dự phòng bệnh cho người lớn và dân văn phòng',
      price: 'Miễn Phí'
    },
    {
      name: 'Cao tuổi',
      age: '60+ tuổi',
      description: 'Vaccine nâng cao miễn dịch cho người cao tuổi',
      price: 'Miễn Phí'
    },
    {
      name: 'Du lịch',
      age: 'Mọi lứa tuổi',
      description: 'Gói vaccine du lịch ngoài nước đầy đủ',
      price: 'Miễn Phí'
    }
  ]

  return (
    <section id="vaccines" className={styles.vaccines}>
      <div className={styles.container}>
        <div className={styles.sectionTitle}>
          <h2>Các Gói Vaccine Chúng Tôi Cung Cấp</h2>
          <p>Danh sách đầy đủ các loại vaccine chất lượng cao, đảm bảo hiệu quả</p>
        </div>

        <div className={styles.grid}>
          {vaccines.map((vaccine, index) => (
            <div key={index} className={styles.vaccineCard}>
              <div className={styles.header}>
                <h3>{vaccine.name}</h3>
                <span className={styles.age}>{vaccine.age}</span>
              </div>
              <p className={styles.description}>{vaccine.description}</p>
              <div className={styles.features}>
                <div className={styles.feature}>
                  <FaCheck className={styles.checkIcon} />
                  <span>Vắcxin chính hãng</span>
                </div>
                <div className={styles.feature}>
                  <FaCheck className={styles.checkIcon} />
                  <span>Bác sĩ tư vấn</span>
                </div>
                <div className={styles.feature}>
                  <FaCheck className={styles.checkIcon} />
                  <span>Hướng dẫn sau tiêm</span>
                </div>
              </div>
              <div className={styles.footer}>
                <span className={styles.price}>{vaccine.price}</span>
                <button className={styles.selectBtn}>Chọn Gói</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
