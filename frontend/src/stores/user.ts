import { defineStore } from 'pinia'
import { getInfoApi, loginApi, logoutApi, type MenuItem, type UserInfo } from '@/api/auth'
import { getToken, removeToken, setToken } from '@/utils/auth'

function flattenPaths(menus: MenuItem[]): string[] {
  const out: string[] = []
  menus.forEach((m) => {
    if (m.path) out.push(m.path)
    if (m.children?.length) out.push(...flattenPaths(m.children))
  })
  return out
}

export const useUserStore = defineStore('user', {
  state: () => ({
    token: getToken() || '',
    info: null as UserInfo | null
  }),
  getters: {
    menus: (s) => s.info?.menus ?? [],
    roleCodes: (s) => s.info?.roles.map((r) => r.code) ?? [],
    roleNames: (s) => s.info?.roles.map((r) => r.name) ?? [],
    /** 当前用户有权访问的页面路径 */
    allowedPaths(): string[] {
      return flattenPaths(this.menus)
    }
  },
  actions: {
    async login(username: string, password: string) {
      const res = await loginApi({ username, password })
      this.token = res.token
      setToken(res.token)
    },
    async fetchInfo() {
      this.info = await getInfoApi()
      return this.info
    },
    async logout() {
      try {
        await logoutApi()
      } finally {
        this.reset()
      }
    },
    reset() {
      this.token = ''
      this.info = null
      removeToken()
    }
  }
})
