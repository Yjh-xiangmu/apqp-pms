<template>
  <div class="page-card err apple-fade-up">
    <div class="err-code">403</div>
    <h2 class="err-title">当前账号无访问权限</h2>
    <p class="err-sub">您的角色未获授该模块的访问权限，如需开通请联系系统管理员。</p>
    <el-button type="primary" round class="err-btn" @click="$router.replace('/workbench')">
      返回工作台
    </el-button>
  </div>
</template>

<style scoped>
.err {
  min-height: 440px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 48px 24px;
}

.err-code {
  font-size: 64px;
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1;
  background: linear-gradient(180deg, #1d1d1f 0%, #86868b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.err-title {
  margin: 16px 0 8px;
  font-size: 20px;
  font-weight: 600;
  color: var(--apple-text);
}

.err-sub {
  margin: 0 0 26px;
  font-size: 14px;
  color: var(--apple-text-secondary);
  max-width: 380px;
  line-height: 1.6;
}

.err-btn {
  height: 42px;
  padding: 0 26px;
}
</style>
