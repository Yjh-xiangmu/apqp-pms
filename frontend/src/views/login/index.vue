<template>
  <div class="login-page">
    <!-- Left Showcase: Apple Pro Dark Titanium Surface -->
    <section class="brand">
      <div class="ambient ambient-1" />
      <div class="ambient ambient-2" />
      <svg class="precision-ring" viewBox="0 0 640 640" fill="none" aria-hidden="true">
        <circle cx="320" cy="320" r="260" stroke="url(#ringGrad)" stroke-width="1" stroke-opacity="0.35" />
        <circle cx="320" cy="320" r="190" stroke="url(#ringGrad)" stroke-width="1" stroke-opacity="0.2" />
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="640" y2="640">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="50%" stop-color="#2997ff" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div class="brand-inner apple-fade-up">
        <div class="brand-logo">
          <div class="mark">A</div>
          <div class="brand-meta">
            <span class="brand-code">APQP · PMS</span>
            <span class="brand-tag">IATF 16949 Workflow</span>
          </div>
        </div>

        <h1>
          汽车零配件研发与试制
          <span class="headline-sub">全流程精准管控。</span>
        </h1>

        <p class="desc">
          以阶段门（Gate）为主线，打通立项、计划排程、交付物版本受控、评审决策与延期预警，让每个量产节点清晰可追溯。
        </p>

        <div class="gate-card">
          <div class="gate-card-head">
            <span>APQP 六阶段管控路径</span>
            <span class="gate-badge">G0 → G5</span>
          </div>
          <div class="gates">
            <div v-for="(g, i) in gates" :key="g.code" class="gate">
              <div class="gate-dot">{{ g.code }}</div>
              <div class="gate-name">{{ g.name }}</div>
              <div v-if="i < gates.length - 1" class="gate-line" />
            </div>
          </div>
        </div>

        <div class="highlights">
          <span class="highlight-pill">里程碑倒排</span>
          <span class="highlight-pill">交付物版本受控</span>
          <span class="highlight-pill">延期红黄绿灯预警</span>
        </div>
      </div>
    </section>

    <!-- Right Sign-In Panel: Pure Apple ID Aesthetic -->
    <section class="form-side">
      <div class="form-box apple-fade-up">
        <div class="form-head">
          <div class="eyebrow">APQP WORKSPACE</div>
          <h2>登录账号</h2>
          <p class="sub">输入您的系统账号以进入汽配研发管理平台</p>
        </div>

        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          size="large"
          class="apple-form"
          @keyup.enter="onSubmit"
        >
          <el-form-item prop="username">
            <el-input
              v-model="form.username"
              placeholder="系统账号"
              :prefix-icon="User"
              clearable
            />
          </el-form-item>

          <el-form-item prop="password">
            <el-input
              v-model="form.password"
              type="password"
              placeholder="密码"
              :prefix-icon="Lock"
              show-password
            />
          </el-form-item>

          <div class="row">
            <el-checkbox v-model="remember">记住账号</el-checkbox>
          </div>

          <el-button type="primary" class="submit" :loading="loading" @click="onSubmit">
            继续登录
          </el-button>
        </el-form>

        <!-- 演示账号（正式上线可直接删除此块） -->
        <div class="demo">
          <button type="button" class="demo-toggle" @click="showDemos = !showDemos">
            <span>演示账号快速填入（默认密码 123456）</span>
            <el-icon class="toggle-arrow" :class="{ open: showDemos }"><ArrowDown /></el-icon>
          </button>

          <transition name="demo-slide">
            <div v-if="showDemos" class="demo-list">
              <button
                v-for="d in demos"
                :key="d.username"
                type="button"
                class="demo-item"
                :class="{ active: form.username === d.username }"
                @click="fill(d.username)"
              >
                <span class="demo-role">{{ d.role }}</span>
                <span class="demo-user">{{ d.username }} · {{ d.name }}</span>
              </button>
            </div>
          </transition>
        </div>
      </div>

      <div class="copyright">© 2026 汽配研发项目管理系统 · APQP-PMS</div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { ArrowDown, Lock, User } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'

const REMEMBER_KEY = 'apqp_remember_user'
const store = useUserStore()
const router = useRouter()
const route = useRoute()

const formRef = ref<FormInstance>()
const loading = ref(false)
const showDemos = ref(false)
const remember = ref(!!localStorage.getItem(REMEMBER_KEY))
const form = reactive({ username: localStorage.getItem(REMEMBER_KEY) || '', password: '' })
const rules: FormRules = {
  username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

const gates = [
  { code: 'G0', name: '项目立项' },
  { code: 'G1', name: '设计评审' },
  { code: 'G2', name: '样件试制' },
  { code: 'G3', name: '工艺验证' },
  { code: 'G4', name: '量产爬坡' },
  { code: 'G5', name: '量产移交' }
]

const demos = [
  { role: '系统管理员', username: 'admin', name: '系统管理员' },
  { role: '项目经理', username: 'pm01', name: '张伟' },
  { role: '项目成员', username: 'member01', name: '李娜' },
  { role: '审批人', username: 'approver01', name: '王强' },
  { role: '管理层', username: 'manager01', name: '赵明' }
]

function fill(username: string) {
  form.username = username
  form.password = '123456'
}

async function onSubmit() {
  if (!formRef.value) return
  await formRef.value.validate()
  loading.value = true
  try {
    await store.login(form.username.trim(), form.password)
    if (remember.value) localStorage.setItem(REMEMBER_KEY, form.username.trim())
    else localStorage.removeItem(REMEMBER_KEY)
    const info = await store.fetchInfo()
    ElMessage.success(`欢迎回来，${info.realName}`)
    const redirect = (route.query.redirect as string) || '/workbench'
    router.replace(redirect)
  } catch {
    // 错误提示已由请求拦截器处理
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  display: flex;
  min-height: 100vh;
  background: #ffffff;
}

/* Left Apple Pro Dark Showcase */
.brand {
  flex: 1.15;
  background: linear-gradient(155deg, #060608 0%, #111115 55%, #0c0f17 100%);
  color: #f5f5f7;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 56px 52px;
  position: relative;
  overflow: hidden;
}

.ambient {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  pointer-events: none;
}

.ambient-1 {
  width: 460px;
  height: 460px;
  top: -120px;
  left: -100px;
  background: radial-gradient(circle, rgba(41, 151, 255, 0.22) 0%, transparent 70%);
}

.ambient-2 {
  width: 420px;
  height: 420px;
  bottom: -140px;
  right: -80px;
  background: radial-gradient(circle, rgba(142, 142, 147, 0.16) 0%, transparent 70%);
}

.precision-ring {
  position: absolute;
  width: 680px;
  height: 680px;
  right: -210px;
  bottom: -210px;
  pointer-events: none;
  opacity: 0.7;
}

.brand-inner {
  width: 100%;
  max-width: 580px;
  position: relative;
  z-index: 1;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 14px;
}

.mark {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.05));
  border: 1px solid rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 18px;
  font-weight: 600;
}

.brand-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.brand-code {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: #f5f5f7;
}

.brand-tag {
  font-size: 11px;
  color: #86868b;
  letter-spacing: 0.04em;
}

h1 {
  font-size: 40px;
  line-height: 1.24;
  letter-spacing: -0.03em;
  margin: 36px 0 18px;
  font-weight: 600;
  color: #f5f5f7;
}

.headline-sub {
  display: block;
  margin-top: 4px;
  background: linear-gradient(90deg, #ffffff 0%, #a1a1a6 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.desc {
  color: #a1a1a6;
  font-size: 15px;
  line-height: 1.75;
  margin: 0 0 40px;
  max-width: 500px;
}

.gate-card {
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 20px 22px 24px;
  backdrop-filter: blur(16px);
}

.gate-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: #a1a1a6;
  margin-bottom: 20px;
}

.gate-badge {
  padding: 3px 10px;
  border-radius: 980px;
  background: rgba(41, 151, 255, 0.15);
  color: #64b5ff;
  font-weight: 600;
  font-size: 11px;
  letter-spacing: 0.04em;
}

.gates {
  display: flex;
  justify-content: space-between;
}

.gate {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.gate-dot {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.07);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 12.5px;
  position: relative;
  z-index: 1;
  transition: all 0.25s var(--apple-ease);
}

.gate:hover .gate-dot {
  border-color: #2997ff;
  background: rgba(41, 151, 255, 0.24);
  transform: translateY(-2px);
}

.gate-name {
  margin-top: 10px;
  font-size: 12px;
  color: #d2d2d7;
}

.gate-line {
  position: absolute;
  top: 20px;
  left: calc(50% + 20px);
  width: calc(100% - 40px);
  height: 1px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.28), rgba(41, 151, 255, 0.45));
}

.highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 26px;
}

.highlight-pill {
  padding: 6px 14px;
  border-radius: 980px;
  font-size: 12px;
  color: #c7c7cc;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

/* Right Apple Sign-In Side */
.form-side {
  flex: 1;
  background: #fbfbfd;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 36px 28px 64px;
}

.form-box {
  width: 100%;
  max-width: 392px;
  background: #ffffff;
  border: 1px solid var(--apple-border);
  border-radius: 24px;
  padding: 36px 34px 30px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.025), 0 20px 50px rgba(0, 0, 0, 0.05);
}

.eyebrow {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--apple-blue);
  margin-bottom: 8px;
}

h2 {
  margin: 0;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: var(--apple-text);
}

.sub {
  color: var(--apple-text-secondary);
  font-size: 13.5px;
  margin: 8px 0 28px;
  line-height: 1.5;
}

.apple-form :deep(.el-input__wrapper) {
  padding: 4px 14px;
  height: 46px;
  background: #f5f5f7;
  box-shadow: 0 0 0 1px transparent inset !important;
}

.apple-form :deep(.el-input__wrapper:hover) {
  background: #f0f0f5;
}

.apple-form :deep(.el-input__wrapper.is-focus) {
  background: #ffffff;
  box-shadow: 0 0 0 1.5px var(--apple-blue) inset, 0 0 0 4px rgba(0, 113, 227, 0.14) !important;
}

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -4px 0 22px;
}

.submit {
  width: 100%;
  height: 46px;
  border-radius: var(--apple-radius-pill);
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0.01em;
}

.demo {
  margin-top: 24px;
  padding-top: 18px;
  border-top: 1px solid var(--apple-border);
}

.demo-toggle {
  width: 100%;
  border: none;
  background: transparent;
  padding: 4px 2px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--apple-text-secondary);
  font-size: 12.5px;
  cursor: pointer;
  transition: color 0.2s ease;
}

.demo-toggle:hover {
  color: var(--apple-text);
}

.toggle-arrow {
  transition: transform 0.24s var(--apple-ease);
}

.toggle-arrow.open {
  transform: rotate(180deg);
}

.demo-list {
  margin-top: 12px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.demo-item {
  border: 1px solid var(--apple-border);
  background: #fbfbfd;
  border-radius: 12px;
  padding: 9px 11px;
  cursor: pointer;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 2px;
  transition: all 0.2s var(--apple-ease);
}

.demo-item:hover {
  border-color: rgba(0, 113, 227, 0.35);
  background: var(--apple-blue-soft);
}

.demo-item.active {
  border-color: var(--apple-blue);
  background: var(--apple-blue-soft);
}

.demo-role {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--apple-text);
}

.demo-user {
  font-size: 11.5px;
  color: var(--apple-text-secondary);
}

.demo-slide-enter-active,
.demo-slide-leave-active {
  transition: opacity 0.22s var(--apple-ease), transform 0.22s var(--apple-ease);
}
.demo-slide-enter-from,
.demo-slide-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.copyright {
  position: absolute;
  bottom: 22px;
  font-size: 12px;
  color: var(--apple-text-tertiary);
}

@media (max-width: 960px) {
  .brand {
    display: none;
  }
}
</style>
