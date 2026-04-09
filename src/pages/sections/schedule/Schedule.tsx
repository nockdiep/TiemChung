import { FaClock, FaMapMarkerAlt } from 'react-icons/fa'
import styles from './Schedule.module.css'

interface LocationSchedule {
  name: string
  address: string
  hours: string[]
  phone: string
}

export default function Schedule() {
  const locations: LocationSchedule[] = [
    {
      name: 'Chi nhánh Hà Nội',
      address: '123 Phố Huế, Hai Bà Trưng, Hà Nội',
      hours: ['Thứ 2-6: 8:00 - 18:00', 'Thứ 7: 8:00 - 17:00', 'Chủ nhật: 9:00 - 16:00'],
      phone: '02X-XXXX-XXXX'
    },
    {
      name: 'Chi nhánh TP HCM',
      address: '456 Đường Nguyễn Hữu Cảnh, Bình Thạnh, TP HCM',
      hours: ['Thứ 2-6: 7:00 - 19:00', 'Thứ 7: 8:00 - 18:00', 'Chủ nhật: 9:00 - 17:00'],
      phone: '02X-XXXX-XXXX'
    },
    {
      name: 'Chi nhánh Đà Nẵng',
      address: '789 Đường Lê Lợi, Hải Châu, Đà Nẵng',
      hours: ['Thứ 2-6: 8:00 - 18:00', 'Thứ 7: 8:00 - 17:00', 'Chủ nhật: 9:00 - 16:00'],
      phone: '02X-XXXX-XXXX'
    }
  ]

  return (
    <section id="schedule" className={styles.schedule}>
      <div className={styles.container}>
        <div className={styles.sectionTitle}>
          <h2>Thời Gian & Địa Điểm</h2>
          <p>Tìm chi nhánh gần nhất và lịch làm việc tiện lợi cho bạn</p>
        </div>

        <div className={styles.grid}>
          {locations.map((location, index) => (
            <div key={index} className={styles.locationCard}>
              <h3>{location.name}</h3>
              
              <div className={styles.info}>
                <div className={styles.infoItem}>
                  <FaMapMarkerAlt className={styles.icon} />
                  <div>
                    <p className={styles.label}>Địa Chỉ</p>
                    <p className={styles.value}>{location.address}</p>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <FaClock className={styles.icon} />
                  <div>
                    <p className={styles.label}>Giờ Làm Việc</p>
                    <div className={styles.hours}>
                      {location.hours.map((hour, idx) => (
                        <p key={idx} className={styles.hour}>{hour}</p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <span className={styles.icon}>📞</span>
                  <div>
                    <p className={styles.label}>Liên Hệ</p>
                    <p className={styles.value}>{location.phone}</p>
                  </div>
                </div>
              </div>

              <button className={styles.directionsBtn}>
                Chỉ Đường & Đặt Lịch
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
