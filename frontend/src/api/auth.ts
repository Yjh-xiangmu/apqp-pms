import { request } from '@/utils/request'

export interface MenuItem {
  id: number
  parentId: number
  name: string
  path: string | null
  icon: string
  type: 'M' | 'C'
  sort: number
  children: MenuItem[]
}

export interface RoleItem {
  id: number
  code: string
  name: string
  description: string
}

export interface UserInfo {
  id: number
  username: string
  realName: string
  deptName: string
  position: string
  phone: string
  email: string
  lastLoginTime: string
  roles: RoleItem[]
  menus: MenuItem[]
}

export const loginApi = (data: { username: string; password: string }) =>
  request<{ token: string; expiresIn: number }>({ url: '/auth/login', method: 'post', data })

export const getInfoApi = () => request<UserInfo>({ url: '/auth/info', method: 'get' })

export const logoutApi = () => request<void>({ url: '/auth/logout', method: 'post' })

export const changePasswordApi = (data: { oldPassword: string; newPassword: string }) =>
  request<void>({ url: '/auth/password', method: 'post', data })
