import styles from './TabStyles.module.css';

interface UpdateHistoryProps {
  patient: any;
}

export const UpdateHistory = ({ patient }: UpdateHistoryProps) => {
  return (
    <div className={styles.tabWrapper}>
      <h2>Lịch Sử Cập Nhật</h2>

      <div className={styles.tableSection}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Ngày Cập Nhật</th>
              <th>Người Cập Nhật</th>
              <th>Loại Thay Đổi</th>
              <th>Giá Trị Cũ</th>
              <th>Giá Trị Mới</th>
              <th>Ghi Chú</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>22/12/2020 10:30</td>
              <td>Nguyễn Văn A</td>
              <td>Cập nhật thông tin cá nhân</td>
              <td>-</td>
              <td>-</td>
              <td>Tạo hồ sơ lần đầu</td>
            </tr>
            <tr>
              <td>25/12/2020 14:15</td>
              <td>Trần Thị B</td>
              <td>Cập nhật cân nặng</td>
              <td>3.5 kg</td>
              <td>3.8 kg</td>
              <td>Khám phát triển định kỳ</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UpdateHistory;
