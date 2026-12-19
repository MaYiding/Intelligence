import { createRouter, createWebHistory } from 'vue-router'

// 控制台各视图 —— 动态导入（独立 chunk，按需加载）
const ConsoleHome = () => import('../views/console/ConsoleHome.vue')
const ConsoleLayout = () => import('../views/console/ConsoleLayout.vue')
const MainView = () => import('../views/console/MainView.vue')
const SimulationView = () => import('../views/console/SimulationView.vue')
const SimulationRunView = () => import('../views/console/SimulationRunView.vue')
const ReportView = () => import('../views/console/ReportView.vue')
const InteractionView = () => import('../views/console/InteractionView.vue')

const routes = [
  // 站点只有控制台：根路径落到控制台首页
  { path: '/', redirect: '/console' },
  { path: '/console', name: 'Console', component: ConsoleHome },

  // Step views nested under ConsoleLayout (shared GraphPanel)
  {
    path: '/console',
    component: ConsoleLayout,
    children: [
      { path: 'process/:projectId', name: 'Process', component: MainView, props: true },
      { path: 'simulation/:simulationId', name: 'Simulation', component: SimulationView, props: true },
      { path: 'simulation/:simulationId/start', name: 'SimulationRun', component: SimulationRunView, props: true },
      { path: 'report/:reportId', name: 'Report', component: ReportView, props: true },
      { path: 'interaction/:reportId', name: 'Interaction', component: InteractionView, props: true },
    ]
  },

  // 其余路径一律回控制台首页
  { path: '/:pathMatch(.*)*', redirect: '/console' },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
