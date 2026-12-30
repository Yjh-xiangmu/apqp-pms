<template>
  <div class="page-card placeholder apple-fade-up">
    <div class="head">
      <div>
        <div class="eyebrow">{{ route.meta.parent || 'APQP 业务模块' }}</div>
        <div class="title-row">
          <h2>{{ route.meta.title }}</h2>
          <span class="status-pill">
            <span class="status-dot" />
            规划建设中
          </span>
        </div>
      </div>

      <el-button round @click="router.push('/workbench')">返回工作台</el-button>
    </div>

    <p class="desc">
      该模块已完成导航路由与角色权限校验接入，接下来将基于当前统一接口规范逐步实现以下核心能力：
    </p>

    <div class="feature-grid">
      <div
        v-for="(f, idx) in features"
        :key="f"
        class="feature-card"
      >
        <div class="feature-index">{{ String(idx + 1).padStart(2, '0') }}</div>
        <div class="feature-text">{{ f }}</div>
        <el-icon class="feature-check" :size="16"><CircleCheck /></el-icon>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const features = computed(() => (route.meta.features as string[] | undefined) ?? [])
</script>

<style scoped>
.placeholder {
  min-height: 400px;
  padding: 28px 30px;
}

.head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.eyebrow {
  font-size: 12px;
  font-weight: 600;
  color: var(--apple-blue);
  letter-spacing: 0.04em;
  margin-bottom: 6px;
}

.title-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

h2 {
  margin: 0;
  font-size: 26px;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--apple-text);
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 980px;
  background: var(--apple-orange-soft);
  color: var(--apple-orange);
  font-size: 12px;
  font-weight: 600;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ff9500;
}

.desc {
  color: var(--apple-text-secondary);
  font-size: 14px;
  line-height: 1.7;
  margin: 16px 0 24px;
  max-width: 680px;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
}

.feature-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  background: #fbfbfd;
  border: 1px solid var(--apple-border);
  border-radius: 14px;
  transition: all 0.22s var(--apple-ease);
}

.feature-card:hover {
  background: #ffffff;
  border-color: rgba(0, 113, 227, 0.24);
  transform: translateY(-1px);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
}

.feature-index {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: var(--apple-bg);
  color: var(--apple-text-secondary);
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.feature-text {
  flex: 1;
  font-size: 14px;
  color: var(--apple-text);
  font-weight: 500;
  line-height: 1.45;
}

.feature-check {
  color: var(--apple-blue);
  opacity: 0.75;
  flex-shrink: 0;
}
</style>
