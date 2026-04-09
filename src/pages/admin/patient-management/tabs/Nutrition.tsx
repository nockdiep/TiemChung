import styles from './TabStyles.module.css';

interface NutritionProps {
  patient: any;
}

export const Nutrition = ({ patient }: NutritionProps) => {
  return (
    <div className={styles.tabWrapper}>
      <h2>Thông Tin Định Dưỡng</h2>

      <div className={styles.formSection}>
        <h3>Đánh Giá Sức Khỏe</h3>
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Chiều Cao (cm)</label>
            <input type="number" placeholder="Chiều cao" />
          </div>
          <div className={styles.formGroup}>
            <label>Cân Nặng (kg)</label>
            <input type="number" placeholder="Cân nặng" />
          </div>
          <div className={styles.formGroup}>
            <label>Vòng Đầu (cm)</label>
            <input type="number" placeholder="Vòng đầu" />
          </div>
          <div className={styles.formGroup}>
            <label>Tình Trạng</label>
            <select>
              <option>Bình thường</option>
              <option>Suy dinh dưỡng</option>
              <option>Thừa cân</option>
            </select>
          </div>
        </div>
      </div>

      {/* Nutrition History */}
      <div className={styles.tableSection}>
        <h3>Lịch Sử Theo Dõi Định Dưỡng</h3>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Ngày</th>
              <th>Tuổi</th>
              <th>Chiều Cao</th>
              <th>Cân Nặng</th>
              <th>Vòng Đầu</th>
              <th>Tình Trạng</th>
              <th>Ghi Chú</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>22/12/2020</td>
              <td>0 tháng</td>
              <td>50 cm</td>
              <td>3.5 kg</td>
              <td>35 cm</td>
              <td>Bình thường</td>
              <td>-</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Feeding Information */}
      <div className={styles.formSection}>
        <h3>Thông Tin Cho Ăn</h3>
        <div className={styles.formRow}>
          <div className={styles.checkboxGroup}>
            <label>
              <input type="checkbox" />
              <span>Được nuôi bằng sữa mẹ</span>
            </label>
          </div>
          <div className={styles.checkboxGroup}>
            <label>
              <input type="checkbox" />
              <span>Được nuôi bằng sữa công thức</span>
            </label>
          </div>
          <div className={styles.checkboxGroup}>
            <label>
              <input type="checkbox" />
              <span>Được nuôi bằng sữa bò</span>
            </label>
          </div>
        </div>
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Bắt Đầu Ăn Dặm</label>
            <input type="date" />
          </div>
          <div className={styles.formGroup}>
            <label>Ghi Chú Cho Ăn</label>
            <textarea placeholder="Ghi chú thêm về chế độ dinh dưỡng" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nutrition;
