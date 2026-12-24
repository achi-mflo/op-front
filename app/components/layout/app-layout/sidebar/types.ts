import type { Component } from 'vue'
import type { RoleMenu } from '@/services'

export type MenuType = 'main'

export interface SubItem {
  name: string
  path: string
  pro?: boolean
  new?: boolean
  target?: string
}

export interface NavItem {
  name: string
  icon: Component
  path?: string
  new?: boolean
  target?: string
  subItems?: SubItem[]
  /** Only shown to roles with this menu permission. */
  menu?: RoleMenu
}
