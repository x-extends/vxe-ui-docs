import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'
import PageLayout from '@/components/PageLayout.vue'

export const pluginValidatorRouteConfig: RouteRecordConfig = {
  path: '/plugin-validator',
  component: PageLayout,
  children: [
    { path: 'install', redirect: { name: 'PluginValidatorStartNpmInstall' } },
    {
      path: 'start',
      component: RouteLayout,
      children: [
        { path: 'npmInstall', name: 'PluginValidatorStartNpmInstall', component: () => import('@/views/plugin-validator/start/NpmInstall.vue') },
        { path: 'cdnInstall', name: 'PluginValidatorStartCdnInstall', component: () => import('@/views/plugin-validator/start/CdnInstall.vue') }
      ]
    },
    {
      path: 'form',
      component: RouteLayout,
      children: [
        { path: 'base', name: 'PluginValidatorFormBase', component: () => import('@/views/plugin-validator/form/base/CodeExample.vue') }
      ]
    },
    {
      path: 'table',
      component: RouteLayout,
      children: [
        { path: 'base', name: 'PluginValidatorTableBase', component: () => import('@/views/plugin-validator/table/base/CodeExample.vue') }
      ]
    },
    {
      path: 'grid',
      component: RouteLayout,
      children: [
        { path: 'base', name: 'PluginValidatorGridBase', component: () => import('@/views/plugin-validator/grid/base/CodeExample.vue') }
      ]
    }
  ]
}
