<template>
  <el-menu
    :default-active="route.path"
    :collapse="collapsed"
    :collapse-transition="false"
    background-color="transparent"
    text-color="#424245"
    active-text-color="#0071e3"
    unique-opened
    router
    class="side-menu"
  >
    <template v-for="m in menus" :key="m.id">
      <el-sub-menu v-if="m.type === 'M'" :index="String(m.id)" popper-class="apple-side-popper">
        <template #title>
          <el-icon class="menu-icon"><component :is="m.icon" /></el-icon>
          <span class="menu-label">{{ m.name }}</span>
        </template>
        <el-menu-item v-for="c in m.children" :key="c.id" :index="c.path!">
          <el-icon class="menu-icon sub-icon"><component :is="c.icon" /></el-icon>
          <template #title>
            <span class="menu-label">{{ c.name }}</span>
          </template>
        </el-menu-item>
      </el-sub-menu>

      <el-menu-item v-else :index="m.path!">
        <el-icon class="menu-icon"><component :is="m.icon" /></el-icon>
        <template #title>
          <span class="menu-label">{{ m.name }}</span>
        </template>
      </el-menu-item>
    </template>
  </el-menu>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import type { MenuItem } from '@/api/auth'

defineProps<{ menus: MenuItem[]; collapsed: boolean }>()
const route = useRoute()
</script>

<style scoped>
.side-menu {
  border-right: none;
  padding: 0 10px;
}

.side-menu.el-menu--collapse {
  padding: 0 8px;
}

.side-menu :deep(.el-menu-item),
.side-menu :deep(.el-sub-menu__title) {
  height: 40px;
  line-height: 40px;
  border-radius: 10px;
  margin-bottom: 3px;
  padding: 0 12px !important;
  font-size: 13.5px;
  font-weight: 500;
  color: #424245;
  transition: background-color 0.2s var(--apple-ease), color 0.2s var(--apple-ease);
}

.side-menu.el-menu--collapse :deep(.el-menu-item),
.side-menu.el-menu--collapse :deep(.el-sub-menu__title) {
  padding: 0 !important;
  justify-content: center;
}

.side-menu :deep(.el-menu-item:hover),
.side-menu :deep(.el-sub-menu__title:hover) {
  background-color: rgba(0, 0, 0, 0.04) !important;
  color: #1d1d1f !important;
}

.side-menu :deep(.el-menu-item.is-active) {
  background-color: var(--apple-blue-soft) !important;
  color: var(--apple-blue) !important;
  font-weight: 600;
}

.side-menu :deep(.el-menu-item.is-active .menu-icon) {
  color: var(--apple-blue);
}

.side-menu :deep(.el-sub-menu.is-active > .el-sub-menu__title) {
  color: #1d1d1f;
  font-weight: 600;
}

.side-menu :deep(.el-menu--inline) {
  background: transparent !important;
  padding: 2px 0 6px;
}

.side-menu :deep(.el-menu--inline .el-menu-item) {
  height: 36px;
  line-height: 36px;
  padding-left: 38px !important;
  font-size: 13px;
  font-weight: 450;
  color: #6e6e73;
}

.side-menu :deep(.el-menu--inline .el-menu-item.is-active) {
  color: var(--apple-blue) !important;
  font-weight: 600;
}

.menu-icon {
  font-size: 16px;
  color: #6e6e73;
  margin-right: 10px;
  transition: color 0.2s var(--apple-ease);
}

.side-menu.el-menu--collapse .menu-icon {
  margin-right: 0;
}

.sub-icon {
  font-size: 14px;
}

.side-menu :deep(.el-sub-menu__icon-arrow) {
  color: #86868b;
  font-size: 11px;
}
</style>
