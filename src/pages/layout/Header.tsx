import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaBars, FaTimes, FaUser, FaSignOutAlt } from 'react-icons/fa'
import { useAuth } from '../../contexts/AuthContext'
import styles from './Header.module.css'

interface HeaderProps {
  onBookingClick: () => void
}

export default function Header({ onBookingClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const { isAuthenticated, user, logout } = useAuth()

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  const handleLogin = () => {
    navigate('/admin/login')
    setIsOpen(false)
  }

  const handleAdminDashboard = () => {
    navigate('/admin/dashboard')
    setIsOpen(false)
  }

  const handleLogout = () => {
    logout()
    navigate('/')
    setIsOpen(false)
  }

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <h1>🏥Trung tâm tiêm chủng</h1>
        </div>

        <button
          className={styles.menuToggle}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>

        <nav className={`${styles.nav} ${isOpen ? styles.active : ''}`}>
          <a onClick={() => scrollToSection('services')}>Dịch Vụ</a>
          <a onClick={() => scrollToSection('vaccines')}>Vắcxin</a>
          <a onClick={() => scrollToSection('schedule')}>Thời Gian</a>
          <a onClick={() => scrollToSection('testimonials')}>Đánh Giá</a>
          <a onClick={() => scrollToSection('faq')}>FAQ</a>
          <a onClick={() => scrollToSection('contact')}>Liên Hệ</a>
          <button className={styles.bookingBtn} onClick={onBookingClick}>
            Đặt Lịch Ngay
          </button>

          <div className={styles.authSection}>
            {isAuthenticated && user ? (
              <>
                <button className={styles.adminBtn} onClick={handleAdminDashboard}>
                  <FaUser size={16} />
                  <span>{user.hovaten}</span>
                </button>
                <button className={styles.logoutBtn} onClick={handleLogout}>
                  <FaSignOutAlt size={16} />
                  <span>Đăng Xuất</span>
                </button>
              </>
            ) : (
              <button className={styles.loginBtn} onClick={handleLogin}>
                <FaUser size={16} />
                <span>Đăng Nhập</span>
              </button>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}
