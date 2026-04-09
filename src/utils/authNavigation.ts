export type UserRole = 'Giamho' | 'Nhanvien' | 'Truongtram' | undefined;

export const getDashboardPathByRole = (role: UserRole): string => {
  switch (role) {
    case 'Giamho':
      return '/guardian/dashboard';
    case 'Nhanvien':
      return '/healthcare-worker/dashboard';
    case 'Truongtram':
      return '/admin/dashboard';
    default:
      return '/admin/dashboard';
  }
};