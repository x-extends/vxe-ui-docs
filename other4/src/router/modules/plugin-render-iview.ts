import { RouteRecordConfig } from '../conf'

import PageLayout from '@/components/PageLayout.vue'

export const pluginRenderIViewRouteConfig: RouteRecordConfig = {
  path: '/plugin-render-iview',
  component: PageLayout,
  children: [
    { path: 'install', name: 'PluginRenderIViewInstall', component: () => import('@/views/plugin-render-iview/install/CodeExample.vue') }
  ]
}
