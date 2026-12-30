<template>
  <div class="page-card placeholder">
    <div class="head">
      <h2>{{ route.meta.title }}</h2>
      <el-tag type="warning" effect="light">开发中</el-tag>
    </div>
    <p class="desc">该模块已完成导航与权限接入，业务功能将在后续迭代中实现。规划功能如下：</p>
    <ul class="features">
      <li v-for="f in (route.meta.features as string[] | undefined) ?? []" :key="f">
        <el-icon color="#1f6feb"><CircleCheck /></el-icon>
        <span>{{ f }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
const route = useRoute()
</script>

<style scoped>
.placeholder { min-height: 360px; }
.head { display: flex; align-items: center; gap: 12px; }
h2 { margin: 0; font-size: 20px; }
.desc { color: #6b7280; margin: 16px 0; }
.features { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; }
.features li { display: flex; align-items: center; gap: 8px; padding: 12px 16px; background: #f8fafc; border-radius: 6px; }
</style>
