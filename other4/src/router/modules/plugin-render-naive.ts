import { RouteRecordConfig } from '../conf'

import PageLayout from '@/components/PageLayout.vue'

export const pluginRenderNaiveRouteConfig: RouteRecordConfig = {
  path: '/plugin-render-naive',
  component: PageLayout,
  children: [
    { path: 'install', name: 'PluginRenderNaiveInstall', component: () => import('@/views/plugin-render-naive/install/CodeExample.vue') }
  ]
}
