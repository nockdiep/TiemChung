import styles from './TabStyles.module.css';

interface VaccinationHistoryProps {
  patient: any;
}

export const VaccinationHistory = ({ patient }: VaccinationHistoryProps) => {
  return (
    <div className={styles.tabWrapper}>
      <h2>Lịch Sử Tiêm Chủng</h2>

      <div className={styles.formSection}>
        <h3>Thông Tin Bảo Vệ UV</h3>
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Số Mũi UV Mẹ Tiêm</label>
            <div className={styles.numberInput}>
              <button>−</button>
              <input type="number" value={patient?.somui_uv_me || 0} readOnly />
              <button>+</button>
            </div>
          </div>
          <div className={styles.formGroup}>
            <label>Được Bảo Vệ UVSS</label>
            <button className={styles.statusBtn}>Có</button>
          </div>
          <div className={styles.formGroup}>
            <label>Ngày Bảo Vệ UVSS</label>
            <input
              type="date"
              value={patient?.ngay_baove_uvss || ''}
              readOnly
            />
          </div>
          <div className={styles.formGroup}>
            <label>Người Chăm Sóc</label>
            <input
              type="text"
              value={patient?.nguoi_chamso || ''}
              readOnly
            />
          </div>
        </div>
      </div>

      {/* Vaccination Records Table */}
      <div className={styles.tableSection}>
        <h3>Lịch Sử Tiêm Chủng Chi Tiết</h3>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>#</th>
              <th>Ngày Tiêm</th>
              <th>Vaccine</th>
              <th>Mũi</th>
              <th>Địa Điểm</th>
              <th>Nhân Viên</th>
              <th>Kết Quả</th>
              <th>Ghi Chú</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>22/12/2020</td>
              <td>BCG</td>
              <td>1</td>
              <td>Trạm Y Tế</td>
              <td>Nguyễn Văn A</td>
              <td><span className={styles.successBadge}>✓ Thành công</span></td>
              <td>Normal</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default VaccinationHistory;
