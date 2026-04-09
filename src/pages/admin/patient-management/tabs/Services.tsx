import styles from './TabStyles.module.css';

interface ServicesProps {
  patient: any;
}

export const Services = ({ patient }: ServicesProps) => {
  return (
    <div className={styles.tabWrapper}>
      <h2>Dịch Vụ</h2>

      <div className={styles.formSection}>
        <h3>Các Dịch Vụ Sử Dụng</h3>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Tên Dịch Vụ</th>
              <th>Ngày Sử Dụng</th>
              <th>Kết Quả</th>
              <th>Chi Phí</th>
              <th>Ghi Chú</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sàng Lọc Sức Khỏe</td>
              <td>22/12/2020</td>
              <td>Bình thường</td>
              <td>0 VNĐ</td>
              <td>Miễn phí</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Add Service */}
      <div className={styles.formSection}>
        <h3>Thêm Dịch Vụ Mới</h3>
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Loại Dịch Vụ</label>
            <select>
              <option>Chọn dịch vụ</option>
              <option>Sàng Lọc Sức Khỏe</option>
              <option>Tư Vấn Dinh Dưỡng</option>
              <option>Khám Phát Triển</option>
            </select>
          </div>
          <div className={styles.formGroup}>
            <label>Ngày Sử Dụng</label>
            <input type="date" />
          </div>
          <div className={styles.formGroup}>
            <label>Chi Phí (VNĐ)</label>
            <input type="number" />
          </div>
          <div className={styles.formGroup}>
            <label>Kết Quả</label>
            <input type="text" placeholder="Kết quả dịch vụ" />
          </div>
        </div>
        <button className={styles.addRecordBtn}>+ Thêm Dịch Vụ</button>
      </div>

      {/* Service History */}
      <div className={styles.formSection}>
        <h3>Thống Kê Dịch Vụ</h3>
        <div className={styles.statsGrid}>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>0</div>
            <div className={styles.statLabel}>Tổng Dịch Vụ</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>0</div>
            <div className={styles.statLabel}>Chi Phí Tổng</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
