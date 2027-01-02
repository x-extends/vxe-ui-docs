import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'
import PageLayout from '@/components/PageLayout.vue'

export const pluginRenderEchartsRouteConfig: RouteRecordConfig = {
  path: '/plugin-render-echarts',
  component: PageLayout,
  children: [
    { path: 'install', redirect: { name: 'PluginRenderEchartsStartNpmInstall' } },
    {
      path: 'start',
      component: RouteLayout,
      children: [
        { path: 'npmInstall', name: 'PluginRenderEchartsStartNpmInstall', component: () => import('@/views/plugin-render-echarts/start/NpmInstall.vue') },
        { path: 'cdnInstall', name: 'PluginRenderEchartsStartCdnInstall', component: () => import('@/views/plugin-render-echarts/start/CdnInstall.vue') }
      ]
    }
  ]
}
