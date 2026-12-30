<template>
  <div class="workbench">
    <!-- Hero Welcome Bento Card -->
    <section class="page-card hero apple-fade-up">
      <div class="hero-top">
        <div class="hero-left">
          <el-avatar :size="58" shape="square" class="hero-avatar">{{ avatarText }}</el-avatar>
          <div class="welcome-text">
            <div class="hello">{{ greeting }}，{{ info?.realName }}</div>
            <div class="meta">
              <span>{{ info?.deptName || '未分配部门' }}</span>
              <span class="dot">·</span>
              <span>{{ info?.position || '系统成员' }}</span>
              <span v-for="r in info?.roles" :key="r.id" class="role-pill">{{ r.name }}</span>
            </div>
          </div>
        </div>

        <div class="hero-right">
          <div class="date-label">{{ todayText }}</div>
          <div class="login-meta">上次登录：{{ info?.lastLoginTime || '首次登录' }}</div>
        </div>
      </div>

      <!-- APQP Stage Strip -->
      <div class="stage-strip">
        <div v-for="(s, idx) in apqpStages" :key="s.code" class="stage-node">
          <div class="stage-code">{{ s.code }}</div>
          <div class="stage-name">{{ s.name }}</div>
          <div v-if="idx < apqpStages.length - 1" class="stage-sep" />
        </div>
      </div>
    </section>

    <!-- KPI Bento Row -->
    <el-row :gutter="16" class="stats-row">
      <el-col v-for="(s, index) in stats" :key="s.label" :xs="12" :sm="6">
        <div
          class="page-card stat-card apple-fade-up"
          :style="{ animationDelay: `${(index + 1) * 50}ms` }"
        >
          <div class="stat-top">
            <span class="stat-label">{{ s.label }}</span>
            <div class="stat-icon" :style="{ background: s.bg, color: s.color }">
              <el-icon :size="18"><component :is="s.icon" /></el-icon>
            </div>
          </div>
          <div class="stat-value">--</div>
          <div class="stat-sub">
            <span class="stat-dot" :style="{ background: s.color }" />
            <span>{{ s.hint }}</span>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- Quick Entry Bento Grid -->
    <section class="page-card entries-card apple-fade-up" style="animation-delay: 220ms">
      <div class="section-head">
        <div>
          <div class="section-title">常用工作入口</div>
          <div class="section-sub">已根据当前角色权限自动过滤可用功能模块</div>
        </div>
        <span class="count-pill">{{ flatMenus.length }} 个模块</span>
      </div>

      <div class="entries">
        <button
          v-for="m in flatMenus"
          :key="m.path!"
          type="button"
          class="entry"
          @click="router.push(m.path!)"
        >
          <div class="entry-icon">
            <el-icon :size="19"><component :is="m.icon" /></el-icon>
          </div>
          <div class="entry-body">
            <span class="entry-name">{{ m.name }}</span>
          </div>
          <el-icon class="entry-arrow" :size="14"><ArrowRight /></el-icon>
        </button>
      </div>

      <div class="status-note">
        <span class="note-dot" />
        <span>当前已完成账号鉴权与角色导航框架，待办统计与各 APQP 业务模块将按计划逐步接入。</span>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import type { MenuItem } from '@/api/auth'

const store = useUserStore()
const router = useRouter()
const info = computed(() => store.info)
const avatarText = computed(() => info.value?.realName?.slice(-2) || 'A')

const greeting = computed(() => {
  const h = new Date().getHours()
  return h < 6 ? '凌晨好' : h < 12 ? '上午好' : h < 14 ? '中午好' : h < 18 ? '下午好' : '晚上好'
})

const todayText = computed(() => {
  const d = new Date()
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日 · ${weekdays[d.getDay()]}`
})

const apqpStages = [
  { code: 'G0', name: '项目立项' },
  { code: 'G1', name: '设计评审' },
  { code: 'G2', name: '样件试制' },
  { code: 'G3', name: '工艺验证' },
  { code: 'G4', name: '量产爬坡' },
  { code: 'G5', name: '量产移交' }
]

const stats = [
  { label: '我的待办任务', icon: 'List', bg: 'rgba(0, 113, 227, 0.10)', color: '#0071e3', hint: '任务模块接入后统计' },
  { label: '待我审批', icon: 'Stamp', bg: 'rgba(88, 86, 214, 0.10)', color: '#5856d6', hint: '审批中心接入后统计' },
  { label: '即将到期', icon: 'Clock', bg: 'rgba(255, 149, 0, 0.12)', color: '#c96a00', hint: '临期节点预警统计' },
  { label: '已逾期', icon: 'WarningFilled', bg: 'rgba(255, 59, 48, 0.10)', color: '#d70015', hint: '逾期任务与交付物' }
]

const flatMenus = computed(() => {
  const out: MenuItem[] = []
  store.menus.forEach((m) => (m.type === 'M' ? out.push(...m.children) : out.push(m)))
  return out.filter((m) => m.path !== '/workbench')
})
</script>

<style scoped>
.workbench {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.hero {
  background: linear-gradient(135deg, #ffffff 0%, #fbfbfd 65%, #f2f6fc 100%);
  padding: 26px 28px 22px;
}

.hero-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.hero-left {
  display: flex;
  align-items: center;
  gap: 18px;
}

.hero-avatar {
  background: linear-gradient(145deg, #2c2c2e, #000000);
  color: #ffffff;
  font-size: 18px;
  font-weight: 600;
  border-radius: 16px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.14);
}

.hello {
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--apple-text);
}

.meta {
  margin-top: 8px;
  color: var(--apple-text-secondary);
  font-size: 13.5px;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.dot {
  color: #c7c7cc;
}

.role-pill {
  padding: 2px 10px;
  border-radius: 980px;
  background: var(--apple-blue-soft);
  color: var(--apple-blue);
  font-size: 12px;
  font-weight: 500;
}

.hero-right {
  text-align: right;
}

.date-label {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--apple-text);
}

.login-meta {
  margin-top: 5px;
  font-size: 12px;
  color: var(--apple-text-tertiary);
}

.stage-strip {
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid var(--apple-border);
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
}

.stage-node {
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
}

.stage-code {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--apple-bg);
  border: 1px solid var(--apple-border);
  color: var(--apple-text);
  font-size: 11.5px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stage-name {
  font-size: 12.5px;
  color: var(--apple-text-secondary);
  white-space: nowrap;
}

.stage-sep {
  flex: 1;
  height: 1px;
  background: var(--apple-border-strong);
  margin: 0 6px;
}

/* KPI Row */
.stats-row {
  row-gap: 16px;
}

.stat-card {
  padding: 20px 22px;
  transition: transform 0.25s var(--apple-ease), box-shadow 0.25s var(--apple-ease);
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--apple-shadow-hover);
}

.stat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.stat-label {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--apple-text-secondary);
}

.stat-icon {
  width: 36px;
  height: 36px;
  border-radius: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-value {
  margin-top: 14px;
  font-size: 32px;
  font-weight: 600;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  color: var(--apple-text);
  line-height: 1.1;
}

.stat-sub {
  margin-top: 10px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--apple-text-tertiary);
}

.stat-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  opacity: 0.7;
}

/* Quick Entries */
.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
  gap: 12px;
}

.section-title {
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: var(--apple-text);
}

.section-sub {
  margin-top: 3px;
  font-size: 12.5px;
  color: var(--apple-text-tertiary);
}

.count-pill {
  padding: 4px 12px;
  border-radius: 980px;
  background: var(--apple-bg);
  color: var(--apple-text-secondary);
  font-size: 12px;
  font-weight: 500;
  flex-shrink: 0;
}

.entries {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(188px, 1fr));
  gap: 12px;
}

.entry {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: #fbfbfd;
  border: 1px solid var(--apple-border);
  border-radius: 14px;
  cursor: pointer;
  text-align: left;
  color: var(--apple-text);
  transition: all 0.22s var(--apple-ease);
}

.entry:hover {
  background: #ffffff;
  border-color: rgba(0, 113, 227, 0.3);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.05);
  transform: translateY(-2px);
}

.entry-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid var(--apple-border);
  color: var(--apple-text);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.22s var(--apple-ease);
}

.entry:hover .entry-icon {
  background: var(--apple-blue-soft);
  border-color: transparent;
  color: var(--apple-blue);
}

.entry-body {
  flex: 1;
  min-width: 0;
}

.entry-name {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--apple-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
}

.entry-arrow {
  color: #c7c7cc;
  transition: transform 0.22s var(--apple-ease), color 0.22s var(--apple-ease);
}

.entry:hover .entry-arrow {
  color: var(--apple-blue);
  transform: translateX(3px);
}

.status-note {
  margin-top: 20px;
  padding: 12px 16px;
  border-radius: 12px;
  background: var(--apple-bg);
  color: var(--apple-text-secondary);
  font-size: 12.5px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.note-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--apple-blue);
  flex-shrink: 0;
}

@media (max-width: 960px) {
  .stage-strip {
    grid-template-columns: repeat(3, 1fr);
    row-gap: 12px;
  }
  .stage-sep {
    display: none;
  }
  .hero-right {
    text-align: left;
  }
}
</style>
