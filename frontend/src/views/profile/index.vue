<template>
  <el-row :gutter="16">
    <el-col :md="10">
      <div class="page-card">
        <div class="title">个人信息</div>
        <el-descriptions :column="1" border>
          <el-descriptions-item label="账号">{{ info?.username }}</el-descriptions-item>
          <el-descriptions-item label="姓名">{{ info?.realName }}</el-descriptions-item>
          <el-descriptions-item label="部门">{{ info?.deptName }}</el-descriptions-item>
          <el-descriptions-item label="岗位">{{ info?.position }}</el-descriptions-item>
          <el-descriptions-item label="角色">
            <el-tag v-for="r in info?.roles" :key="r.id" size="small" class="tag">{{ r.name }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="手机">{{ info?.phone }}</el-descriptions-item>
          <el-descriptions-item label="邮箱">{{ info?.email }}</el-descriptions-item>
        </el-descriptions>
      </div>
    </el-col>
    <el-col :md="14">
      <div class="page-card">
        <div class="title">修改密码</div>
        <el-form ref="formRef" :model="form" :rules="rules" label-width="90px" style="max-width: 420px">
          <el-form-item label="原密码" prop="oldPassword">
            <el-input v-model="form.oldPassword" type="password" show-password />
          </el-form-item>
          <el-form-item label="新密码" prop="newPassword">
            <el-input v-model="form.newPassword" type="password" show-password />
          </el-form-item>
          <el-form-item label="确认密码" prop="confirm">
            <el-input v-model="form.confirm" type="password" show-password />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :loading="saving" @click="onSave">保存</el-button>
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
.title { font-size: 16px; font-weight: 600; margin-bottom: 16px; }
.tag { margin-right: 6px; }
</style>
