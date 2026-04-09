import { FaStar } from 'react-icons/fa'
import styles from './Testimonials.module.css'

interface Testimonial {
  name: string
  role: string
  content: string
  rating: number
  avatar: string
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      name: 'Nguyễn Thị Hương',
      role: 'Mẹ của hai con',
      content: 'Tôi rất hài lòng với dịch vụ tiêm chủng tại đây. Đội ngũ bác sĩ rất chuyên nghiệp và tận tâm với những đứa trẻ.',
      rating: 5,
      avatar: '👩‍🦰'
    },
    {
      name: 'Trần Văn Minh',
      role: 'Doanh nhân',
      content: 'Lịch làm việc linh hoạt, giá cả hợp lý và dịch vụ chất lượng cao. Tôi đã giới thiệu cho nhiều bạn bè của mình.',
      rating: 5,
      avatar: '👨‍💼'
    },
    {
      name: 'Phạm Hà Anh',
      role: 'Sinh viên',
      content: 'Mình tiêm cu vi bên này, an toàn và không mấy đau. Bác sĩ rất kỹ lưỡng trong quá trình tư vấn trước tiêm.',
      rating: 5,
      avatar: '👩‍🎓'
    },
    {
      name: 'Đặng Minh Tuấn',
      role: 'Kỹ sư',
      content: 'Quy trình tiêm chủng rõ ràng, vô trùng cao. Cảm thấy yên tâm khi chọn tiêm tại Tiêm Chủng .',
      rating: 5,
      avatar: '👨‍💻'
    }
  ]

  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className={styles.container}>
        <div className={styles.sectionTitle}>
          <h2>Đánh Giá Từ Khách Hàng</h2>
          <p>Hàng ngàn khách hàng tin tưởng chúng tôi để bảo vệ sức khỏe của họ</p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.rating}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className={styles.star} />
                ))}
              </div>

              <p className={styles.content}>{testimonial.content}</p>

              <div className={styles.author}>
                <div className={styles.avatar}>{testimonial.avatar}</div>
                <div>
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
