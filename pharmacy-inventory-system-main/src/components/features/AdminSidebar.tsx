import {
  CheckListIcon,
  DashboardSquare01Icon,
  Dollar02Icon,
  File02Icon,
  UserMultiple02Icon,
} from '@hugeicons/core-free-icons';
import { Sidebar } from './Sidebar';

export function AdminSidebar() {
  return (
    <Sidebar
      routes={[
        {
          path: '/dashboard',
          name: 'Dashboard',
          icon: DashboardSquare01Icon,
        },
        {
          path: '/inventory',
          name: 'Inventory',
          icon: CheckListIcon,
        },
        {
          path: '/sales',
          name: 'Sales',
          icon: Dollar02Icon,
        },
        {
          path: '/users',
          name: 'Users',
          icon: UserMultiple02Icon,
        },
        {
          path: '/audit-logs',
          name: 'Logs',
          icon: File02Icon,
        }
      ]}
    />
  );
}
