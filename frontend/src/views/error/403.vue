<template>
  <div class="page-card err">
    <el-result icon="warning" title="403" sub-title="抱歉，您的角色没有访问该页面的权限">
      <template #extra>
        <el-button type="primary" @click="$router.replace('/workbench')">返回工作台</el-button>
      </template>
    </el-result>
  </div>
</template>
<style scoped>
.err { min-height: 420px; display: flex; align-items: center; justify-content: center; }
</style>
