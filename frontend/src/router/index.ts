import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import NProgressLike from './progress'
import { useUserStore } from '@/stores/user'
import { getToken } from '@/utils/auth'
import Layout from '@/layout/index.vue'

const Placeholder = () => import('@/views/placeholder/index.vue')

/**
 * 业务页面路由（与数据库 sys_menu.path 对应）。
 * features：该页面规划的功能点（来自功能清单），在页面开发完成前于占位页中展示。
 * 后续开发某个模块时，只需把 component 换成真实页面即可。
 */
const pageRoutes: RouteRecordRaw[] = [
  { path: '/workbench', component: () => import('@/views/workbench/index.vue'), meta: { title: '工作台' } },
  {
    path: '/dashboard', component: Placeholder,
    meta: { title: '项目看板', features: ['项目组合看板：阶段分布、红黄绿灯、SOP 倒计时、完成率', '单项目看板：里程碑时间轴、交付物完成率、问题统计', 'ECharts 统计图表'] }
  },
  {
    path: '/project/list', component: Placeholder,
    meta: { title: '项目列表', parent: '项目管理', features: ['项目查询与筛选（客户/阶段/状态/项目经理）', '项目详情：概览、甘特图、任务、交付物、阶段门评审、问题、团队', '任务管理：负责人、计划/实际日期、前置任务、进度填报'] }
  },
  {
    path: '/project/apply', component: Placeholder,
    meta: { title: '立项申请', parent: '项目管理', features: ['填写客户、车型、零件、年需求量、SOP 日期、目标成本', '上传定点信/RFQ 附件', '提交立项审批，通过后自动生成项目编号', '选择项目模板，以 SOP 倒排生成 G0–G5 计划'] }
  },
  {
    path: '/approval', component: Placeholder,
    meta: { title: '审批中心', features: ['我的待审批 / 我已审批 / 我发起的', '交付物审批、立项审批', '同意 / 驳回 / 填写审批意见，全程留痕'] }
  },
  {
    path: '/deliverable', component: Placeholder,
    meta: { title: '交付物库', features: ['按项目/阶段/类型查看交付物（图纸、工艺卡、检验报告、FMEA 等）', '上传与版本管理（A/B/C 版）', 'PDF/图片在线预览、下载', '提交审批与状态跟踪'] }
  },
  {
    path: '/gate', component: Placeholder,
    meta: { title: '阶段门评审', features: ['发起 G0–G5 评审，自动校验本阶段交付物完成情况', '评审检查表逐项确认', '结论：通过 / 有条件通过 / 不通过', '遗留项自动转入问题清单'] }
  },
  {
    path: '/issue', component: Placeholder,
    meta: { title: '问题清单', features: ['问题登记：描述、类别、严重度、责任人、期限', '整改措施与验证', '问题关闭与统计'] }
  },
  {
    path: '/alert', component: Placeholder,
    meta: { title: '预警中心', features: ['任务/里程碑临期、逾期预警', '交付物未提交、审批超时预警', '红黄绿灯状态与处理说明', '预警规则配置（管理员）'] }
  },
  { path: '/basedata/customer', component: Placeholder, meta: { title: '客户管理', parent: '基础数据', features: ['客户/主机厂信息维护', '客户特殊要求（CSR）'] } },
  { path: '/basedata/part', component: Placeholder, meta: { title: '零件管理', parent: '基础数据', features: ['零件号、名称、类别、客户零件号维护'] } },
  { path: '/basedata/template', component: Placeholder, meta: { title: '项目模板', parent: '基础数据', features: ['APQP 模板：阶段 → 任务 → 交付物', '任务标准工期与前置关系', '内置 G0–G5 标准模板'] } },
  { path: '/basedata/deliverable-type', component: Placeholder, meta: { title: '交付物类型', parent: '基础数据', features: ['交付物类型定义（图纸、工艺卡、检验报告、DFMEA、PFMEA、控制计划等）', '标准模板文件下载', '绑定审批流'] } },
  { path: '/basedata/flow', component: Placeholder, meta: { title: '审批流配置', parent: '基础数据', features: ['配置审批节点：编制 → 审核 → 批准', '按角色或指定人员审批'] } },
  { path: '/system/user', component: Placeholder, meta: { title: '用户管理', parent: '系统管理', features: ['用户新增/编辑/停用', '分配角色与部门', '重置密码'] } },
  { path: '/system/role', component: Placeholder, meta: { title: '角色管理', parent: '系统管理', features: ['角色维护', '为角色分配导航菜单权限'] } },
  { path: '/system/dept', component: Placeholder, meta: { title: '部门管理', parent: '系统管理', features: ['部门树维护'] } },
  { path: '/system/login-log', component: Placeholder, meta: { title: '登录日志', parent: '系统管理', features: ['登录成功/失败记录、IP、时间查询'] } },
  { path: '/profile', component: () => import('@/views/profile/index.vue'), meta: { title: '个人中心', public: true } },
  { path: '/403', component: () => import('@/views/error/403.vue'), meta: { title: '无权限', public: true } }
]

const routes: RouteRecordRaw[] = [
  { path: '/login', component: () => import('@/views/login/index.vue'), meta: { title: '登录' } },
  { path: '/', component: Layout, redirect: '/workbench', children: pageRoutes },
  { path: '/:pathMatch(.*)*', component: () => import('@/views/error/404.vue'), meta: { title: '页面不存在' } }
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach(async (to) => {
  NProgressLike.start()
  const token = getToken()
  if (to.path === '/login') {
    return token ? '/' : true
  }
  if (!token) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }
  const store = useUserStore()
  if (!store.info) {
    try {
      await store.fetchInfo()
    } catch {
      store.reset()
      return { path: '/login', query: { redirect: to.fullPath } }
    }
  }
  // 页面级权限：只能访问自己角色菜单中的页面
  if (to.meta.public || to.path === '/workbench' || to.matched[0]?.path === '/:pathMatch(.*)*') return true
  if (!store.allowedPaths.includes(to.path)) return '/403'
  return true
})

router.afterEach((to) => {
  NProgressLike.done()
  document.title = `${to.meta.title ?? ''} - 汽配研发项目管理系统`
})

export default router
