import { RouteRecordConfig } from '../conf'

import PageLayout from '@/components/PageLayout.vue'

export const pluginRenderArcoRouteConfig: RouteRecordConfig = {
  path: '/plugin-render-arco',
  component: PageLayout,
  children: [
    { path: 'install', name: 'PluginRenderArcoInstall', component: () => import('@/views/plugin-render-arco/install/CodeExample.vue') }
  ]
}
