<template>
  <el-container class="layout">
    <el-aside :width="collapsed ? '72px' : '244px'" class="aside">
      <div class="logo" @click="router.push('/workbench')">
        <div class="logo-mark">A</div>
        <transition name="brand-fade">
          <div v-if="!collapsed" class="logo-text">
            <div class="logo-title">APQP 研发管理</div>
            <div class="logo-sub">Automotive PMS</div>
          </div>
        </transition>
      </div>

      <el-scrollbar class="menu-scroll">
        <SideMenu :menus="store.menus" :collapsed="collapsed" />
      </el-scrollbar>

      <div v-if="!collapsed" class="aside-footer">
        <div class="stage-pill">
          <span class="stage-dot" />
          <span>APQP · G0–G5 体系</span>
        </div>
      </div>
    </el-aside>

    <el-container direction="vertical" class="main-wrap">
      <el-header class="header" height="60px">
        <div class="header-left">
          <button
            type="button"
            class="icon-btn"
            :title="collapsed ? '展开导航栏' : '收起导航栏'"
            @click="collapsed = !collapsed"
          >
            <el-icon :size="18">
              <Expand v-if="collapsed" />
              <Fold v-else />
            </el-icon>
          </button>

          <el-breadcrumb separator="/" class="crumb">
            <el-breadcrumb-item :to="{ path: '/workbench' }">工作台</el-breadcrumb-item>
            <el-breadcrumb-item v-if="route.meta.parent">{{ route.meta.parent }}</el-breadcrumb-item>
            <el-breadcrumb-item v-if="route.path !== '/workbench'">{{ route.meta.title }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>

        <div class="header-right">
          <el-tooltip content="消息通知（预警模块开发后启用）" placement="bottom">
            <button type="button" class="icon-btn bell-btn">
              <el-icon :size="17"><Bell /></el-icon>
              <span class="bell-dot" />
            </button>
          </el-tooltip>

          <el-dropdown trigger="click" @command="onCommand">
            <div class="user-pill">
              <el-avatar :size="30" class="avatar">{{ avatarText }}</el-avatar>
              <div class="user-text">
                <div class="user-name">{{ store.info?.realName }}</div>
                <div class="user-role">{{ store.roleNames.join(' · ') }}</div>
              </div>
              <el-icon class="user-arrow" :size="13"><ArrowDown /></el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile" :icon="User">个人中心</el-dropdown-item>
                <el-dropdown-item command="logout" :icon="SwitchButton" divided>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>

      <el-main class="main">
        <div class="main-inner">
          <router-view v-slot="{ Component }">
            <transition name="apple-page" mode="out-in">
              <component :is="Component" :key="route.path" />
            </transition>
          </router-view>
        </div>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import { SwitchButton, User } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import SideMenu from './components/SideMenu.vue'

const store = useUserStore()
const route = useRoute()
const router = useRouter()
const collapsed = ref(false)

const avatarText = computed(() => store.info?.realName?.slice(-2) || 'A')

async function onCommand(cmd: string) {
  if (cmd === 'profile') {
    router.push('/profile')
  } else if (cmd === 'logout') {
    await ElMessageBox.confirm('确定要退出当前账号吗？', '退出登录', {
      type: 'warning',
      confirmButtonText: '退出',
      cancelButtonText: '取消'
    })
    await store.logout()
    router.replace('/login')
  }
}
</script>

<style scoped>
.layout {
  height: 100vh;
  background: var(--apple-bg);
}

/* Apple Light Translucent Sidebar */
.aside {
  background: var(--apple-glass-sidebar);
  backdrop-filter: saturate(180%) blur(20px);
  border-right: 1px solid var(--apple-border);
  transition: width 0.28s var(--apple-ease);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  z-index: 20;
}

.logo {
  height: 60px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 18px;
  cursor: pointer;
  flex-shrink: 0;
  border-bottom: 1px solid var(--apple-border);
}

.logo-mark {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  flex-shrink: 0;
  background: linear-gradient(145deg, #2c2c2e 0%, #000000 100%);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.18);
  color: #ffffff;
  font-weight: 600;
  font-size: 16px;
  letter-spacing: -0.02em;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-text {
  white-space: nowrap;
  overflow: hidden;
}

.logo-title {
  color: var(--apple-text);
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: -0.015em;
  line-height: 1.25;
}

.logo-sub {
  color: var(--apple-text-tertiary);
  font-size: 11px;
  letter-spacing: 0.04em;
  margin-top: 1px;
}

.menu-scroll {
  flex: 1;
  padding: 10px 0;
}

.aside-footer {
  padding: 12px 14px 16px;
  border-top: 1px solid var(--apple-border);
  flex-shrink: 0;
}

.stage-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 10px;
  background: var(--apple-bg);
  color: var(--apple-text-secondary);
  font-size: 12px;
  font-weight: 500;
}

.stage-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #34c759;
  box-shadow: 0 0 0 3px rgba(52, 199, 89, 0.18);
}

/* Main Area & Frosted Header */
.main-wrap {
  min-width: 0;
  background: var(--apple-bg);
}

.header {
  background: var(--apple-glass);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--apple-border);
  padding: 0 24px;
  position: sticky;
  top: 0;
  z-index: 15;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.icon-btn {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--apple-text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s var(--apple-ease);
  position: relative;
}

.icon-btn:hover {
  background: rgba(0, 0, 0, 0.045);
  color: var(--apple-text);
}

.bell-dot {
  position: absolute;
  top: 7px;
  right: 7px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ff3b30;
  box-shadow: 0 0 0 2px #fbfbfd;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-pill {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 12px 4px 5px;
  border-radius: var(--apple-radius-pill);
  border: 1px solid var(--apple-border);
  background: rgba(255, 255, 255, 0.85);
  cursor: pointer;
  outline: none;
  transition: all 0.22s var(--apple-ease);
}

.user-pill:hover {
  border-color: var(--apple-border-strong);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  background: #ffffff;
}

.avatar {
  background: linear-gradient(145deg, #2c2c2e, #1d1d1f);
  color: #ffffff;
  font-size: 11px;
  font-weight: 600;
}

.user-text {
  line-height: 1.2;
}

.user-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--apple-text);
}

.user-role {
  font-size: 11px;
  color: var(--apple-text-tertiary);
}

.user-arrow {
  color: var(--apple-text-tertiary);
}

.main {
  padding: 24px 28px 36px;
  overflow-y: auto;
}

.main-inner {
  max-width: 1360px;
  margin: 0 auto;
}

/* Transitions */
.brand-fade-enter-active,
.brand-fade-leave-active {
  transition: opacity 0.18s ease;
}
.brand-fade-enter-from,
.brand-fade-leave-to {
  opacity: 0;
}

.apple-page-enter-active,
.apple-page-leave-active {
  transition: opacity 0.22s var(--apple-ease), transform 0.22s var(--apple-ease);
}
.apple-page-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.apple-page-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (max-width: 768px) {
  .main {
    padding: 16px;
  }
  .user-text {
    display: none;
  }
}
</style>
