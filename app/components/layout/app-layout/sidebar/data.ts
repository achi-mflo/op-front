import { ChartNoAxesCombinedIcon, CircleUserIcon, LayoutGridIcon } from '@lucide/vue'
import type { NavItem } from './types'

export const navItems: NavItem[] = [
  {
    icon: LayoutGridIcon,
    name: 'ภาพรวม',
    path: '/',
  },
  {
    icon: ChartNoAxesCombinedIcon,
    name: 'วิเคราะห์การขาย',
    menu: 'report',
    subItems: [
      { name: 'สรุปผู้บริหาร', path: '/analytics/summary' },
      { name: 'ลูกค้า', path: '/analytics/customers' },
    ],
  },
  {
    icon: CircleUserIcon,
    name: 'User Profile',
    path: '/profile',
  },
]
