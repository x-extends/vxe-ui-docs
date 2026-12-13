import { RouteRecordConfig } from '../conf'

import RouteLayout from '@/components/RouteLayout.vue'

export const collapseRouteConfig: RouteRecordConfig = {
  path: 'collapse',
  component: RouteLayout,
  children: [
    {
      path: 'base',
      name: 'ComponentCollapseBase',
      component: () => import('@/views/collapse/base/CodeExample.vue')
    },
    { path: 'model', name: 'ComponentCollapseModel', component: () => import('@/views/collapse/model/CodeExample.vue') },
    { path: 'padding', name: 'ComponentCollapsePadding', component: () => import('@/views/collapse/padding/CodeExample.vue') },
    { path: 'border', name: 'ComponentCollapseBorder', component: () => import('@/views/collapse/border/CodeExample.vue') },
    {
      path: 'icon',
      name: 'ComponentCollapseIon',
      component: () => import('@/views/collapse/icon/CodeExample.vue')
    },
    { path: 'preload', name: 'ComponentCollapsePreload', component: () => import('@/views/collapse/preload/CodeExample.vue') },
    {
      path: 'options',
      name: 'ComponentCollapseOptions',
      component: () => import('@/views/collapse/options/CodeExample.vue')
    },
    {
      path: 'template',
      component: RouteLayout,
      children: [
        {
          path: 'default',
          name: 'ComponentCollapseTemplateDefault',
          component: () => import('@/views/collapse/template/default/CodeExample.vue')
        },
        {
          path: 'title',
          name: 'ComponentCollapseTemplateTitle',
          component: () => import('@/views/collapse/template/title/CodeExample.vue')
        }
      ]
    }
  ]
}
