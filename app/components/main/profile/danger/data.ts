import { LogOutIcon, Trash2Icon } from '@lucide/vue'
import type { DangerActionItem } from './types'

export const defaultDangerActions: DangerActionItem[] = [
  {
    id: 'logout-all',
    title: 'Logout all devices',
    description: 'Sign out from every active session.',
    buttonText: 'Logout',
    variant: 'outline',
    icon: LogOutIcon,
    iconClass: 'size-5 rtl:rotate-180',
  },
  {
    id: 'delete-account',
    title: 'Delete account',
    description: 'Permanently remove your account and all data.',
    buttonText: 'Delete',
    variant: 'danger-outline',
    icon: Trash2Icon,
    iconClass: 'size-5',
  },
]
