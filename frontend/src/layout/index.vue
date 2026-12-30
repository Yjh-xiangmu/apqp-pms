<template>
  <el-container class="layout">
    <el-aside :width="collapsed ? '64px' : '220px'" class="aside">
      <div class="logo">
        <div class="logo-mark">A</div>
        <transition name="fade">
          <div v-if="!collapsed" class="logo-text">
            <div class="logo-title">汽配研发项目管理</div>
            <div class="logo-sub">APQP · PMS</div>
          </div>
        </transition>
      </div>
      <el-scrollbar>
        <SideMenu :menus="store.menus" :collapsed="collapsed" />
      </el-scrollbar>
    </el-aside>

    <el-container direction="vertical" class="main-wrap">
      <el-header class="header" height="56px">
        <div class="header-left">
          <el-icon class="collapse-btn" @click="collapsed = !collapsed">
            <Expand v-if="collapsed" />
            <Fold v-else />
          </el-icon>
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/workbench' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item v-if="route.meta.parent">{{ route.meta.parent }}</el-breadcrumb-item>
            <el-breadcrumb-item v-if="route.path !== '/workbench'">{{ route.meta.title }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        <div class="header-right">
          <el-tooltip content="消息通知（预警模块开发后启用）">
            <el-badge is-dot class="bell">
              <el-icon :size="18"><Bell /></el-icon>
            </el-badge>
          </el-tooltip>
          <el-dropdown trigger="click" @command="onCommand">
            <div class="user">
              <el-avatar :size="30" class="avatar">{{ store.info?.realName?.slice(-2) }}</el-avatar>
              <div class="user-text">
                <div class="user-name">{{ store.info?.realName }}</div>
                <div class="user-role">{{ store.roleNames.join(' / ') }}</div>
              </div>
              <el-icon><ArrowDown /></el-icon>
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
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" :key="route.path" />
          </transition>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import { SwitchButton, User } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import SideMenu from './components/SideMenu.vue'

const store = useUserStore()
const route = useRoute()
const router = useRouter()
const collapsed = ref(false)

async function onCommand(cmd: string) {
  if (cmd === 'profile') {
    router.push('/profile')
  } else if (cmd === 'logout') {
    await ElMessageBox.confirm('确定要退出登录吗？', '提示', { type: 'warning' })
    await store.logout()
    router.replace('/login')
  }
}
</script>

<style scoped>
.layout { height: 100vh; }
.aside {
  background: #0f1b2d;
  transition: width 0.2s;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.logo {
  height: 56px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  flex-shrink: 0;
}
.logo-mark {
  width: 32px; height: 32px; border-radius: 8px; flex-shrink: 0;
  background: linear-gradient(135deg, #3b82f6, #1f6feb);
  color: #fff; font-weight: 700; display: flex; align-items: center; justify-content: center;
}
.logo-text { white-space: nowrap; }
.logo-title { color: #fff; font-size: 15px; font-weight: 600; }
.logo-sub { color: #7d8ba1; font-size: 11px; letter-spacing: 1px; }
.main-wrap { min-width: 0; }
.header {
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e5e7eb;
  padding: 0 20px;
}
.header-left { display: flex; align-items: center; gap: 16px; }
.collapse-btn { font-size: 20px; cursor: pointer; color: #4b5563; }
.header-right { display: flex; align-items: center; gap: 24px; }
.bell { cursor: pointer; color: #4b5563; }
.user { display: flex; align-items: center; gap: 8px; cursor: pointer; outline: none; }
.avatar { background: #1f6feb; font-size: 12px; }
.user-text { line-height: 1.2; }
.user-name { font-size: 14px; font-weight: 500; }
.user-role { font-size: 12px; color: #6b7280; }
.main { padding: 16px; overflow-y: auto; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.15s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
