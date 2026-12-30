<template>
  <el-row :gutter="20" class="profile-grid">
    <el-col :md="10" :sm="24">
      <div class="page-card apple-fade-up">
        <div class="identity-head">
          <el-avatar :size="60" shape="square" class="profile-avatar">{{ avatarText }}</el-avatar>
          <div>
            <div class="identity-name">{{ info?.realName }}</div>
            <div class="identity-sub">@{{ info?.username }} · {{ info?.deptName || '未分配部门' }}</div>
            <div class="role-row">
              <span v-for="r in info?.roles" :key="r.id" class="role-pill">{{ r.name }}</span>
            </div>
          </div>
        </div>

        <div class="info-list">
          <div class="info-row">
            <span class="info-label">系统账号</span>
            <span class="info-val">{{ info?.username || '-' }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">真实姓名</span>
            <span class="info-val">{{ info?.realName || '-' }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">所属部门</span>
            <span class="info-val">{{ info?.deptName || '-' }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">岗位职务</span>
            <span class="info-val">{{ info?.position || '-' }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">联系电话</span>
            <span class="info-val">{{ info?.phone || '-' }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">电子邮箱</span>
            <span class="info-val">{{ info?.email || '-' }}</span>
          </div>
        </div>
      </div>
    </el-col>

    <el-col :md="14" :sm="24">
      <div class="page-card apple-fade-up" style="animation-delay: 80ms">
        <div class="card-eyebrow">登录与安全</div>
        <div class="title">修改登录密码</div>
        <p class="card-desc">密码修改成功后，当前会话会自动注销，请使用新密码重新登录。</p>

        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          label-position="top"
          class="pwd-form"
        >
          <el-form-item label="当前密码" prop="oldPassword">
            <el-input v-model="form.oldPassword" type="password" placeholder="请输入当前密码" show-password />
          </el-form-item>
          <el-form-item label="新密码" prop="newPassword">
            <el-input v-model="form.newPassword" type="password" placeholder="6 至 32 位字符" show-password />
          </el-form-item>
          <el-form-item label="确认新密码" prop="confirm">
            <el-input v-model="form.confirm" type="password" placeholder="再次输入新密码" show-password />
          </el-form-item>
          <el-form-item class="submit-row">
            <el-button type="primary" round class="save-btn" :loading="saving" @click="onSave">
              更新密码
            </el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-col>
  </el-row>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { changePasswordApi } from '@/api/auth'
import { useUserStore } from '@/stores/user'

const store = useUserStore()
const router = useRouter()
const info = computed(() => store.info)
const avatarText = computed(() => info.value?.realName?.slice(-2) || 'A')

const formRef = ref<FormInstance>()
const saving = ref(false)
const form = reactive({ oldPassword: '', newPassword: '', confirm: '' })
const rules: FormRules = {
  oldPassword: [{ required: true, message: '请输入原密码', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, max: 32, message: '长度 6-32 位', trigger: 'blur' }
  ],
  confirm: [
    {
      validator: (_r, v, cb) => (v === form.newPassword ? cb() : cb(new Error('两次输入的密码不一致'))),
      trigger: 'blur'
    }
  ]
}

async function onSave() {
  await formRef.value?.validate()
  saving.value = true
  try {
    await changePasswordApi({ oldPassword: form.oldPassword, newPassword: form.newPassword })
    ElMessage.success('密码已修改，请重新登录')
    store.reset()
    router.replace('/login')
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.profile-grid {
  row-gap: 20px;
}

.identity-head {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--apple-border);
}

.profile-avatar {
  background: linear-gradient(145deg, #2c2c2e, #000000);
  color: #ffffff;
  font-size: 18px;
  font-weight: 600;
  border-radius: 16px;
  flex-shrink: 0;
}

.identity-name {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--apple-text);
}

.identity-sub {
  margin-top: 3px;
  font-size: 13px;
  color: var(--apple-text-secondary);
}

.role-row {
  margin-top: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.role-pill {
  padding: 2px 10px;
  border-radius: 980px;
  background: var(--apple-blue-soft);
  color: var(--apple-blue);
  font-size: 11.5px;
  font-weight: 500;
}

.info-list {
  margin-top: 8px;
}

.info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 2px;
  border-bottom: 1px solid var(--apple-border);
  font-size: 13.5px;
}

.info-row:last-child {
  border-bottom: none;
  padding-bottom: 2px;
}

.info-label {
  color: var(--apple-text-secondary);
}

.info-val {
  color: var(--apple-text);
  font-weight: 500;
}

.card-eyebrow {
  font-size: 12px;
  font-weight: 600;
  color: var(--apple-blue);
  margin-bottom: 6px;
}

.title {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--apple-text);
}

.card-desc {
  margin: 8px 0 24px;
  font-size: 13.5px;
  color: var(--apple-text-secondary);
  line-height: 1.6;
}

.pwd-form {
  max-width: 420px;
}

.pwd-form :deep(.el-form-item__label) {
  font-size: 13px;
  font-weight: 500;
  color: var(--apple-text);
  padding-bottom: 6px;
}

.pwd-form :deep(.el-input__wrapper) {
  height: 42px;
}

.submit-row {
  margin-top: 26px;
  margin-bottom: 0;
}

.save-btn {
  padding: 0 28px;
  height: 42px;
}
</style>
