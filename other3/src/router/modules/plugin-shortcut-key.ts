import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'
import PageLayout from '@/components/PageLayout.vue'

export const pluginShortcutKeyRouteConfig: RouteRecordConfig = {
  path: '/plugin-shortcut-key',
  component: PageLayout,
  children: [
    { path: 'install', redirect: { name: 'PluginShortcutKeyStartNpmInstall' } },
    {
      path: 'start',
      component: RouteLayout,
      children: [
        { path: 'npmInstall', name: 'PluginShortcutKeyStartNpmInstall', component: () => import('@/views/plugin-shortcut-key/start/NpmInstall.vue') },
        { path: 'cdnInstall', name: 'PluginShortcutKeyStartCdnInstall', component: () => import('@/views/plugin-shortcut-key/start/CdnInstall.vue') }
      ]
    }
  ]
}
