import { createContext, useContext, useState, useEffect } from 'react';

const API_URL = 'http://localhost:5000/api';

interface User {
  mataikhoan: string;
  tendangnhap: string;
  hovaten: string;
  sodienthoai: string;
  vaitro: 'Giamho' | 'Nhanvien' | 'Truongtram';
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  login: (tendangnhap: string, matkhau: string) => Promise<void>;
  logout: () => void;
  demoLogin: () => void;
  demoLoginWithRole: (vaitro: 'Giamho' | 'Nhanvien' | 'Truongtram') => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load token from localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('authToken');
    const savedUser = localStorage.getItem('authUser');
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (tendangnhap: string, matkhau: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tendangnhap,
          matkhau,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Đăng nhập thất bại');
      }

      const data = await response.json();

      if (data.success) {
        setUser(data.user);
        setToken(data.token);

        // Save to localStorage
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('authUser', JSON.stringify(data.user));
      } else {
        throw new Error(data.error || 'Đăng nhập thất bại');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lỗi kết nối server';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Demo mode - for testing without backend
  const demoLogin = () => {
    const demoUser: User = {
      mataikhoan: 'GH001',
      tendangnhap: 'giamho_demo',
      hovaten: 'Trần Thị Bình',
      sodienthoai: '0987654321',
      vaitro: 'Giamho'
    };

    setUser(demoUser);
    setToken('demo-token');
    localStorage.setItem('authToken', 'demo-token');
    localStorage.setItem('authUser', JSON.stringify(demoUser));
  };

  // Demo mode with specific role
  const demoLoginWithRole = (vaitro: 'Giamho' | 'Nhanvien' | 'Truongtram') => {
    const roleNames: Record<string, string> = {
      'Giamho': 'Giám Hộ',
      'Nhanvien': 'Nhân Viên Y Tế',
      'Truongtram': 'Trưởng Trạm'
    };

    if (vaitro === 'Giamho') {
      const guardianDemoUser: User = {
        mataikhoan: 'GH001',
        tendangnhap: 'giamho_demo',
        hovaten: 'Trần Thị Bình',
        sodienthoai: '0987654321',
        vaitro: 'Giamho'
      };

      setUser(guardianDemoUser);
      setToken('demo-token');
      localStorage.setItem('authToken', 'demo-token');
      localStorage.setItem('authUser', JSON.stringify(guardianDemoUser));
      return;
    }

    const demoUser: User = {
      mataikhoan: `DEMO${vaitro}`,
      tendangnhap: `demo_${vaitro}`,
      hovaten: `Demo ${roleNames[vaitro]}`,
      sodienthoai: '0900000000',
      vaitro
    };

    setUser(demoUser);
    setToken('demo-token');
    localStorage.setItem('authToken', 'demo-token');
    localStorage.setItem('authUser', JSON.stringify(demoUser));
  };

  const clearAuthState = () => {
    setUser(null);
    setToken(null);
    setError(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
  };

  const logout = () => {
    const currentToken = token;

    // Clear session immediately so UI logs out without waiting for network.
    clearAuthState();

    if (!currentToken) {
      return;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 1500);

    void fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${currentToken}`,
      },
      signal: controller.signal,
    })
      .catch((err) => {
        console.error('Logout error:', err);
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
      });
  };

  const value: AuthContextType = {
    user,
    token,
    loading,
    error,
    login,
    logout,
    demoLogin,
    demoLoginWithRole,
    isAuthenticated: !!user && !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
