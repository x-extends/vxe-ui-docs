import { RouteRecordConfig } from '../conf'

import PageLayout from '@/components/PageLayout.vue'

export const pluginRenderTDesignRouteConfig: RouteRecordConfig = {
  path: '/plugin-render-tdesign',
  component: PageLayout,
  children: [
    { path: 'install', name: 'PluginRenderTDesignInstall', component: () => import('@/views/plugin-render-tdesign/install/CodeExample.vue') }
  ]
}
