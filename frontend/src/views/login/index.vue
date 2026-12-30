<template>
  <div class="login-page">
    <div class="brand">
      <div class="brand-inner">
        <div class="brand-logo">
          <div class="mark">A</div>
          <span>APQP · PMS</span>
        </div>
        <h1>汽车零配件研发与试制<br />项目全流程管理系统</h1>
        <p class="desc">覆盖从项目立项到量产移交的阶段管控，计划、交付物、评审、预警一站式管理。</p>
        <div class="gates">
          <div v-for="(g, i) in gates" :key="g.code" class="gate">
            <div class="gate-dot">{{ g.code }}</div>
            <div class="gate-name">{{ g.name }}</div>
            <div v-if="i < gates.length - 1" class="gate-line" />
          </div>
        </div>
      </div>
    </div>

    <div class="form-side">
      <div class="form-box">
        <h2>账号登录</h2>
        <p class="sub">欢迎回来，请使用系统账号登录</p>
        <el-form ref="formRef" :model="form" :rules="rules" size="large" @keyup.enter="onSubmit">
          <el-form-item prop="username">
            <el-input v-model="form.username" placeholder="账号" :prefix-icon="User" clearable />
          </el-form-item>
          <el-form-item prop="password">
            <el-input v-model="form.password" type="password" placeholder="密码" :prefix-icon="Lock" show-password />
          </el-form-item>
          <div class="row">
            <el-checkbox v-model="remember">记住账号</el-checkbox>
          </div>
          <el-button type="primary" class="submit" :loading="loading" @click="onSubmit">登 录</el-button>
        </el-form>

        <div class="demo">
          <div class="demo-title">演示账号（密码均为 123456，点击快速填入）</div>
          <div class="demo-list">
            <div v-for="d in demos" :key="d.username" class="demo-item" @click="fill(d.username)">
              <span class="demo-role">{{ d.role }}</span>
              <span class="demo-user">{{ d.username }} · {{ d.name }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="copyright">© 2026 汽配研发项目管理系统</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { Lock, User } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'

const REMEMBER_KEY = 'apqp_remember_user'
const store = useUserStore()
const router = useRouter()
const route = useRoute()

const formRef = ref<FormInstance>()
const loading = ref(false)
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
    ElMessage.success(`欢迎，${info.realName}`)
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
.login-page { display: flex; height: 100vh; background: #fff; }
.brand {
  flex: 1.2;
  background: radial-gradient(circle at 20% 20%, #1e3a64 0%, #0f1b2d 60%);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px;
  position: relative;
  overflow: hidden;
}
.brand::after {
  content: '';
  position: absolute; inset: 0;
  background-image: linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px);
  background-size: 40px 40px;
  pointer-events: none;
}
.brand-inner { max-width: 560px; position: relative; z-index: 1; }
.brand-logo { display: flex; align-items: center; gap: 10px; font-weight: 600; letter-spacing: 2px; color: #9fb3d1; }
.mark {
  width: 36px; height: 36px; border-radius: 8px;
  background: linear-gradient(135deg, #3b82f6, #1f6feb);
  display: flex; align-items: center; justify-content: center; color: #fff; font-size: 18px; font-weight: 700;
}
h1 { font-size: 34px; line-height: 1.4; margin: 28px 0 16px; font-weight: 600; }
.desc { color: #9fb3d1; font-size: 15px; line-height: 1.8; margin: 0 0 48px; }
.gates { display: flex; justify-content: space-between; }
.gate { position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; }
.gate-dot {
  width: 44px; height: 44px; border-radius: 50%;
  border: 2px solid #3b82f6; background: rgba(59,130,246,.15);
  display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 13px;
  position: relative; z-index: 1;
}
.gate-name { margin-top: 10px; font-size: 12px; color: #b8c6dc; }
.gate-line { position: absolute; top: 22px; left: calc(50% + 22px); width: calc(100% - 44px); height: 2px; background: rgba(59,130,246,.5); }

.form-side { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative; padding: 24px; }
.form-box { width: 380px; }
h2 { margin: 0; font-size: 26px; font-weight: 600; }
.sub { color: #6b7280; margin: 8px 0 32px; }
.row { display: flex; justify-content: space-between; margin: -6px 0 18px; }
.submit { width: 100%; height: 44px; font-size: 16px; }
.demo { margin-top: 32px; padding-top: 20px; border-top: 1px dashed #e5e7eb; }
.demo-title { font-size: 12px; color: #9ca3af; margin-bottom: 10px; }
.demo-list { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.demo-item {
  border: 1px solid #e5e7eb; border-radius: 6px; padding: 8px 10px; cursor: pointer;
  display: flex; flex-direction: column; gap: 2px; transition: all .15s;
}
.demo-item:hover { border-color: #1f6feb; background: #f0f6ff; }
.demo-role { font-size: 13px; font-weight: 500; color: #1f2329; }
.demo-user { font-size: 12px; color: #6b7280; }
.copyright { position: absolute; bottom: 20px; font-size: 12px; color: #9ca3af; }
@media (max-width: 900px) { .brand { display: none; } }
</style>
