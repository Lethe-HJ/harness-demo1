import type { MenuItem } from './types'

export const menuConfig: MenuItem[] = [
  {
    label: '仪表盘',
    path: '/dashboard',
  },
  {
    label: '设置',
    children: [
      { label: '账户设置', path: '/settings/account' },
      { label: '安全设置', path: '/settings/security' },
    ],
  },
]
