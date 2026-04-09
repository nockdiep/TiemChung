import { FaShieldAlt, FaHeartbeat, FaUsers, FaClock } from 'react-icons/fa'
import styles from './Services.module.css'

interface Service {
  icon: React.ReactNode
  title: string
  description: string
}

export default function Services() {
  const services: Service[] = [
    {
      icon: <FaShieldAlt />,
      title: 'An Toàn 100%',
      description: 'Vắcxin được kiểm duyệt nghiêm ngặt, đạt chuẩn quốc tế'
    },
    {
      icon: <FaHeartbeat />,
      title: 'Tư Vấn Y Bác Sĩ',
      description: 'Đội ngũ chuyên gia sẵn sàng tư vấn trước và sau tiêm'
    },
    {
      icon: <FaUsers />,
      title: 'Dịch Vụ Gia Đình',
      description: 'Gói tiêm chủng toàn diện cho cả gia đình với giá ưu đãi'
    },
    {
      icon: <FaClock />,
      title: 'Lịch Linh Hoạt',
      description: 'Mở cửa từ sáng đến tối, thứ 7 và Chủ nhật'
    }
  ]

  return (
    <section id="services" className={styles.services}>
      <div className={styles.container}>
        <div className={styles.sectionTitle}>
          <h2>Dịch Vụ Chúng Tôi Cung Cấp</h2>
          <p>Tiêm chủng chuyên nghiệp với các dịch vụ toàn diện cho sức khỏe của bạn</p>
        </div>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.iconWrapper}>
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
