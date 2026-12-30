<template>
  <el-menu
    :default-active="route.path"
    :collapse="collapsed"
    :collapse-transition="false"
    background-color="#0f1b2d"
    text-color="#b8c2d3"
    active-text-color="#ffffff"
    unique-opened
    router
    class="side-menu"
  >
    <template v-for="m in menus" :key="m.id">
      <el-sub-menu v-if="m.type === 'M'" :index="String(m.id)">
        <template #title>
          <el-icon><component :is="m.icon" /></el-icon>
          <span>{{ m.name }}</span>
        </template>
        <el-menu-item v-for="c in m.children" :key="c.id" :index="c.path!">
          <el-icon><component :is="c.icon" /></el-icon>
          <template #title>{{ c.name }}</template>
        </el-menu-item>
      </el-sub-menu>
      <el-menu-item v-else :index="m.path!">
        <el-icon><component :is="m.icon" /></el-icon>
        <template #title>{{ m.name }}</template>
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
.side-menu { border-right: none; }
.side-menu :deep(.el-menu-item.is-active) {
  background: #1f6feb !important;
  border-radius: 6px;
  margin: 0 8px;
}
.side-menu:not(.el-menu--collapse) :deep(.el-menu-item.is-active) { width: calc(100% - 16px); }
.side-menu :deep(.el-menu-item:hover), .side-menu :deep(.el-sub-menu__title:hover) { background: #182841 !important; }
.side-menu :deep(.el-menu) { background: #0b1525 !important; }
</style>
