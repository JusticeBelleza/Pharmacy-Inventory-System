import {
  CheckListIcon,
  DashboardSquare01Icon,
  Dollar02Icon,
} from '@hugeicons/core-free-icons';
import { Sidebar } from './Sidebar';

export function EmployeeSidebar() {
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
      ]}
    />
  );
}
