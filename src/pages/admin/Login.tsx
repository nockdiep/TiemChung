import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { getDashboardPathByRole } from '../../utils/authNavigation';
import styles from './Login.module.css';

export const Login = () => {
  const navigate = useNavigate();
  const { login, demoLogin, demoLoginWithRole, loading: authLoading, error: authError } = useAuth();
  const [formData, setFormData] = useState({
    tendangnhap: '',
    matkhau: '',
    nhotaikhoan: false
  });
  const [error, setError] = useState('');
  const [showRoleDialog, setShowRoleDialog] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    try {
      await login(formData.tendangnhap, formData.matkhau);

      const savedUser = localStorage.getItem('authUser');
      const parsedUser = savedUser ? JSON.parse(savedUser) : null;
      const nextPath = getDashboardPathByRole(parsedUser?.vaitro);

      navigate(nextPath);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đăng nhập thất bại');
    }
  };

  const handleGoToDashboard = () => {
    // Hiển thị dialog chọn vai trò
    setShowRoleDialog(true);
  };

  const handleSelectRole = (role: 'Giamho' | 'Nhanvien' | 'Truongtram') => {
    // Đăng nhập demo với vai trò được chọn
    demoLoginWithRole(role);
    setShowRoleDialog(false);

    const nextPath = getDashboardPathByRole(role);
    navigate(nextPath);
  };

  const handleGoToUserDashboard = () => {
    // Điều hướng đến trang người dùng
    demoLogin();
    navigate('/dashboard');
  };

  return (
    <div className={styles.loginWrapper}>
      <div className={styles.loginSidebar}>
        <div className={styles.sidebarContent}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>🏥</div>
            <h2>HỆ THỐNG THÔNG TIN<br />Quản Lý Tiêm Chủng</h2>
          </div>

          <div className={styles.formSection}>
            <h3>Đăng nhập</h3>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="tendangnhap">Tên đăng nhập</label>
                <input
                  id="tendangnhap"
                  type="text"
                  name="tendangnhap"
                  value={formData.tendangnhap}
                  onChange={handleChange}
                  placeholder="Tên đăng nhập"
                  required
                  disabled={authLoading}
                  autoFocus
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="matkhau">Mật khẩu</label>
                <input
                  id="matkhau"
                  type="password"
                  name="matkhau"
                  value={formData.matkhau}
                  onChange={handleChange}
                  placeholder="Mật khẩu"
                  required
                  disabled={authLoading}
                />
              </div>

              {(error || authError) && <div className={styles.error}>{error || authError}</div>}

              <div className={styles.rememberSection}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    name="nhotaikhoan"
                    checked={formData.nhotaikhoan}
                    onChange={handleChange}
                    disabled={authLoading}
                  />
                  <span>Nhớ tài khoản</span>
                </label>
                <a href="#" className={styles.forgotLink}>Quên mật khẩu?</a>
              </div>

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={authLoading}
              >
                {authLoading ? 'Đang đăng nhập...' : 'Đăng nhập'}
              </button>

              <div className={styles.demoButtonGroup}>
                <button
                  type="button"
                  className={styles.quickAccessBtn}
                  onClick={handleGoToDashboard}
                  title="Nút này dành cho demo - bỏ qua đăng nhập"
                >
                  Vào Trang Quản Lý
                </button>
                {/* <button
                  type="button"
                  className={styles.userAccessBtn}
                  onClick={handleGoToUserDashboard}
                  title="Truy cập trang quản lý dành cho người tiêm"
                >
                  Vào Trang Người Dùng
                </button> */}
              </div>
            </form>

            <div className={styles.support}>
              <p>Điện thoại hỗ trợ: 1800 8000 (Nhân 4)</p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.loginImage}>
        <div className={styles.imagePlaceholder}>
          <img
            src="/img/tiemchung.jpg"
            alt="Tiêm chủng"
            className={styles.imageBanner}
          />
        </div>
      </div>

      {/* Role Selection Dialog */}
      {showRoleDialog && (
        <div className={styles.dialogOverlay} onClick={() => setShowRoleDialog(false)}>
          <div className={styles.dialogBox} onClick={(e) => e.stopPropagation()}>
            <div className={styles.dialogHeader}>
              <h3>Chọn Vai Trò Truy Cập</h3>
              <button
                className={styles.dialogCloseBtn}
                onClick={() => setShowRoleDialog(false)}
              >
                ✕
              </button>
            </div>

            <div className={styles.dialogContent}>
              <p>Vui lòng chọn vai trò để truy cập trang quản lý:</p>

              <div className={styles.roleOptions}>
                <button
                  className={styles.roleOption}
                  onClick={() => handleSelectRole('Giamho')}
                >
                  <div className={styles.roleIcon}>👥</div>
                  <div className={styles.roleInfo}>
                    <h4>Giám Hộ</h4>
                    <p>Quản lý thông tin người tiêm của mình</p>
                  </div>
                </button>

                <button
                  className={styles.roleOption}
                  onClick={() => handleSelectRole('Nhanvien')}
                >
                  <div className={styles.roleIcon}>💼</div>
                  <div className={styles.roleInfo}>
                    <h4>Nhân Viên Y Tế</h4>
                    <p>Quản lý lịch tiêm và hồ sơ bệnh nhân</p>
                  </div>
                </button>

                <button
                  className={styles.roleOption}
                  onClick={() => handleSelectRole('Truongtram')}
                >
                  <div className={styles.roleIcon}>🏥</div>
                  <div className={styles.roleInfo}>
                    <h4>Trưởng Trạm</h4>
                    <p>Quản lý toàn bộ trạm tiêm chủng</p>
                  </div>
                </button>
              </div>

              <button
                className={styles.dialogCancelBtn}
                onClick={() => setShowRoleDialog(false)}
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
