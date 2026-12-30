<template>
  <div class="err-wrap">
    <div class="page-card err apple-fade-up">
      <div class="err-code">404</div>
      <h2 class="err-title">找不到该页面</h2>
      <p class="err-sub">您访问的页面地址不存在或已被调整，请返回首页继续操作。</p>
      <el-button type="primary" round class="err-btn" @click="$router.replace('/')">
        返回首页
      </el-button>
    </div>
  </div>
</template>

<style scoped>
.err-wrap {
  height: 100vh;
  background: var(--apple-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.err {
  width: 100%;
  max-width: 460px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 52px 32px;
}

.err-code {
  font-size: 68px;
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
  line-height: 1.6;
}

.err-btn {
  height: 42px;
  padding: 0 26px;
}
</style>
