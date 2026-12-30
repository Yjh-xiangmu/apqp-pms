<template>
  <div class="workbench">
    <div class="page-card welcome">
      <el-avatar :size="56" class="avatar">{{ info?.realName?.slice(-2) }}</el-avatar>
      <div class="welcome-text">
        <div class="hello">{{ greeting }}，{{ info?.realName }}</div>
        <div class="meta">
          {{ info?.deptName }} · {{ info?.position }}
          <el-tag v-for="r in info?.roles" :key="r.id" size="small" effect="plain" class="role-tag">{{ r.name }}</el-tag>
        </div>
        <div class="meta small">上次登录：{{ info?.lastLoginTime || '—' }}</div>
      </div>
    </div>

    <el-row :gutter="16" class="stats">
      <el-col v-for="s in stats" :key="s.label" :xs="12" :sm="6">
        <div class="page-card stat">
          <div class="stat-icon" :style="{ background: s.bg, color: s.color }">
            <el-icon :size="22"><component :is="s.icon" /></el-icon>
          </div>
          <div>
            <div class="stat-value">--</div>
            <div class="stat-label">{{ s.label }}</div>
          </div>
        </div>
      </el-col>
    </el-row>

    <div class="page-card">
      <div class="section-title">我的功能入口</div>
      <div class="entries">
        <div v-for="m in flatMenus" :key="m.path!" class="entry" @click="router.push(m.path!)">
          <el-icon :size="22"><component :is="m.icon" /></el-icon>
          <span>{{ m.name }}</span>
        </div>
      </div>
      <el-alert
        class="tip"
        type="info"
        :closable="false"
        show-icon
        title="当前为登录与导航框架版本，统计数据与各业务模块将按导航栏顺序逐步开发。"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import type { MenuItem } from '@/api/auth'

const store = useUserStore()
const router = useRouter()
const info = computed(() => store.info)

const greeting = computed(() => {
  const h = new Date().getHours()
  return h < 6 ? '凌晨好' : h < 12 ? '上午好' : h < 14 ? '中午好' : h < 18 ? '下午好' : '晚上好'
})

const stats = [
  { label: '我的待办任务', icon: 'List', bg: '#e8f1ff', color: '#1f6feb' },
  { label: '待我审批', icon: 'Stamp', bg: '#fff4e5', color: '#f59e0b' },
  { label: '即将到期', icon: 'Clock', bg: '#fef3c7', color: '#d97706' },
  { label: '已逾期', icon: 'WarningFilled', bg: '#fee2e2', color: '#dc2626' }
]

const flatMenus = computed(() => {
  const out: MenuItem[] = []
  store.menus.forEach((m) => (m.type === 'M' ? out.push(...m.children) : out.push(m)))
  return out.filter((m) => m.path !== '/workbench')
})
</script>

<style scoped>
.workbench { display: flex; flex-direction: column; gap: 16px; }
.welcome { display: flex; align-items: center; gap: 16px; }
.avatar { background: #1f6feb; font-size: 18px; }
.hello { font-size: 20px; font-weight: 600; }
.meta { color: #6b7280; margin-top: 6px; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.meta.small { font-size: 12px; }
.role-tag { margin-left: 4px; }
.stats :deep(.el-col) { margin-bottom: 0; }
.stat { display: flex; align-items: center; gap: 14px; }
.stat-icon { width: 46px; height: 46px; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
.stat-value { font-size: 24px; font-weight: 600; }
.stat-label { font-size: 13px; color: #6b7280; }
.section-title { font-size: 16px; font-weight: 600; margin-bottom: 16px; }
.entries { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 12px; }
.entry {
  display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 18px 8px;
  border: 1px solid #eef0f3; border-radius: 8px; cursor: pointer; color: #374151; font-size: 13px; transition: all .15s;
}
.entry:hover { border-color: #1f6feb; color: #1f6feb; background: #f5f9ff; }
.tip { margin-top: 16px; }
</style>
