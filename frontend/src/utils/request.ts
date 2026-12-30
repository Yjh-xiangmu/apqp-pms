import axios, { type AxiosRequestConfig } from 'axios'
import { ElMessage } from 'element-plus'
import { getToken, removeToken } from './auth'

export interface ApiResult<T = unknown> {
  code: number
  msg: string
  data: T
}

const service = axios.create({ baseURL: '/api', timeout: 30000 })

service.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

function toLogin() {
  removeToken()
  if (!location.pathname.startsWith('/login')) {
    location.href = `/login?redirect=${encodeURIComponent(location.pathname)}`
  }
}

service.interceptors.response.use(
  (res) => {
    const body = res.data as ApiResult
    if (body.code === 200) return res
    if (body.code === 401) toLogin()
    ElMessage.error(body.msg || '请求失败')
    return Promise.reject(new Error(body.msg))
  },
  (err) => {
    const status = err.response?.status
    const msg = err.response?.data?.msg
    if (status === 401) {
      ElMessage.error(msg || '登录已过期，请重新登录')
      toLogin()
    } else if (status === 403) {
      ElMessage.error(msg || '没有权限')
    } else {
      ElMessage.error(msg || '无法连接服务器，请确认后端已启动')
    }
    return Promise.reject(err)
  }
)

/** 返回后端 Result.data */
export function request<T>(config: AxiosRequestConfig): Promise<T> {
  return service.request<ApiResult<T>>(config).then((res) => res.data.data)
}
