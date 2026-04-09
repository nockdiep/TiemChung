import { useEffect, useState } from 'react';
import styles from './TabStyles.module.css';

interface PersonalInfoProps {
  patient: any;
  onUpdate: (data: any) => void;
  readOnly?: boolean;
}

export const PersonalInfo = ({ patient, onUpdate, readOnly = false }: PersonalInfoProps) => {
  const [formData, setFormData] = useState(patient || {});
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setFormData(patient || {});
    setIsEditing(false);
  }, [patient]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData((prev: any) => ({
      ...prev,
      [name]: val
    }));
  };

  const handleSave = () => {
    onUpdate(formData);
    setIsEditing(false);
  };

  return (
    <div className={styles.tabWrapper}>
      <div className={styles.formHeader}>
        <h2>Thông Tin Cá Nhân</h2>
        {!readOnly && !isEditing && (
          <button className={styles.editBtn} onClick={() => setIsEditing(true)}>
            ✏️ Sửa
          </button>
        )}
      </div>

      <form className={styles.form}>
        <fieldset className={styles.formFieldset} disabled={readOnly || !isEditing}>
        {/* Row 1: Mã Đối Tượng, Họ Tên, Ngày Sinh, Giới Tính */}
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Mã Đối Tượng *</label>
            <input
              type="text"
              name="madoituong"
              value={formData.madoituong || ''}
              onChange={handleChange}
              disabled={true}
              placeholder="403234520200002"
              title="Mã đối tượng không được phép sửa"
            />
          </div>
          <div className={styles.formGroup}>
            <label>Họ và Tên *</label>
            <input
              type="text"
              name="hovaten"
              value={formData.hovaten || ''}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
          <div className={styles.formGroup}>
            <label>Ngày Sinh *</label>
            <input
              type="date"
              name="ngaysinh"
              value={formData.ngaysinh || ''}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
          <div className={styles.formGroup}>
            <label>Giới Tính *</label>
            <select
              name="gioitinh"
              value={formData.gioitinh || ''}
              onChange={handleChange}
              disabled={!isEditing}
            >
              <option value="">Chọn...</option>
              <option value="Nam">Nam</option>
              <option value="Nữ">Nữ</option>
              <option value="Khác">Khác</option>
            </select>
          </div>
        </div>

        {/* Row 2: Hộ Khẩu Thường Trú */}
        <div className={styles.formSection}>
          <h3>Hộ Khẩu Thường Trú</h3>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Tỉnh/Thành Phố</label>
              <select
                name="tinh_hokhau"
                value={formData.tinh_hokhau || ''}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="">Chọn tỉnh/thành phố</option>
                <option value="Nghệ An">Nghệ An</option>
                <option value="Hà Nội">Hà Nội</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label>Quận/Huyện</label>
              <select
                name="huyen_hokhau"
                value={formData.huyen_hokhau || ''}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="">Chọn quận/huyện</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label>Xã/Phường</label>
              <select
                name="xa_hokhau"
                value={formData.xa_hokhau || ''}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="">Xã Lý Thắnh, Nghệ An</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label>Thôn/Ấp</label>
              <select
                name="thon_hokhau"
                value={formData.thon_hokhau || ''}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="">Xóm 1</option>
              </select>
            </div>
          </div>
        </div>

        {/* Row 3: Nơi Ở Hiện Tại */}
        <div className={styles.formSection}>
          <h3>Nơi Ở Hiện Tại (Nếu Khác Hộ Khẩu)</h3>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Tỉnh/Thành Phố</label>
              <select
                name="tinh_hientai"
                value={formData.tinh_hientai || ''}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="">Chọn tỉnh/thành phố</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label>Quận/Huyện</label>
              <select
                name="huyen_hientai"
                value={formData.huyen_hientai || ''}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="">Chọn quận/huyện</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label>Xã/Phường</label>
              <select
                name="xa_hientai"
                value={formData.xa_hientai || ''}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="">Chọn xã/phường</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label>Thôn/Ấp</label>
              <select
                name="thon_hientai"
                value={formData.thon_hientai || ''}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="">Chọn thôn/ấp</option>
              </select>
            </div>
          </div>
        </div>

        {/* Row 4: Dân Tộc, Điện Thoại, CCCD */}
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Dân Tộc</label>
            <select
              name="dantoc"
              value={formData.dantoc || ''}
              onChange={handleChange}
              disabled={!isEditing}
            >
              <option value="">Kinh</option>
              <option value="Kinh">Kinh</option>
              <option value="Mường">Mường</option>
            </select>
          </div>
          <div className={styles.formGroup}>
            <label>Điện Thoại</label>
            <input
              type="tel"
              name="sodienthoai"
              value={formData.sodienthoai || ''}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
          <div className={styles.formGroup}>
            <label>CCCD/Mã Định Danh</label>
            <input
              type="text"
              name="cccd"
              value={formData.cccd || ''}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
        </div>

        {/* Row 5: Checkboxes */}
        <div className={styles.formRow}>
          <div className={styles.checkboxGroup}>
            <label>
              <input
                type="checkbox"
                name="dara_soatthongtin"
                checked={formData.dara_soatthongtin || false}
                onChange={handleChange}
                disabled={!isEditing}
              />
              <span>Đã rà soát thông tin</span>
            </label>
          </div>
          <div className={styles.checkboxGroup}>
            <label>
              <input
                type="checkbox"
                name="baove_dulieu"
                checked={formData.baove_dulieu || false}
                onChange={handleChange}
                disabled={!isEditing}
              />
              <span>Bảo vệ dữ liệu</span>
            </label>
          </div>
        </div>

        {/* Section: Thông Tin Mẹ */}
        <div className={styles.formSection}>
          <h3>Thông Tin Mẹ</h3>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Họ Tên Mẹ</label>
              <input
                type="text"
                name="honame_me"
                value={formData.honame_me || ''}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
            <div className={styles.formGroup}>
              <label>Năm Sinh</label>
              <input
                type="number"
                name="namsinh_me"
                value={formData.namsinh_me || ''}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
            <div className={styles.formGroup}>
              <label>Số Điện Thoại</label>
              <input
                type="tel"
                name="sodienthoai_me"
                value={formData.sodienthoai_me || ''}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
            <div className={styles.formGroup}>
              <label>CCCD/Mã Định Danh</label>
              <input
                type="text"
                name="cccd_me"
                value={formData.cccd_me || ''}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
          </div>
        </div>

        {/* Section: Thông Tin Bố */}
        <div className={styles.formSection}>
          <h3>Thông Tin Bố</h3>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Họ Tên Bố</label>
              <input
                type="text"
                name="honame_bo"
                value={formData.honame_bo || ''}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
            <div className={styles.formGroup}>
              <label>Năm Sinh</label>
              <input
                type="number"
                name="namsinh_bo"
                value={formData.namsinh_bo || ''}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
            <div className={styles.formGroup}>
              <label>Số Điện Thoại</label>
              <input
                type="tel"
                name="sodienthoai_bo"
                value={formData.sodienthoai_bo || ''}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
            <div className={styles.formGroup}>
              <label>CCCD/Mã Định Danh</label>
              <input
                type="text"
                name="cccd_bo"
                value={formData.cccd_bo || ''}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
          </div>
        </div>

        {/* Section: Thông Tin Người Giám Hộ */}
        <div className={styles.formSection}>
          <h3>Thông Tin Người Giám Hộ</h3>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Họ Tên Người Giám Hộ</label>
              <input
                type="text"
                name="honame_giamho"
                value={formData.honame_giamho || ''}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
            <div className={styles.formGroup}>
              <label>Năm Sinh</label>
              <input
                type="number"
                name="namsinh_giamho"
                value={formData.namsinh_giamho || ''}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
            <div className={styles.formGroup}>
              <label>Số Điện Thoại</label>
              <input
                type="tel"
                name="sodienthoai_giamho"
                value={formData.sodienthoai_giamho || ''}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
            <div className={styles.formGroup}>
              <label>CCCD/Mã Định Danh</label>
              <input
                type="text"
                name="cccd_giamho"
                value={formData.cccd_giamho || ''}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        </fieldset>

        {isEditing && !readOnly && (
          <div className={styles.actionButtons}>
            <button
              type="button"
              className={styles.saveBtn}
              onClick={handleSave}
            >
              💾 Lưu
            </button>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={() => {
                setFormData(patient);
                setIsEditing(false);
              }}
            >
              ✕ Hủy
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default PersonalInfo;
